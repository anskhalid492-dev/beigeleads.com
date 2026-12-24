import { describe, it, expect } from "vitest";
import { autoProductFaqs, type Product } from "@/lib/catalog";

// The product edit page builds a partial product to preview the automatic FAQs. It must carry packages, or the pricing FAQ throws and the whole page shows "This page couldn't load".
describe("admin edit page: automatic FAQ preview", () => {
  const base = { name: "X Email Database", fields: ["Email"], recordCount: 10000, lastVerified: "2027-01-01", categorySlug: "local-businesses-database", countrySlug: "united-states", status: "draft", placeholderData: true, slug: "x" };
  it("works with packages", () => {
    const p = { ...base, packages: [{ name: "Starter", records: 5000, priceUsdCents: 3900, highlighted: false }] } as unknown as Product;
    expect(autoProductFaqs(p, { singular: "Local business" } as never, { name: "United States" } as never).length).toBeGreaterThan(5);
  });
});
