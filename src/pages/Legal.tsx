import { Link, useLocation } from "react-router-dom";
import pages from "../legal/pages.json";
import { usePageMeta } from "../lib/meta";
import { SITE_ORIGIN, pageUrl } from "../lib/site";

const TOKEN = /(hello@helixgrowth\.io|\/privacy|\/terms|\/legal|https:\/\/www\.helixgrowth\.io|https:\/\/vercel\.com)/g;

function RichText({ text }: { text: string }) {
  const parts = text.split(TOKEN);
  return (
    <p>
      {parts.map((part, index) => {
        if (part === "hello@helixgrowth.io") {
          return (
            <a key={index} href="mailto:hello@helixgrowth.io">
              {part}
            </a>
          );
        }
        if (part === "/privacy" || part === "/terms" || part === "/legal") {
          return (
            <Link key={index} to={part}>
              {part}
            </Link>
          );
        }
        if (part === "https://www.helixgrowth.io" || part === "https://vercel.com") {
          return (
            <a key={index} href={part}>
              {part}
            </a>
          );
        }
        return part;
      })}
    </p>
  );
}

export function LegalNotice() {
  const { pathname } = useLocation();
  const page = pages.find((item) => item.path === pathname);
  usePageMeta(
    page?.title ?? "Legal — Helix Growth",
    page?.description ?? "Legal information for Helix Growth.",
    pageUrl(page?.path ?? "/legal"),
    page
      ? {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: page.h1,
          description: page.description,
          url: pageUrl(page.path),
          dateModified: page.dateModified,
          publisher: {
            "@type": "Organization",
            name: "Helix Growth",
            url: pageUrl("/"),
            logo: { "@type": "ImageObject", url: `${SITE_ORIGIN}/assets/apple-touch-icon.png` },
          },
        }
      : undefined,
    { robots: page ? "index,follow" : "noindex, follow" },
  );

  if (!page) {
    return (
      <main id="main" className="mx-auto max-w-page px-6 py-24 md:px-10">
        <h1 className="font-display text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95]">This page isn't here.</h1>
      </main>
    );
  }

  return (
    <main id="main" className="mx-auto max-w-page px-6 pb-24 pt-16 md:px-10 md:pt-20">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-tide">{page.kicker}</p>
      <h1 className="mt-4 max-w-[16ch] font-display text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95]">{page.h1}</h1>
      <p className="mt-4 font-mono text-[12px] text-mute">Updated {page.updated}</p>
      <div className="article-body mt-10">
        {page.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <RichText key={paragraph} text={paragraph} />
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
