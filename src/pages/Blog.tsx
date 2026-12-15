import { useEffect, useMemo, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { blogCategories, blogHref, CATEGORY_PREVIEW, categoryPage } from "../blog/catalog";
import seo from "../blog/seo.json";
import { allPosts } from "../blog/posts";
import { formatDate, type Post } from "../blog/parse";
import { CAL } from "../content";
import { HelixMark, StrandField } from "../components/Helix";
import { Reveal } from "../components/Reveal";
import { usePageMeta } from "../lib/meta";
import { SITE_ORIGIN } from "../lib/site";

const posts = allPosts();
const categories = blogCategories(posts);

function coverSet(cover: string) {
  return `${cover.replace(/\.webp$/, "-800.webp")} 800w, ${cover} 1600w`;
}

function EssayCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  const Title = featured ? "h2" : "h3";
  return (
    <article className={featured ? "blog-feature" : "blog-card"}>
      <Link to={`/blog/${post.slug}`} className="blog-card-link">
        <img
          src={post.cover}
          srcSet={coverSet(post.cover)}
          sizes={featured ? "(min-width: 900px) 640px, calc(100vw - 3rem)" : "(min-width: 800px) 360px, calc(100vw - 3rem)"}
          width={1600}
          height={900}
          alt={post.coverAlt}
          fetchPriority={featured ? "high" : undefined}
          loading={featured ? undefined : "lazy"}
        />
        <div className="blog-card-copy">
          <p className="blog-kicker">{featured ? "Latest" : post.category}</p>
          <Title className="blog-title">{post.title}</Title>
          <p className="blog-excerpt">{post.excerpt}</p>
          <p className="blog-meta">
            <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
            <span aria-hidden="true"> · </span>
            {post.readingTime}
          </p>
          <p className="blog-byline">
            <img src="/assets/hugo.jpg" alt="" width={28} height={28} />
            {post.author}
          </p>
          <p className="blog-read">Read article</p>
        </div>
      </Link>
    </article>
  );
}

function Pager({ category, page, pages }: { category: { name: string; slug: string }; page: number; pages: number }) {
  if (pages < 2) return null;
  return (
    <nav className="blog-pager" aria-label={`${category.name} pages`}>
      {page > 1 ? <Link to={blogHref(category.slug, page - 1)}>Previous</Link> : <span className="is-disabled">Previous</span>}
      {Array.from({ length: pages }, (_, index) => {
        const number = index + 1;
        return number === page ? (
          <span key={number} aria-current="page">{number}</span>
        ) : (
          <Link key={number} to={blogHref(category.slug, number)}>{number}</Link>
        );
      })}
      {page < pages ? <Link to={blogHref(category.slug, page + 1)}>Next</Link> : <span className="is-disabled">Next</span>}
    </nav>
  );
}

