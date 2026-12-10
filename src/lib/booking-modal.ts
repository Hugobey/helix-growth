export function bookingPath(href: string): string | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\./, "");
  if (host !== "cal.com") return null;
  const path = url.pathname.replace(/^\/+|\/+$/g, "");
  return path || null;
}

/** Query string for the modal, plus the month calendar shown in the popup. */
export function bookingConfig(href: string): Record<string, string> {
  const url = new URL(href);
  const config: Record<string, string> = { layout: "month_view" };
  url.searchParams.forEach((value, key) => {
    if (key === "layout") return;
    config[key] = value;
  });
  return config;
}

export function isDirectClick(event: { button: number; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean }): boolean {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}
