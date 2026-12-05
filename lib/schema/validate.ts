import { getCategory, getCountry, getProductFaqs, offeredPackages, sampleRowsOf, type Product } from "@/lib/catalog";
import { buildProductGraph, isPriced } from "./product-graph";

export type Severity = "critical" | "optional" | "unsupported";
export type Issue = { severity: Severity; code: string; message: string };
type N = Record<string, unknown>;

/** Google features this markup is NOT expected to unlock. Shown on every product so nobody expects them. */
export const UNSUPPORTED: Issue[] = [
  { severity: "unsupported", code: "merchant-listing", message: "Merchant listings and product snippets are built for physical goods (shipping, stock). This is a digital data file, so eligibility is not guaranteed; check in the Rich Results Test." },
  { severity: "unsupported", code: "faq-rich-result", message: "Google shows FAQ rich results only for well-known government and health sites. The FAQPage markup still describes visible questions but will not produce a FAQ snippet." },
  { severity: "unsupported", code: "dataset-search", message: "Google Dataset Search favours datasets that can be opened or downloaded. This dataset is paid and its file link is private, so it may be understood but not listed." },
  { severity: "unsupported", code: "review-snippet", message: "Review stars appear only when genuine, approved, visible product reviews exist. None are published until the admin's minimum is reached." },
];

export function validateGraph(p: Product, forSale: boolean, g: { "@graph": N[] } | null): Issue[] {
  const out: Issue[] = [];
  const add = (severity: Severity, code: string, message: string) => out.push({ severity, code, message });
  if (!g) { add("critical", "no-graph", "The category or country of this product was not found, so no schema can be built."); return out; }
  const nodes = g["@graph"];
  const ids = nodes.map((n) => n["@id"]).filter((x): x is string => typeof x === "string");
  const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (dup.length) add("critical", "duplicate-id", `Duplicate @id: ${[...new Set(dup)].join(", ")}`);
  const known = new Set(ids);
  const refs = new Set<string>();
  const walk = (v: unknown, top = true) => {
    if (Array.isArray(v)) return v.forEach((x) => walk(x, false));
    if (v && typeof v === "object") { const o = v as N; if (!top && Object.keys(o).length === 1 && typeof o["@id"] === "string") refs.add(o["@id"] as string); for (const x of Object.values(o)) walk(x, false); }
  };
  nodes.forEach((n) => walk(n));
  const dangling = [...refs].filter((r) => !known.has(r));
  if (dangling.length) add("critical", "dangling-ref", `References to entities that are not in the graph: ${dangling.slice(0, 5).join(", ")}`);
  const by = (t: string) => nodes.filter((n) => n["@type"] === t);
  const prod = by("Product").find((n) => n["@id"] === `https://beigeleads.com/lists/${p.slug}#product`);
  const ds = by("Dataset")[0];
  if (!prod?.name || !prod.description) add("critical", "product-core", "Product needs a name and a description.");
  if (!ds?.name || !ds.description) add("critical", "dataset-core", "Dataset needs a name and a description (Google requires both).");
  if (ds && ds.isAccessibleForFree !== false) add("critical", "dataset-free", "A paid dataset must have isAccessibleForFree: false.");
  const dist = (ds?.distribution as N[] | undefined) ?? [];
  if (dist.some((d) => "contentUrl" in d)) add("critical", "private-url", "A download URL is present in the dataset. Delivery links are private and must never be published.");
  if (/https?:\/\/[^"]*(download|r2\.|\/media-kit\/|delivery)/i.test(JSON.stringify(g))) add("critical", "private-url-text", "The JSON contains a URL that looks like a download or delivery link.");
  const offers = by("Offer"); const agg = prod?.offers as N | undefined;
  const priced = isPriced(p, forSale);
  if (priced) {
    const pk = offeredPackages(p);
    if (!agg) add("critical", "offers-missing", "The list is for sale with real prices but no offers are published.");
    else {
      if (Number(agg.lowPrice) > Number(agg.highPrice)) add("critical", "price-range", "lowPrice is above highPrice.");
      if (agg.offerCount !== offers.length) add("critical", "offer-count", "offerCount does not match the number of Offer entities.");
      if (offers.length !== pk.length) add("critical", "offer-packages", `${pk.length} packages are sold but ${offers.length} offers are published.`);
    }
    for (const o of offers) { const pr = Number(o.price); if (!(pr > 0)) add("critical", "offer-price", `Offer ${o["@id"]} has no valid price.`); if (o.priceCurrency !== "USD") add("critical", "offer-currency", "Offer currency is not USD."); }
    if (!by("MerchantReturnPolicy").length) add("critical", "return-policy", "Offers exist but the return policy entity is missing.");
    // Inconsistencies against the visible product data.
    pk.forEach((x) => { const o = offers.find((q) => q["@id"] === `https://beigeleads.com/lists/${p.slug}#offer-${x.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`); if (o && Math.round(Number(o.price) * 100) !== x.priceUsdCents) add("critical", "price-mismatch", `Package ${x.name}: schema price differs from the catalog price.`); });
    if (!p.placeholderData && p.recordCount && pk.some((x) => x.records > p.recordCount!)) add("critical", "records-mismatch", "A package is larger than the record count of the list.");
  } else {
    if (agg || offers.length) add("critical", "offers-unexpected", "Offers are published for a product that is not for sale, has placeholder data or lacks prices.");
  }
  if (by("FAQPage")[0]) { const n = ((by("FAQPage")[0].mainEntity as unknown[]) ?? []).length; const c = getCategory(p.categorySlug); const k = getCountry(p.countrySlug); if (c && k && n !== getProductFaqs(p, c, k).length) add("critical", "faq-mismatch", "FAQ schema does not match the FAQs shown on the page."); }
  else add("optional", "no-faq", "No FAQs, so no FAQPage markup.");
  // Optional metadata gaps: honest reporting of what the catalog does not know.
  if (!prod?.aggregateRating) add("optional", "no-reviews", "No approved, visible product reviews, so no rating markup (correct).");
  if (!ds?.dateModified) add("optional", "no-date", "No real last-updated date (placeholder data), so dateModified is left out.");
  if (!p.recordCount || p.placeholderData) add("optional", "no-count", "No real record count recorded for this list.");
  if (!sampleRowsOf(p.slug).length) add("optional", "no-sample", "No masked sample rows on the page.");
  if (!p.region && p.scope !== "city") add("optional", "no-subnational", "No state or city on this product; coverage is the whole country.");
  if (p.description.trim().length < 50) add("optional", "short-description", "The product description is under 50 characters; the automatic one is used if empty.");
  add("optional", "unmeasured", "Unique contact count, email/phone/LinkedIn percentages, job-title and seniority breakdowns are not measured per list, so they are not published.");
  return out;
}

export type ProductReport = { slug: string; name: string; status: string; priced: boolean; nodes: number; critical: number; optional: number; issues: Issue[] };
export function reportFor(p: Product): ProductReport {
  const forSale = p.status === "live";
  const g = buildProductGraph(p, forSale, null);
  const issues = validateGraph(p, forSale, g as { "@graph": N[] } | null);
  return { slug: p.slug, name: p.name, status: forSale ? "live" : "draft", priced: isPriced(p, forSale), nodes: g?.["@graph"].length ?? 0, critical: issues.filter((i) => i.severity === "critical").length, optional: issues.filter((i) => i.severity === "optional").length, issues };
}
