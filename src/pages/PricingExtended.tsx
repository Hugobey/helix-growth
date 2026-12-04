import { useMemo } from "react";
import { CAL } from "../content";
import { GlowingEffect } from "../components/aceternity/GlowingEffect";
import { HelixMark, StrandField } from "../components/Helix";
import { IdeaChapters } from "../components/pricing/IdeaChapters";
import { PointIcon } from "../components/PointIcon";
import { StartPaths } from "../components/pricing/StartPaths";
import { Reveal } from "../components/Reveal";
import { usePageMeta } from "../lib/meta";
import { pageUrl } from "../lib/site";

function book(note: string) {
  return `${CAL}?notes=${encodeURIComponent(note)}`;
}

const diagnoseHref = book("Which offer are you interested in? Diagnose ($350)");
const investigateHref = book("Which offer are you interested in? Investigate ($2,150)");
const transformHref = book("Which offer are you interested in? Transform ($6,750)");
const unsureHref = book("Which offer are you interested in? Not sure yet");

const pageLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Find the right way to grow your app.",
  url: pageUrl("/pricing"),
  description:
    "Diagnose ($350), Investigate ($2,150), and Transform ($6,750). Growth support for mobile apps. Your team implements. No guaranteed revenue.",
};

type Offer = {
  id: (typeof columns)[number];
  alias: string;
  name: string;
  kicker: string;
  price: string;
  recommended?: boolean;
  cta: string;
  href: string;
};

const offers: Offer[] = [
  {
    id: "diagnose",
    alias: "review",
    name: "Diagnose",
    kicker: "1–2 working days",
    price: "$350",
    cta: "Book a Diagnose Call",
    href: diagnoseHref,
  },
  {
    id: "investigate",
    alias: "sprint",
    name: "Investigate",
    kicker: "Recommended",
    price: "$2,150",
    recommended: true,
    cta: "Discuss Your Growth Sprint",
    href: investigateHref,
  },
  {
    id: "transform",
    alias: "advisory",
    name: "Transform",
    kicker: "30 days",
    price: "$6,750",
    cta: "Discuss Your Growth Audit",
    href: transformHref,
  },
];

const columns = ["diagnose", "investigate", "transform"] as const;

const offerRows: { label: string; diagnose: string; investigate: string; transform: string }[] = [
  {
    label: "What you buy",
    diagnose: "An external perspective on one part of your product to identify the most important growth opportunities.",
    investigate: "A focused investigation into one growth problem, connecting product behavior and data to uncover actionable product opportunities.",
    transform: "A comprehensive growth audit connecting your product's main growth levers to uncover opportunities and build a coherent growth strategy.",
  },
  {
    label: "Who designs",
    diagnose: "Helix Growth provides recommendations and lightweight design direction.",
    investigate: "Helix Growth develops structured product ideas, including lightweight Figma concepts.",
    transform: "Helix Growth develops structured product ideas and selected Figma concepts, alongside a prioritized growth roadmap.",
  },
  {
    label: "Who builds",
    diagnose: "Your team.",
    investigate: "Your team implements the proposed ideas.",
    transform: "Your team implements the proposed ideas.",
  },
  {
    label: "Scope",
    diagnose: "One growth lever: onboarding, monetization, pricing, or retention.",
    investigate: "One growth lever and its funnel, with analysis across four relevant data dimensions.",
    transform: "Three growth levers: onboarding and activation, monetization and pricing, and retention and engagement.",
  },
  // {
  //   label: "Cadence",
  //   diagnose: "One focused review.",
  //   investigate: "One focused engagement over 5–7 working days.",
  //   transform: "A comprehensive 30-day engagement.",
  // },
  {
    label: "A fit if…",
    diagnose: "You know something could be working better, and you want an experienced external perspective before a larger engagement.",
    investigate: "You have an established product, access to analytics, and a specific growth challenge you want to understand and address.",
    transform: "You want to understand your product's broader growth potential, identify the most important opportunities, and set a direction for the next 90 days.",
  },
  // {
  //   label: "Commitment",
  //   diagnose: "One-off engagement.",
  //   investigate: "One-off engagement.",
  //   transform: "One-off engagement.",
  // },
];

