import { isAppStoreUrl, isPlayStoreUrl } from "./mapping.ts";
import { messageHeaderId } from "./mime.ts";
import type { Mapping } from "./types.ts";
import { personalizeMessage } from "./personalize.ts";
import type { PreparedProspect, Rule, Settings, Template, Validation } from "./types.ts";

export function fieldsFromRow(headers: string[], row: string[], mappings: Mapping[]): Record<string, string> {
  const fields: Record<string, string> = {};
  for (const mapping of mappings) {
    if (mapping.field === "ignore") continue;
    const index = headers.indexOf(mapping.column);
    const value = index >= 0 ? (row[index] ?? "").trim() : "";
    if (mapping.field === "custom") {
      fields[mapping.customKey] = value;
      continue;
    }
    if (isPlayStoreUrl(value)) {
      if (!fields.play_store_url) fields.play_store_url = value;
      continue;
    }
    if (isAppStoreUrl(value)) {
      if (!fields.app_store_url) fields.app_store_url = value;
      continue;
    }
    fields[mapping.field] = value;
  }
  return fields;
}

export function buildProspect(input: {
  campaignId: string;
  rowIndex: number;
  headers: string[];
  row: string[];
  mappings: Mapping[];
  template: Template;
  rules: Rule[];
  settings: Settings;
  validation: Validation;
  suppressed: boolean;
}): PreparedProspect {
  const raw = fieldsFromRow(input.headers, input.row, input.mappings);
  raw.sender_name = input.settings.senderName.trim();
  const rendered = personalizeMessage(input.template.subject, input.template.body, raw, input.rules);
  const id = `row-${input.rowIndex}`;
  const warnings: string[] = [];
  if (!raw.sender_name) warnings.push("The sign-off has no name yet.");
  if (input.validation.status === "unverified") warnings.push("This mailbox could not be verified.");
  if (input.suppressed) warnings.push("This address is on the suppression list.");
  return {
    id,
    rowIndex: input.rowIndex,
    fields: rendered.context,
    to: (rendered.context.email ?? "").trim(),
    subject: rendered.subject,
    body: rendered.body,
    edited: false,
    validation: input.validation,
    suppressed: input.suppressed,
    review: "pending",
    send: "idle",
    retryable: false,
    attempts: 0,
    gmailMessageId: "",
    messageHeaderId: messageHeaderId(input.campaignId, id),
    error: "",
    errorClass: "",
    warnings,
  };
}

export function withLink(value: string): string {
  const text = value.trim();
  if (!text) return "";
  if (/^https?:\/\//i.test(text)) return text;
  if (text.includes("@")) return "";
  return `https://${text}`;
}