export function Blog() {
  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Blog",
      name: seo.blogIndex.title,
      headline: seo.blogIndex.h1,
      description: seo.blogIndex.description,
      url: seo.blogIndex.url,
      blogPost: posts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        url: `${SITE_ORIGIN}/blog/${post.slug}`,
        datePublished: post.datePublished,
        dateModified: post.dateModified,
      })),
    }),
    [],
  );

  usePageMeta(seo.blogIndex.title, seo.blogIndex.description, seo.blogIndex.canonical, jsonLd, {
    ogType: "website",
    ogImage: `${SITE_ORIGIN}${posts[0]?.ogImage ?? "/assets/og.jpg"}`,
    twitterImage: `${SITE_ORIGIN}${posts[0]?.ogImage ?? "/assets/og.jpg"}`,
    robots: "index,follow",
    rss: true,
  });

  const [params] = useSearchParams();
  const categorySlug = params.get("category");
  const requestedPage = Number(params.get("page"));
  const active = categories.find((category) => category.slug === categorySlug) ?? null;
  const archive = active ? categoryPage(active.posts, requestedPage) : null;
  const latest = posts[0];
  const scrollKey = `${categorySlug ?? ""}:${Number.isFinite(requestedPage) ? requestedPage : ""}`;
  const seenScroll = useRef<string | null>(null);

  useEffect(() => {
    if (seenScroll.current === null || seenScroll.current === scrollKey) {
      seenScroll.current = scrollKey;
      return;
    }
    seenScroll.current = scrollKey;
    document.getElementById("blog-catalog")?.scrollIntoView({ block: "start" });
  }, [scrollKey]);

  return (
    <main id="main">
      <section className="mx-auto max-w-page px-6 pb-2 pt-16 md:px-10 md:pt-20">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-tide">Blog</p>
          <h1 className="mt-4 max-w-[16ch] font-display text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.94]">{seo.blogIndex.h1}</h1>
          <p className="mt-6 max-w-[46ch] text-[1.08rem] leading-relaxed">{seo.blogIndex.description}</p>
        </Reveal>
      </section>

      <div className="mx-auto max-w-page px-6 md:px-10">
        <nav className="blog-pills" aria-label="Categories">
          <Link to="/blog" className="blog-pill" aria-current={active ? undefined : "page"}>All</Link>
          {categories.map((category) => (
            <Link key={category.slug} to={blogHref(category.slug)} className="blog-pill" aria-current={active?.slug === category.slug ? "page" : undefined}>
              {category.name}
            </Link>
          ))}
        </nav>
      </div>

      <div id="blog-catalog" className="mx-auto max-w-page px-6 pb-8 pt-8 md:px-10">
        {active && archive ? (
          <section className="blog-section" aria-labelledby="blog-category-title">
            <header className="blog-cat-head">
              <h2 id="blog-category-title">{active.name}</h2>
              <p className="blog-count">{active.posts.length === 1 ? "1 article" : `${active.posts.length} articles`}</p>
            </header>
            <ul className="blog-grid">
              {archive.posts.map((post) => (
                <li key={post.slug}>
                  <EssayCard post={post} />
                </li>
              ))}
            </ul>
            <Pager category={active} page={archive.page} pages={archive.pages} />
          </section>
        ) : (
          <>
            {latest ? (
              <section aria-label="Latest article">
                <EssayCard post={latest} featured />
              </section>
            ) : null}
            {categories.map((category) => {
              const withoutLatest = category.posts.filter((post) => post.slug !== latest?.slug);
              const preview = (withoutLatest.length > 0 ? withoutLatest : category.posts).slice(0, CATEGORY_PREVIEW);
              return (
                <section key={category.slug} className="blog-section" aria-labelledby={`blog-${category.slug}`}>
                  <header className="blog-cat-head">
                    <h2 id={`blog-${category.slug}`}>
                      <Link to={blogHref(category.slug)}>{category.name}</Link>
                    </h2>
                    <Link className="blog-see" to={blogHref(category.slug)}>See all</Link>
                  </header>
                  <ul className="blog-grid">
                    {preview.map((post) => (
                      <li key={post.slug}>
                        <EssayCard post={post} />
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </>
        )}
      </div>

      <section id="close" className="on-graphite wash-host-dark wash-shift relative overflow-hidden text-ground">
        <StrandField tone="dark" />
        <div className="relative mx-auto max-w-page px-6 py-16 md:px-10 md:py-24">
          <HelixMark className="mb-8 w-full max-w-md text-ground/50" />
          <h2 className="max-w-[12ch] font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.94]">Take your app to the next level.</h2>
          <p className="mt-5 max-w-[36ch] text-[1.05rem] leading-relaxed text-foam">
            We'll read the behavior behind the numbers, and the product decision that follows.
          </p>
          <a className="mt-8 inline-flex min-h-11 items-center rounded-md bg-accent px-5 py-3 text-[15px] text-ink hover:bg-accent-hover" href={CAL} target="_blank" rel="noopener noreferrer">
            Let's grow your app
          </a>
        </div>
      </section>
    </main>
  );
}
