import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { lexer } from "marked";
import { relatedPosts } from "../src/blog/related.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const origin = "https://www.helixgrowth.io";
const logo = {
  "@type": "ImageObject",
  url: `${origin}/assets/apple-touch-icon.png`,
};

const captions = {
  "growth-models": "Two ways to build a growing business.",
  "two-apps": "Same acquisition, different foundation. Illustrative.",
  "growth-loop": "The loop: acquisition, activation, retention, referral.",
  exposure: "A conversion rate only measures the users who see the paywall.",
  "usage-curve": "Conversion by usage: where to ask. Illustrative, not real data.",
  "length-vs-revenue": "Short and long onboardings both reach high revenue. Source: Appllama, Nov 2026, estimates.",
  "screens-by-category": "Average onboarding screens by category. Source: Mobbin.",
  "exposure-math": "Illustrative numbers, not real data. App B has the better paywall and fewer customers.",
  "rpi-by-model": "Median revenue per install, by access model. Source: RevenueCat, State of Subscription Apps 2026.",
  "diagnostic-grid": "Illustrative diagnostic grid. Real apps often have more than one problem, but one is usually the largest.",
  "billing-failures": "Share of cancellations that are involuntary billing errors. Source: RevenueCat, State of Subscription Apps 2026.",
  "recovery-ladder": "Share of failed Google Play payments recovered, by setup. Source: Google's published data, as summarized by RevenueCat.",
  "report-vs-decision": "Illustrative. The same audit work, two ways to end it.",
  "tension-curve": "Illustrative, not real data. Tension builds with each step that brings the answer closer. The ask comes after the aha.",
  "five-examples": "Five onboardings, five ways to build tension and release it. Sources are linked in each example.",
};

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

function frontMatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error("Blog post is missing front matter.");
  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    const split = line.indexOf(":");
    if (split === -1) continue;
    const key = line.slice(0, split).trim();
    let value = line.slice(split + 1).trim();
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
    fields[key] = value;
  }
  return { fields, body: match[2] };
}

function blocksFromMarkdown(body) {
  const pattern = /<!--\s*(?:figure:\s*([a-z0-9-]+)|block:\s*([a-z0-9-]+)|\/block)\s*-->/g;
  const blocks = [];
  let mode = "markdown";
  let cursor = 0;
  for (const match of body.matchAll(pattern)) {
    pushChunk(blocks, mode, body.slice(cursor, match.index));
    if (match[1]) blocks.push({ type: "figure", name: match[1] });
    else if (match[2] === "takeaways" || match[2] === "faq") mode = match[2];
    else mode = "markdown";
    cursor = (match.index ?? 0) + match[0].length;
  }
  pushChunk(blocks, mode, body.slice(cursor));
  return blocks;
}

function pushChunk(blocks, mode, chunk) {
  if (!chunk.trim()) return;
  if (mode === "markdown") blocks.push({ type: "markdown", text: chunk });
  else blocks.push({ type: mode, text: chunk });
}

function loadPosts() {
  const dir = join(root, "src/blog/posts");
  return readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .map((name) => {
      const { fields, body } = frontMatter(readFileSync(join(dir, name), "utf8"));
      return { ...fields, blocks: blocksFromMarkdown(body) };
    })
    .sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1));
}

function loadSite() {
  const source = readFileSync(join(root, "src/content.ts"), "utf8");
  const cal = source.match(/export const CAL = "([^"]+)"/)?.[1];
  if (!cal) throw new Error("CAL is missing from src/content.ts.");
  const studies = new Map();
  const pattern = /slug: "(dating-app|prose|perifit)"[\s\S]*?name: "([^"]+)"[\s\S]*?headline: "([^"]+)"/g;
  for (const match of source.matchAll(pattern)) {
    studies.set(match[1], { slug: match[1], name: match[2], headline: match[3] });
  }
  for (const slug of ["prose", "perifit", "dating-app"]) {
    if (!studies.has(slug)) throw new Error(`Case study ${slug} is missing from src/content.ts.`);
  }
  return { cal, studies };
}

function isPullQuote(token) {
  const meaningful = (token.tokens ?? []).filter((item) => item.type !== "text" || item.text.trim() !== "");
  return meaningful.length === 1 && meaningful[0].type === "strong";
}

function inlineHtml(tokens, cal) {
  if (!tokens) return "";
  return tokens.map((token) => renderInline(token, cal)).join("");
}

function renderInline(token, cal) {
  const nested = token.tokens;
  if (token.type === "text" || token.type === "paragraph") return nested ? inlineHtml(nested, cal) : esc(token.text ?? "");
  if (token.type === "strong") return `<strong>${inlineHtml(nested, cal)}</strong>`;
  if (token.type === "em") return `<em>${inlineHtml(nested, cal)}</em>`;
  if (token.type === "br") return "<br />";
  if (token.type === "escape") return esc(token.text ?? "");
  if (token.type === "codespan") return `<code>${esc(token.text ?? "")}</code>`;
  if (token.type === "link") return linkHtml(token.href, token.text, inlineHtml(nested, cal), cal);
  return esc(token.text ?? "");
}

function linkHtml(href, label, inner, cal) {
  if (label === "Let's grow your app") {
    return `<a class="bg-accent" href="${esc(cal)}" target="_blank" rel="noopener noreferrer">${inner}</a>`;
  }
  if (href.startsWith("/")) return `<a href="${esc(href)}">${inner}</a>`;
  return `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${inner}</a>`;
}

function headingsIn(blocks) {
  const headings = [];
  const seen = new Map();
  for (const block of blocks) {
    if (block.type !== "markdown" && block.type !== "faq") continue;
    for (const token of lexer(block.text)) {
      if (token.type !== "heading" || token.depth !== 2) continue;
      const base = slugify(token.text);
      const count = seen.get(base) ?? 0;
      seen.set(base, count + 1);
      headings.push({ id: count === 0 ? base : `${base}-${count + 1}`, text: token.text });
    }
  }
  return headings;
}

function markdownHtml(text, ids, cal) {
  return lexer(text)
    .map((token) => {
      if (token.type === "space") return "";
      if (token.type === "paragraph") {
        if (isPullQuote(token)) return `<p class="article-pull">${inlineHtml(token.tokens, cal)}</p>`;
        const only = (token.tokens ?? []).filter((item) => item.type !== "text" || item.text.trim() !== "");
        const className = only.length === 1 && only[0].type === "link" && only[0].text === "Let's grow your app" ? ` class="article-cta"` : "";
        return `<p${className}>${inlineHtml(token.tokens, cal)}</p>`;
      }
      if (token.type === "heading") {
        if (token.depth === 3) return `<h3>${inlineHtml(token.tokens, cal)}</h3>`;
        return `<h2 id="${esc(slugify(token.text))}">${inlineHtml(token.tokens, cal)}</h2>`;
      }
      if (token.type === "list") {
        const items = token.items.map((item) => `<li>${inlineHtml(item.tokens, cal)}</li>`).join("");
        return `<ul class="article-list">${items}</ul>`;
      }
      if (token.type === "hr") return "<hr />";
      return "";
    })
    .join("");
}

function namespaceSvg(svg, suffix) {
  return svg
    .replace(/\bid="([^"]+)"/g, (_, id) => `id="${id}${suffix}"`)
    .replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${id}${suffix})`)
    .replace(/\b(?:href|xlink:href)="#([^"]+)"/g, (match, id) => match.replace(`#${id}`, `#${id}${suffix}`));
}

