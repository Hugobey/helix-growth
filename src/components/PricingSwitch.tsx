import type { PricingEdition } from "../lib/pricing-edition";

const options: { id: PricingEdition; label: string }[] = [
  { id: "current", label: "Current" },
  { id: "extended", label: "Extended pricing" },
];

export function PricingSwitch({
  edition,
  onChange,
}: {
  edition: PricingEdition;
  onChange: (edition: PricingEdition) => void;
}) {
  return (
    <div className="pricing-switch" role="group" aria-label="Pricing version">
      <span className="pricing-switch-label">Pricing</span>
      {options.map((option) => (
        <button key={option.id} type="button" aria-pressed={edition === option.id} onClick={() => onChange(option.id)}>
          {option.label}
        </button>
      ))}
    </div>
  );
}
