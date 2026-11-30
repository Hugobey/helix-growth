import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";
import pages from "../src/legal/pages.json" with { type: "json" };
import { SITE_ORIGIN, pageUrl } from "../src/lib/site.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

describe("public origin", () => {
  it("uses the host that answers", () => {
    assert.equal(SITE_ORIGIN, "https://www.helixgrowth.io");
    assert.equal(pageUrl("/"), "https://www.helixgrowth.io/");
    assert.equal(pageUrl("/pricing"), "https://www.helixgrowth.io/pricing");
    assert.equal(pageUrl("/pricing/"), "https://www.helixgrowth.io/pricing");
  });
});

describe("publication files", () => {
  it("marks this browser before analytics can send", () => {
    const html = readFileSync(join(root, "index.html"), "utf8");
    const scriptAt = html.indexOf("window.va(\"beforeSend\"");
    const moduleAt = html.indexOf('<script type="module"');
    assert.ok(scriptAt > 0);
    assert.ok(moduleAt > scriptAt);
    assert.match(html, /helixgrowth\.device/);
    assert.match(html, /localStorage\.getItem\(key\) === "owner"/);
    assert.match(html, /return null/);
    assert.match(html, /writeCookie\("owner", maxAge, "\.helixgrowth\.io", true\)/);
    assert.match(html, /rel="canonical" href="https:\/\/www\.helixgrowth\.io\/"/);
    assert.doesNotMatch(html, /https:\/\/helixgrowth\.io/);
    assert.match(html, /"@id": "https:\/\/www\.helixgrowth\.io\/#business"/);
    assert.match(html, /"makesOffer"/);
    assert.match(html, /https:\/\/www\.helixgrowth\.io\/pricing#review/);
    assert.match(html, /https:\/\/www\.helixgrowth\.io\/pricing#advisory/);
    assert.match(html, /https:\/\/www\.helixgrowth\.io\/growth-sprint/);
    assert.match(html, /apple-touch-icon\.png/);
  });

  it("serves a real 404 instead of the homepage", () => {
    const config = JSON.parse(readFileSync(join(root, "vercel.json"), "utf8"));
    assert.equal(config.cleanUrls, true);
    assert.equal(config.trailingSlash, false);
    assert.equal(config.rewrites, undefined);
    const app = readFileSync(join(root, "src/App.tsx"), "utf8");
    const missing = app.slice(app.indexOf("function Missing"), app.indexOf("export function App"));
    assert.match(missing, /noindex, follow/);
    assert.doesNotMatch(missing, /pageUrl\("\/"\)/);
    assert.match(missing, /null,/);
    const cases = readFileSync(join(root, "src/pages/CaseArticle.tsx"), "utf8");
    assert.match(cases, /study \? pageUrl\(`\/case-studies\/\$\{study\.slug\}`\) : null/);
    const blog = readFileSync(join(root, "src/pages/BlogArticle.tsx"), "utf8");
    assert.match(blog, /post \? `\$\{SITE_ORIGIN\}\/blog\/\$\{post\.slug\}` : null/);
    const prerender = readFileSync(join(root, "scripts/prerender-blog.mjs"), "utf8");
    assert.match(prerender, /dist\/404\.html/);
    assert.match(prerender, /noindex, follow/);
  });

  it("publishes privacy, terms, and a legal notice from known facts", () => {
    const paths = pages.map((page) => page.path);
    assert.deepEqual(paths, ["/privacy", "/terms", "/legal"]);
    const text = JSON.stringify(pages);
    assert.match(text, /Vercel Web Analytics/);
    assert.match(text, /hello@helixgrowth\.io/);
    assert.match(text, /\$350/);
    assert.match(text, /\$2,000/);
    assert.match(text, /Hugo Blanchart/);
    assert.match(text, /Vercel Inc\./);
    assert.doesNotMatch(text, /SIRET|TBD|hg-device|VAT/i);
  });
});