function figureHtml(slug, name) {
  const dir = join(root, "src/blog/figures", slug);
  const desktop = readFileSync(join(dir, `${name}.svg`), "utf8");
  const mobile = readFileSync(join(dir, `${name}-mobile.svg`), "utf8");
  const caption = captions[name] ?? "";
  return `<figure class="article-figure"><div class="article-figure-desktop">${namespaceSvg(desktop, "-d")}</div><div class="article-figure-mobile">${namespaceSvg(mobile, "-m")}</div><figcaption>${esc(caption)}</figcaption></figure>`;
}

function blocksHtml(post, ids, cal) {
  return post.blocks
    .map((block) => {
      if (block.type === "figure") return figureHtml(post.slug, block.name);
      if (block.type === "takeaways") {
        const tokens = lexer(block.text);
        const first = tokens.find((token) => token.type === "paragraph" && isPullQuote(token));
        const rest = first ? tokens.filter((token) => token !== first) : tokens;
        const title = first ? `<p class="article-takeaways-title">${inlineHtml(first.tokens, cal)}</p>` : "";
        return `<aside class="article-takeaways">${title}${rest.map((token) => markdownHtml(token.raw ?? "", ids, cal)).join("")}</aside>`;
      }
      if (block.type === "faq") return `<section class="article-faq">${markdownHtml(block.text, ids, cal)}</section>`;
      return markdownHtml(block.text, ids, cal);
    })
    .join("");
}

function titleHtml(title) {
  const split = title.indexOf(". ");
  if (split === -1) return esc(title);
  return `<span>${esc(title.slice(0, split + 1))} </span><span class="text-mute">${esc(title.slice(split + 2))}</span>`;
}

function tocHtml(headings, details) {
  const items = headings
    .map((heading, index) => {
      const current = index === 0 ? ` class="is-current" aria-current="location"` : "";
      return `<li><a href="#${esc(heading.id)}"${current}>${esc(heading.text)}</a></li>`;
    })
    .join("");
  const now = headings[0] ? `<span class="article-toc-now">${esc(headings[0].text)}</span>` : "";
  if (details) {
    return `<details class="article-toc-mobile"><summary><span class="article-toc-label">On this page</span>${now}</summary><ol>${items}</ol></details>`;
  }
  return `<nav class="article-toc" aria-label="On this page"><p class="article-toc-label">On this page</p><ol>${items}</ol></nav>`;
}

function relatedOrder(slug) {
  return ["paywall-exposure-vs-conversion-rate", "good-paywall-conversion-rate"].includes(slug) ? ["perifit", "prose", "dating-app"] : ["prose", "perifit", "dating-app"];
}

function relatedHtml(slug, studies) {
  const items = relatedOrder(slug)
    .map((item) => {
      const study = studies.get(item);
      return `<li><a href="/case-studies/${esc(study.slug)}">${esc(study.name)}<span class="text-mute">${esc(study.headline)}</span></a></li>`;
    })
    .join("");
  return `<section class="article-related" aria-labelledby="related-cases"><h2 id="related-cases">Related case studies</h2><ul class="article-list">${items}</ul></section>`;
}

