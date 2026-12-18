import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cleanDoc, headingsOf, linksOf, plainText } from "@/lib/blog/doc";
import { mdToDoc } from "@/lib/blog/markdown";
import { LOCAL_OWNER_STARTERS } from "@/lib/blog/local-owner-starters";
import { STARTERS } from "@/lib/blog/starters";
import { solutions } from "@/lib/solutions";
import { glossarySlugs } from "./helpers-agency";

const S = LOCAL_OWNER_STARTERS[0];
const BANNED = /\b(delve|tapestry|pivotal|robust|leverage|unlock|unleash|revolutioni[sz]e|game-changing|seamless|cutting-edge|transformative)\b/i;
const HELP = new Set(["data-quality/masked-sample-data","data-quality/how-we-verify-data","data-quality/data-freshness","pricing/understanding-packages","pricing/why-prices-differ","orders-checkout/step-by-step-checkout-guide","payments/refunds-and-replacements","privacy-compliance/responsible-use","privacy-compliance/data-removal","custom-list/how-quotes-work"]);
const BENCH = new Set(["b2b-data-decay","email-verification","cold-email-response-rate","cold-email-follow-ups"]);
const COMPARE = new Set(["hunter","apollo"]);
const BLOG = new Set(["what-100-dollars-gets-you-in-b2b-data","how-to-build-a-b2b-email-list","one-time-purchase-vs-subscription-b2b-data-providers","geographic-segmentation-for-b2b-campaigns","from-broad-contact-lists-to-focused-sales-prospecting"]);
const ROUTES = new Set(["/lists","/lists/local-businesses-database","/request-category","/lists/job-title-lists","/custom-list","/sample","/pricing","/how-it-works","/verification","/data-sources","/list-fit-check","/email-list-verification","/order-lookup","/opt-out","/guides/b2b-lead-generation-guide","/legal/can-spam","/legal/gdpr","/legal/casl","/legal/lawful-use","/legal/refund-replacement"]);

describe("local business owner emails article", () => {
  const doc = cleanDoc(mdToDoc(S.markdown));
  it("is registered, fitted and sized", () => {
    expect(STARTERS.some((x) => x.slug === S.slug)).toBe(true);
    expect(S.seoTitle.length).toBeLessThanOrEqual(59);
    expect(S.metaDescription.length).toBeLessThanOrEqual(149);
    const words = plainText(doc).split(/\s+/).length;
    expect(words).toBeGreaterThan(3300);
    expect(words).toBeLessThan(4600);
    expect(S.markdown.slice(0, 200).toLowerCase()).toContain("local business owners");
    expect(BANNED.test(S.markdown)).toBe(false);
    expect(S.markdown.includes("—")).toBe(false);
    expect(/crypto payments?/i.test(S.markdown)).toBe(false);
    expect(/not legal advice/i.test(S.markdown)).toBe(false);
  });
  it("has a TL;DR table, quick answers and 14 FAQ questions", () => {
    const h = headingsOf(doc);
    expect(h.some((x) => /^TL;DR/.test(x.text))).toBe(true);
    expect(h.some((x) => x.text === "Quick Answers")).toBe(true);
    expect(h.filter((x) => x.level === 3 && /\?$/.test(x.text)).length).toBeGreaterThanOrEqual(14);
    expect(S.markdown).toContain("Frequently Asked Questions");
  });
  it("has 40+ internal links spread through the article and all resolve", () => {
    const links = linksOf(doc).filter((l) => l.startsWith("/"));
    expect(links.length).toBeGreaterThanOrEqual(40);
    // links appear in the first third, the middle and the last third (not only at the end)
    const idx = (s: string) => S.markdown.indexOf(`](${s}`);
    const pos = links.map((l) => idx(l)).filter((i) => i >= 0);
    const n = S.markdown.length;
    expect(pos.filter((i) => i < n / 3).length).toBeGreaterThanOrEqual(8);
    expect(pos.filter((i) => i >= n / 3 && i < (2 * n) / 3).length).toBeGreaterThanOrEqual(12);
    const gl = glossarySlugs(); const sol = new Set(solutions.map((s) => s.slug));
    for (const l of new Set(links)) {
      const p = l.split("#")[0];
      if (p.startsWith("/glossary/")) expect(gl.has(p.slice(10)), l).toBe(true);
      else if (p.startsWith("/solutions/")) expect(sol.has(p.slice(11)), l).toBe(true);
      else if (p.startsWith("/help/")) expect(HELP.has(p.slice(6)), l).toBe(true);
      else if (p.startsWith("/benchmarks/")) expect(BENCH.has(p.slice(12)), l).toBe(true);
      else if (p.startsWith("/compare/beigeleads-vs-")) expect(COMPARE.has(p.slice(23)), l).toBe(true);
      else if (p.startsWith("/blog/")) expect(BLOG.has(p.slice(6)), l).toBe(true);
      else expect(ROUTES.has(p), l).toBe(true);
    }
  });
  it("has the featured image", () => {
    expect(existsSync("public/blog-images/how-to-find-local-business-owner-emails.webp")).toBe(true);
    expect(S.slug).toBe("how-to-find-email-addresses-for-local-business-owners");
  });
});
