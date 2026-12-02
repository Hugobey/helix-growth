import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const chapters = [
  {
    id: "opening",
    n: "01",
    title: "The opening",
    line: "What is stuck, then the change. The reason is on the page. The build notes are not.",
  },
  {
    id: "proof",
    n: "02",
    title: "References and a first drawing",
    line: "A few products that already tried a cousin of the idea, beside a rough picture of yours.",
  },
  {
    id: "breaks",
    n: "03",
    title: "Where it breaks",
    line: "The cases a tidy idea does not survive. Named so it can be judged, not handed off as a spec.",
  },
  {
    id: "signal",
    n: "04",
    title: "What to watch",
    line: "The events that would prove the change, and the few numbers worth watching after it ships.",
  },
  {
    id: "wager",
    n: "05",
    title: "The wager",
    line: "What should move, and why. The page argues the bet. It does not promise a lift.",
  },
];

export function IdeaChapters() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [run, setRun] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const paused = Boolean(reduce) || hoverPaused || hidden;
  const chapter = chapters[active];

  useEffect(() => {
    const onHide = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => {
      setActive((index) => (index + 1) % chapters.length);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [active, paused, run]);

  const select = (index: number) => {
    setActive(index);
    setRun((value) => value + 1);
  };

  return (
    <div
      className="mt-10 grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
    >
      <div role="tablist" aria-label="Inside a product idea" className="grid gap-2">
        {chapters.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`idea-tab-${item.id}`}
              aria-selected={selected}
              aria-controls="idea-panel"
              onClick={() => select(index)}
              className={`relative overflow-hidden rounded-2xl border px-4 py-3 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent/50 ${
                selected ? "border-ink/15 bg-white shadow-[0_16px_40px_-28px_rgba(28,25,22,0.55)]" : "border-transparent bg-transparent hover:bg-white/70"
              }`}
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-tide">{item.n}</span>
              <span className="mt-1 block font-display text-[1.28rem] leading-none">{item.title}</span>
              <span className="mt-1.5 block text-[13.5px] leading-snug text-mute">{item.line}</span>
              {selected && !paused ? (
                <motion.span
                  key={`${item.id}-${run}`}
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 5, ease: "linear" }}
                />
              ) : null}
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id="idea-panel"
        aria-labelledby={`idea-tab-${chapter.id}`}
        className="flex h-full min-h-[26rem] w-full flex-col overflow-hidden rounded-[1.25rem] border border-ink/10 bg-white p-6 shadow-[0_28px_70px_-40px_rgba(28,25,22,0.55)] md:p-8"
      >
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-tide">Sample · Cove</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">{chapter.n} / 05</p>
        </div>
        <div className="relative mt-6 min-h-0 flex-1 overflow-hidden">
          <Panel chapterId={chapter.id} reduce={Boolean(reduce)} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

function Panel({ chapterId, reduce }: { chapterId: string; reduce: boolean }) {
  const body = panels[chapterId] ?? panels.opening;
  if (reduce) return <div className="h-full">{body}</div>;
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={chapterId}
        className="h-full"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {body}
      </motion.div>
    </AnimatePresence>
  );
}