function keepReadingHtml(post, posts) {
  const reading = relatedPosts(post, posts);
  if (reading.length === 0) return "";
  const cards = reading
    .map((next) => {
      const coverSmall = next.cover.replace(/\.webp$/, "-800.webp");
      return `<li><a href="/blog/${esc(next.slug)}"><img src="${esc(next.cover)}" srcset="${esc(coverSmall)} 800w, ${esc(next.cover)} 1600w" sizes="(min-width: 1024px) 34rem, (min-width: 800px) 22rem, calc(100vw - 3rem)" width="1600" height="900" alt="${esc(next.coverAlt)}" loading="lazy" /><p class="article-next-date"><time datetime="${esc(next.datePublished)}">${esc(formatDate(next.datePublished))}</time></p><p class="article-next-title">${esc(next.title)}</p><p class="article-next-excerpt">${esc(next.excerpt)}</p></a></li>`;
    })
    .join("");
  return `<section class="article-next" aria-labelledby="keep-reading"><h2 id="keep-reading">Related reading</h2><ul class="article-next-list">${cards}</ul></section>`;
}

function articleDocument(post, posts, studies, cal) {
  const headings = headingsIn(post.blocks);
  const ids = { next: 0, values: headings.map((heading) => heading.id) };
  const coverSmall = post.cover.replace(/\.webp$/, "-800.webp");
  return `<main id="main"><article><header><nav aria-label="Breadcrumb"><a href="/blog">Blog</a> · ${esc(post.category)}</nav><p>${esc(post.category)}</p><h1>${titleHtml(post.title)}</h1><p>${esc(post.excerpt)}</p><p><img src="/assets/hugo.jpg" alt="" width="44" height="44" /> ${esc(post.author)} <time datetime="${esc(post.datePublished)}">${esc(formatDate(post.datePublished))}</time> · ${esc(post.readingTime)}</p></header><img src="${esc(post.cover)}" srcset="${esc(coverSmall)} 800w, ${esc(post.cover)} 1600w" sizes="(min-width: 1280px) 1120px, calc(100vw - 3rem)" width="1600" height="900" alt="${esc(post.coverAlt)}" fetchpriority="high" /><div class="article-layout">${tocHtml(headings, false)}${tocHtml(headings, true)}<div id="article-body" class="article-body">${blocksHtml(post, ids, cal)}${relatedHtml(post.slug, studies)}</div></div>${keepReadingHtml(post, posts)}</article></main>`;
}

function blogCategories(posts) {
  const groups = new Map();
  for (const post of posts) {
    const list = groups.get(post.category);
    if (list) list.push(post);
    else groups.set(post.category, [post]);
  }
  return [...groups.entries()]
    .map(([name, items]) => ({
      name,
      slug: slugify(name),
      posts: items.sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1)),
    }))
    .sort((a, b) => (a.posts[0].datePublished < b.posts[0].datePublished ? 1 : -1));
}

function essayCard(post, featured) {
  const coverSmall = post.cover.replace(/\.webp$/, "-800.webp");
  const title = featured ? "h2" : "h3";
  const articleClass = featured ? "blog-feature" : "blog-card";
  const sizes = featured ? "(min-width: 900px) 640px, calc(100vw - 3rem)" : "(min-width: 800px) 360px, calc(100vw - 3rem)";
  const loading = featured ? `fetchpriority="high"` : `loading="lazy"`;
  return `<article class="${articleClass}"><a class="blog-card-link" href="/blog/${esc(post.slug)}"><img src="${esc(post.cover)}" srcset="${esc(coverSmall)} 800w, ${esc(post.cover)} 1600w" sizes="${sizes}" width="1600" height="900" alt="${esc(post.coverAlt)}" ${loading} /><div class="blog-card-copy"><p class="blog-kicker">${esc(featured ? "Latest" : post.category)}</p><${title} class="blog-title">${esc(post.title)}</${title}><p class="blog-excerpt">${esc(post.excerpt)}</p><p class="blog-meta"><time datetime="${esc(post.datePublished)}">${esc(formatDate(post.datePublished))}</time> · ${esc(post.readingTime)}</p><p class="blog-byline"><img src="/assets/hugo.jpg" alt="" width="28" height="28" />${esc(post.author)}</p><p class="blog-read">Read article</p></div></a></article>`;
}

function indexDocument(posts, blog) {
  const categories = blogCategories(posts);
  const latest = posts[0];
  const pills = [
    `<a class="blog-pill" href="/blog" aria-current="page">All</a>`,
    ...categories.map((category) => `<a class="blog-pill" href="/blog?category=${esc(category.slug)}">${esc(category.name)}</a>`),
  ].join("");
  const sections = categories
    .map((category) => {
      const withoutLatest = category.posts.filter((post) => post.slug !== latest?.slug);
      const preview = (withoutLatest.length > 0 ? withoutLatest : category.posts).slice(0, 6);
      const cards = preview.map((post) => `<li>${essayCard(post, false)}</li>`).join("");
      return `<section class="blog-section" aria-labelledby="blog-${esc(category.slug)}"><header class="blog-cat-head"><h2 id="blog-${esc(category.slug)}"><a href="/blog?category=${esc(category.slug)}">${esc(category.name)}</a></h2><a class="blog-see" href="/blog?category=${esc(category.slug)}">See all</a></header><ul class="blog-grid">${cards}</ul></section>`;
    })
    .join("");
  const feature = latest ? `<section aria-label="Latest article">${essayCard(latest, true)}</section>` : "";
  return `<main id="main"><header><p>Blog</p><h1>${esc(blog.h1)}</h1><p>${esc(blog.description)}</p></header><nav class="blog-pills" aria-label="Categories">${pills}</nav><div id="blog-catalog">${feature}${sections}</div></main>`;
}

