import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cleanDoc, headingsOf, imagesOf, linksOf, plainText } from "@/lib/blog/doc";
import { mdToDoc } from "@/lib/blog/markdown";
import { WHATIS_STARTERS } from "@/lib/blog/whatis-starters";
import { STARTERS } from "@/lib/blog/starters";
import { solutions } from "@/lib/solutions";
import { glossarySlugs } from "./helpers-agency";

const S = WHATIS_STARTERS[0];
const BANNED = /\b(delve|tapestry|pivotal|robust|leverage|unlock|unleash|revolutioni[sz]e|game-changing|seamless|cutting-edge|transformative)\b/i;

describe("what is BeigeLeads article", () => {
  const doc = cleanDoc(mdToDoc(S.markdown));
  it("is registered, fitted and sized", () => {
    expect(STARTERS.some((x) => x.slug === S.slug)).toBe(true);
    expect(S.seoTitle.length).toBeLessThanOrEqual(59);
    expect(S.metaDescription.length).toBeLessThanOrEqual(149);
    expect(plainText(doc).split(/\s+/).length).toBeGreaterThan(3900);
    expect(S.markdown.slice(0, 300).toLowerCase()).toContain("beigeleads is a b2b data provider");
    expect(BANNED.test(S.markdown)).toBe(false);
    expect(/marketplace/i.test(S.markdown)).toBe(false);
  });
  it("has 20 FAQ questions and discloses authorship", () => {
    const h = headingsOf(doc);
    expect(h.some((x) => x.text === "Frequently Asked Questions")).toBe(true);
    expect(h.filter((x) => x.level === 3).length).toBe(20);
    expect(S.markdown).toContain("BeigeLeads publishes this article");
  });
  it("has 40+ internal links that resolve", () => {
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
  it("has 15 screenshots with alt text and files", () => {
    const imgs = imagesOf(mdToDoc(S.markdown));
    expect(imgs.length).toBe(15);
    for (const i of imgs) { expect(i.alt.length).toBeGreaterThan(20); expect(existsSync(`public${i.src}`), i.src).toBe(true); }
    expect(existsSync("public/blog-images/what-is-beigeleads.webp")).toBe(true);
  });
});
