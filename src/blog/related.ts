/** Two continuations. A longer list reads as the archive, not a recommendation. */
export const RELATED_LIMIT = 2;

/**
 * Each pair continues the essay the reader just finished, and the two
 * suggestions belong to the same question.
 */
const RELATED: Record<string, readonly string[]> = {
  "downloads-but-no-paying-users": ["paywall-exposure-vs-conversion-rate", "hard-paywall-vs-freemium"],
  "hard-paywall-vs-freemium": ["paywall-exposure-vs-conversion-rate", "good-paywall-conversion-rate"],
  "good-paywall-conversion-rate": ["paywall-exposure-vs-conversion-rate", "hard-paywall-vs-freemium"],
  "paywall-exposure-vs-conversion-rate": ["good-paywall-conversion-rate", "downloads-but-no-paying-users"],
  "how-long-should-app-onboarding-be": ["paywall-exposure-vs-conversion-rate", "downloads-but-no-paying-users"],
  "product-led-growth-mobile-apps": ["downloads-but-no-paying-users", "hard-paywall-vs-freemium"],
};

type RelatedPost = { slug: string; category: string; datePublished: string };

export function relatedPosts<T extends RelatedPost>(post: T, posts: T[], limit = RELATED_LIMIT) {
  const bySlug = new Map(posts.map((item) => [item.slug, item]));
  const chosen: T[] = [];
  const push = (slug: string) => {
    if (chosen.length >= limit || slug === post.slug || chosen.some((item) => item.slug === slug)) return;
    const item = bySlug.get(slug);
    if (item) chosen.push(item);
  };
  for (const slug of RELATED[post.slug] ?? []) push(slug);
  const rest = posts
    .filter((item) => item.slug !== post.slug)
    .sort((a, b) => {
      const same = Number(b.category === post.category) - Number(a.category === post.category);
      if (same !== 0) return same;
      return a.datePublished < b.datePublished ? 1 : -1;
    });
  for (const item of rest) push(item.slug);
  return chosen;
}