function setMeta(html, attr, key, value) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`<meta\\s+${attr}="${escapedKey}"\\s+content="[^"]*"\\s*/?>`);
  const tag = `<meta ${attr}="${key}" content="${esc(value)}" />`;
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function applyHead(html, meta) {
  let next = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
  next = next.replace(/(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/, `$1${esc(meta.canonical)}$2`);
  next = setMeta(next, "name", "description", meta.description);
  next = setMeta(next, "name", "robots", meta.robots);
  for (const [key, value] of Object.entries(meta.properties)) next = setMeta(next, "property", key, value);
  for (const [key, value] of Object.entries(meta.names)) next = setMeta(next, "name", key, value);
  const ld = JSON.stringify(meta.jsonLd).replace(/</g, "\\u003c");
  if (!/<script type="application\/ld\+json">/.test(next)) throw new Error("Home JSON-LD block is missing.");
  next = next.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" data-page-ld="true">${ld}</script>`,
  );
  if (meta.blog) next = next.replace("<html lang=\"en\">", '<html lang="en" data-blog data-theme="dark">');
  if (meta.rss && !next.includes('rel="alternate"')) {
    next = next.replace(
      "</head>",
      `    <link rel="alternate" type="application/rss+xml" title="Helix Growth blog" href="${origin}/blog/rss.xml" />\n  </head>`,
    );
  }
  if (!next.includes('<div id="root"></div>')) throw new Error("Built index.html has no empty #root.");
  return next.replace('<div id="root"></div>', `<div id="root">${meta.body}</div>`);
}

function writeBoth(relativePath, contents) {
  for (const base of ["public", "dist"]) {
    const target = join(root, base, relativePath);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, contents);
  }
}

function sitemap(posts, legalPages) {
  const urls = [
    "/",
    "/case-studies",
    "/case-studies/dating-app",
    "/case-studies/prose",
    "/case-studies/perifit",
    "/pricing",
    "/methodology",
    "/growth-sprint",
    "/preparing-for-a-growth-review",
    "/blog",
  ];
  const body = [
    ...urls.map((path) => `  <url><loc>${origin}${path === "/" ? "/" : path}</loc></url>`),
    ...posts.map((post) => `  <url><loc>${origin}/blog/${post.slug}</loc><lastmod>${post.dateModified}</lastmod></url>`),
    ...legalPages.map((page) => `  <url><loc>${origin}${page.path}</loc><lastmod>${page.dateModified}</lastmod></url>`),
  ].join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  if (xml.includes("https://helixgrowth.io")) throw new Error("Sitemap still points at the apex.");
  return xml;
}

