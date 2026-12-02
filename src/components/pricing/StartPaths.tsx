import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Path = { title: string; line: string };

const faces = ["left", "right", "top"] as const;

export function StartPaths({ items, href }: { items: Path[]; href: string }) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {items.map((item, index) => {
          const face = faces[index] ?? "top";
          const active = hovered === index;
          return (
            <article
              key={item.title}
              className="radius-card border border-ink/10 bg-white p-3"
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="grid h-44 place-items-center rounded-2xl bg-ground">
                <SheetMark face={face} active={active && !reduce} />
              </div>
              <div className="px-2 pb-3 pt-5">
                <h3 className="font-display text-[1.45rem] leading-none">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mute">{item.line}</p>
              </div>
            </article>
          );
        })}
      </div>
      <a className="mt-8 inline-flex min-h-11 items-center rounded-md bg-accent px-5 py-3 text-[15px] text-ink hover:bg-accent-hover" href={href} target="_blank" rel="noopener noreferrer">
        Let's find the right approach
      </a>
    </>
  );
}

function SheetMark({ face, active }: { face: (typeof faces)[number]; active: boolean }) {
  const spring = { type: "spring" as const, stiffness: 280, damping: 22 };
  const left = face === "left" && active ? { x: -12, y: 2 } : { x: 0, y: 0 };
  const right = face === "right" && active ? { x: 12, y: 2 } : { x: 0, y: 0 };
  const top = face === "top" && active ? { y: -12 } : { y: 0 };
  const hot = "fill-white stroke-accent";
  const cool = "fill-white stroke-ink/35";
  const edge = "fill-foam stroke-ink/25";
  const weight = active ? 2.2 : 1.3;

  return (
    <svg viewBox="0 0 220 150" className="h-32 w-44 overflow-visible" aria-hidden="true">
      <motion.polygon points="38,78 108,112 108,128 38,94" className={face === "left" && active ? "fill-accent/25 stroke-accent" : edge} strokeWidth={weight} animate={left} transition={spring} />
      <motion.polygon points="108,112 188,78 188,94 108,128" className={face === "right" && active ? "fill-accent/25 stroke-accent" : edge} strokeWidth={weight} animate={right} transition={spring} />
      <motion.g animate={top} transition={spring}>
        <polygon points="38,78 118,40 188,78 108,112" className={face === "top" && active ? hot : cool} strokeWidth={weight} />
        <path d="M58 78 H150 M58 88 H132 M58 98 H118" className={face === "top" && active ? "stroke-accent/70" : "stroke-ink/30"} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </motion.g>
    </svg>
  );
}
