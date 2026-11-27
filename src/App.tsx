import { lazy, Suspense, useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { filterAnalyticsEvent, shouldRecordAnalytics } from "./lib/analytics";
import { isOwnerDevice } from "./lib/device";
import { usePageMeta } from "./lib/meta";
import { pageUrl } from "./lib/site";
import { EditorialWash } from "./components/EditorialWash";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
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
    pageUrl("/"),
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
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/case-studies" element={<Cases />} />
        <Route path="/case-studies/:slug" element={<CaseArticle />} />
        <Route path="/methodology" element={<Method />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/growth-sprint" element={<Sprint />} />
        <Route path="/preparing-for-a-growth-review" element={<Prepare />} />
        <Route path="/privacy" element={<LegalNotice />} />
        <Route path="/terms" element={<LegalNotice />} />
        <Route path="/legal" element={<LegalNotice />} />
        <Route path="/blog" element={<Suspense fallback={<main id="main" className="min-h-[50vh]" />}><Blog /></Suspense>} />
        <Route path="/blog/:slug" element={<Suspense fallback={<main id="main" className="min-h-[50vh]" />}><BlogArticle /></Suspense>} />
        <Route path="*" element={<Missing />} />
      </Routes>
      <Footer />
      <RouteAnalytics />
    </>
  );
}