function rss(posts, blog) {
  const items = posts
    .map((post) => {
      const [year, month, day] = post.datePublished.split("-").map(Number);
      const pubDate = new Date(Date.UTC(year, month - 1, day)).toUTCString();
      const link = `${origin}/blog/${post.slug}`;
      return `    <item>\n      <title>${esc(post.title)}</title>\n      <link>${link}</link>\n      <guid>${link}</guid>\n      <pubDate>${pubDate}</pubDate>\n      <description>${esc(post.excerpt)}</description>\n    </item>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>Helix Growth blog</title>\n    <link>${origin}/blog</link>\n    <description>${esc(blog.description)}</description>\n${items}\n  </channel>\n</rss>\n`;
}

function assertPage(html, expectations) {
  for (const expected of expectations) {
    if (!html.includes(expected)) throw new Error(`Prerender is missing: ${expected}`);
  }
  const titles = html.match(/<title>/g) ?? [];
  if (titles.length !== 1) throw new Error("Prerender title is duplicated.");
  const images = html.match(/property="og:image"/g) ?? [];
  if (images.length !== 1) throw new Error("Prerender og:image is duplicated.");
  const ld = html.match(/application\/ld\+json/g) ?? [];
  if (ld.length !== 1) throw new Error("Prerender JSON-LD is duplicated.");
  if (html.includes("FAQPage")) throw new Error("Prerender must not add FAQPage structured data.");
  const h1 = html.match(/<h1[\s>]/g) ?? [];
  if (h1.length !== 1) throw new Error(`Expected one H1, found ${h1.length}.`);
}

function metaFromPage(file, expectedPath) {
  const source = readFileSync(join(root, file), "utf8");
  const meta = source.match(/usePageMeta\(\s*"([^"]+)",\s*"([^"]+)",\s*pageUrl\("([^"]+)"\)/);
  if (!meta) throw new Error(`No page meta in ${file}.`);
  if (meta[3] !== expectedPath) throw new Error(`${file} canonical is ${meta[3]}, expected ${expectedPath}.`);
  const heading = source.match(/<h1[^>]*>\s*([^<{]+?)\s*<\/h1>/);
  if (!heading) throw new Error(`No static h1 in ${file}.`);
  return {
    path: expectedPath,
    title: meta[1],
    description: meta[2],
    h1: heading[1].replace(/\s+/g, " ").trim(),
  };
}

function marketingPages() {
  return [
    ["src/pages/Cases.tsx", "/case-studies"],
    ["src/pages/PricingCurrent.tsx", "/pricing"],
    ["src/pages/Method.tsx", "/methodology"],
    ["src/pages/Sprint.tsx", "/growth-sprint"],
    ["src/pages/Prepare.tsx", "/preparing-for-a-growth-review"],
  ].map(([file, path]) => metaFromPage(file, path));
}

function quoted(block, key) {
  const match = block.match(new RegExp(`\\b${key}: "((?:\\\\.|[^"\\\\])*)"`));
  if (!match) throw new Error(`Case study is missing ${key}.`);
  return match[1].replace(/\\"/g, '"');
}

function quotedList(block, key) {
  const match = block.match(new RegExp(`\\b${key}: \\[([\\s\\S]*?)\\]`));
  if (!match) throw new Error(`Case study is missing ${key}.`);
  return [...match[1].matchAll(/"((?:\\.|[^"\\])*)"/g)].map((item) => item[1].replace(/\\"/g, '"'));
}

function caseStudiesFrom(source) {
  const start = source.indexOf("export const caseStudies");
  const end = source.indexOf("export const relatedCases");
  if (start === -1 || end === -1) throw new Error("caseStudies block is missing from src/content.ts.");
  const body = source.slice(start, end);
  const parts = body.split(/slug: "(dating-app|prose|perifit)"/);
  const studies = [];
  for (let index = 1; index < parts.length; index += 2) {
    const slug = parts[index];
    const block = parts[index + 1] ?? "";
    const imageSrc = block.match(/\bsrc: "([^"]+)"/)?.[1];
    const imageAlt = block.match(/\balt: "([^"]+)"/)?.[1];
    const essayMatch = block.match(/essay:\s*\{[\s\S]*?href:\s*"([^"]+)"[\s\S]*?title:\s*"((?:\\.|[^"\\])*)"/);
    studies.push({
      slug,
      name: quoted(block, "name"),
      category: quoted(block, "category"),
      headline: quoted(block, "headline"),
      intro: quoted(block, "intro"),
      challenge: quoted(block, "challenge"),
      investigation: quoted(block, "investigation"),
      solution: quoted(block, "solution"),
      figure: quoted(block, "figure"),
      figureLabel: quoted(block, "figureLabel"),
      moves: quotedList(block, "moves"),
      results: quotedList(block, "results"),
      image: imageSrc && imageAlt ? { src: imageSrc, alt: imageAlt } : null,
      title: quoted(block, "seoTitle"),
      description: quoted(block, "seoDescription"),
      essay: essayMatch ? { href: essayMatch[1], title: essayMatch[2].replace(/\\"/g, '"') } : null,
    });
  }
  return studies;
}

function caseBody(study) {
  const moves = study.moves.length ? `<ul>${study.moves.map((move) => `<li>${esc(move)}</li>`).join("")}</ul>` : "";
  const results = study.results.map((line) => `<p>${esc(line)}</p>`).join("");
  const essay = study.essay ? `<p><a href="${esc(study.essay.href)}">${esc(study.essay.title)}</a></p>` : "";
  const image = study.image ? `<img src="${esc(study.image.src)}" alt="${esc(study.image.alt)}" />` : "";
  return `<main id="main"><article><nav aria-label="Breadcrumb"><a href="/case-studies">Case studies</a> · ${esc(study.name)}</nav><p>${esc(study.name)} · ${esc(study.category)}</p><h1>${esc(study.headline)}</h1><p>${esc(study.intro)}</p>${image}<h2>The challenge</h2><p>${esc(study.challenge)}</p><h2>The investigation</h2><p>${esc(study.investigation)}</p><h2>The solution</h2><p>${esc(study.solution)}</p>${moves}<h2>The results</h2><p>${esc(study.figure)} ${esc(study.figureLabel)}</p>${results}${essay}<p><a href="/methodology">Read the method</a> <a href="/case-studies">All case studies</a></p></article></main>`;
}

function casePages() {
  const source = readFileSync(join(root, "src/content.ts"), "utf8");
  const pages = caseStudiesFrom(source).map((study) => {
    const canonical = `${origin}/case-studies/${study.slug}`;
    return {
      path: `/case-studies/${study.slug}`,
      title: study.title,
      description: study.description,
      h1: study.headline,
      expect: [study.challenge, study.solution, study.results[0], study.image?.alt, study.essay?.href, study.essay?.title].filter(Boolean),
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            headline: study.headline,
            description: study.description,
            url: canonical,
            mainEntityOfPage: canonical,
            image: study.image ? `${origin}${study.image.src}` : undefined,
            author: { "@type": "Person", name: "Hugo Blanchart" },
            publisher: { "@type": "Organization", name: "Helix Growth", url: `${origin}/`, logo },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Case studies", item: `${origin}/case-studies` },
              { "@type": "ListItem", position: 2, name: study.name, item: canonical },
            ],
          },
        ],
      },
      body: caseBody(study),
    };
  });
  if (pages.length !== 3) throw new Error(`Expected three case studies, found ${pages.length}.`);
  return pages;
}

function linkify(text) {
  const token = /(hello@helixgrowth\.io|\/privacy|\/terms|\/legal|https:\/\/www\.helixgrowth\.io|https:\/\/vercel\.com)/g;
  return esc(text)
    .split(token)
    .map((part) => {
      if (part === "hello@helixgrowth.io") return `<a href="mailto:hello@helixgrowth.io">${part}</a>`;
      if (part === "/privacy" || part === "/terms" || part === "/legal") return `<a href="${part}">${part}</a>`;
      if (part === "https://www.helixgrowth.io" || part === "https://vercel.com") return `<a href="${part}">${part}</a>`;
      return part;
    })
    .join("");
}

function legalPage(page) {
  const sections = page.sections
    .map((section) => `<section><h2>${esc(section.heading)}</h2>${section.paragraphs.map((paragraph) => `<p>${linkify(paragraph)}</p>`).join("")}</section>`)
    .join("");
  return {
    path: page.path,
    title: page.title,
    description: page.description,
    h1: page.h1,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page.h1,
      description: page.description,
      url: `${origin}${page.path}`,
      dateModified: page.dateModified,
      publisher: { "@type": "Organization", name: "Helix Growth", url: `${origin}/`, logo },
    },
    body: `<main id="main"><p>${esc(page.kicker)}</p><h1>${esc(page.h1)}</h1><p>Updated ${esc(page.updated)}</p><div class="article-body">${sections}</div></main>`,
  };
}

