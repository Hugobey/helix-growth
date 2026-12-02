import { useEffect, useId, useRef } from "react";

const REVENUE = { x: 458, y: 148 };
const PAYWALL = { x: 312, y: 292 };

const FLAT = "M 168 356 C 230 348, 276 326, 312 292";
const RISE = "M 312 292 C 360 246, 408 190, 458 148";

const USERS = [
  { x: 168, y: 236, r: 3.2 },
  { x: 196, y: 208, r: 2.4 },
  { x: 214, y: 258, r: 4.1 },
  { x: 152, y: 278, r: 2.6 },
  { x: 188, y: 312, r: 3.4 },
  { x: 230, y: 292, r: 2.2 },
  { x: 142, y: 318, r: 2.8 },
  { x: 248, y: 236, r: 3 },
  { x: 176, y: 348, r: 2.3 },
  { x: 210, y: 338, r: 3.6 },
  { x: 154, y: 248, r: 2.1 },
  { x: 256, y: 318, r: 2.5 },
];

const DUST = [
  { x: 206, y: 188, r: 1.7 },
  { x: 236, y: 214, r: 1.5 },
  { x: 128, y: 292, r: 1.6 },
  { x: 236, y: 348, r: 1.6 },
  { x: 268, y: 274, r: 1.8 },
  { x: 154, y: 356, r: 1.5 },
];

const FLIGHTS = [
  { from: 0, bow: 86, accent: false, dur: 4.6, delay: 0 },
  { from: 1, bow: 62, accent: true, dur: 3.8, delay: 0.5 },
  { from: 2, bow: 90, accent: false, dur: 5.2, delay: 0.15 },
  { from: 4, bow: 48, accent: true, dur: 4.1, delay: 1.05 },
  { from: 6, bow: 74, accent: false, dur: 4.8, delay: 1.45 },
  { from: 7, bow: 84, accent: true, dur: 5.5, delay: 0.35 },
  { from: 9, bow: 56, accent: false, dur: 3.6, delay: 1.2 },
  { from: 3, bow: 70, accent: false, dur: 4.4, delay: 0.8 },
];

function flightPath(from: { x: number; y: number }, bow: number) {
  const cx = (from.x + REVENUE.x) / 2;
  const cy = Math.min(from.y, REVENUE.y) - bow;
  return `M ${from.x} ${from.y} Q ${cx} ${cy} ${REVENUE.x} ${REVENUE.y}`;
}

const PATHS = FLIGHTS.map((flight) => flightPath(USERS[flight.from], flight.bow));

