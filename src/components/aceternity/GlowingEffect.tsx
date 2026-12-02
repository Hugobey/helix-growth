import { memo, useCallback, useEffect, useRef, type CSSProperties } from "react";
import { animate } from "framer-motion";
import { useReducedMotion } from "framer-motion";

type GlowingEffectProps = {
  blur?: number;
  inactiveZone?: number;
  proximity?: number;
  spread?: number;
  variant?: "default" | "white";
  glow?: boolean;
  className?: string;
  disabled?: boolean;
  movementDuration?: number;
  borderWidth?: number;
};

function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

const GlowingEffect = memo(function GlowingEffect({
  blur = 0,
  inactiveZone = 0.7,
  proximity = 0,
  spread = 20,
  variant = "default",
  glow = false,
  className,
  movementDuration = 2,
  borderWidth = 1,
  disabled = true,
}: GlowingEffectProps) {
  const reduce = useReducedMotion();
  const quiet = disabled || Boolean(reduce);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastPosition = useRef({ x: 0, y: 0 });
  const animationFrameRef = useRef(0);
  const animationRef = useRef<{ stop: () => void } | null>(null);

  const handleMove = useCallback(
    (event?: PointerEvent | { x: number; y: number }) => {
      if (!containerRef.current) return;
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);

      animationFrameRef.current = requestAnimationFrame(() => {
        const element = containerRef.current;
        if (!element) return;

        const { left, top, width, height } = element.getBoundingClientRect();
        const mouseX = event && "x" in event ? event.x : lastPosition.current.x;
        const mouseY = event && "y" in event ? event.y : lastPosition.current.y;
        if (event && "x" in event) lastPosition.current = { x: mouseX, y: mouseY };

        const centerX = left + width * 0.5;
        const centerY = top + height * 0.5;
        const distance = Math.hypot(mouseX - centerX, mouseY - centerY);
        const inactiveRadius = 0.5 * Math.min(width, height) * inactiveZone;

        if (distance < inactiveRadius) {
          element.style.setProperty("--active", "0");
          return;
        }

        const isActive =
          mouseX > left - proximity &&
          mouseX < left + width + proximity &&
          mouseY > top - proximity &&
          mouseY < top + height + proximity;

        element.style.setProperty("--active", isActive ? "1" : "0");
        if (!isActive) return;

        const currentAngle = parseFloat(element.style.getPropertyValue("--start")) || 0;
        const targetAngle = (180 * Math.atan2(mouseY - centerY, mouseX - centerX)) / Math.PI + 90;
        const angleDiff = ((targetAngle - currentAngle + 180) % 360) - 180;
        const nextAngle = currentAngle + angleDiff;

        animationRef.current?.stop();
        animationRef.current = animate(currentAngle, nextAngle, {
          duration: movementDuration,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: (value) => {
            element.style.setProperty("--start", String(value));
          },
        });
      });
    },
    [inactiveZone, proximity, movementDuration],
  );

  useEffect(() => {
    if (quiet) return;
    const onScroll = () => handleMove();
    const onPointerMove = (event: PointerEvent) => handleMove(event);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.body.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      animationRef.current?.stop();
      window.removeEventListener("scroll", onScroll);
      document.body.removeEventListener("pointermove", onPointerMove);
    };
  }, [handleMove, quiet]);

  const gradient =
    variant === "white"
      ? "repeating-conic-gradient(from 236.84deg at 50% 50%, #1C1916, #1C1916 calc(25% / var(--repeating-conic-gradient-times)))"
      : `radial-gradient(circle, #FF4D1C 10%, #FF4D1C00 20%),
        radial-gradient(circle at 40% 40%, #E7A15A 5%, #E7A15A00 15%),
        radial-gradient(circle at 60% 60%, #3E6D88 10%, #3E6D8800 20%),
        radial-gradient(circle at 40% 60%, #1C1916 8%, #1C191600 18%),
        repeating-conic-gradient(
          from 236.84deg at 50% 50%,
          #FF4D1C 0%,
          #E7A15A calc(25% / var(--repeating-conic-gradient-times)),
          #3E6D88 calc(50% / var(--repeating-conic-gradient-times)),
          #1C1916 calc(75% / var(--repeating-conic-gradient-times)),
          #FF4D1C calc(100% / var(--repeating-conic-gradient-times))
        )`;

  return (
    <>
      <div
        className={cn(
          "pointer-events-none absolute -inset-px hidden rounded-[inherit] border border-ink/10 opacity-0 transition-opacity",
          glow && "opacity-100",
          quiet && "!block",
        )}
      />
      <div
        ref={containerRef}
        style={
          {
            "--blur": `${blur}px`,
            "--spread": spread,
            "--start": "0",
            "--active": "0",
            "--glowingeffect-border-width": `${borderWidth}px`,
            "--repeating-conic-gradient-times": "5",
            "--gradient": gradient,
          } as CSSProperties
        }
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[inherit] opacity-100 transition-opacity",
          glow && "opacity-100",
          blur > 0 && "blur-[var(--blur)]",
          className,
          quiet && "!hidden",
        )}
      >
        <div className="aceternity-glow rounded-[inherit]" />
      </div>
    </>
  );
});

export { GlowingEffect };
