/** Which pricing page is on screen. Remembered only in local development. */
export const PRICING_KEY = "helixgrowth.pricing";
export const PRICING_QUERY = "pricing";

export type PricingEdition = "current" | "extended";

export function parsePricingEdition(value: string | null): PricingEdition | null {
  if (value === "current" || value === "extended") return value;
  return null;
}

/** The address wins over a saved choice, so a link can open one pricing page. */
export function readPricingEdition(stored: string | null, search: string): PricingEdition {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  return parsePricingEdition(params.get(PRICING_QUERY)) ?? parsePricingEdition(stored) ?? "current";
}
