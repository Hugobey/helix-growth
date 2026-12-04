export type CtaClick = {
  name: string;
  label: string;
  offer: string;
  url: string;
};

const MAIL = "hello@helixgrowth.io";
const KEEP_BOOKING = ["uid", "utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;

export function pageSlug(pathname: string): string {
  if (pathname === "/" || pathname === "") return "home";
  return pathname.replace(/^\/+|\/+$/g, "").replace(/\//g, "-");
}

export function offerFromNotes(notes: string): string {
  if (/transform/i.test(notes)) return "transform";
  if (/investigate/i.test(notes)) return "investigate";
  if (/diagnose/i.test(notes)) return "diagnose";
  if (/sprint/i.test(notes)) return "sprint";
  if (/review/i.test(notes)) return "review";
  if (/advisory/i.test(notes)) return "advisory";
  if (/not sure/i.test(notes)) return "unsure";
  return "intro";
}

export function ctaName(page: string, region: string, offer: string): string {
  if (region === offer) return `${page}-${offer}`;
  return `${page}-${region}-${offer}`;
}

/** A booking or review button. Other mail links, including the published address, are left out. */
export function ctaFromLink(href: string, label: string, pathname: string, region: string): CtaClick | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  const text = label.replace(/\s+/g, " ").trim();
  const page = pageSlug(pathname);
  if (url.protocol === "mailto:") {
    if (decodeURIComponent(url.pathname).toLowerCase() !== MAIL) return null;
    if (!url.searchParams.get("subject")) return null;
    return { name: ctaName(page, region, "email"), label: text, offer: "email", url: href };
  }
  const host = url.hostname.replace(/^www\./, "");
  if (host !== "cal.com") return null;
  const offer = offerFromNotes(url.searchParams.get("notes") ?? "");
  const name = ctaName(page, region, offer);
  url.searchParams.set("utm_source", "helixgrowth");
  url.searchParams.set("utm_medium", "cta");
  url.searchParams.set("utm_campaign", offer);
  url.searchParams.set("utm_content", name);
  return { name, label: text, offer, url: url.toString() };
}

export function ctaRegion(element: Element): string {
  const plan = element.closest("[data-plan]")?.getAttribute("data-plan");
  if (plan) return plan;
  const card = element.closest("article[id]");
  if (card?.id) return card.id;
  const banner = element.closest("header");
  if (banner?.classList.contains("site-header")) return "header";
  if (banner) return "hero";
  if (element.closest("footer")) return "footer";
  if (element.closest("#article-body")) return "article";
  return element.closest("section")?.id || "page";
}

/** A completed Cal.com booking. Personal fields in the redirect are not returned. */
export function bookingFromSearch(search: string): { uid: string; cta: string | null } | null {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const uid = params.get("uid")?.trim();
  if (!uid) return null;
  return { uid, cta: params.get("utm_content") };
}

/** Keeps the booking id and the button name. Drops the attendee details Cal.com appends. */
export function publicBookingSearch(search: string): string {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const next = new URLSearchParams();
  for (const key of KEEP_BOOKING) {
    const value = params.get(key);
    if (value) next.set(key, value);
  }
  const query = next.toString();
  return query ? `?${query}` : "";
}
