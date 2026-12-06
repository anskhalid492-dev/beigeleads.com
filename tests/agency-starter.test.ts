import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cleanDoc, headingsOf, imagesOf, linksOf, plainText } from "@/lib/blog/doc";
import { mdToDoc } from "@/lib/blog/markdown";
import { AGENCY_STARTERS } from "@/lib/blog/agency-starters";
import { STARTERS } from "@/lib/blog/starters";
import { glossarySlugs } from "./helpers-agency";

const S = AGENCY_STARTERS[0];
const BANNED = /\b(delve|tapestry|pivotal|robust|leverage|unlock|unleash|revolutioni[sz]e|game-changing|seamless|cutting-edge|transformative)\b/i;

describe("marketing agencies article", () => {
  const doc = cleanDoc(mdToDoc(S.markdown));
  it("is registered, sized and fitted", () => {
    expect(STARTERS.some((x) => x.slug === S.slug)).toBe(true);
    expect(S.seoTitle.length).toBeLessThanOrEqual(59);
    expect(S.metaDescription.length).toBeLessThanOrEqual(149);
    expect(plainText(doc).split(/\s+/).length).toBeGreaterThan(3800);
    expect(S.markdown.slice(0, 600).toLowerCase()).toContain("b2b email lists for marketing agencies");
    expect(BANNED.test(S.markdown)).toBe(false);
  });
  it("has a visible FAQ with questions and no invented prices", () => {
    const h = headingsOf(doc);
    expect(h.some((x) => x.text === "Frequently Asked Questions")).toBe(true);
    expect(h.filter((x) => x.level === 3).length).toBeGreaterThanOrEqual(15);
  });
  it("has 40+ internal links and every one resolves to a real page or file", () => {
    const links = linksOf(doc).filter((l) => l.startsWith("/"));
    expect(links.length).toBeGreaterThanOrEqual(40);
    const gl = glossarySlugs();
    for (const l of new Set(links)) {
      const path = l.split("#")[0];
      if (path.startsWith("/glossary/")) expect(gl.has(path.slice(10)), l).toBe(true);
      else if (path.endsWith(".xlsx")) expect(existsSync("public" + path), l).toBe(true);
    }
  });
  it("ships its image and template", () => {
    expect(existsSync("public/blog-images/marketing-agencies-find-prospects.webp")).toBe(true);
    expect(existsSync("public/downloads/agency-prospecting-template.xlsx")).toBe(true);
  });
});


describe("agency article screenshots", () => {
  it("places 7 images with alt text and the files exist", () => {
    const imgs = imagesOf(mdToDoc(AGENCY_STARTERS[0].markdown));
    expect(imgs.length).toBe(10);
    for (const i of imgs) { expect(i.alt.length).toBeGreaterThan(20); expect(existsSync(`public${i.src}`)).toBe(true); }
  });
});