function writeStatic(page) {
  const canonical = `${origin}${page.path}`;
  const html = applyHead(shell, {
    title: page.title,
    description: page.description,
    canonical,
    robots: page.robots ?? "index,follow",
    properties: {
      "og:type": "website",
      "og:title": page.title,
      "og:description": page.description,
      "og:url": canonical,
      "og:image": `${origin}/assets/og.jpg`,
      "og:site_name": "Helix Growth",
    },
    names: {
      "twitter:card": "summary_large_image",
      "twitter:title": page.title,
      "twitter:description": page.description,
      "twitter:image": `${origin}/assets/og.jpg`,
    },
    jsonLd: page.jsonLd ?? {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page.h1,
      description: page.description,
      url: canonical,
      isPartOf: { "@type": "WebSite", name: "Helix Growth", url: `${origin}/` },
    },
    body: page.body ?? `<main id="main"><h1>${esc(page.h1)}</h1><p>${esc(page.description)}</p></main>`,
  });
  assertPage(html, [page.title, canonical, page.h1, ...(page.expect ?? [])]);
  if (html.includes("https://helixgrowth.io")) throw new Error(`Prerender for ${page.path} still points at the apex.`);
  const dir = join(root, "dist", page.path.replace(/^\//, ""));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
}

function requireText(source, text, label) {
  if (!source.includes(text)) throw new Error(`${label} no longer includes: ${text}`);
}

function assertNoApex(html, label) {
  if (/https:\/\/(?!www\.)helixgrowth\.io/.test(html)) throw new Error(`${label} still points at the apex.`);
}

function notFoundHtml(html) {
  let next = html.replace(/<title>[^<]*<\/title>/, "<title>Page not found — Helix Growth</title>");
  next = setMeta(next, "name", "description", "This page is not on Helix Growth.");
  next = setMeta(next, "name", "robots", "noindex, follow");
  next = setMeta(next, "property", "og:title", "Page not found — Helix Growth");
  next = setMeta(next, "property", "og:description", "This page is not on Helix Growth.");
  next = setMeta(next, "name", "twitter:title", "Page not found — Helix Growth");
  next = setMeta(next, "name", "twitter:description", "This page is not on Helix Growth.");
  next = next.replace(/\n\s*<link rel="canonical" href="[^"]*"\s*\/?>/, "");
  next = next.replace(/\n\s*<meta property="og:url" content="[^"]*"\s*\/?>/, "");
  next = next.replace(/\n\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
  const body = `<main id="main"><h1>This page isn't here.</h1><p>This page is not on Helix Growth.</p><p><a href="/">Back to Helix Growth</a></p></main>`;
  if (!next.includes('<div id="root"></div>')) throw new Error("Built index.html has no empty #root.");
  next = next.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  if (next.includes("ProfessionalService") || next.includes('rel="canonical"') || next.includes('property="og:url"')) {
    throw new Error("404 page still looks like the homepage.");
  }
  if (!next.includes("noindex, follow")) throw new Error("404 page is missing noindex.");
  if (!next.includes("Page not found — Helix Growth") || !next.includes("This page isn't here.")) {
    throw new Error("404 page is missing its title or heading.");
  }
  if ((next.match(/<title>/g) ?? []).length !== 1) throw new Error("404 title is duplicated.");
  if ((next.match(/<h1[\s>]/g) ?? []).length !== 1) throw new Error("404 page H1 count is wrong.");
  if ((next.match(/application\/ld\+json/g) ?? []).length !== 0) throw new Error("404 page still has JSON-LD.");
  assertNoApex(next, "404 page");
  return next;
}

function homeHtml(html) {
  const home = readFileSync(join(root, "src/pages/Home.tsx"), "utf8");
  const heading = home.match(/<h1[^>]*>\s*([^<]+?)\s*<span[^>]*>\s*([^<]+?)\s*<\/span>/);
  if (!heading) throw new Error("Home H1 is not the expected two-part heading.");
  const h1 = `${heading[1].replace(/\s+/g, " ").trim()} ${heading[2].replace(/\s+/g, " ").trim()}`;
  const eyebrow = "Mobile app growth agency";
  const intro = "We help ambitious founders to unlock growth opportunities.";
  requireText(home, eyebrow, "Home");
  requireText(home, intro, "Home");
  requireText(home, "Let's grow your app", "Home");
  requireText(home, "Some results.", "Home");
  const source = readFileSync(join(root, "src/content.ts"), "utf8");
  const cal = source.match(/export const CAL = "([^"]+)"/)?.[1];
  if (!cal) throw new Error("CAL is missing from src/content.ts.");
  const resultsStart = source.indexOf("export const results = [");
  const resultsEnd = source.indexOf("export const clients");
  if (resultsStart === -1 || resultsEnd === -1) throw new Error("Homepage results are missing from src/content.ts.");
  const results = [...source.slice(resultsStart, resultsEnd).matchAll(/id: "(dating-app|prose|perifit)"[\s\S]*?name: "([^"]+)"[\s\S]*?figure: "([^"]+)"[\s\S]*?label: "([^"]+)"[\s\S]*?body: "([^"]+)"/g)];
  if (results.length !== 3) throw new Error(`Expected three homepage results, found ${results.length}.`);
  const footer = readFileSync(join(root, "src/components/Footer.tsx"), "utf8");
  const links = [
    ["/case-studies", "Case studies"],
    ["/pricing", "Pricing"],
    ["/growth-sprint", "Growth Sprint"],
    ["/methodology", "Method"],
    ["/blog", "Blog"],
    ["/pricing#review", "Review · $350"],
    ["/pricing#advisory", "Advisory · let's discuss"],
    ["/preparing-for-a-growth-review", "Preparing for a growth review"],
  ];
  for (const [href, label] of links) {
    if (href.startsWith("/pricing#") || href === "/preparing-for-a-growth-review") {
      const route = href.split("#")[0];
      if (!readFileSync(join(root, "src/App.tsx"), "utf8").includes(`path="${route}"`)) {
        throw new Error(`Home extract links to a missing route: ${route}`);
      }
    }
    if (href !== "/preparing-for-a-growth-review" && !footer.includes(`to="${href}"`)) {
      throw new Error(`Home extract uses a link the footer does not publish: ${href}`);
    }
    if (href !== "/preparing-for-a-growth-review" && !footer.includes(label)) {
      throw new Error(`Home extract uses a label the footer does not publish: ${label}`);
    }
  }
  requireText(readFileSync(join(root, "src/pages/Prepare.tsx"), "utf8"), "Preparing your mobile app for a growth review.", "Prepare");
  const resultItems = results
    .map((item) => `<li><a href="/case-studies/${item[1]}">${esc(item[2])}</a>. ${esc(item[3])} ${esc(item[4])}. ${esc(item[5])}</li>`)
    .join("");
  const nav = links.map(([href, label]) => `<a href="${esc(href)}">${esc(label)}</a>`).join(" ");
  const body = `<main id="main"><p>${esc(eyebrow)}</p><h1>${esc(h1)}</h1><p>${esc(intro)}</p><p><a href="${esc(cal)}">Let's grow your app</a></p><h2>Some results.</h2><ul>${resultItems}</ul><nav aria-label="Pages">${nav}</nav></main>`;
  if (!html.includes('<div id="root"></div>')) throw new Error("Built index.html has no empty #root.");
  const next = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  if (!next.includes("ProfessionalService") || !next.includes("makesOffer") || !next.includes(`${origin}/assets/apple-touch-icon.png`)) {
    throw new Error("Homepage graph is missing the business, its offers, or its logo.");
  }
  const ld = next.match(/application\/ld\+json/g) ?? [];
  if (ld.length !== 1) throw new Error("Homepage JSON-LD is duplicated.");
  assertPage(next, [h1, intro, 'href="/case-studies/dating-app"', 'href="/case-studies/prose"', 'href="/case-studies/perifit"', `${origin}/`]);
  assertNoApex(next, "Homepage");
  return next;
}

const shell = readFileSync(join(root, "dist/index.html"), "utf8");
if (shell.includes("https://helixgrowth.io")) throw new Error("Built home still points at the apex.");
if (!shell.includes('window.va("beforeSend"')) throw new Error("Built home is missing the analytics opt-out.");
const seo = JSON.parse(readFileSync(join(root, "src/blog/seo.json"), "utf8"));
const posts = loadPosts();
const { cal, studies } = loadSite();
if (posts.length === 0) throw new Error("No blog posts to prerender.");

const indexLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: seo.blogIndex.title,
  headline: seo.blogIndex.h1,
  description: seo.blogIndex.description,
  url: seo.blogIndex.url,
  blogPost: posts.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    url: `${origin}/blog/${post.slug}`,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
  })),
};

