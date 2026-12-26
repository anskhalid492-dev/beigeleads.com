import { isListed } from "@/lib/seo/recovery/keepers";
import { SITE_URL } from "@/lib/site";
import { getCategory, getCountry, getProductFaqs, getRelatedProducts, offeredPackages, type Country, type Package, type Product } from "@/lib/catalog";
import { usState } from "@/lib/us-states";
import { productMetaDescription } from "@/lib/product-seo";

/**
 * One server-side JSON-LD @graph per product. Built only from the product's own data: nothing is invented, and a property
 * whose source is empty, placeholder or unmeasured is left out. No AI, no network, no database read (reviews are passed in).
 * Stable @ids: every entity has one fixed address, so the same entity is never described twice on the site.
 */

export const ID = {
  org: `${SITE_URL}/#organization`,
  brand: `${SITE_URL}/#brand`,
  logo: `${SITE_URL}/#logo`,
  site: `${SITE_URL}/#website`,
  catalog: `${SITE_URL}/lists#datacatalog`,
  page: (slug: string) => `${SITE_URL}/lists/${slug}#webpage`,
  product: (slug: string) => `${SITE_URL}/lists/${slug}#product`,
  dataset: (slug: string) => `${SITE_URL}/lists/${slug}#dataset`,
  crumbs: (slug: string) => `${SITE_URL}/lists/${slug}#breadcrumb`,
  faq: (slug: string) => `${SITE_URL}/lists/${slug}#faq`,
  offer: (slug: string, pkg: string) => `${SITE_URL}/lists/${slug}#offer-${pkg.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
  policy: `${SITE_URL}/legal/refund-replacement#return-policy`,
  country: (code: string) => `${SITE_URL}/#place-${code.toLowerCase()}`,
  area: (cc: string, s: string) => `${SITE_URL}/#place-${cc.toLowerCase()}-${s}`,
  industry: (slug: string) => (isListed(`/lists/${slug}`) ? `${SITE_URL}/lists/${slug}#industry` : `${SITE_URL}/lists#industry-${slug}`),
  industrySet: `${SITE_URL}/lists#industries`,
};

export type ReviewInput = { count: number; average: number | null; items: { rating: number; comment: string; name: string; date: number }[] } | null;
type Node = Record<string, unknown>;

const iso = (d: string | null) => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : null);
const clean = <T extends Node>(o: T): T => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && v.length === 0))) as T;
const pv = (name: string, value: string | number, extra: Node = {}): Node => ({ "@type": "PropertyValue", name, value, ...extra });
const FORMATS: Record<string, [string, string]> = { csv: ["CSV", "text/csv"], excel: ["XLSX", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"], xlsx: ["XLSX", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"], txt: ["TXT", "text/plain"] };

/** Formats come from the product's own "File formats" text; empty = the site-wide statement "CSV, Excel or TXT". */
export function formatsOf(p: Product): { name: string; mime: string }[] {
  const text = (p.fileFormats ?? "CSV, Excel or TXT").toLowerCase();
  const out: { name: string; mime: string }[] = [];
  for (const [k, [name, mime]] of Object.entries(FORMATS)) if (text.includes(k) && !out.some((o) => o.name === name)) out.push({ name, mime });
  return out.length ? out : [{ name: "CSV", mime: "text/csv" }, { name: "XLSX", mime: FORMATS.xlsx[1] }, { name: "TXT", mime: "text/plain" }];
}

/** A product is "priced" (offers published) only when it is for sale, not placeholder, and every package has a real price. */
export const isPriced = (p: Product, forSale: boolean) => forSale && !p.placeholderData && offeredPackages(p).length > 0 && offeredPackages(p).every((x) => x.priceUsdCents > 0);

function placeNodes(p: Product, k: Country): { nodes: Node[]; refs: Node[] } {
  const nodes: Node[] = []; const refs: Node[] = [];
  const country: Node = clean({ "@type": "Country", "@id": ID.country(k.code), name: k.name, identifier: /^[A-Z]{2}$/.test(k.code) ? k.code : undefined });
  nodes.push(country);
  let top: Node = country;
  if (p.region) {
    const st = k.code === "US" ? usState(p.region) : undefined;
    const name = st?.name ?? p.region;
    const s = (st?.slug ?? p.region.toLowerCase().replace(/[^a-z0-9]+/g, "-")).replace(/^-|-$/g, "");
    const area: Node = { "@type": "AdministrativeArea", "@id": ID.area(k.code, s), name, containedInPlace: { "@id": ID.country(k.code) } };
    nodes.push(area); top = area;
  }
  if (p.scope === "city" && p.citySlug) {
    // The city name is read from the product title only when the city slug is not otherwise known; no coordinates or external ids are invented.
    const cname = p.citySlug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    const city: Node = { "@type": "City", "@id": ID.area(k.code, `city-${p.citySlug}`), name: cname, containedInPlace: { "@id": top["@id"] } };
    nodes.push(city); top = city;
  }
  refs.push({ "@id": top["@id"] });
  return { nodes, refs };
}

