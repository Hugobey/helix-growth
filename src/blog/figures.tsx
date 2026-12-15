import { useEffect, useState } from "react";
import growthModels from "./figures/product-led-growth-mobile-apps/growth-models.svg?raw";
import growthModelsMobile from "./figures/product-led-growth-mobile-apps/growth-models-mobile.svg?raw";
import twoApps from "./figures/product-led-growth-mobile-apps/two-apps.svg?raw";
import twoAppsMobile from "./figures/product-led-growth-mobile-apps/two-apps-mobile.svg?raw";
import growthLoop from "./figures/product-led-growth-mobile-apps/growth-loop.svg?raw";
import growthLoopMobile from "./figures/product-led-growth-mobile-apps/growth-loop-mobile.svg?raw";
import exposure from "./figures/paywall-exposure-vs-conversion-rate/exposure.svg?raw";
import exposureMobile from "./figures/paywall-exposure-vs-conversion-rate/exposure-mobile.svg?raw";
import usageCurve from "./figures/paywall-exposure-vs-conversion-rate/usage-curve.svg?raw";
import usageCurveMobile from "./figures/paywall-exposure-vs-conversion-rate/usage-curve-mobile.svg?raw";
import lengthVsRevenue from "./figures/how-long-should-app-onboarding-be/length-vs-revenue.svg?raw";
import lengthVsRevenueMobile from "./figures/how-long-should-app-onboarding-be/length-vs-revenue-mobile.svg?raw";
import screensByCategory from "./figures/how-long-should-app-onboarding-be/screens-by-category.svg?raw";
import screensByCategoryMobile from "./figures/how-long-should-app-onboarding-be/screens-by-category-mobile.svg?raw";
import exposureMath from "./figures/good-paywall-conversion-rate/exposure-math.svg?raw";
import exposureMathMobile from "./figures/good-paywall-conversion-rate/exposure-math-mobile.svg?raw";
import rpiByModel from "./figures/hard-paywall-vs-freemium/rpi-by-model.svg?raw";
import rpiByModelMobile from "./figures/hard-paywall-vs-freemium/rpi-by-model-mobile.svg?raw";
import diagnosticGrid from "./figures/downloads-but-no-paying-users/diagnostic-grid.svg?raw";
import diagnosticGridMobile from "./figures/downloads-but-no-paying-users/diagnostic-grid-mobile.svg?raw";
import billingFailures from "./figures/involuntary-churn-app-subscriptions/billing-failures.svg?raw";
import billingFailuresMobile from "./figures/involuntary-churn-app-subscriptions/billing-failures-mobile.svg?raw";
import recoveryLadder from "./figures/involuntary-churn-app-subscriptions/recovery-ladder.svg?raw";
import recoveryLadderMobile from "./figures/involuntary-churn-app-subscriptions/recovery-ladder-mobile.svg?raw";
import reportVsDecision from "./figures/app-growth-audit/report-vs-decision.svg?raw";
import reportVsDecisionMobile from "./figures/app-growth-audit/report-vs-decision-mobile.svg?raw";
import tensionCurve from "./figures/onboarding-aha-moment-examples/tension-curve.svg?raw";
import tensionCurveMobile from "./figures/onboarding-aha-moment-examples/tension-curve-mobile.svg?raw";
import fiveExamples from "./figures/onboarding-aha-moment-examples/five-examples.svg?raw";
import fiveExamplesMobile from "./figures/onboarding-aha-moment-examples/five-examples-mobile.svg?raw";

const figures: Record<string, { desktop: string; mobile: string; caption: string }> = {
  "growth-models": {
    desktop: growthModels,
    mobile: growthModelsMobile,
    caption: "Two ways to build a growing business.",
  },
  "two-apps": {
    desktop: twoApps,
    mobile: twoAppsMobile,
    caption: "Same acquisition, different foundation. Illustrative.",
  },
  "growth-loop": {
    desktop: growthLoop,
    mobile: growthLoopMobile,
    caption: "The loop: acquisition, activation, retention, referral.",
  },
  exposure: {
    desktop: exposure,
    mobile: exposureMobile,
    caption: "A conversion rate only measures the users who see the paywall.",
  },
  "usage-curve": {
    desktop: usageCurve,
    mobile: usageCurveMobile,
    caption: "Conversion by usage: where to ask. Illustrative, not real data.",
  },
  "length-vs-revenue": {
    desktop: lengthVsRevenue,
    mobile: lengthVsRevenueMobile,
    caption: "Short and long onboardings both reach high revenue. Source: Appllama, Nov 2026, estimates.",
  },
  "exposure-math": {
    desktop: exposureMath,
    mobile: exposureMathMobile,
    caption: "Illustrative numbers, not real data. App B has the better paywall and fewer customers.",
  },
  "rpi-by-model": {
    desktop: rpiByModel,
    mobile: rpiByModelMobile,
    caption: "Median revenue per install, by access model. Source: RevenueCat, State of Subscription Apps 2026.",
  },
  "diagnostic-grid": {
    desktop: diagnosticGrid,
    mobile: diagnosticGridMobile,
    caption: "Illustrative diagnostic grid. Real apps often have more than one problem, but one is usually the largest.",
  },
  "screens-by-category": {
    desktop: screensByCategory,
    mobile: screensByCategoryMobile,
    caption: "Average onboarding screens by category. Source: Mobbin.",
  },
  "billing-failures": {
    desktop: billingFailures,
    mobile: billingFailuresMobile,
    caption: "Share of cancellations that are involuntary billing errors. Source: RevenueCat, State of Subscription Apps 2026.",
  },
  "recovery-ladder": {
    desktop: recoveryLadder,
    mobile: recoveryLadderMobile,
    caption: "Share of failed Google Play payments recovered, by setup. Source: Google's published data, as summarized by RevenueCat.",
  },
  "report-vs-decision": {
    desktop: reportVsDecision,
    mobile: reportVsDecisionMobile,
    caption: "Illustrative. The same audit work, two ways to end it.",
  },
  "tension-curve": {
    desktop: tensionCurve,
    mobile: tensionCurveMobile,
    caption: "Illustrative, not real data. Tension builds with each step that brings the answer closer. The ask comes after the aha.",
  },
  "five-examples": {
    desktop: fiveExamples,
    mobile: fiveExamplesMobile,
    caption: "Five onboardings, five ways to build tension and release it. Sources are linked in each example.",
  },
};

function namespaceSvg(svg: string, suffix: string) {
  return svg
    .replace(/\bid="([^"]+)"/g, (_, id: string) => `id="${id}${suffix}"`)
    .replace(/url\(#([^)]+)\)/g, (_, id: string) => `url(#${id}${suffix})`)
    .replace(/\b(?:href|xlink:href)="#([^"]+)"/g, (match: string, id: string) => match.replace(`#${id}`, `#${id}${suffix}`));
}

export function Figure({ name }: { name: string }) {
  const figure = figures[name];
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 639px)");
    const apply = () => setNarrow(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);
  if (!figure) return null;
  return (
    <figure className="article-figure">
      <div className="article-figure-desktop" aria-hidden={narrow} dangerouslySetInnerHTML={{ __html: namespaceSvg(figure.desktop, "-d") }} />
      <div className="article-figure-mobile" aria-hidden={!narrow} dangerouslySetInnerHTML={{ __html: namespaceSvg(figure.mobile, "-m") }} />
      <figcaption>{figure.caption}</figcaption>
    </figure>
  );
}