const indexHtml = applyHead(shell, {
  title: seo.blogIndex.title,
  description: seo.blogIndex.description,
  canonical: seo.blogIndex.canonical,
  robots: "index,follow",
  properties: {
    "og:type": "website",
    "og:title": seo.blogIndex.title,
    "og:description": seo.blogIndex.description,
    "og:url": seo.blogIndex.canonical,
    "og:image": `${origin}${posts[0].ogImage}`,
    "og:site_name": "Helix Growth",
  },
  names: {
    "twitter:card": "summary_large_image",
    "twitter:title": seo.blogIndex.title,
    "twitter:description": seo.blogIndex.description,
    "twitter:image": `${origin}${posts[0].ogImage}`,
  },
  jsonLd: indexLd,
  body: indexDocument(posts, seo.blogIndex),
  rss: true,
  blog: true,
});

mkdirSync(join(root, "dist/blog"), { recursive: true });
writeFileSync(join(root, "dist/blog/index.html"), indexHtml);
assertPage(indexHtml, [seo.blogIndex.title, seo.blogIndex.canonical, seo.blogIndex.h1, "Read article", "See all", posts[0].title, 'data-theme="dark"']);

for (const post of posts) {
  const article = seo.articles?.[post.slug] ?? (seo.article.canonical.endsWith(`/blog/${post.slug}`) ? seo.article : null);
  if (!article) throw new Error(`seo.json has no article entry for ${post.slug}.`);
  const page = applyHead(shell, {
    title: article.title,
    description: article.description,
    canonical: article.canonical,
    robots: article.robots,
    properties: {
      "og:type": article.og.type,
      "og:title": article.og.title,
      "og:description": article.og.description,
      "og:url": article.og.url,
      "og:image": article.og.image,
      "og:image:width": String(article.og["image:width"]),
      "og:image:height": String(article.og["image:height"]),
      "og:image:alt": article.og["image:alt"],
      "og:site_name": article.og.site_name,
      "article:published_time": post.datePublished,
      "article:modified_time": post.dateModified,
      "article:author": post.author,
    },
    names: {
      "twitter:card": article.twitter.card,
      "twitter:title": article.twitter.title,
      "twitter:description": article.twitter.description,
      "twitter:image": article.twitter.image,
    },
    jsonLd: article.jsonLd,
    body: articleDocument(post, posts, studies, cal),
    rss: true,
    blog: true,
  });
  const dir = join(root, "dist/blog", post.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), page);
  const checks = {
    "product-led-growth-mobile-apps": [
      "Most founders are trying to solve a product problem with a marketing solution.",
      "Two ways to build a growing business.",
      "Same acquisition, different foundation. Illustrative.",
      "The loop: acquisition, activation, retention, referral.",
      "What is product-led growth for a mobile app?",
      'href="/methodology"',
      "Related reading",
    ],
    "paywall-exposure-vs-conversion-rate": [
      "A conversion rate only measures the users who see the paywall.",
      "Conversion by usage: where to ask. Illustrative, not real data.",
      "What is paywall exposure?",
      "Related reading",
    ],
    "how-long-should-app-onboarding-be": [
      "Short and long onboardings both reach high revenue. Source: Appllama, Nov 2026, estimates.",
      "Average onboarding screens by category. Source: Mobbin.",
      "What the data says about onboarding length",
      "How to decide: short or long?",
      'href="/blog/paywall-exposure-vs-conversion-rate"',
      "Related reading",
      "Stop counting onboarding screens.",
    ],
    "good-paywall-conversion-rate": [
      "Revenue per install: the number to watch instead",
      "Illustrative numbers, not real data. App B has the better paywall and fewer customers.",
      "What is revenue per install?",
      'href="/blog/hard-paywall-vs-freemium"',
      'href="/blog/downloads-but-no-paying-users"',
      "Related reading",
    ],
    "hard-paywall-vs-freemium": [
      "Median revenue per install, by access model. Source: RevenueCat, State of Subscription Apps 2026.",
      "Is a hard paywall better than freemium?",
      'href="/blog/good-paywall-conversion-rate"',
      'href="/growth-sprint"',
      "Related reading",
    ],
    "downloads-but-no-paying-users": [
      "Illustrative diagnostic grid. Real apps often have more than one problem, but one is usually the largest.",
      "Hypothesis 3: the trigger is wrong",
      "Why do I have downloads but no paying users?",
      'href="/blog/hard-paywall-vs-freemium"',
      'href="/growth-sprint"',
      "Related reading",
    ],
    "involuntary-churn-app-subscriptions": [
      "Share of cancellations that are involuntary billing errors. Source: RevenueCat, State of Subscription Apps 2026.",
      "Share of failed Google Play payments recovered, by setup. Source: Google's published data, as summarized by RevenueCat.",
      "Step 2: the one-hour fix on Google Play",
      "What is involuntary churn?",
      'href="/blog/app-growth-audit"',
      'href="/growth-sprint"',
      "Related reading",
    ],
    "app-growth-audit": [
      "Illustrative. The same audit work, two ways to end it.",
      "A finding is not a decision",
      "What is an app growth audit?",
      'href="/blog/involuntary-churn-app-subscriptions"',
      'href="/growth-sprint"',
      'href="/pricing"',
      "Related reading",
    ],
    "onboarding-aha-moment-examples": [
      "Illustrative, not real data. Tension builds with each step that brings the answer closer. The ask comes after the aha.",
      "Five onboardings, five ways to build tension and release it. Sources are linked in each example.",
      "Example 5: Finch makes sure nobody misses the aha",
      "What is an aha moment in app onboarding?",
      'href="/blog/how-long-should-app-onboarding-be"',
      'href="/blog/app-growth-audit"',
      "Related reading",
    ],
  };
  const specific = checks[post.slug];
  if (!specific) throw new Error(`No prerender checks for ${post.slug}.`);
  assertPage(page, [
    article.title,
    article.canonical,
    article.og.image,
    "BlogPosting",
    ...specific,
    "Related case studies",
    'href="/case-studies/prose"',
    'href="/case-studies/perifit"',
    'href="/case-studies/dating-app"',
    `href="${cal}"`,
    post.coverAlt,
    ...relatedPosts(post, posts).map((item) => `href="/blog/${item.slug}"`),
  ]);
  assertNoApex(page, post.slug);
  if (!article.canonical.startsWith(`${origin}/blog/${post.slug}`)) {
    throw new Error(`${post.slug} canonical is not on www.`);
  }
  if (article.jsonLd["@graph"]?.some((node) => node["@type"] === "FAQPage")) {
    throw new Error(`${post.slug} JSON-LD includes FAQPage.`);
  }
}

const legalPages = JSON.parse(readFileSync(join(root, "src/legal/pages.json"), "utf8"));
for (const page of [...marketingPages(), ...casePages(), ...legalPages.map(legalPage)]) writeStatic(page);
writeStatic({
  path: "/booked",
  title: "Call booked — Helix Growth",
  description: "Your call with Helix Growth is booked.",
  h1: "Your call is booked.",
  robots: "noindex, follow",
  body: `<main id="main"><p>Helix Growth</p><h1>Your call is booked.</h1><p>The details are on their way by email. The link in that message is where a change is made.</p><p><a href="/">Back to Helix Growth</a></p></main>`,
});

writeFileSync(join(root, "dist/404.html"), notFoundHtml(shell));

const robots = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
writeBoth("sitemap.xml", sitemap(posts, legalPages));
writeBoth("robots.txt", robots);
writeBoth("blog/rss.xml", rss(posts, seo.blogIndex));
if (readFileSync(join(root, "public/sitemap.xml"), "utf8").includes("https://helixgrowth.io")) {
  throw new Error("public/sitemap.xml still points at the apex.");
}

writeFileSync(join(root, "dist/index.html"), homeHtml(shell));
