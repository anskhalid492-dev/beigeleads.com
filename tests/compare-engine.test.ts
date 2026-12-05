import { describe, expect, it } from "vitest";
import { comparisons } from "@/lib/compare-data";
import { detailBySlug } from "@/lib/compare";
import { ALL_FEATURE_KEYS, FEATURE_GROUPS } from "@/lib/compare/features";
import { US_FEATURES, US_POINTS } from "@/lib/compare/us";

describe("comparison engine", () => {
  it("has 36 features in 11 groups, all with a BeigeLeads value", () => {
    expect(FEATURE_GROUPS).toHaveLength(11);
    expect(ALL_FEATURE_KEYS).toHaveLength(36);
    for (const k of ALL_FEATURE_KEYS) expect(US_FEATURES[k], k).toBeDefined();
  });
  it("every comparison has a detail with sources and a research date", () => {
    for (const c of comparisons) {
      const d = detailBySlug[c.slug];
      expect(d, c.slug).toBeDefined();
      expect(d.sources.length, c.slug).toBeGreaterThan(0);
      expect(d.researchedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      for (const k of Object.keys(d.features)) expect(ALL_FEATURE_KEYS, `${c.slug}:${k}`).toContain(k);
      for (const s of d.sources) expect(s.url).toMatch(/^https:\/\//);
      expect(d.useCases.local).toBeTruthy();
    }
  });
  it("data point names match the BeigeLeads matrix", () => {
    for (const d of Object.values(detailBySlug)) for (const p of d.dataPoints) expect(US_POINTS[p.name], p.name).toBeDefined();
  });
  it("UpLead is fully researched with no copied text from other pages", () => {
    const u = detailBySlug.uplead;
    expect(u.depth).toBe("full");
    expect(u.faqs.length).toBeGreaterThanOrEqual(10);
    expect(u.plans.map((p) => p.name)).toContain("Essentials");
    const others = Object.values(detailBySlug).filter((d) => d.slug !== "uplead").flatMap((d) => d.overview);
    for (const o of u.overview) expect(others).not.toContain(o);
  });
  it("never states unverifiable superlatives or fake ratings", () => {
    for (const d of Object.values(detailBySlug)) {
      const text = JSON.stringify(d);
      expect(text).not.toMatch(/best in class|guaranteed to|#1|rated \d/i);
    }
  });
});