export function RevenueField() {
  const uid = useId().replace(/:/g, "");
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let onscreen = true;
    const sync = () => {
      node.dataset.paused = !onscreen || document.hidden ? "true" : "false";
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        onscreen = entry.isIntersecting;
        sync();
      },
      { threshold: 0.08 },
    );
    io.observe(node);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <figure
      ref={ref}
      className="revenue-field min-w-0"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        event.currentTarget.style.setProperty("--tilt-x", `${(x * 12).toFixed(2)}px`);
        event.currentTarget.style.setProperty("--tilt-y", `${(y * 10).toFixed(2)}px`);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty("--tilt-x", "0px");
        event.currentTarget.style.setProperty("--tilt-y", "0px");
      }}
    >
      <div className="relative">
      <svg viewBox="40 20 560 460" className="h-auto w-full" aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}-atm`} cx="62%" cy="40%" r="58%">
            <stop offset="0%" stopColor="#FF4D1C" stopOpacity="0.26" />
            <stop offset="46%" stopColor="#E8B5A4" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#3E6D88" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-limb`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3E6D88" stopOpacity="0.45" />
            <stop offset="48%" stopColor="#FF4D1C" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#3E6D88" stopOpacity="0.08" />
          </linearGradient>
          <clipPath id={`${uid}-disc`}>
            <circle cx="320" cy="250" r="198" />
          </clipPath>
        </defs>

        <circle cx="320" cy="250" r="198" fill={`url(#${uid}-atm)`} />
        <circle cx="320" cy="250" r="198" fill="none" stroke={`url(#${uid}-limb)`} strokeWidth="1.4" />

        <g clipPath={`url(#${uid}-disc)`}>
          <g className="flow-tilt">
            {[214, 292, 372].map((y) => (
              <line key={y} x1="130" y1={y} x2="520" y2={y} stroke="#1C1916" strokeOpacity="0.07" />
            ))}
            <path d={FLAT} fill="none" stroke="#3E6D88" strokeOpacity="0.16" strokeWidth="18" strokeLinecap="round" />
            <path d={RISE} fill="none" stroke="#FF4D1C" strokeOpacity="0.2" strokeWidth="26" strokeLinecap="round" />
            <line x1="150" y1="372" x2="500" y2="372" stroke="#1C1916" strokeOpacity="0.2" />

            {PATHS.map((d, index) => (
              <path
                key={d}
                d={d}
                fill="none"
                stroke={FLIGHTS[index].accent ? "#FF4D1C" : "#3E6D88"}
                strokeWidth={FLIGHTS[index].accent ? 2.1 : 1.45}
                strokeLinecap="round"
                className="flow-arc flow-move"
                style={{ ["--flow-dur" as string]: `${FLIGHTS[index].dur}s`, ["--flow-delay" as string]: `${FLIGHTS[index].delay}s` }}
                opacity={FLIGHTS[index].accent ? 0.95 : 0.62}
              />
            ))}

            <path className="chart-draw" pathLength="1" d={FLAT} fill="none" stroke="#1C1916" strokeWidth="2.2" strokeLinecap="round" />
            <path className="chart-draw chart-draw-late" pathLength="1" d={RISE} fill="none" stroke="#FF4D1C" strokeWidth="2.5" strokeLinecap="round" />

            {DUST.map((dot) => (
              <circle key={`${dot.x}-${dot.y}`} cx={dot.x} cy={dot.y} r={dot.r} fill="#3E6D88" opacity="0.45" />
            ))}
            {USERS.map((dot, index) => (
              <circle
                key={`${dot.x}-${dot.y}`}
                cx={dot.x}
                cy={dot.y}
                r={dot.r * 1.35}
                fill={index % 5 === 0 ? "#3E6D88" : "#1C1916"}
                className={index % 3 === 0 ? "flow-dot flow-move" : undefined}
                style={index % 3 === 0 ? { ["--flow-delay" as string]: `${index * 0.35}s` } : undefined}
              />
            ))}

            <circle cx={PAYWALL.x} cy={PAYWALL.y} r="10" fill="none" stroke="#3E6D88" strokeOpacity="0.45" />
            <circle cx={PAYWALL.x} cy={PAYWALL.y} r="4.5" fill="#3E6D88" />

            <circle cx={REVENUE.x} cy={REVENUE.y} r="48" fill="#FF4D1C" opacity="0.16" />
            {[0, 0.9, 1.8].map((delay) => (
              <circle
                key={delay}
                className="flow-ring flow-move"
                cx={REVENUE.x}
                cy={REVENUE.y}
                r="18"
                style={{ ["--flow-delay" as string]: `${delay}s` }}
              />
            ))}
            <circle cx={REVENUE.x} cy={REVENUE.y} r="18" fill="none" stroke="#FF4D1C" strokeOpacity="0.4" strokeWidth="1.2" />
            <circle cx={REVENUE.x} cy={REVENUE.y} r="11" fill="#FF4D1C" />
            <circle cx={REVENUE.x} cy={REVENUE.y} r="4" fill="#F6F4F0" />

            {PATHS.map((d, index) =>
              FLIGHTS[index].accent ? (
                <circle key={d} r="4.2" fill="#FF4D1C" className="flow-packet flow-move" style={{ offsetPath: `path('${d}')`, ["--flow-dur" as string]: `${FLIGHTS[index].dur}s`, ["--flow-delay" as string]: `${FLIGHTS[index].delay}s` }} />
              ) : null,
            )}

          </g>
        </g>
      </svg>
      <p className="pointer-events-none absolute font-mono text-[11px] uppercase tracking-[0.16em] text-mute" style={{ left: "14%", top: "30%" }} aria-hidden="true">
        Users
      </p>
      <p className="pointer-events-none absolute font-mono text-[11px] uppercase tracking-[0.16em] text-tide" style={{ left: "50%", top: "63%" }} aria-hidden="true">
        Paywall
      </p>
      <p className="pointer-events-none absolute font-mono text-[11px] uppercase tracking-[0.16em] text-accent" style={{ left: "58%", top: "9%" }} aria-hidden="true">
        Revenue
      </p>
      </div>
      <figcaption className="mt-3 max-w-[38ch] font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-mute">
        Users, the paywall, revenue. An illustrative path.
      </figcaption>
    </figure>
  );
}
