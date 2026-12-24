import { describe, it, expect } from "vitest";
import { STARTERS } from "@/lib/glossary/starters";
import { NEW_GLOSSARY } from "@/lib/glossary/new";
import { V2_ALL } from "@/lib/glossary/v2";

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const all = [...STARTERS, ...NEW_GLOSSARY];
const terms = new Set(all.map((e) => e.term));
const slugs = new Set(all.map((e) => e.slug));

describe("glossary v2 rewrite", () => {
  it("covers every entry once", () => {
    expect(V2_ALL.length).toBe(all.length);
    for (const e of all) expect(V2_ALL.filter((v) => v.term === e.term).length).toBe(1);
  });
  it("is about 300 words, within SEO limits, with no figures or dashes", () => {
    for (const v of V2_ALL) {
      const n = words([v.short, v.body, v.why, v.example].join(" "));
      expect(n, v.term).toBeGreaterThan(250);
      expect(n, v.term).toBeLessThan(385);
      expect(v.meta.length, v.term).toBeLessThanOrEqual(149);
      expect(v.seoTitle.length, v.term).toBeLessThanOrEqual(60);
      expect([v.short, v.body, v.why, v.example, v.meta].join(" "), v.term).not.toMatch(/%|\$\d|—/);
    }
  });
  it("links only to entries that exist", () => {
    for (const v of V2_ALL) {
      for (const r of v.related) expect(terms.has(r), `${v.term} -> ${r}`).toBe(true);
      for (const m of v.body.match(/\/glossary\/[a-z0-9-]+/g) ?? []) expect(slugs.has(m.slice(10)), `${v.term} -> ${m}`).toBe(true);
    }
  });

  it("every entry links to a list category page we sell", () => {
    const ok = /\]\(\/lists\/(business-email-lists|job-title-lists|local-businesses-database|healthcare-lists)\)/;
    const bad = V2_ALL.filter((v) => !ok.test(v.body)).map((v) => v.term);
    expect(bad).toEqual([]);
  });
});
