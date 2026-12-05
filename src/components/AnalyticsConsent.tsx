import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { isOwnerDevice } from "../lib/device";
import { GTM_CONTAINER_ID, readConsent, recordPageView, shouldAskConsent, writeConsent, type AnalyticsConsent } from "../lib/google-analytics";

export function AnalyticsConsentBar() {
  const { pathname } = useLocation();
  const [consent, setConsent] = useState<AnalyticsConsent | null>(() => readConsent());
  const open = shouldAskConsent(GTM_CONTAINER_ID, consent, isOwnerDevice(), import.meta.env.DEV);

  if (!open) return null;

  const accept = () => {
    writeConsent("granted");
    setConsent("granted");
    recordPageView(pathname);
  };

  return (
    <aside className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-ground/95 px-6 py-4 backdrop-blur-md md:px-10" aria-label="Cookies">
      <div className="mx-auto flex max-w-page flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[40rem] text-[15px] leading-snug">
          This site uses cookies to understand which pages and buttons are used.{" "}
          <Link className="underline decoration-ink/30 underline-offset-4" to="/privacy">Privacy</Link>
        </p>
        <button type="button" className="min-h-11 shrink-0 rounded-md bg-ink px-4 text-[15px] text-ground" onClick={accept}>
          Accept
        </button>
      </div>
    </aside>
  );
}
