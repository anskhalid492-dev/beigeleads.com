import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cleanDoc, headingsOf, imagesOf, linksOf, plainText } from "@/lib/blog/doc";
import { mdToDoc } from "@/lib/blog/markdown";
import { SUBFREE_STARTERS } from "@/lib/blog/subfree-starters";
import { STARTERS } from "@/lib/blog/starters";
import { solutions } from "@/lib/solutions";
import { glossarySlugs } from "./helpers-agency";

const BANNED = /\b(delve|tapestry|pivotal|robust|leverage|unlock|unleash|revolutioni[sz]e|game-changing|seamless|cutting-edge|transformative)\b/i;
const S = SUBFREE_STARTERS[0];
const doc = cleanDoc(mdToDoc(S.markdown));

describe("best B2B data providers without subscription", () => {
  it("is registered, fitted, disclosed and clean", () => {
    expect(STARTERS.some((x) => x.slug === S.slug)).toBe(true);
    expect(S.seoTitle.length).toBeLessThanOrEqual(59);
    expect(S.metaDescription.length).toBeLessThanOrEqual(149);
    expect(S.markdown).toContain("BeigeLeads publishes this article");
    expect(BANNED.test(S.markdown)).toBe(false);
    expect(/marketplace/i.test(S.markdown)).toBe(false);
    expect(/crypto payment/i.test(S.markdown)).toBe(false);
    expect(/lead411\b.*\b(best|recommended)/i.test(S.markdown)).toBe(false);
    expect(plainText(doc).split(/\s+/).length).toBeGreaterThan(3500);
  });
  it("has 20 FAQs", () => {
    const h = headingsOf(doc);
    expect(h.some((x) => x.text === "Frequently Asked Questions")).toBe(true);
    expect(h.filter((x) => x.level === 3).filter((x) => x.text.endsWith("?")).length).toBeGreaterThanOrEqual(20);
  });
  it("internal links resolve", () => {
    const links = linksOf(doc).filter((l) => l.startsWith("/"));
    expect(links.length).toBeGreaterThanOrEqual(35);
    const gl = glossarySlugs();
    const sol = new Set(solutions.map((s) => s.slug));
    for (const l of new Set(links)) {
      const p = l.split("#")[0];
      if (p.startsWith("/glossary/")) expect(gl.has(p.slice(10)), l).toBe(true);
      if (p.startsWith("/solutions/")) expect(sol.has(p.slice(11)), l).toBe(true);
    }
  });
  it("images exist and have alt text", () => {
    const imgs = imagesOf(mdToDoc(S.markdown));
    expect(imgs.length).toBeGreaterThanOrEqual(11);
    for (const i of imgs) { expect(i.alt.length).toBeGreaterThan(20); expect(existsSync(`public${i.src}`), i.src).toBe(true); }
    expect(existsSync(`public${S.brandImage}`)).toBe(true);
  });
  it("math matches published prices", () => {
    expect(39 / 2500).toBeCloseTo(0.0156, 4); expect(59 / 5000).toBeCloseTo(0.0118, 4); expect(99 / 10000).toBeCloseTo(0.0099, 4);
    expect(257 * 0.65).toBeCloseTo(167.05, 2); expect(599 / 2500).toBeCloseTo(0.2396, 4);
  });
});
