import { useMemo, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { CAL } from "../content";
import { HelixMark, StrandField } from "../components/Helix";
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
  id: string;
  alias: string;
  name: string;
  price: string;
  recommended?: boolean;
  buy: string;
  cta: string;
  href: string;
  facts: { label: string; value: string }[];
};

const offers: Offer[] = [
  {
    id: "diagnose",
    alias: "review",
    name: "Diagnose",
    price: "$350",
    buy: "An external perspective on one part of your product to identify the most important growth opportunities.",
    cta: "Book a Diagnose Call",
    href: diagnoseHref,
    facts: [
      { label: "Who designs", value: "Helix Growth provides recommendations and lightweight design direction." },
      { label: "Who builds", value: "Your team." },
      { label: "Scope", value: "One growth lever: onboarding, monetization, pricing, or retention." },
      { label: "Cadence", value: "One focused review." },
      {
        label: "A fit if…",
        value: "You know something could be working better, and you want an experienced external perspective before a larger engagement.",
      },
      { label: "Commitment", value: "One-off engagement." },
    ],
  },
  {
    id: "investigate",
    alias: "sprint",
    name: "Investigate",
    price: "$2,150",
    recommended: true,
    buy: "A focused investigation into one growth problem, connecting product behavior and data to uncover actionable product opportunities.",
    cta: "Discuss Your Growth Sprint",
    href: investigateHref,
    facts: [
      { label: "Who designs", value: "Helix Growth develops structured product ideas, including lightweight Figma concepts." },
      { label: "Who builds", value: "Your team implements the proposed ideas." },
      { label: "Scope", value: "One growth lever and its funnel, with analysis across four relevant data dimensions." },
      { label: "Cadence", value: "One focused engagement over 5–7 working days." },
      {
        label: "A fit if…",
        value: "You have an established product, access to analytics, and a specific growth challenge you want to understand and address.",
      },
      { label: "Commitment", value: "One-off engagement." },
    ],
  },
  {
    id: "transform",
    alias: "advisory",
    name: "Transform",
    price: "$6,750",
    buy: "A comprehensive growth audit connecting your product's main growth levers to uncover opportunities and build a coherent growth strategy.",
    cta: "Discuss Your Growth Audit",
    href: transformHref,
    facts: [
      {
        label: "Who designs",
        value: "Helix Growth develops structured product ideas and selected Figma concepts, alongside a prioritized growth roadmap.",
      },
      { label: "Who builds", value: "Your team implements the proposed ideas." },
      {
        label: "Scope",
        value: "Three growth levers: onboarding and activation, monetization and pricing, and retention and engagement.",
      },
      { label: "Cadence", value: "A comprehensive 30-day engagement." },
      {
        label: "A fit if…",
        value: "You want to understand your product's broader growth potential, identify the most important opportunities, and set a direction for the next 90 days.",
      },
      { label: "Commitment", value: "One-off engagement." },
    ],
  },
];

const columns = ["diagnose", "investigate", "transform"] as const;