function offerNode(p: Product, pk: Package, productId: string): Node {
  return {
    "@type": "Offer", "@id": ID.offer(p.slug, pk.name), name: `${p.name} — ${pk.name}`, url: `${SITE_URL}/lists/${p.slug}`,
    price: (pk.priceUsdCents / 100).toFixed(2), priceCurrency: "USD", availability: "https://schema.org/InStock",
    itemOffered: { "@id": productId }, seller: { "@id": ID.org },
    // Owner fact (section 42): delivery is mostly instant, in some cases up to 12 hours.
    deliveryLeadTime: { "@type": "QuantitativeValue", maxValue: 12, unitCode: "HUR" },
    eligibleQuantity: { "@type": "QuantitativeValue", value: pk.records, unitText: "records" },
    additionalProperty: [pv("Records in package", pk.records)],
    hasMerchantReturnPolicy: { "@id": ID.policy },
  };
}

export function buildProductGraph(p: Product, forSale: boolean, reviews: ReviewInput = null): { "@context": string; "@graph": Node[] } | null {
  const c = getCategory(p.categorySlug); const k = getCountry(p.countrySlug);
  if (!c || !k) return null;
  const url = `${SITE_URL}/lists/${p.slug}`;
  const priced = isPriced(p, forSale);
  const real = !p.placeholderData;
  const pkgs = offeredPackages(p);
  const description = (p.description?.trim() || productMetaDescription(p, c, k)).slice(0, 5000);
  const modified = real ? iso(p.lastVerified) : null;
  const formats = formatsOf(p);
  const { nodes: places, refs: placeRefs } = placeNodes(p, k);
  const general = c.kind === "general";
  const crumbs = [
    { name: "Home", href: "/" }, { name: "Lists", href: "/lists" },
    general ? { name: `${k.name} Business Email Lists`, href: `/lists/${k.slug}-business-email-lists` } : { name: c.name, href: `/lists/${c.slug}` },
    { name: p.name, href: `/lists/${p.slug}` },
  ];
  const related = getRelatedProducts(p, 6);
  const faqs = getProductFaqs(p, c, k);
  const fieldNames = p.fields;

  const graph: Node[] = [];
  // Organization, Brand, logo and site: shared by every page (same @id everywhere).
  graph.push({ "@type": "Organization", "@id": ID.org, name: "BeigeLeads", url: SITE_URL, logo: { "@id": ID.logo }, brand: { "@id": ID.brand } });
  graph.push({ "@type": "ImageObject", "@id": ID.logo, url: `${SITE_URL}/brand/png/beigeleads-symbol-light.png`, contentUrl: `${SITE_URL}/brand/png/beigeleads-symbol-light.png`, caption: "BeigeLeads logo" });
  graph.push({ "@type": "Brand", "@id": ID.brand, name: "BeigeLeads", url: SITE_URL, logo: { "@id": ID.logo } });
  graph.push({ "@type": "WebSite", "@id": ID.site, url: SITE_URL, name: "BeigeLeads", publisher: { "@id": ID.org } });
  graph.push({ "@type": "DataCatalog", "@id": ID.catalog, name: "BeigeLeads ready-made contact databases", url: `${SITE_URL}/lists`, publisher: { "@id": ID.org } });
  graph.push({ "@type": "DefinedTermSet", "@id": ID.industrySet, name: "BeigeLeads list categories", url: `${SITE_URL}/lists` });
  graph.push(clean({ "@type": "DefinedTerm", "@id": ID.industry(c.slug), name: general ? "Business databases" : c.name, ...(isListed(`/lists/${c.slug}`) ? { url: `${SITE_URL}/lists/${c.slug}` } : {}), inDefinedTermSet: { "@id": ID.industrySet } }));
  graph.push(...places);

  graph.push(clean({
    "@type": "WebPage", "@id": ID.page(p.slug), url, name: p.seoTitle?.trim() || p.name, description,
    isPartOf: { "@id": ID.site }, breadcrumb: { "@id": ID.crumbs(p.slug) }, mainEntity: { "@id": ID.product(p.slug) },
    about: [{ "@id": ID.dataset(p.slug) }], dateModified: modified ?? undefined, inLanguage: "en",
  }));
  graph.push({ "@type": "BreadcrumbList", "@id": ID.crumbs(p.slug), itemListElement: crumbs.filter((x, i) => i === crumbs.length - 1 || isListed(x.href)).map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: `${SITE_URL}${x.href}` })) });

  // Dataset: the contact list itself. Paid, so isAccessibleForFree is false. No contentUrl: the delivery link is private and is never published.
  graph.push(clean({
    "@type": "Dataset", "@id": ID.dataset(p.slug), name: p.name, description, url,
    isAccessibleForFree: false,
    creator: { "@id": ID.org }, publisher: { "@id": ID.org }, includedInDataCatalog: { "@id": ID.catalog },
    keywords: [c.name, k.name, p.region, p.channel ? `${p.channel} list` : "business email list", "B2B contact database"].filter(Boolean),
    spatialCoverage: placeRefs, about: { "@id": ID.industry(c.slug) },
    variableMeasured: fieldNames.slice(0, 80).map((f) => ({ "@type": "PropertyValue", name: f, description: "Data field included in the file" })),
    distribution: formats.map((f) => ({ "@type": "DataDownload", encodingFormat: f.mime, name: `${p.name} (${f.name})`, description: "Delivered by email after payment. The download link is private and not published." })),
    dateModified: modified ?? undefined,
    size: real && p.recordCount ? `${p.recordCount} records` : undefined,
    license: `${SITE_URL}/legal/terms`,
    usageInfo: `${SITE_URL}/legal/lawful-use`,
    measurementTechnique: "Records are collected from public sources, enriched, and each email address is checked by SMTP verification before delivery. The list is refreshed every 90 days.",
    isBasedOn: `${SITE_URL}/data-sources`,
  }));

  // Product + offers. Packages differ only in record volume (one product, several sizes): an AggregateOffer holding one Offer per package
  // (not ProductGroup: packages are not variants with their own page, colour or size SKUs).
  const productNode: Node = clean({
    "@type": "Product", "@id": ID.product(p.slug), name: p.name, description, url, sku: p.slug,
    category: `${c.name} contact database, ${k.name}`, brand: { "@id": ID.brand }, manufacturer: { "@id": ID.org },
    audience: { "@type": "BusinessAudience", name: `Sales, marketing and recruiting teams that contact ${c.reachLabel}` },
    subjectOf: { "@id": ID.dataset(p.slug) }, isRelatedTo: related.map((r) => ({ "@id": ID.product(r.slug) })),
    additionalProperty: [
      pv("Product type", "Digital contact database file (no physical item)"),
      pv("Purchase model", "One-time purchase, no subscription, no account required"),
      pv("File formats", formats.map((f) => f.name).join(", ")),
      pv("Free sample", "Masked sample on the page and free sample by email"),
      pv("Delivery", "Emailed link, usually instant and up to 12 hours"),
      pv("Data fields available", p.fieldCount ?? fieldNames.length),
      real && p.recordCount ? pv("Largest package records", p.recordCount) : null,
      modified ? pv("Last updated", modified) : null,
    ].filter(Boolean),
  });
  if (priced) {
    const prices = pkgs.map((x) => x.priceUsdCents);
    productNode.offers = {
      "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: (Math.min(...prices) / 100).toFixed(2), highPrice: (Math.max(...prices) / 100).toFixed(2),
      offerCount: pkgs.length, availability: "https://schema.org/InStock", url, offers: pkgs.map((x) => ({ "@id": ID.offer(p.slug, x.name) })),
    };
    for (const x of pkgs) graph.push(offerNode(p, x, ID.product(p.slug)));
    // Return/replacement terms are published only where an Offer exists. Source: /legal/refund-replacement (section 25): 30-day claim window.
    graph.push({ "@type": "MerchantReturnPolicy", "@id": ID.policy, applicableCountry: "US", returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow", merchantReturnDays: 30, merchantReturnLink: `${SITE_URL}/legal/refund-replacement` });
    // Only the window and the policy link are stated: the policy itself (replacement first, proportional refund otherwise) stays authoritative.
  }
  if (reviews && reviews.count > 0 && reviews.average) {
    productNode.aggregateRating = { "@type": "AggregateRating", ratingValue: reviews.average, reviewCount: reviews.count, bestRating: 5, worstRating: 1 };
    productNode.review = reviews.items.slice(0, 5).map((r) => clean({ "@type": "Review", reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 }, author: { "@type": "Person", name: r.name }, reviewBody: r.comment, datePublished: r.date ? new Date(r.date * 1000).toISOString().slice(0, 10) : undefined }));
  }
  graph.push(productNode);
  for (const r of related) graph.push({ "@type": "Product", "@id": ID.product(r.slug), name: r.name, url: `${SITE_URL}/lists/${r.slug}` });
  if (faqs.length) graph.push({ "@type": "FAQPage", "@id": ID.faq(p.slug), isPartOf: { "@id": ID.page(p.slug) }, mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });

  // Drop undefined keys from every node (JSON.stringify would, but the validator reads the object).
  return { "@context": "https://schema.org", "@graph": graph.map((n) => clean(n)) };
}
