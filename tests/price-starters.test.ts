import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cleanDoc, headingsOf, imagesOf, linksOf, plainText } from "@/lib/blog/doc";
import { mdToDoc } from "@/lib/blog/markdown";
import { PRICE_STARTERS } from "@/lib/blog/price-starters";
import { STARTERS } from "@/lib/blog/starters";
import { solutions } from "@/lib/solutions";
import { glossarySlugs } from "./helpers-agency";

const BANNED = /\b(delve|tapestry|pivotal|robust|leverage|unlock|unleash|revolutioni[sz]e|game-changing|seamless|cutting-edge|transformative)\b/i;

describe.each(PRICE_STARTERS)("pricing article $slug", (S) => {
  const doc = cleanDoc(mdToDoc(S.markdown));
  it("is registered, fitted, disclosed and clean", () => {
    expect(STARTERS.some((x) => x.slug === S.slug)).toBe(true);
    expect(S.seoTitle.length).toBeLessThanOrEqual(59);
    expect(S.metaDescription.length).toBeLessThanOrEqual(149);
    expect(S.markdown).toContain("BeigeLeads publishes this article");
    expect(BANNED.test(S.markdown.replace(/Seamless\.AI/g, ""))).toBe(false);
    expect(/marketplace/i.test(S.markdown)).toBe(false);
    expect(/crypto payment/i.test(S.markdown)).toBe(false);
    expect(plainText(doc).split(/\s+/).length).toBeGreaterThan(2500);
  });
  it("has 15+ FAQs", () => {
    const h = headingsOf(doc);
    expect(h.some((x) => x.text === "Frequently Asked Questions")).toBe(true);
    expect(h.filter((x) => x.level === 3).filter((x) => x.text.endsWith("?")).length).toBeGreaterThanOrEqual(15);
  });
  it("has 40+ resolving internal links", () => {
    const links = linksOf(doc).filter((l) => l.startsWith("/"));
    expect(links.length).toBeGreaterThanOrEqual(40);
    const gl = glossarySlugs();
    const sol = new Set(solutions.map((s) => s.slug));
    for (const l of new Set(links)) {
      const p = l.split("#")[0];
      if (p.startsWith("/glossary/")) expect(gl.has(p.slice(10)), l).toBe(true);
      if (p.startsWith("/solutions/")) expect(sol.has(p.slice(11)), l).toBe(true);
    }
  });
  it("images exist and have alt text", () => {
    for (const i of imagesOf(mdToDoc(S.markdown))) { expect(i.alt.length).toBeGreaterThan(20); expect(existsSync(`public${i.src}`), i.src).toBe(true); }
    expect(existsSync(`public${S.brandImage}`)).toBe(true);
  });
});
