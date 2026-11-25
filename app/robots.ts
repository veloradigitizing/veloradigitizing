import type { MetadataRoute } from "next";

// "/api/" is server code. The two _rsc rules cover Next.js prefetch data requests such as
// /services/x?_rsc=abc: they are not pages, and on sister sites Googlebot was spending a
// large share of its crawl on them (Search Console crawl stats, Nov 2026). Nothing a
// crawler needs to read or render a page is blocked.
const DISALLOW = ["/api/", "/*?_rsc=", "/*&_rsc="];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW,
      },
      // A crawler obeys only the most specific group that names it, so the rules are repeated.
      {
        userAgent: ["OAI-SearchBot", "Claude-SearchBot", "PerplexityBot", "Googlebot", "Bingbot", "Applebot"],
        allow: "/",
        disallow: DISALLOW,
      },
    ],
    sitemap: "https://www.veloradigitizing.com/sitemap.xml",
  };
}
