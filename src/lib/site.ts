/** The host that answers. The apex redirects here. */
export const SITE_ORIGIN = "https://www.helixgrowth.io";

/** Public URL. The root keeps its slash. Every other path drops a trailing slash. */
export function pageUrl(path = "/"): string {
  if (path === "/" || path === "") return `${SITE_ORIGIN}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_ORIGIN}${normalized.replace(/\/+$/, "")}`;
}
