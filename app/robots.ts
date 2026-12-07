import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Owner decision (7 Dec 2026): crawling is open to all crawlers, including AI crawlers.
// Pages still carry the site-wide noindex until launch; crawlers need access to see it.
// Private areas stay blocked for everyone. A named group replaces the "*" group, so the
// same disallow list is repeated for each AI crawler.
const PRIVATE = ["/admin", "/api/", "/checkout", "/download", "/cart", "/review/", "/purchase-request/"];

const AI_CRAWLERS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended", "Bingbot",
  "CCBot", "Bytespider", "Amazonbot", "meta-externalagent", "DuckAssistBot", "cohere-ai", "MistralAI-User",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/", disallow: PRIVATE })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