const comparison: { label: string; diagnose: string; investigate: string; transform: string }[] = [
  { label: "Growth levers", diagnose: "1", investigate: "1", transform: "3" },
  { label: "Product & UX review", diagnose: "Included", investigate: "Included", transform: "Included" },
  { label: "Data dimensions analyzed", diagnose: "0", investigate: "4", transform: "12" },
  { label: "Funnel and behavioral analysis", diagnose: "Not included", investigate: "1 funnel", transform: "3 funnels" },
  { label: "Growth opportunities identified", diagnose: "3", investigate: "3–5", transform: "5–10" },
  { label: "Product Idea Template", diagnose: "Not included", investigate: "Included", transform: "Included" },
  {
    label: "Figma concepts",
    diagnose: "Basic design direction",
    investigate: "Included in product ideas",
    transform: "Included in product ideas",
  },
  {
    label: "Prioritized growth roadmap",
    diagnose: "Not included",
    investigate: "Not included",
    transform: "90-day roadmap",
  },
  { label: "Personalized Loom walkthrough", diagnose: "Included", investigate: "Included", transform: "Included" },
  { label: "Expected timeframe", diagnose: "1–2 working days", investigate: "5–7 working days", transform: "30 days" },
];

const dimensions: { n: string; title: string; icon: string; line: string }[] = [
  {
    n: "01",
    title: "Funnel & Time",
    icon: "funnel",
    line: "Where the path thins, and how long people stay in the thin part.",
  },
  {
    n: "02",
    title: "Behavior & Engagement",
    icon: "eye",
    line: "What people who convert do, and what everyone else skips.",
  },
  {
    n: "03",
    title: "Monetization & Revenue",
    icon: "coin",
    line: "Who pays, what they pay, and which segment carries the revenue.",
  },
  {
    n: "04",
    title: "Segmentation & Context",
    icon: "compass",
    line: "The same path, split by country, platform, source, and cohort.",
  },
];

const choose = [
  {
    title: "Choose Diagnose if…",
    line: "You want an experienced external perspective and a few clear opportunities to improve one part of your product.",
  },
  {
    title: "Choose Investigate if…",
    line: "You have a specific growth problem and want to understand what's causing it before turning the findings into actionable product ideas.",
  },
  {
    title: "Choose Transform if…",
    line: "You want to understand the bigger picture, uncover opportunities across your product, and build a prioritized growth roadmap.",
  },
];

const nextSteps = [
  "We meet to hear about your problems and present our first findings.",
  "We send you the first invoice. Once paid, we start working.",
  "You access a dedicated hub we create for you.",
];

const needs = ["App access.", "Analytics access or data export.", "Experiment history.", "Business context and goals."];

const faq = [
  {
    q: "What's the difference between Diagnose, Investigate, and Transform?",
    a: "Diagnose is a short outside read of one part of the product. Investigate goes deeper on one growth problem. Transform reads the main growth levers together and adds a roadmap. Your team builds the changes in every case.",
  },
  {
    q: "How do I choose?",
    a: "Diagnose fits when you want a perspective before a larger engagement. Investigate fits when you already know the problem. Transform fits when you want the bigger picture. If you are unsure, book a call. You do not need to name the offer first, and a smaller engagement can lead into a larger one later.",
  },
  {
    q: "Do you build the product?",
    a: "No, unless that is agreed separately. Helix finds the opportunities and writes them up. Your team decides what to ship.",
  },
  {
    q: "What if our data is incomplete?",
    a: "We work with the product and the analytics you already have. Where the tracking cannot support a conclusion, we say so. We do not fill the gaps with invented numbers.",
  },
  {
    q: "Are results guaranteed?",
    a: "No. The work is a reasoned recommendation. It is not a promise that revenue will move.",
  },
];

function Included({ value }: { value: string }) {
  if (value === "Included") {
    return (
      <span className="inline-flex items-baseline gap-1.5">
        <span aria-hidden="true">✓</span>
        <span>Included</span>
      </span>
    );
  }
  if (value === "Not included") {
    return (
      <span className="inline-flex items-baseline gap-1.5 text-mute">
        <span aria-hidden="true">—</span>
        <span>Not included</span>
      </span>
    );
  }
  return <span>{value}</span>;
}

