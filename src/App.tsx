import { lazy, Suspense, useEffect, useLayoutEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnalyticsConsentBar } from "./components/AnalyticsConsent";
import { filterAnalyticsEvent, shouldRecordAnalytics } from "./lib/analytics";
import { bookingPath, isDirectClick } from "./lib/booking-modal";
import { openBookingModal, preloadBooking } from "./lib/cal-embed";
import { ctaFromLink, ctaRegion } from "./lib/cta";
import { isOwnerDevice } from "./lib/device";
import { recordCtaClick, recordPageView } from "./lib/google-analytics";
import { usePageMeta } from "./lib/meta";
import { EditorialWash } from "./components/EditorialWash";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Booked } from "./pages/Booked";
import { CaseArticle } from "./pages/CaseArticle";
import { Cases } from "./pages/Cases";
import { Home } from "./pages/Home";
import { LegalNotice } from "./pages/Legal";
import { Method } from "./pages/Method";
import { Prepare } from "./pages/Prepare";
import { Pricing } from "./pages/Pricing";
import { Sprint } from "./pages/Sprint";

const Blog = lazy(() => import("./pages/Blog").then((mod) => ({ default: mod.Blog })));
const BlogArticle = lazy(() => import("./pages/BlogArticle").then((mod) => ({ default: mod.BlogArticle })));

function RouteAnalytics() {
  const { pathname } = useLocation();
  if (!shouldRecordAnalytics(window.location.hostname, isOwnerDevice())) return null;
  return <Analytics route={pathname} path={pathname} beforeSend={filterAnalyticsEvent} />;
}

function GoogleAnalytics() {
  const { pathname } = useLocation();
  useEffect(() => {
    recordPageView(pathname);
  }, [pathname]);
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const cta = ctaFromLink(anchor.href, anchor.textContent ?? "", window.location.pathname, ctaRegion(anchor));
      if (!cta) return;
      if (anchor.href !== cta.url) anchor.href = cta.url;
      recordCtaClick(cta, window.location.pathname);
      if (!bookingPath(cta.url) || !isDirectClick(event)) return;
      event.preventDefault();
      void openBookingModal(cta.url).then((opened) => {
        if (!opened) window.open(cta.url, "_blank", "noopener,noreferrer");
      });
    };
    const warm = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (anchor instanceof HTMLAnchorElement) preloadBooking(anchor.href);
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("pointerover", warm, true);
    document.addEventListener("focusin", warm, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerover", warm, true);
      document.removeEventListener("focusin", warm, true);
    };
  }, []);
  return null;
}

function BlogSurface() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const blog = pathname === "/blog" || pathname.startsWith("/blog/");
    if (blog) document.documentElement.dataset.blog = "dark";
    else delete document.documentElement.dataset.blog;
  }, [pathname]);
  return null;
}

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const node = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (node) {
        requestAnimationFrame(() => node.scrollIntoView({ block: "start" }));
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Missing() {
  usePageMeta(
    "Page not found — Helix Growth",
    "This page is not on Helix Growth.",
    null,
    undefined,
    { robots: "noindex, follow" },
  );
  return (
    <main id="main" className="mx-auto max-w-page px-5 py-24 md:px-8">
      <h1 className="font-display text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] tracking-[-0.03em]">This page isn't here.</h1>
      <Link className="mt-6 inline-block underline underline-offset-4" to="/">Back to Helix Growth</Link>
    </main>
  );
}

export function App() {
  return (
    <>
      <EditorialWash />
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-ground"
        href="#main"
      >
        Skip to content
      </a>
      <Header />
      <BlogSurface />
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/case-studies" element={<Cases />} />
        <Route path="/case-studies/wizz" element={<Navigate to="/case-studies/dating-app" replace />} />
        <Route path="/case-studies/:slug" element={<CaseArticle />} />
        <Route path="/methodology" element={<Method />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/growth-sprint" element={<Sprint />} />
        <Route path="/preparing-for-a-growth-review" element={<Prepare />} />
        <Route path="/booked" element={<Booked />} />
        <Route path="/privacy" element={<LegalNotice />} />
        <Route path="/terms" element={<LegalNotice />} />
        <Route path="/legal" element={<LegalNotice />} />
        <Route path="/blog" element={<Suspense fallback={<main id="main" className="min-h-[50vh]" />}><Blog /></Suspense>} />
        <Route path="/blog/:slug" element={<Suspense fallback={<main id="main" className="min-h-[50vh]" />}><BlogArticle /></Suspense>} />
        <Route path="*" element={<Missing />} />
      </Routes>
      <Footer />
      <RouteAnalytics />
      <GoogleAnalytics />
      <AnalyticsConsentBar />
    </>
  );
}
