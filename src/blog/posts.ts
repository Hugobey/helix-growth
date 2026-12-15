import goodRate from "./posts/good-paywall-conversion-rate.md?raw";
import hardVsFreemium from "./posts/hard-paywall-vs-freemium.md?raw";
import noPayers from "./posts/downloads-but-no-paying-users.md?raw";
import onboarding from "./posts/how-long-should-app-onboarding-be.md?raw";
import paywall from "./posts/paywall-exposure-vs-conversion-rate.md?raw";
import source from "./posts/product-led-growth-mobile-apps.md?raw";
import involuntaryChurn from "./posts/involuntary-churn-app-subscriptions.md?raw";
import ahaMoment from "./posts/onboarding-aha-moment-examples.md?raw";
import growthAudit from "./posts/app-growth-audit.md?raw";
import { parsePost, type Post } from "./parse";

const posts = [parsePost(onboarding), parsePost(source), parsePost(paywall), parsePost(goodRate), parsePost(hardVsFreemium), parsePost(noPayers), parsePost(involuntaryChurn), parsePost(ahaMoment), parsePost(growthAudit)].sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1));

export function allPosts(): Post[] {
  return posts;
}

export function postBySlug(slug: string | undefined): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
