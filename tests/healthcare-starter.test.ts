import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cleanDoc, headingsOf, linksOf, plainText } from "@/lib/blog/doc";
import { mdToDoc } from "@/lib/blog/markdown";
import { HEALTHCARE_STARTERS } from "@/lib/blog/healthcare-starters";
import { STARTERS } from "@/lib/blog/starters";

const S = HEALTHCARE_STARTERS[0];
const BANNED = /\b(delve|tapestry|pivotal|robust|leverage|unlock|unleash|revolutioni[sz]e|game-changing|seamless|cutting-edge|transformative)\b/i;
const OK = new Set(["/lists/healthcare-lists", "/lists/doctors-and-specialists", "/lists/clinics-and-hospitals", "/lists/dentists", "/sample", "/legal/lawful-use", "/legal/refund-replacement", "/compare/beigeleads-vs-zoominfo", "/compare/beigeleads-vs-apollo", "/compare/beigeleads-vs-lusha"]);

describe("healthcare database providers article", () => {
  const doc = cleanDoc(mdToDoc(S.markdown));
  it("is registered, fitted and clean", () => {
    expect(STARTERS.some((x) => x.slug === S.slug)).toBe(true);
    expect(S.seoTitle.length).toBeLessThanOrEqual(59);
    expect(S.metaDescription.length).toBeGreaterThanOrEqual(144);
    expect(S.metaDescription.length).toBeLessThanOrEqual(149);
    expect(plainText(doc).split(/\s+/).length).toBeGreaterThan(3000);
    expect(BANNED.test(S.markdown)).toBe(false);
    expect(S.markdown.includes("—")).toBe(false);
    expect(/crypto payments?/i.test(S.markdown)).toBe(false);
    expect(existsSync(`public${S.brandImage}`)).toBe(true);
  });
  it("has the ten providers, 10 FAQs and only known internal links", () => {
    const h = headingsOf(doc);
    expect(h.filter((x) => x.level === 3 && /^\d+\. /.test(x.text)).length).toBe(10);
    expect(h.filter((x) => x.level === 3 && /\?$/.test(x.text)).length).toBe(10);
    for (const l of linksOf(doc).filter((x) => x.startsWith("/"))) expect(OK.has(l.split("#")[0]), l).toBe(true);
  });
  it("keeps the CTAs and does not claim patient data", () => {
    expect((S.markdown.match(/\]\(\/lists\/healthcare-lists\)/g) ?? []).length).toBeGreaterThanOrEqual(3);
    expect(S.markdown).toContain("does not offer patient, clinical or claims data");
  });
});
