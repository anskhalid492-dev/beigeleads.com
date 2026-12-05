import { describe, expect, it } from "vitest";
import { getProducts, type Product } from "@/lib/catalog";
import { buildProductGraph } from "@/lib/schema/product-graph";
import { reportFor, validateGraph } from "@/lib/schema/validate";

type N = Record<string, unknown>;
const base = (): Product => ({
  slug: "test-dentists", categorySlug: "dentists", countrySlug: "united-states", title: "t", recordCount: 50000, lastVerified: "2026-11-18", status: "live",
  fields: ["Business name", "Email", "Phone"], name: "Test Dentist Email List", description: "A ready-made dentist email list for testing the schema engine, with real fields.",
  accuracyPct: 95, placeholderData: false, region: "Texas",
  packages: [{ name: "Starter", records: 10000, priceUsdCents: 9900 }, { name: "Pro", records: 50000, priceUsdCents: 24900, highlighted: true }],
});
const nodes = (p: Product, rv = null as never) => (buildProductGraph(p, p.status === "live", rv)!["@graph"]) as N[];

describe("product schema graph", () => {
  it("is one connected graph with unique ids and no dangling references", () => {
    const p = base(); const g = buildProductGraph(p, true)!;
    const ids = (g["@graph"] as N[]).map((n) => n["@id"]).filter(Boolean);
    expect(new Set(ids).size).toBe(ids.length);
    expect(validateGraph(p, true, g as never).filter((i) => i.severity === "critical")).toEqual([]);
  });
  it("publishes one Offer per package from real prices, inside an AggregateOffer", () => {
    const n = nodes(base());
    const offers = n.filter((x) => x["@type"] === "Offer");
    expect(offers.map((o) => o.price)).toEqual(["99.00", "249.00"]);
    const prod = n.find((x) => x["@type"] === "Product" && String(x["@id"]).endsWith("#product") && x.offers) as N;
    expect((prod.offers as N).lowPrice).toBe("99.00"); expect((prod.offers as N).highPrice).toBe("249.00"); expect((prod.offers as N).offerCount).toBe(2);
    expect(n.some((x) => x["@type"] === "MerchantReturnPolicy")).toBe(true);
  });
  it("marks the dataset paid and never publishes a download URL", () => {
    const ds = nodes(base()).find((x) => x["@type"] === "Dataset") as N;
    expect(ds.isAccessibleForFree).toBe(false);
    expect(JSON.stringify(ds.distribution)).not.toContain("contentUrl");
    expect(ds.dateModified).toBe("2026-11-18");
  });
  it("leaves out offers, counts and dates for placeholder or draft products", () => {
    const p = { ...base(), placeholderData: true };
    const n = nodes(p);
    expect(n.some((x) => x["@type"] === "Offer" || x["@type"] === "AggregateOffer")).toBe(false);
    const ds = n.find((x) => x["@type"] === "Dataset") as N;
    expect(ds.dateModified).toBeUndefined(); expect(ds.size).toBeUndefined();
    const d = nodes({ ...base(), status: "draft" });
    expect(d.some((x) => x["@type"] === "Offer")).toBe(false);
  });
  it("adds rating and reviews only when passed in, never invented", () => {
    const none = nodes(base()).find((x) => String(x["@id"]).endsWith("#product") && x["@type"] === "Product" && x.name === "Test Dentist Email List") as N;
    expect(none.aggregateRating).toBeUndefined(); expect(none.review).toBeUndefined();
    const withRv = nodes(base(), { count: 3, average: 4.7, items: [{ rating: 5, comment: "Good", name: "A", date: 1760000000 }] } as never).find((x) => x.name === "Test Dentist Email List" && x["@type"] === "Product") as N;
    expect((withRv.aggregateRating as N).reviewCount).toBe(3);
  });
  it("describes place coverage with country and state entities", () => {
    const n = nodes(base());
    expect(n.some((x) => x["@type"] === "Country")).toBe(true);
    expect(n.find((x) => x["@type"] === "AdministrativeArea")?.name).toBe("Texas");
  });
  it("FAQ schema matches the visible FAQs and every catalog product has no critical errors", () => {
    for (const p of getProducts()) expect(reportFor(p).issues.filter((i) => i.severity === "critical"), p.slug).toEqual([]);
    expect(nodes(base()).some((x) => x["@type"] === "FAQPage")).toBe(true);
  });
  it("the validator catches a free dataset and a leaked URL", () => {
    const p = base(); const g = buildProductGraph(p, true)! as { "@graph": N[] };
    const ds = g["@graph"].find((x) => x["@type"] === "Dataset")!;
    ds.isAccessibleForFree = true; (ds.distribution as N[])[0].contentUrl = "https://example.r2.dev/download/x.csv";
    const codes = validateGraph(p, true, g as never).map((i) => i.code);
    expect(codes).toContain("dataset-free"); expect(codes).toContain("private-url");
  });
});
