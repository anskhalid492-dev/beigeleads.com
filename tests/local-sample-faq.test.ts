import { describe, expect, it } from "vitest";
import { productSubject, autoProductFaqs, type Product } from "@/lib/catalog";
import { LOCAL_SAMPLE_ROWS } from "@/lib/local-sample";
import { linkFaqAnswer } from "@/lib/faq-links";

describe("product subject keyword", () => {
  it("uses the product audience, not the category word", () => {
    expect(productSubject({ name: "10,000 USA Landscapers Email Database 2027 Updated List", countrySlug: "united-states", region: undefined })).toBe("landscapers");
    expect(productSubject({ name: "Landscapers Email List in USA", countrySlug: "united-states", region: undefined })).toBe("landscapers");
  });
});
describe("local sample", () => {
  it("is masked", () => {
    for (const r of LOCAL_SAMPLE_ROWS) {
      expect(r.email).toMatch(/^.\*\*\*@/);
      expect(r.phone).toMatch(/\*\*\*\*$/);
      expect(r.address).not.toMatch(/^\d/);
    }
  });
});
describe("local FAQ", () => {
  it("has the more-databases FAQ linked and no category phrase", () => {
    const p = { name: "10,000 USA Landscapers Email Database 2027 Updated List", categorySlug: "local-businesses-database", countrySlug: "united-states", fields: [], packages: [], placeholderData: true, status: "draft", recordCount: null } as unknown as Product;
    const f = autoProductFaqs(p, { singular: "Local Businesses Database" } as never, { name: "United States" } as never);
    expect(f.some(([q]) => /local businesses database/i.test(q))).toBe(false);
    const more = f.find(([q]) => /more local businesses email databases/i.test(q))!;
    expect(linkFaqAnswer(more[1]).some((s) => s.href === "/lists/local-businesses-database")).toBe(true);
  });
});
