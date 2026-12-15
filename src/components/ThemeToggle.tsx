import { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { applyBlogTheme, isBlogPath, storeBlogTheme, type BlogTheme } from "../lib/blog-theme";

type ViewTransitionLike = { ready: Promise<void>; finished: Promise<void> };

function startWipe(update: () => void) {
  const doc = document as Document & { startViewTransition?: (callback: () => void) => ViewTransitionLike };
  if (typeof doc.startViewTransition !== "function") return null;
  return doc.startViewTransition(update);
}

export function ThemeToggle() {
  const { pathname } = useLocation();
  const blog = isBlogPath(pathname);
  const [theme, setTheme] = useState<BlogTheme>("dark");
  const buttonRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const applied = applyBlogTheme(pathname);
    if (applied) setTheme(applied);
  }, [pathname]);

  if (!blog) return null;

  const dark = theme === "dark";

  const toggle = () => {
    const next: BlogTheme = dark ? "light" : "dark";
    const button = buttonRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = () => {
      storeBlogTheme(next);
      applyBlogTheme(pathname, next);
      setTheme(next);
    };
    if (reduce || !button) {
      apply();
      return;
    }
    const root = document.documentElement;
    if (root.classList.contains("theme-wipe")) return;
    root.classList.add("theme-wipe");
    const box = button.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 12;
    const transition = startWipe(apply);
    if (!transition) {
      root.classList.remove("theme-wipe");
      apply();
      return;
    }
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 560, easing: "cubic-bezier(.32,.72,0,1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {});
    transition.finished.finally(() => root.classList.remove("theme-wipe"));
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      className="blog-theme ml-auto lg:ml-0"
      aria-pressed={dark}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
    >
      <span className="blog-theme-swap" aria-hidden="true">
        <svg className="moon" viewBox="0 0 24 24">
          <path d="M15.2 2.8a8.6 8.6 0 1 0 6 12.2A7.2 7.2 0 0 1 15.2 2.8Z" />
        </svg>
        <svg className="sun" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.4v2.2M12 19.4v2.2M2.4 12h2.2M19.4 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6" />
        </svg>
      </span>
    </button>
  );
}
