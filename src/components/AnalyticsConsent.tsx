import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { isOwnerDevice } from "../lib/device";
import { measurementId, readConsent, shouldAskConsent, writeConsent, type AnalyticsConsent } from "../lib/google-analytics";

export function AnalyticsConsentBar() {
  const [consent, setConsent] = useState<AnalyticsConsent | null>(() => readConsent());
  const open = shouldAskConsent(measurementId(), consent, isOwnerDevice(), import.meta.env.DEV);

  useEffect(() => {
    if (!open) return;
    document.documentElement.dataset.consent = "open";
    return () => {
      delete document.documentElement.dataset.consent;
    };
  }, [open]);

  if (!open) return null;

  const choose = (value: AnalyticsConsent) => {
    writeConsent(value);
    setConsent(value);
  };

  return (
    <aside className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-ground/95 px-6 py-4 backdrop-blur-md md:px-10" aria-label="Analytics">
      <div className="mx-auto flex max-w-page flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[40rem] text-[15px] leading-snug">
          Google Analytics can record which booking buttons are used, and when a call is booked.{" "}
          <Link className="underline decoration-ink/30 underline-offset-4" to="/privacy">Privacy</Link>
        </p>
        <div className="flex shrink-0 items-center gap-3">
          <button type="button" className="min-h-11 rounded-md border border-ink/20 px-4 text-[15px]" onClick={() => choose("denied")}>
            Decline
          </button>
          <button type="button" className="min-h-11 rounded-md bg-ink px-4 text-[15px] text-ground" onClick={() => choose("granted")}>
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