const panels: Record<string, ReactNode> = {
  opening: (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-tide">Cove · budgeting for two · iOS</p>
      <p className="mt-3 max-w-[16ch] font-display text-[clamp(1.7rem,2.6vw,2.25rem)] leading-[0.96]">Trials start. The first shared week does not.</p>
      <p className="mt-4 text-[15px] leading-relaxed">
        11.4% of installs start a trial. 18% of those trials pay. The paywall promises a month of shared clarity. The trial lasts 3 days, and the first report both partners can see arrives on day 5.
      </p>
      <p className="mt-4 border-l-2 border-accent pl-4 text-[15px] leading-snug">Show one shared result before the account, and let the trial cover that week.</p>
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
        <Stat label="Installs" value="42,100 / month" />
        <Stat label="Trial start" value="11.4%" />
        <Stat label="Trial to paid" value="18%" />
        <Stat label="Revenue / install" value="$0.84" />
      </dl>
    </div>
  ),
  proof: (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-tide">Nearby, then Cove</p>
      <ul className="mt-4 space-y-3 text-[14px] leading-snug">
        <li><span className="font-medium">Hearth</span> <span className="text-mute">shows last month before it asks for a bank.</span></li>
        <li><span className="font-medium">North</span> <span className="text-mute">opens on a sample household, then invites the partner.</span></li>
        <li><span className="font-medium">Ply</span> <span className="text-mute">locks the chart until the annual plan.</span></li>
      </ul>
      <div className="mt-5 rounded-2xl border border-dashed border-ink/20 bg-ground p-3">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-tide">This week, together</p>
          <span className="rounded-full bg-accent px-3 py-1 text-[12px] text-ink">Start the week</span>
        </div>
        <p className="mt-3 font-display text-[1.7rem] leading-none">$640 left</p>
        <p className="mt-1 text-[13px] text-mute">of $2,400, before either partner connects a bank.</p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-[12px]">
          <p className="rounded-xl bg-white px-3 py-2">Alex · rent, groceries</p>
          <p className="rounded-xl bg-white px-3 py-2 text-mute">Sam · not invited yet</p>
        </div>
      </div>
    </div>
  ),
  breaks: (
    <div>
      <p className="max-w-[18ch] font-display text-[clamp(1.55rem,2.4vw,2rem)] leading-[0.96]">The tidy path is one partner, one bank, seven days.</p>
      <ul className="mt-5 space-y-3 text-[14.5px] leading-snug">
        <li className="border-l-2 border-accent pl-3">Sam never opens the invite. The shared number stays Alex’s alone.</li>
        <li className="border-l-2 border-ink/20 pl-3">The second bank fails. The sample week is the only thing they saw.</li>
        <li className="border-l-2 border-ink/15 pl-3">Annual is the default. The monthly price is a footnote.</li>
        <li className="border-l-2 border-ink/15 pl-3">Week-two refunds say “didn’t use it,” after the first report.</li>
        <li className="border-l-2 border-ink/10 pl-3 text-mute">UK direct debit takes 4 days. The 3-day trial has already ended.</li>
      </ul>
    </div>
  ),
  signal: (
    <div>
      <div className="flex flex-wrap gap-2">
        <Chip>trial_started</Chip>
        <Chip>shared_budget_seen</Chip>
        <Chip hot>trial_converted</Chip>
      </div>
      <p className="mt-4 text-[14px] leading-snug text-mute">Trial to paid, same cohort, 14 days later. Last eight weeks.</p>
      <svg className="mt-3 h-14 w-full" viewBox="0 0 320 56" aria-hidden="true">
        <path d="M4 40 C 40 40, 52 34, 88 32 S 150 22, 190 24 250 18 316 14" fill="none" stroke="#3E6D88" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="190" cy="24" r="4" fill="#FF4D1C" />
      </svg>
      <dl className="mt-2 divide-y divide-ink/10 border-y border-ink/10 text-[14px]">
        <Row label="shared_budget_seen" value="31% of trials" />
        <Row label="partner_joined" value="22% of trials" />
        <Row label="trial_converted" value="18% of trials" />
        <Row label="refund, week two" value="6.2% of new subs" />
      </dl>
    </div>
  ),
  wager: (
    <div>
      <p className="max-w-[16ch] font-display text-[clamp(1.7rem,2.6vw,2.25rem)] leading-[0.96]">If the first shared week fits inside the trial, trial-to-paid should move.</p>
      <p className="mt-4 text-[15px] leading-relaxed">18% of trials pay today. The bet is those same trials, with a week that both people can finish. Not more people starting.</p>
      <div className="mt-5 space-y-2">
        <Meter label="Now · 18% pay" width="w-[42%]" tone="bg-ink/15" />
        <Meter label="The bet · same trials, one full week" width="w-[64%]" tone="bg-accent" />
      </div>
      <p className="mt-5 text-[14px] leading-relaxed text-mute">A rise in trial start is not the win. Revenue per install is $0.84. That figure has to agree before the page calls it a result.</p>
    </div>
  ),
};

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-tide">{label}</dt>
      <dd className="mt-1 font-display text-[1.25rem] leading-none">{value}</dd>
    </div>
  );
}

function Chip({ children, hot = false }: { children: string; hot?: boolean }) {
  return (
    <span className={`rounded-full px-3 py-1 font-mono text-[11px] tracking-[0.08em] ${hot ? "bg-accent/10 text-accent" : "border border-ink/10"}`}>
      {children}
    </span>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2">
      <dt>{label}</dt>
      <dd className="text-mute">{value}</dd>
    </div>
  );
}

function Meter({ label, width, tone }: { label: string; width: string; tone: string }) {
  return (
    <div>
      <p className="text-[12px] text-mute">{label}</p>
      <div className={`mt-1 h-2.5 rounded-full ${tone} ${width}`} />
    </div>
  );
}
