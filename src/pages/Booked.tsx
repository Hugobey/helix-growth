import { useEffect } from "react";
import { Link } from "react-router-dom";
import { bookingFromSearch, publicBookingSearch } from "../lib/cta";
import { recordBooking } from "../lib/google-analytics";
import { usePageMeta } from "../lib/meta";
import { pageUrl } from "../lib/site";

const SEEN = "helixgrowth.booking";

export function Booked() {
  usePageMeta(
    "Call booked — Helix Growth",
    "Your call with Helix Growth is booked.",
    pageUrl("/booked"),
    undefined,
    { robots: "noindex, follow" },
  );

  useEffect(() => {
    const booking = bookingFromSearch(window.location.search);
    const next = publicBookingSearch(window.location.search);
    if (`${window.location.pathname}${window.location.search}` !== `${window.location.pathname}${next}`) {
      window.history.replaceState(window.history.state, "", `${window.location.pathname}${next}`);
    }
    if (!booking) return;
    try {
      if (sessionStorage.getItem(SEEN) === booking.uid) return;
      sessionStorage.setItem(SEEN, booking.uid);
    } catch {
      /* A second event on refresh is acceptable when storage is blocked. */
    }
    recordBooking(booking);
  }, []);

  return (
    <main id="main" className="mx-auto max-w-page px-6 py-24 md:px-10">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-tide">Helix Growth</p>
      <h1 className="mt-4 max-w-[16ch] font-display text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95]">Your call is booked.</h1>
      <p className="mt-6 max-w-[36rem] text-[1.05rem] leading-relaxed">
        The details are on their way by email. The link in that message is where a change is made.
      </p>
      <Link className="mt-8 inline-block underline decoration-ink/30 underline-offset-4" to="/">Back to Helix Growth</Link>
    </main>
  );
}
