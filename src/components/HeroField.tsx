import { useEffect, useRef } from "react";

type Dot = {
  angle: number;
  radius: number;
  lift: number;
  speed: number;
  phase: number;
  size: number;
  tone: 0 | 1 | 2;
  x: number;
  y: number;
  vx: number;
  vy: number;
};

const TONES = ["rgba(28, 25, 22, 0.82)", "rgba(62, 109, 136, 0.78)", "rgba(255, 77, 28, 0.95)"] as const;
const COUNT = 720;

function rand(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeDots() {
  const random = rand(12);
  const dots: Dot[] = [];
  for (let i = 0; i < COUNT; i++) {
    const dust = random() > 0.82;
    const radius = dust ? 0.08 + random() * 0.42 : 0.64 + (random() - 0.5) * 0.14;
    const angle = i * 2.39996323 + random() * 0.4;
    const tone: Dot["tone"] = random() > 0.93 ? 2 : random() > 0.62 ? 1 : 0;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * 0.9;
    dots.push({
      angle,
      radius,
      lift: random(),
      speed: 0.65 + random() * 0.7,
      phase: random() * Math.PI * 2,
      size: (tone === 2 ? 2.1 : 1.15) + random() * 1.15,
      tone,
      x,
      y,
      vx: 0,
      vy: 0,
    });
  }
  return dots;
}

export function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = makeDots();
    const pointer = { x: 0, y: 0, on: false };
    let alive = true;
    let visible = true;
    let frame = 0;
    let hover = 0;
    let hoverV = 0;
    let target = 0;
    let inside = false;
    let pressing = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const paint = (time: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w < 2 || h < 2) return;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const unit = Math.min(w, h) * 0.46;
      const glow = ctx.createRadialGradient(cx, cy - hover * unit * 0.12, unit * 0.08, cx, cy, unit * 1.15);
      glow.addColorStop(0, `rgba(255, 77, 28, ${0.14 + hover * 0.1})`);
      glow.addColorStop(0.42, "rgba(62, 109, 136, 0.07)");
      glow.addColorStop(1, "rgba(243, 238, 230, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, unit * 1.15, 0, Math.PI * 2);
      ctx.fill();

      if (!reduce) {
        hoverV += (target - hover) * 0.14;
        hoverV *= 0.72;
        hover += hoverV;
      }

      for (let tone = 0; tone < 3; tone++) {
        ctx.beginPath();
        for (const dot of dots) {
          if (dot.tone !== tone) continue;
          const spin = reduce ? 0 : time * (0.18 + hover * 0.55) * dot.speed;
          const ringX = Math.cos(dot.angle + spin) * dot.radius;
          const ringY = Math.sin(dot.angle + spin) * dot.radius * 0.9;
          const reach = Math.sqrt(dot.lift) * 0.58;
          const cloudX = Math.cos(dot.angle + dot.phase) * reach;
          const cloudY = -0.24 + Math.sin(dot.angle + dot.phase) * reach * 0.7;
          const wobble = reduce ? 0 : 1;
          let tx = ringX + (cloudX - ringX) * hover + Math.sin(time * dot.speed + dot.phase) * 0.02 * wobble;
          let ty = ringY + (cloudY - ringY) * hover + Math.cos(time * dot.speed * 0.8 + dot.phase) * 0.018 * wobble;

          if (pointer.on && !reduce) {
            const dx = dot.x - pointer.x;
            const dy = dot.y - pointer.y;
            const dist = Math.hypot(dx, dy) || 0.001;
            if (dist < 0.38) {
              const push = (1 - dist / 0.38) * 0.11;
              tx += (dx / dist) * push;
              ty += (dy / dist) * push;
            }
          }

          if (reduce) {
            dot.x = tx;
            dot.y = ty;
          } else {
            dot.vx += (tx - dot.x) * 0.12;
            dot.vy += (ty - dot.y) * 0.12;
            dot.vx *= 0.7;
            dot.vy *= 0.7;
            dot.x += dot.vx;
            dot.y += dot.vy;
          }

          const x = cx + dot.x * unit;
          const y = cy + dot.y * unit;
          ctx.moveTo(x + dot.size, y);
          ctx.arc(x, y, dot.size, 0, Math.PI * 2);
        }
        ctx.fillStyle = TONES[tone];
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      if (!alive) return;
      frame = 0;
      if (!visible || document.hidden) return;
      paint(now / 1000);
      if (!reduce) frame = requestAnimationFrame(loop);
    };

    const kick = () => {
      if (!frame && alive && visible && !document.hidden && !reduce) frame = requestAnimationFrame(loop);
    };

    const sync = () => {
      target = inside || pressing ? 1 : 0;
      pointer.on = inside || pressing;
      if (!pointer.on) {
        pointer.x = 0;
        pointer.y = 0;
      }
      if (reduce) paint(0);
    };

    const onPoint = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const unit = Math.min(rect.width, rect.height) * 0.46;
      pointer.x = (event.clientX - rect.left - rect.width / 2) / unit;
      pointer.y = (event.clientY - rect.top - rect.height / 2) / unit;
      pointer.on = true;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
      else if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });

    const onVis = () => {
      if (document.hidden && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else kick();
    };

    const onEnter = () => {
      inside = true;
      sync();
      kick();
    };
    const onLeave = () => {
      inside = false;
      pressing = false;
      sync();
    };
    const onDown = (event: PointerEvent) => {
      pressing = true;
      onPoint(event);
      sync();
      kick();
    };
    const onUp = () => {
      pressing = false;
      sync();
    };
    const onMove = (event: PointerEvent) => {
      if (reduce) return;
      onPoint(event);
    };

    resize();
    paint(0);
    kick();
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      paint(reduce ? 0 : performance.now() / 1000);
    });
    ro.observe(canvas);
    canvas.addEventListener("pointerenter", onEnter);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointermove", onMove);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      alive = false;
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointerenter", onEnter);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div className="hero-field min-w-0">
      <canvas ref={ref} className="block aspect-square w-full" aria-hidden="true" />
    </div>
  );
}
