import { describe, expect, it } from "vitest";
import { fixUpload, needsUploadFix, uploadSubject, UPLOAD_PACKAGES } from "@/lib/import/local-upload-fix";

describe("local upload fix", () => {
  it("cleans the subject", () => {
    expect(uploadSubject("Patent Attorneys In The Email List in USA")).toBe("Patent Attorneys");
    expect(uploadSubject("Theater Companies Email List in the United States")).toBe("Theater Companies");
    expect(uploadSubject("General Hospitals In The Email List in USA")).toBe("General Hospitals");
  });
  it("builds name, slug and meta", () => {
    const f = fixUpload({ name: "Theater Companies Email List in the United States", slug: "theater-companies-email-list-in-the-united-states", countryName: "United States" });
    expect(f.name).toBe("10,000 USA Theater Companies Email Database 2027 Updated List");
    expect(f.slugBase).toBe("usa-theater-companies-email-database");
    expect(f.metaDescription.length).toBeLessThanOrEqual(149);
    expect(f.seoTitle.length).toBeLessThanOrEqual(59);
  });
  it("is idempotent and keeps meta unique", () => {
    expect(needsUploadFix({ name: "10,000 USA X Email Database 2027 Updated List", slug: "usa-x-email-database" })).toBe(true);
    const t = new Set<string>(); const a = fixUpload({ name: "A Email List in USA", slug: "a" }, t); t.add(a.metaDescription.toLowerCase());
    expect(fixUpload({ name: "A Email List in USA", slug: "a" }, t).metaDescription).not.toBe(a.metaDescription);
  });
  it("is country-aware, varied and never says masked", () => {
    const au = fixUpload({ name: "10,000 USA Australia Med Spas Email Database 2027 Updated List", slug: "x", countryName: "Australia" });
    expect(au.skip).toBe(false);
    expect(au.name).toBe("10,000 Australia Med Spas Email Database 2027 Updated List");
    expect(au.slugBase).toBe("australia-med-spas-email-database");
    const metas = new Set<string>();
    for (let i = 0; i < 30; i++) { const f = fixUpload({ name: `Item ${i} Email List`, slug: `s${i}`, countryName: "Germany" }); expect(f.metaDescription.toLowerCase()).not.toContain("masked"); expect(f.name).not.toContain("USA"); metas.add(f.metaDescription.replace(/Item \d+/g, "")); }
    expect(metas.size).toBeGreaterThan(8);
  });
  it("has the owner packages", () => {
    expect(UPLOAD_PACKAGES.map((p) => [p.records, p.priceUsdCents])).toEqual([[2500, 3900], [5000, 5900], [10000, 9900]]);
  });
});
