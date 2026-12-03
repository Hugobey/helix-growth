import { lazy, Suspense, useLayoutEffect, useState } from "react";
import { PricingSwitch } from "../components/PricingSwitch";
import { PRICING_KEY, PRICING_QUERY, readPricingEdition, type PricingEdition } from "../lib/pricing-edition";
import { PricingCurrent } from "./PricingCurrent";

const PricingExtended = import.meta.env.DEV
  ? lazy(() => import("./PricingExtended").then((module) => ({ default: module.PricingExtended })))
  : null;

function storedEdition(): PricingEdition {
  if (!import.meta.env.DEV || typeof window === "undefined") return "current";
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(PRICING_KEY);
  } catch {
    stored = null;
  }
  return readPricingEdition(stored, window.location.search);
}

export function Pricing() {
  const [edition, setEdition] = useState<PricingEdition>(storedEdition);
  const showExtended = import.meta.env.DEV && edition === "extended";

  useLayoutEffect(() => {
    if (!import.meta.env.DEV) return;
    try {
      localStorage.setItem(PRICING_KEY, edition);
    } catch {
      /* The page still switches for this view. */
    }
    const url = new URL(window.location.href);
    if (!url.searchParams.has(PRICING_QUERY)) return;
    url.searchParams.delete(PRICING_QUERY);
    window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
  }, [edition]);

  useLayoutEffect(() => {
    if (!import.meta.env.DEV) return;
    const root = document.documentElement;
    if (showExtended) root.dataset.pricing = "extended";
    else delete root.dataset.pricing;
    return () => {
      delete root.dataset.pricing;
    };
  }, [showExtended]);

  return (
    <>
      {import.meta.env.DEV ? <PricingSwitch edition={edition} onChange={setEdition} /> : null}
      {showExtended && PricingExtended ? (
        <Suspense fallback={<main id="main" className="min-h-[50vh]" />}>
          <PricingExtended />
        </Suspense>
      ) : (
        <PricingCurrent />
      )}
    </>
  );
}
