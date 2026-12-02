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
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-tide">Product idea</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">{chapter.n} / 05</p>
        </div>
        <div className="relative mt-6 min-h-0 flex-1 overflow-hidden">
          <Panel chapterId={chapter.id} reduce={Boolean(reduce)} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/90 to-transparent" aria-hidden="true" />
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

function Rule({ width, tone = "bg-ink/10" }: { width: string; tone?: string }) {
  return <div className={`h-2.5 rounded-full ${tone} ${width}`} />;
}

function Continued() {
  return (
    <div className="mt-6 space-y-3" aria-hidden="true">
      <Rule width="w-[88%]" />
      <Rule width="w-[71%]" />
      <Rule width="w-[80%]" />
      <Rule width="w-[44%]" tone="bg-foam" />
      <Rule width="w-[63%]" tone="bg-ink/5" />
    </div>
  );
}

const panels: Record<string, ReactNode> = {
  opening: (
    <div className="flex h-full flex-col">
      <p className="max-w-[16ch] font-display text-[clamp(1.8rem,3vw,2.5rem)] leading-[0.96]">Something in the path is costing you.</p>
      <p className="mt-4 max-w-[36ch] text-[15px] leading-relaxed text-mute">The change has a name. It sits under the reason, not in front of it.</p>
      <div className="mt-6 border-l-2 border-accent pl-4">
        <p className="font-display text-[1.35rem] leading-none">The change stays on the next line.</p>
      </div>
      <div className="mt-6 space-y-3" aria-hidden="true">
        <Rule width="w-[92%]" />
        <Rule width="w-[78%]" />
        <Rule width="w-[84%]" />
        <Rule width="w-[46%]" tone="bg-foam" />
      </div>
      <div className="mt-6 space-y-3" aria-hidden="true">
        <Rule width="w-[70%]" />
        <Rule width="w-[88%]" />
        <Rule width="w-[54%]" />
        <Rule width="w-[76%]" tone="bg-ink/5" />
      </div>
      <Continued />
    </div>
  ),
  proof: (
    <div className="flex h-full flex-col gap-4">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-tide">Nearby, then yours</p>
        <p className="mt-3 max-w-[36ch] text-[15px] leading-relaxed text-mute">Enough to react to. Not a file to develop from.</p>
        <div className="mt-3 grid grid-cols-3 gap-2" aria-hidden="true">
          {[
            "bg-graphite",
            "bg-tide",
            "bg-accent",
          ].map((tone) => (
            <div key={tone} className="rounded-2xl border border-ink/10 p-2">
              <div className={`h-10 rounded-xl ${tone}`} />
              <div className="mt-2 h-2 w-3/4 rounded-full bg-ink/10" />
              <div className="mt-1.5 h-2 w-1/2 rounded-full bg-foam" />
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-2xl border border-dashed border-ink/20 bg-ground p-3" aria-hidden="true">
        <div className="flex items-center justify-between">
          <div className="h-2.5 w-16 rounded-full bg-white" />
          <div className="h-6 w-14 rounded-full bg-accent/80" />
        </div>
        <div className="mt-3 grid grid-cols-[1.2fr_0.8fr] gap-2">
          <div className="h-24 rounded-xl border border-ink/10 bg-white" />
          <div className="space-y-2">
            <div className="h-8 rounded-xl bg-white" />
            <div className="h-14 rounded-xl bg-foam" />
          </div>
        </div>
        <div className="mt-2 h-10 rounded-xl bg-white/70" />
      </div>
      <Continued />
    </div>
  ),
  breaks: (
    <div>
      <p className="max-w-[16ch] font-display text-[clamp(1.7rem,3vw,2.2rem)] leading-[0.96]">The happy path is the easy part.</p>
      <ul className="mt-6 space-y-3 text-[15px]">
        <li className="border-l-2 border-accent pl-3">One case the idea did not expect</li>
        <li className="border-l-2 border-ink/20 pl-3 text-mute">Another, still on the page</li>
        <li className="border-l-2 border-ink/15 pl-3 text-ink/40">A third, named only far enough to argue</li>
        <li className="border-l-2 border-ink/10 pl-3 text-ink/25">And the one after that</li>
        <li className="border-l-2 border-ink/10 pl-3 text-ink/20">A case that depends on the first</li>
      </ul>
      <Continued />
    </div>
  ),
  signal: (
    <div>
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full border border-ink/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em]">event</span>
        <span className="rounded-full border border-ink/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em]">event</span>
        <span className="rounded-full bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">one number</span>
      </div>
      <svg className="mt-5 h-16 w-full" viewBox="0 0 320 70" aria-hidden="true">
        <path d="M4 54 C 48 54, 60 22, 108 24 S 176 52, 214 30 280 12 316 16" fill="none" stroke="#3E6D88" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="214" cy="30" r="4" fill="#FF4D1C" />
      </svg>
      <div className="mt-2 divide-y divide-ink/10 border-y border-ink/10" aria-hidden="true">
        {["w-2/3", "w-1/2", "w-3/4", "w-2/5"].map((width) => (
          <div key={width} className="flex items-center justify-between py-2.5">
            <div className={`h-2.5 rounded-full bg-ink/10 ${width}`} />
            <div className="h-2.5 w-10 rounded-full bg-foam" />
          </div>
        ))}
      </div>
      <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-mute">The names of those events stay inside the engagement.</p>
      <Continued />
    </div>
  ),
  wager: (
    <div>
      <p className="max-w-[14ch] font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[0.96]">If this is right, one part of the funnel moves.</p>
      <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-mute">Which part, and why that part, is the rest of the page.</p>
      <div className="mt-6 space-y-3" aria-hidden="true">
        <div className="h-3 w-[42%] rounded-full bg-ink/10" />
        <div className="h-3 w-[68%] rounded-full bg-accent" />
      </div>
      <div className="mt-6 space-y-3" aria-hidden="true">
        <Rule width="w-[90%]" />
        <Rule width="w-[74%]" />
        <Rule width="w-[82%]" />
        <Rule width="w-[48%]" tone="bg-foam" />
        <Rule width="w-[66%]" tone="bg-ink/5" />
      </div>
      <Continued />
    </div>
  ),
};
