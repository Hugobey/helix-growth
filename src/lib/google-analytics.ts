import { shouldRecordAnalytics } from "./analytics.ts";

export const CONSENT_KEY = "helixgrowth.analytics";
export type AnalyticsConsent = "granted" | "denied";

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

export function measurementId(): string | null {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID;
  return typeof id === "string" && /^G-[A-Z0-9]+$/.test(id) ? id : null;
}

export function readConsent(): AnalyticsConsent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: AnalyticsConsent) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* The choice stays for this page view only. */
  }
}

export function shouldAskConsent(id: string | null, consent: AnalyticsConsent | null, owner: boolean, dev: boolean): boolean {
  if (owner || consent === "granted") return false;
  return Boolean(id) || dev;
}

export function canSendAnalytics(hostname = window.location.hostname): boolean {
  return Boolean(measurementId()) && readConsent() === "granted" && shouldRecordAnalytics(hostname);
}

let loading: Promise<void> | null = null;

function installGtag() {
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    window.dataLayer?.push(arguments);
  } as Gtag;
}

export function loadGoogleAnalytics(id: string): Promise<void> {
  if (window.gtag) return Promise.resolve();
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    installGtag();
    window.gtag?.("js", new Date());
    window.gtag?.("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.gtag?.("config", id, { send_page_view: false });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    script.onload = () => resolve();
    script.onerror = () => {
      loading = null;
      reject(new Error("Google Analytics did not load."));
    };
    document.head.appendChild(script);
  });
  return loading;
}

function send(name: string, params: Record<string, string>) {
  const id = measurementId();
  if (!id || !canSendAnalytics()) return;
  void loadGoogleAnalytics(id)
    .then(() => {
      window.gtag?.("event", name, { ...params, transport_type: "beacon" });
    })
    .catch(() => {
      /* A blocked script leaves the page usable. */
    });
}

export function recordPageView(pathname: string) {
  send("page_view", {
    page_path: pathname,
    page_location: window.location.origin + pathname,
    page_title: document.title,
  });
}

export function recordCtaClick(cta: { name: string; label: string; offer: string }, pathname: string) {
  send("cta_click", {
    cta_name: cta.name,
    cta_label: cta.label.slice(0, 100),
    offer: cta.offer,
    page_path: pathname,
  });
}

export function recordBooking(booking: { uid: string; cta: string | null }) {
  send("generate_lead", {
    method: "cal.com",
    lead_source: booking.cta ?? "cal.com",
    booking_id: booking.uid,
  });
}