const comparison: { label: string; diagnose: string; investigate: string; transform: string }[] = [
  { label: "Price", diagnose: "$350", investigate: "$2,150", transform: "$6,750" },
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

const templateFields = [
  { n: "01", title: "Why", line: "The problem, observation, or opportunity, and why it matters." },
  { n: "02", title: "What", line: "A clear description of the proposed feature or product change." },
  { n: "03", title: "Benchmark", line: "Relevant examples from other apps, and what could be adapted." },
  { n: "04", title: "Figma", line: "A visual representation of the proposed experience." },
  { n: "05", title: "Edge cases", line: "Important scenarios, exceptions, and product logic." },
  { n: "06", title: "Tagging plan", line: "The analytics events needed to measure the change." },
  { n: "07", title: "Data points", line: "One to four metrics or data points to monitor." },
  { n: "08", title: "Expected impact", line: "The intended outcome, and the reasoning behind it." },
];

const exampleFields = [
  { title: "Why", line: "People meet the paywall before they have done the thing the product is for." },
  { title: "What", line: "Show the first paywall after that action, not before it." },
  { title: "Benchmark", line: "Two apps that wait for a first success. Adapt the trigger. Do not copy the screen." },
  { title: "Figma", line: "One lightweight frame of the new moment." },
  { title: "Edge cases", line: "People who already pay. People who skip the action." },
  { title: "Tagging plan", line: "paywall_viewed and paywall_converted, with the trigger name on each." },
  { title: "Data points", line: "Trial-to-paid. Time to the first paywall. Refunds." },
  { title: "Expected impact", line: "More people see the offer after they understand the product. This is a hypothesis." },
];

const dimensions = [
  {
    n: "01",
    title: "Funnel & Time",
    points: ["Conversion steps and drop-offs.", "Time to activation.", "Time between events.", "Cohort progression."],
  },
  {
    n: "02",
    title: "Behavior & Engagement",
    points: ["Feature adoption.", "Engagement patterns.", "User behavior.", "Converters and non-converters."],
  },
  {
    n: "03",
    title: "Monetization & Revenue",
    points: ["Trial-to-paid conversion.", "Revenue per user.", "ARPU and LTV.", "Revenue across segments."],
  },
  {
    n: "04",
    title: "Segmentation & Context",
    points: ["Country.", "Platform.", "Acquisition source.", "Cohorts and other segments that matter."],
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

const faqGroups: { title: string; items: { q: string; a: ReactNode }[] }[] = [
  {
    title: "Choosing an offer",
    items: [
      {
        q: "What's the difference between Diagnose, Investigate, and Transform?",
        a: "Diagnose is an outside read of one growth lever: three opportunities and lightweight design direction. Investigate spends 5–7 working days on one problem and documents 3–5 product ideas. Transform covers three levers over 30 days, documents 5–10 ideas, and adds a 90-day roadmap. Your team implements in every case.",
      },
      {
        q: "How do I know which offer is right for my app?",
        a: "Diagnose fits when you want a perspective before a larger engagement. Investigate fits when you already know the problem and can share analytics. Transform fits when you want the main levers read together. If you are unsure, book a call. You do not need to name the lever first.",
      },
      {
        q: "Can I start with Diagnose and move to Investigate later?",
        a: "Yes. Each offer stands on its own. A Diagnose can lead into Investigate or Transform. Neither step is required.",
      },
    ],
  },
  {
    title: "Scope and methodology",
    items: [
      {
        q: "What do you mean by a growth lever?",
        a: "A part of the product where growth is won or lost. The three we use are onboarding and activation, monetization and pricing, and retention and engagement. Diagnose and Investigate take one. Transform takes all three.",
      },
      {
        q: "What are the four data dimensions?",
        a: "Four lenses on a growth problem: funnel and time, behavior and engagement, monetization and revenue, and segmentation and context. They are not four fixed reports. Investigate applies them to one lever. Transform applies them across three levers, which is up to 12 workstreams. The metrics follow your model and the data you actually have.",
      },
      {
        q: "What is a Product Idea Template?",
        a: "A consistent write-up of one opportunity: why it matters, what to change, relevant examples, a lightweight Figma concept, edge cases, a tagging plan, the data points to watch, and the expected impact. Investigate includes 3–5. Transform includes 5–10. Diagnose names three opportunities and does not include the template.",
      },
      {
        q: "What does the benchmark include?",
        a: "Examples from other apps that relate to that specific idea, plus what could be adapted. A paywall idea might include two paywalls. The benchmark sits inside the Product Idea Template. It is not a separate competitive report. Investigate and Transform use the same approach. The difference is how many ideas are documented.",
      },
      {
        q: "How many product ideas will I receive?",
        a: "Diagnose identifies three growth opportunities, without the full template. Investigate documents 3–5 ideas. Transform documents 5–10. Design detail stays in proportion to the engagement and the opportunity. These are proposed product changes. Helix does not build, launch, or validate them as experiments.",
      },
    ],
  },
  {
    title: "Data and access",
    items: [
      {
        q: "Do I need analytics installed?",
        a: "Diagnose can start from the product itself. Investigate and Transform are built around product behavior and data, so they are much more useful when analytics already exist. If tracking is missing, we say which questions the data cannot answer.",
      },
      {
        q: "Which analytics tools do you work with?",
        a: (
          <>
            Amplitude, RevenueCat, PostHog, Mixpanel, Heap, and Contentsquare can all support a question. None of them is required. We use the stack you already trust.{" "}
            <Link className="text-ink underline decoration-ink/30 underline-offset-4" to="/methodology">
              The method page lists them.
            </Link>
          </>
        ),
      },
      {
        q: "What happens if my tracking is incomplete?",
        a: "We separate what can still be assessed from the product and the data that exists, and what cannot be reliably concluded. We do not fill the gaps with invented numbers. Installing a new analytics tool is not part of these offers.",
      },
      {
        q: "What data access do you need?",
        a: "A way into the product. Analytics access, or an export, when the offer includes data analysis. Monetization data when the question is revenue. Access is agreed before the work starts. An NDA is available.",
      },
    ],
  },
  {
    title: "Design and implementation",
    items: [
      {
        q: "Does the engagement include Figma designs?",
        a: "Diagnose includes lightweight design direction. Investigate and Transform include Figma concepts inside the product ideas. The level of detail stays proportionate to the engagement and the opportunity. These are not production-ready designs, and this is not a full product redesign.",
      },
      {
        q: "Do you implement the proposed ideas?",
        a: "No, unless that is agreed separately. Helix provides the analysis, the opportunities, the Product Idea Templates where they are included, the lightweight concepts, the edge cases, the tagging recommendations, and the roadmap on Transform. Your team handles development and implementation.",
      },
      {
        q: "What is included in the tagging plan?",
        a: "The analytics events needed to measure the proposed change. It is a recommendation inside each Product Idea Template. It is not instrumentation built inside your analytics tool.",
      },
      {
        q: "What happens after the engagement?",
        a: "You get the Loom walkthrough and the written work. Your team decides what to build. A later offer is optional. We do not stay on to ship the changes or to run them as experiments.",
      },
    ],
  },
  {
    title: "Logistics",
    items: [
      {
        q: "How long does each offer take?",
        a: "Diagnose takes 1–2 working days. Investigate takes 5–7 working days. Transform takes 30 days.",
      },
      {
        q: "What do you need from me to get started?",
        a: "The product, the question you already have, and access to the analytics that exist. For Investigate and Transform, a view of the relevant funnel. Invoices can be in USD, EUR, or GBP. An NDA is available on every engagement.",
      },
      {
        q: "Can we adapt the scope to my product?",
        a: "The published scope is the default. A different lever, or a different cut of the work, can be discussed on the call. A Diagnose does not quietly become a Transform.",
      },
      {
        q: "Are results guaranteed?",
        a: "No. A product idea is a proposed change and a reason to consider it. It is not a promise that revenue will move.",
      },
    ],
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

export function Pricing() {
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
          <div className="grid items-stretch gap-4 lg:grid-cols-3">
            {offers.map((offer) => (
              <article
                key={offer.id}
                id={offer.id}
                className={`price-offer relative scroll-mt-28 ${offer.recommended ? "is-pop" : ""}`}
              >
                <span id={offer.alias} className="pointer-events-none absolute left-0 top-0 h-px w-px -translate-y-24" />
                <div className="min-h-6">
                  {offer.recommended ? <p className="price-badge">Recommended</p> : null}
                </div>
                <h3 className="price-name">{offer.name}</h3>
                <p className="price-amount">
                  <span className="price-figure">{offer.price}</span>
                </p>
                <p className="price-promise">{offer.buy}</p>
                <dl className="price-facts">
                  {offer.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <a className={`price-cta ${offer.recommended ? "is-solid" : ""}`} href={offer.href} target="_blank" rel="noopener noreferrer">
                  {offer.cta}
                </a>
              </article>
            ))}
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
                        className={`grid grid-cols-[7.25rem_minmax(0,1fr)] items-baseline gap-3 rounded-lg px-2 py-1.5 ${offer.recommended ? "bg-[rgba(255,77,28,0.10)]" : ""}`}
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
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-tide">Product Idea Template</p>
              <h2 id="template-title" className="mt-4 max-w-[16ch] font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.96]">
                From product insights to actionable ideas.
              </h2>
              <p className="mt-5 max-w-[38rem] text-[1.05rem] leading-relaxed">
                Finding an opportunity is only the first step. We turn relevant insights into structured product ideas your team can understand, evaluate, and implement.
              </p>
              <ol className="mt-8 border-t border-ink/10">
                {templateFields.map((field) => (
                  <li key={field.n} className="grid grid-cols-[2.4rem_minmax(0,1fr)] gap-3 border-b border-ink/10 py-3">
                    <span className="pt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-tide">{field.n}</span>
                    <span>
                      <span className="block text-[16px] leading-snug">{field.title}</span>
                      <span className="mt-1 block text-[14px] leading-relaxed text-mute">{field.line}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>

            <article className="radius-card border border-ink/10 bg-white p-5 md:p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-tide">Format example</p>
              <h3 className="mt-3 font-display text-[1.8rem] leading-none">Delay the first paywall.</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-mute">
                A simplified idea, so the format is visible. Not a client engagement, and not a result.
              </p>
              <div className="mt-5 rounded-xl border border-ink/10 bg-surface p-3" aria-hidden="true">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-tide">Figma · one frame</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-lg border border-ink/10 bg-white p-3">
                    <div className="h-1.5 w-10 rounded-full bg-ink/15" />
                    <div className="mt-3 h-14 rounded-md bg-ink/5" />
                    <div className="mt-2 h-6 rounded-md bg-ink/80" />
                  </div>
                  <div className="rounded-lg border border-accent/40 bg-white p-3">
                    <div className="h-1.5 w-14 rounded-full bg-ink/15" />
                    <div className="mt-3 h-8 rounded-md bg-ink/5" />
                    <div className="mt-2 h-6 rounded-md bg-accent/20" />
                    <div className="mt-2 h-6 rounded-md bg-ink" />
                  </div>
                </div>
                <p className="mt-2 text-[12px] leading-snug text-mute">The offer waits until the first success.</p>
              </div>
              <dl className="mt-5 border-t border-ink/10">
                {exampleFields.map((field) => (
                  <div key={field.title} className="grid gap-1 border-b border-ink/10 py-3 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-tide">{field.title}</dt>
                    <dd className="text-[14px] leading-relaxed">{field.line}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
          <p className="mt-8 max-w-[44rem] text-[15px] leading-relaxed text-mute">
            Investigate documents 3–5 ideas in this format. Transform documents 5–10. Diagnose identifies three opportunities and does not include the template. The benchmark belongs to each idea. A paywall idea carries paywall examples. The approach is the same on both offers. Design detail stays in proportion to the engagement. Your team builds the idea, unless that is agreed separately.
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
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {dimensions.map((item) => (
              <article key={item.n} className="radius-card border border-ink/10 bg-white p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-tide">{item.n}</p>
                <h3 className="mt-3 font-display text-[1.45rem] leading-none">{item.title}</h3>
                <ul className="mt-4 space-y-1.5 text-[14px] leading-snug text-mute">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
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
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {choose.map((item) => (
              <article key={item.title} className="radius-card border border-ink/10 bg-white p-5 md:p-6">
                <h3 className="font-display text-[1.45rem] leading-none">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mute">{item.line}</p>
              </article>
            ))}
          </div>
          <a className="mt-8 inline-flex min-h-11 items-center rounded-md bg-accent px-5 py-3 text-[15px] text-ink hover:bg-accent-hover" href={unsureHref} target="_blank" rel="noopener noreferrer">
            Let's find the right approach
          </a>
        </div>
      </section>

      <section id="faq" className="scroll-mt-[118px] border-t border-ink/10">
        <div className="mx-auto max-w-page px-6 md:px-10">
          <h2 className="max-w-[12ch] font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.96]">Questions before you book.</h2>
          <div className="mt-10 max-w-[44rem]">
            {faqGroups.map((group) => (
              <div key={group.title} className="mt-10 first:mt-0">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-tide">{group.title}</h3>
                <div className="mt-3 border-t border-ink/10">
                  {group.items.map((item) => (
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
            ))}
          </div>
        </div>
      </section>

      <section className="on-graphite wash-host-dark wash-shift relative overflow-hidden text-ground">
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
