import type { ErrorClass } from "./types.ts";

export class GoogleApiError extends Error {
  status: number;
  retryAfterMs?: number;

  constructor(status: number, message: string, retryAfterMs?: number) {
    super(message);
    this.name = "GoogleApiError";
    this.status = status;
    this.retryAfterMs = retryAfterMs;
  }
}

export function parseSheetUrl(value: string): { spreadsheetId: string; gid?: string } | null {
  const match = value.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (!match) return null;
  const gid = value.match(/[#&?]gid=([0-9]+)/)?.[1];
  return { spreadsheetId: match[1], gid };
}

export function parseRetryAfter(value: string | null): number | undefined {
  if (!value) return undefined;
  const seconds = Number(value);
  if (Number.isFinite(seconds)) return Math.max(0, seconds * 1000);
  const date = Date.parse(value);
  if (Number.isFinite(date)) return Math.max(0, date - Date.now());
  return undefined;
}

export function classifyGmailFailure(status: number, body: string): ErrorClass {
  const text = body.toLowerCase();
  if (status === 401) return "auth";
  if (status === 429) return "rate_limit";
  if (status === 403) return /quota|rate limit|ratelimit|userratelimit/.test(text) ? "rate_limit" : "permission";
  if (status >= 500) return "temporary";
  if (/invalid to header|invalid recipient|recipient address rejected|invalid email/.test(text)) return "invalid_recipient";
  return "permanent";
}

export async function googleJson<T>(token: string, url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  if (!response.ok) {
    const body = await response.text();
    throw new GoogleApiError(response.status, body.slice(0, 280) || response.statusText, parseRetryAfter(response.headers.get("Retry-After")));
  }
  if (response.status === 204) return {} as T;
  return (await response.json()) as T;
}

export type SpreadsheetFile = { id: string; name: string };
export type SheetTab = { title: string; sheetId: number };

export async function listSpreadsheets(token: string): Promise<SpreadsheetFile[]> {
  const data = await googleJson<{ files?: SpreadsheetFile[] }>(
    token,
    "https://www.googleapis.com/drive/v3/files?q=mimeType%3D'application%2Fvnd.google-apps.spreadsheet'&fields=files(id%2Cname)&pageSize=25&orderBy=viewedByMeTime%20desc",
  );
  return data.files ?? [];
}

export async function listTabs(token: string, spreadsheetId: string): Promise<{ title: string; tabs: SheetTab[] }> {
  const data = await googleJson<{ properties?: { title?: string }; sheets?: { properties?: { title?: string; sheetId?: number } }[] }>(
    token,
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?fields=properties.title,sheets.properties(title,sheetId)`,
  );
  return {
    title: data.properties?.title || "Spreadsheet",
    tabs: (data.sheets ?? []).map((sheet) => ({
      title: sheet.properties?.title || "Sheet",
      sheetId: sheet.properties?.sheetId ?? 0,
    })),
  };
}

export async function readGrid(token: string, spreadsheetId: string, sheetTitle: string): Promise<string[][]> {
  const range = `'${sheetTitle.replace(/'/g, "''")}'!A1:ZZ1001`;
  const data = await googleJson<{ values?: string[][] }>(
    token,
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}`,
  );
  return data.values ?? [];
}

export async function gmailAddress(token: string): Promise<string> {
  const data = await googleJson<{ emailAddress?: string }>(token, "https://gmail.googleapis.com/gmail/v1/users/me/profile");
  return data.emailAddress ?? "";
}

export async function sendRaw(token: string, raw: string): Promise<{ id: string }> {
  return googleJson<{ id: string }>(token, "https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST",
    body: JSON.stringify({ raw }),
  });
}

export async function findSentMessage(token: string, headerId: string): Promise<string> {
  const query = encodeURIComponent(`rfc822msgid:${headerId}`);
  const data = await googleJson<{ messages?: { id: string }[] }>(
    token,
    `https://gmail.googleapis.com/gmail/v1/users/me/messages?q=${query}&maxResults=1`,
  );
  return data.messages?.[0]?.id ?? "";
}
