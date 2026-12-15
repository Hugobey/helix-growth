import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { blogCategories, blogHref, CATEGORY_PAGE_SIZE, categoryPage } from "../src/blog/catalog.ts";
import { parseBlogTheme } from "../src/lib/blog-theme.ts";
import { parsePost } from "../src/blog/parse.ts";
import { RELATED_LIMIT, relatedPosts } from "../src/blog/related.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const posts = readdirSync(join(root, "src/blog/posts"))
  .filter((name) => name.endsWith(".md"))
  .map((name) => parsePost(readFileSync(join(root, "src/blog/posts", name), "utf8")))
  .sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1));

describe("blog catalog", () => {
  it("orders categories by their newest essay", () => {
    const names = blogCategories(posts).map((category) => category.slug);
    assert.deepEqual(names, ["product-led-growth", "onboarding", "monetization", "paywall-optimization"]);
  });

  it("shows six essays before the next page", () => {
    const monetization = blogCategories(posts).find((category) => category.slug === "monetization");
    assert.ok(monetization);
    assert.equal(CATEGORY_PAGE_SIZE, 6);
    const first = categoryPage(monetization.posts, 1);
    assert.equal(first.pages, 1);
    assert.equal(first.posts.map((post) => post.slug).join(","), "involuntary-churn-app-subscriptions,downloads-but-no-paying-users,hard-paywall-vs-freemium");
    const paged = categoryPage(monetization.posts, 2, 1);
    assert.equal(paged.pages, 3);
    assert.equal(paged.posts[0].slug, "downloads-but-no-paying-users");
    assert.equal(categoryPage(monetization.posts, 9, 1).page, 3);
    assert.equal(categoryPage(monetization.posts, Number.NaN).page, 1);
  });

  it("keeps an unknown theme on dark", () => {
    assert.equal(parseBlogTheme(null), "dark");
    assert.equal(parseBlogTheme("dark"), "dark");
    assert.equal(parseBlogTheme("light"), "light");
    assert.equal(parseBlogTheme("sepia"), "dark");
  });

  it("recommends two essays that continue the one you finished", () => {
    const bySlug = (slug: string) => posts.find((post) => post.slug === slug);
    const downloads = bySlug("downloads-but-no-paying-users");
    const onboarding = bySlug("how-long-should-app-onboarding-be");
    const growth = bySlug("product-led-growth-mobile-apps");
    assert.ok(downloads && onboarding && growth);
    assert.equal(RELATED_LIMIT, 2);
    assert.deepEqual(
      relatedPosts(downloads, posts).map((post) => post.slug),
      ["paywall-exposure-vs-conversion-rate", "hard-paywall-vs-freemium"],
    );
    assert.deepEqual(
      relatedPosts(onboarding, posts).map((post) => post.slug),
      ["onboarding-aha-moment-examples", "paywall-exposure-vs-conversion-rate"],
    );
    const next = relatedPosts(growth, posts);
    assert.equal(next.length, 2);
    assert.equal(next.some((post) => post.slug === growth.slug), false);
    assert.equal(next.some((post) => post.slug === "how-long-should-app-onboarding-be"), false);
  });

  it("builds filter and page links", () => {
    assert.equal(blogHref(), "/blog");
    assert.equal(blogHref("onboarding"), "/blog?category=onboarding");
    assert.equal(blogHref("onboarding", 1), "/blog?category=onboarding");
    assert.equal(blogHref("monetization", 2), "/blog?category=monetization&page=2");
  });
});
