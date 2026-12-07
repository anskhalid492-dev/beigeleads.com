import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Owner decision (7 Dec 2026): crawling is open so Search Console can read the sitemap.
// Pages still carry the site-wide noindex until launch; crawlers need access to see it.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/checkout", "/download", "/cart", "/review/", "/purchase-request/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