export function PricingExtended() {
  const jsonLd = useMemo(() => pageLd, []);
  usePageMeta(
    "App growth pricing — Helix Growth",
    "Diagnose ($350), Investigate ($2,150), and Transform ($6,750). Find the right growth engagement for your app. Your team implements. No guaranteed revenue.",
    pageUrl("/pricing"),
    jsonLd,
  );

  return (
    <main id="main">
      <header className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 overflow-hidden md:h-48" aria-hidden="true">
          <StrandField />
        </div>
        <div className="relative mx-auto max-w-page px-6 pb-4 pt-16 md:px-10 md:pt-20">
          <Reveal className="editorial-lead">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-tide">Pricing</p>
            <h1 className="mt-4 max-w-[14ch] font-display text-[clamp(2.8rem,5.6vw,4.8rem)] leading-[0.94]">
              Find the right way to grow your app.
            </h1>
            <p className="mt-6 max-w-[42rem] text-[1.12rem] leading-relaxed">
              Diagnose, Investigate, and Transform are three levels of scope. One reads a single part of the product. One works through a specific growth problem. One connects the main growth levers into a roadmap.
            </p>
          </Reveal>
        </div>
      </header>

      <section id="plans" className="scroll-mt-[118px]" aria-labelledby="plans-title">
        <div className="mx-auto max-w-page px-6 md:px-10">
          <h2 id="plans-title" className="sr-only">
            Diagnose, Investigate, and Transform
          </h2>
          <p className="price-swipe font-mono text-[11px] uppercase tracking-[0.14em] text-mute lg:hidden">Swipe to compare</p>
          <div className="price-scroll">
            <table className="price-table">
              <caption className="sr-only">Diagnose, Investigate, and Transform</caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Offer</span>
                  </th>
                  {offers.map((offer) => (
                    <th key={offer.id} scope="col" className={offer.recommended ? "is-pop" : undefined}>
                      <article id={offer.id} className={`price-offer relative scroll-mt-32 ${offer.recommended ? "is-pop" : ""}`}>
                        <span id={offer.alias} className="pointer-events-none absolute left-0 top-0 h-px w-px -translate-y-24" />
                        <p className="price-kicker">{offer.kicker}</p>
                        <h3 className="price-name">{offer.name}</h3>
                        <p className="price-amount">
                          <span className="price-figure">{offer.price}</span>
                          <span className="price-cadence">Once</span>
                        </p>
                        <p className="price-promise">{offerRows[0][offer.id]}</p>
                        <a className={`price-cta ${offer.recommended ? "is-solid" : ""}`} href={offer.href} target="_blank" rel="noopener noreferrer">
                          {offer.cta}
                        </a>
                      </article>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {offerRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {columns.map((key) => (
                      <td key={key} data-label={row.label} className={key === "investigate" ? "is-pop" : undefined}>
                        {row[key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-16 md:mt-20">
            <h2 className="max-w-[16ch] font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.96]">What is included.</h2>
            <p className="mt-5 max-w-[40rem] text-[1.05rem] leading-relaxed">
              The cards describe the engagement. This is the list of what you receive.
            </p>

            <div className="mt-8 hidden lg:block">
              <table className="include-table">
                <caption className="sr-only">What Diagnose, Investigate, and Transform include</caption>
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="sr-only">Feature</span>
                    </th>
                    <th scope="col">Diagnose</th>
                    <th scope="col" className="is-pop">
                      Investigate
                      <span className="sr-only">, recommended</span>
                    </th>
                    <th scope="col">Transform</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      {columns.map((key) => (
                        <td key={key} className={key === "investigate" ? "is-pop" : undefined}>
                          <Included value={row[key]} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 border-t border-ink/10 lg:hidden">
              {comparison.map((row) => (
                <div key={row.label} className="border-b border-ink/10 py-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-tide">{row.label}</p>
                  <dl className="mt-3 grid gap-2">
                    {offers.map((offer) => (
                      <div
                        key={offer.id}
                        className={`grid grid-cols-[7.25rem_minmax(0,1fr)] items-baseline gap-3 rounded-lg px-2 py-1.5 ${offer.recommended ? "bg-[#fff1eb]" : ""}`}
                      >
                        <dt className="text-[13px] text-mute">{offer.name}</dt>
                        <dd className="text-[15px] leading-snug">
                          <Included value={row[offer.id as (typeof columns)[number]]} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <p className="text-[16px] leading-snug">Not sure which offer is right for you?</p>
              <a className="inline-flex min-h-11 items-center rounded-md bg-accent px-5 py-3 text-[15px] text-ink hover:bg-accent-hover" href={unsureHref} target="_blank" rel="noopener noreferrer">
                Let's talk
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10" aria-labelledby="template-title">
        <div className="mx-auto max-w-page px-6 md:px-10">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-tide">Product Idea Template</p>
            <h2 id="template-title" className="mt-4 max-w-[16ch] font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.96]">
              From product insights to actionable ideas.
            </h2>
            <p className="mt-5 max-w-[40rem] text-[1.05rem] leading-relaxed">
              Finding an opportunity is only the first step. Each idea becomes a page your team can read, argue with, and decide on. This is the shape of that page, not the page itself.
            </p>
          </Reveal>
          <IdeaChapters />
          <p className="mt-8 max-w-[44rem] text-[15px] leading-relaxed text-mute">
            Investigate includes 3–5 of these pages. Transform includes 5–10. Diagnose names the opportunities and does not include the page. Your team builds the idea, unless that is agreed separately.
          </p>
        </div>
      </section>

      <section className="border-t border-ink/10" aria-labelledby="dimensions-title">
        <div className="mx-auto max-w-page px-6 md:px-10">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-tide">Data</p>
            <h2 id="dimensions-title" className="mt-4 max-w-[16ch] font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.96]">
              Four lenses on one growth problem.
            </h2>
            <p className="mt-5 max-w-[42rem] text-[1.05rem] leading-relaxed">
              These are not four fixed reports, and not a checklist of metrics. The analysis adapts to the growth lever, the business model, and the data you have.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {dimensions.map((item) => (
              <article key={item.title} className="relative h-full rounded-[1.25rem] border border-ink/10 p-2">
                <GlowingEffect disabled={false} spread={36} proximity={72} inactiveZone={0.15} borderWidth={2} movementDuration={1.4} />
                <div className="relative flex h-full flex-col rounded-[1rem] bg-white p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ground text-ink">
                    <PointIcon name={item.icon} className="h-6 w-6" />
                  </span>
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-tide">Lens {item.n}</p>
                  <h3 className="mt-2 font-display text-[1.7rem] leading-none">{item.title}</h3>
                  <p className="mt-3 max-w-[36ch] text-[15px] leading-relaxed text-mute">{item.line}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-[44rem] text-[15px] leading-relaxed text-mute">
            Investigate applies the four lenses to one lever. Transform applies them to each of three levers, which is up to 12 analytical workstreams. A metric your stack does not have is left out. It is not treated as a conclusion.
          </p>
        </div>
      </section>

      <section className="border-t border-ink/10" aria-labelledby="choose-title">
        <div className="mx-auto max-w-page px-6 md:px-10">
          <Reveal>
            <h2 id="choose-title" className="max-w-[14ch] font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.96]">
              Not sure where to start?
            </h2>
            <p className="mt-5 max-w-[42rem] text-[1.05rem] leading-relaxed">
              Every product is different. You don't need to know which growth lever is holding you back before we talk. We'll help you identify the right starting point based on your product, your challenges, and the data you have available.
            </p>
          </Reveal>
          <StartPaths items={choose} href={unsureHref} />
        </div>
      </section>

      <section className="border-t border-ink/10 bg-white" aria-labelledby="next-title">
        <div className="mx-auto max-w-page px-6 md:px-10">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-tide">The engagement</p>
            <h2 id="next-title" className="mt-4 max-w-[12ch] font-display text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.94]">
              What happens next?
            </h2>
          </Reveal>
          <ol className="mt-10 grid overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white md:grid-cols-3">
            {nextSteps.map((step, index) => (
              <li
                key={step}
                className="border-ink/10 px-6 py-8 md:px-8 md:py-10 [&:not(:last-child)]:border-b md:[&:not(:last-child)]:border-b-0 md:[&:not(:last-child)]:border-r"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-tide">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-5 font-display text-[clamp(1.45rem,2.1vw,1.9rem)] leading-[1.08]">{step}</p>
              </li>
            ))}
          </ol>
          <h3 className="mt-16 font-display text-[clamp(1.7rem,2.6vw,2.15rem)] leading-none">What we need from you</h3>
          <ul className="mt-6 max-w-[36rem] border-t border-ink/10">
            {needs.map((item) => (
              <li key={item} className="border-b border-ink/10 py-4 text-[1.05rem]">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className="scroll-mt-[118px] border-t border-ink/10">
        <div className="mx-auto max-w-page px-6 md:px-10">
          <h2 className="max-w-[12ch] font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.96]">Questions before you book.</h2>
          <div className="mt-10 max-w-[44rem] border-t border-ink/10">
            {faq.map((item) => (
              <details key={item.q} className="group border-b border-ink/10 py-4">
                <summary className="cursor-pointer list-none text-[1.05rem] leading-snug [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start justify-between gap-6">
                    {item.q}
                    <span className="mt-1 font-mono text-[12px] text-mute group-open:hidden" aria-hidden="true">
                      +
                    </span>
                    <span className="mt-1 hidden font-mono text-[12px] text-mute group-open:inline" aria-hidden="true">
                      –
                    </span>
                  </span>
                </summary>
                <div className="mt-3 max-w-[40rem] text-[15px] leading-relaxed text-mute">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="close" className="on-graphite wash-host-dark wash-shift relative overflow-hidden text-ground">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 overflow-hidden md:h-48" aria-hidden="true">
          <StrandField tone="dark" />
        </div>
        <div className="relative mx-auto max-w-page px-6 py-16 md:px-10 md:py-24">
          <HelixMark className="mb-8 w-full max-w-md text-ground/50" />
          <h2 className="max-w-[16ch] font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.94]">
            Ready to find your next growth opportunity?
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a className="inline-flex min-h-11 items-center rounded-md bg-accent px-5 py-3 text-[15px] text-ink hover:bg-accent-hover" href={investigateHref} target="_blank" rel="noopener noreferrer">
              Discuss Your Growth Sprint
            </a>
            <a className="text-[15px] text-ground underline decoration-white/30 underline-offset-4" href="#diagnose">
              Or the $350 Diagnose
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
