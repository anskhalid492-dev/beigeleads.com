import { listedLists } from "@/lib/seo/recovery/keepers";
// Catalog access layer. TEMPORARY: reads static placeholder data.
// When D1 has real data, re-implement these functions with getDb() and keep the signatures,
// so pages do not change. Tracked in TODO-BEFORE-LAUNCH.md.

export type Category = {
  slug: string;
  name: string;
  blurb: string;
  description: string;
  buyers: readonly string[];
  /** "Dentist" -> "Dentist Email List" */
  singular: string;
  /** "dental businesses" -> "Ready to reach dental businesses?" */
  reachLabel: string;
  /** Who uses this database: shown as the "Who uses this database" section. */
  useCases: readonly { name: string; text: string }[];
  /** "general" = all businesses (not one industry). Kept out of industry pickers and menus. */
  kind?: "industry" | "general";
  /** Created by the WooCommerce import (section 91). It has no category page of its own yet. */
  imported?: boolean;
};

export type Country = { slug: string; code: string; name: string };
export type City = { slug: string; name: string; countrySlug: string };

export type Product = {
  slug: string;
  categorySlug: string;
  /** Further categories this product is also listed under (admin choice). The primary category above stays its main one. */
  extraCategories?: readonly string[];
  countrySlug: string;
  title: string;
  // null means "not known yet". Never show an invented number.
  recordCount: number | null;
  lastVerified: string | null;
  status: "draft" | "live";
  fields: readonly string[];
  /** Display name used in headings, e.g. "Dentist Email List". */
  name: string;
  description: string;
  /** PLACEHOLDER: no measurement method exists yet. Never show as a promise. */
  accuracyPct: number | null;
  packages: readonly Package[];
  /** true while record count, dates, accuracy and prices are placeholders. Blocks launch. */
  placeholderData: boolean;
  /** Geographic scope. Default: the whole country. */
  scope?: "country" | "city";
  citySlug?: string;
  /** Imported from WooCommerce (section 91). Fields, verification date and accuracy are unknown for these lists. */
  imported?: boolean;
  /** "business-email" | "consumer-email" | "phone" | "email" (imported lists only). */
  channel?: string;
  /** US state for imported state lists. */
  region?: string;
  /** Admin-edited SEO text for imported lists (section 95). */
  seoTitle?: string;
  metaDescription?: string;
  /** Admin-edited display texts (section 96). Empty = automatic. */
  fileFormats?: string;
  /** The admin chose this list's data fields by hand (section 156): `fields` is shown as is instead of the full catalog. */
  fieldsCustom?: boolean;
  /** FAQs written by the admin (section 164). Empty = the automatic ones from `autoProductFaqs`. */
  faqs?: readonly { q: string; a: string }[];
  /** Owner-declared number of fields to state (local business lists: 74). Falls back to fields.length. */
  fieldCount?: number;
  coverage?: string;
  /** Real masked sample rows entered by the owner (section 97). */
  samples?: readonly { business: string; address: string; city: string; phone: string; email: string; website: string; category?: string }[];
};

export type Package = {
  name: string;
  records: number;
  priceUsdCents: number;
  highlighted?: boolean;
};

import { FIELD_NAMES, LOCAL_FIELD_COUNT, LOCAL_FIELD_NAMES, PRODUCT_VERIFIED, fieldSummary } from "@/lib/product-fields";
export const FIELDS = [
  "Business name",
  "Address",
  "City",
  "Country",
  "Phone",
  "Email",
  "Website",
] as const;

const categories: readonly Category[] = [
  {
    slug: "dentists",
    name: "Dentists",
    blurb: "Practices and clinics",
    description: "Contact details for dental practices and clinics.",
    buyers: ["Dental equipment suppliers", "Practice-software vendors", "Marketing agencies", "Recruiters"],
    singular: "Dentist",
    reachLabel: "dental businesses",
    useCases: [
      { name: "Dental equipment suppliers", text: "Introduce chairs, scanners and instruments to the practices that buy them." },
      { name: "Dental software companies", text: "Reach practice owners who choose scheduling, imaging and billing software." },
      { name: "Dental marketing agencies", text: "Build prospect lists of practices that want more new patients." },
      { name: "Healthcare technology providers", text: "Find clinics that could use patient communication and records tools." },
      { name: "Dental product manufacturers", text: "Get supplies and consumables in front of the people who order them." },
      { name: "Healthcare recruiters", text: "Contact practices that may be hiring hygienists, assistants and dentists." },
    ],
  },
  {
    slug: "restaurants",
    name: "Restaurants",
    blurb: "Restaurants, cafés and bars",
    description: "Contact details for restaurants, cafés, bars and bakeries.",
    buyers: ["Food and drink suppliers", "POS and delivery software", "Local marketing agencies", "Equipment sellers"],
    singular: "Restaurant",
    reachLabel: "restaurants",
    useCases: [
      { name: "Food and drink suppliers", text: "Offer ingredients, beverages and packaging directly to the kitchens that use them." },
      { name: "POS and ordering software", text: "Reach owners who choose point-of-sale, booking and delivery tools." },
      { name: "Local marketing agencies", text: "Pitch reviews, social media and local advertising to venues in one city." },
      { name: "Kitchen equipment sellers", text: "Sell ovens, refrigeration and smallwares to new and growing venues." },
      { name: "Payment and payroll providers", text: "Approach restaurants that run on thin margins and busy shifts." },
      { name: "Hospitality recruiters", text: "Contact venues that may be hiring chefs, servers and managers." },
    ],
  },
  {
    slug: "ski-shops",
    name: "Ski shops",
    blurb: "Retail, rental and repair",
    description: "Contact details for ski and snowboard retailers, rental shops and repair services.",
    buyers: ["Outdoor-gear brands", "Wholesalers", "Seasonal marketing agencies", "Rental-software vendors"],
    singular: "Ski Shop",
    reachLabel: "ski shops",
    useCases: [
      { name: "Outdoor-gear brands", text: "Find stockists for skis, boards, boots and outerwear." },
      { name: "Wholesalers and distributors", text: "Open new retail accounts before the season starts." },
      { name: "Seasonal marketing agencies", text: "Pitch campaigns timed to the winter rush." },
      { name: "Rental-software vendors", text: "Reach shops that run equipment rental and booking." },
      { name: "Repair and tuning suppliers", text: "Sell workshop tools and wax to shops with repair benches." },
      { name: "Resort and travel partners", text: "Build partnerships with shops near the slopes." },
    ],
  },
  {
    slug: "business",
    kind: "general",
    name: "Business",
    blurb: "Businesses of every kind",
    description: "Contact details for businesses across industries.",
    buyers: ["B2B sales teams", "Marketing agencies", "Recruitment firms", "Market research teams", "Business development teams"],
    singular: "Business",
    reachLabel: "businesses",
    useCases: [
      { name: "B2B sales teams", text: "Build prospect lists by city and reach local businesses with one message." },
      { name: "Marketing agencies", text: "Plan campaigns for clients who sell to businesses in a specific market." },
      { name: "Recruitment firms", text: "Find employers in the regions where you place candidates." },
      { name: "Market research teams", text: "Reach businesses for surveys, interviews and panels." },
      { name: "Business development teams", text: "Map potential partners, resellers and distributors." },
    ],
  },
];

const countries: readonly Country[] = [
  { slug: "united-states", code: "US", name: "United States" },
  { slug: "germany", code: "DE", name: "Germany" },
];

// Owner data (20 Nov 2026): full Germany 4,000,000 records, Berlin 200,000+ (entered as 200,000), last updated 2026-10-31.
// Other German cities are added only when the owner supplies their data. [slug, name, records]
const DE_CITIES: readonly [string, string, number][] = [["berlin", "Berlin", 200_000]];
const DE_VERIFIED = "2026-10-31";

const cities: readonly City[] = [
  { slug: "denver", name: "Denver", countrySlug: "united-states" },
  { slug: "chicago", name: "Chicago", countrySlug: "united-states" },
  ...DE_CITIES.map(([slug, name, records]) => ({ slug, name, countrySlug: "germany" })),
];

// PLACEHOLDER DATA (owner-approved for development, Nov 2026): 100,000 records, accuracy 95%,
// verified 59 days before 2026-11-16, $99 starter price. Tier sizes and the two higher prices are
// extrapolated placeholders. All of it must be replaced by real pipeline output before launch
// (TODO-BEFORE-LAUNCH.md). `placeholderData` makes the page say so out loud.
// Owner reference prices (20 Nov 2026): Starter $99 / 100,000, Professional $199 / 1,000,000+, Complete $299 / 5,000,000.
// A package is offered only when the list really holds at least that many records (see `offeredPackages`).
const PLACEHOLDER_PACKAGES: readonly Package[] = [
  { name: "Starter", records: 100_000, priceUsdCents: 9_900 },
  { name: "Professional", records: 1_000_000, priceUsdCents: 19_900, highlighted: true },
  { name: "Complete", records: 5_000_000, priceUsdCents: 29_900 },
];

const usProducts: readonly Product[] = categories.filter((c) => c.kind !== "general").map((c) => ({
  slug: `${c.slug}-us`,
  categorySlug: c.slug,
  countrySlug: "united-states",
  title: `${c.name} in the United States`,
  name: `${c.singular} Email List`,
  description: `Business contact details for ${c.reachLabel} in the United States: name, address, phone, email and website, with a masked sample you can inspect before you pay.`,
  recordCount: 100_000,
  lastVerified: "2026-09-18",
  accuracyPct: 95,
  packages: PLACEHOLDER_PACKAGES,
  placeholderData: true,
  status: "draft" as const,
  fields: FIELDS,
}));

// Germany (owner data, 20 Nov 2026). Accuracy 95% = the refund-policy target (owner request), not a measured result. Prices are the owner's reference packages.
const deFull: Product = {
  slug: "germany-business-email-database",
  categorySlug: "business", countrySlug: "germany", scope: "country",
  title: "Business contacts in Germany",
  name: "Germany Business Email Database",
  description: "Business contact details for companies across Germany: name, address, phone, email and website, with a masked sample you can inspect before you pay.",
  recordCount: 4_000_000, lastVerified: DE_VERIFIED, accuracyPct: 95, packages: PLACEHOLDER_PACKAGES, placeholderData: false, status: "live", fields: FIELDS,
};
const deCityProducts: readonly Product[] = DE_CITIES.map(([slug, name, records]) => ({
  slug: `${slug}-business-email-list`,
  categorySlug: "business", countrySlug: "germany", scope: "city" as const, citySlug: slug,
  title: `Business contacts in ${name}, Germany`,
  name: `${name} Business Email List`,
  description: `Business contact details for companies in ${name}, Germany: name, address, phone, email and website, with a masked sample you can inspect before you pay.`,
  recordCount: records, lastVerified: DE_VERIFIED, accuracyPct: 95, packages: PLACEHOLDER_PACKAGES, placeholderData: false, status: "live" as const, fields: FIELDS,
}));
const staticProducts: readonly Product[] = [...usProducts, deFull, ...deCityProducts];
const products = staticProducts;

// Imported catalog (section 91). The sync getters below include it once `registerImported` has run for this request/isolate
// (see lib/catalog-db.ts `hydrateCatalog`). Before that, or when the import tables do not exist, nothing changes.
let importedProducts: readonly Product[] = [];
const importedCategories = new Map<string, Category>();
const importedCountries = new Map<string, Country>();
let hiddenStatic: ReadonlySet<string> = new Set();
let slugAliases: ReadonlyMap<string, string> = new Map(); // old slug -> current slug (renamed products)
import { LOCAL_SAMPLE_ROWS } from "@/lib/local-sample";
import { WIDE_COLUMNS, WIDE_ROWS } from "@/lib/wide-sample";
type SampleRowT = NonNullable<Product["samples"]>[number];
let defaultSample: readonly SampleRowT[] = []; // the owner's one real masked sample, used by every product without its own (section 99)
/** The rows to show for a product: its own real sample, else the site-wide real sample, else none. Never invented rows. */
const WIDE_CATS = new Set(["business-email-lists", "job-titles"]);
/** Full-width masked sample (all 26 data points) for Business Email Lists and Job Titles products. A job-title product shows its own title in the Title column. */
/** Rows of the wide sample that belong to the product's own country (worldwide products keep all rows). No real rows for that country = none, so no other country is ever shown. */
function wideRowsFor(p: Product): readonly (readonly string[])[] {
  const name = getCountry(p.countrySlug)?.name;
  if (!name || p.countrySlug === "worldwide") return WIDE_ROWS;
  const ci = WIDE_COLUMNS.indexOf("Country");
  return WIDE_ROWS.filter((r) => r[ci].toLowerCase() === name.toLowerCase());
}
export function wideSampleOf(slug: string): { columns: readonly string[]; rows: readonly (readonly string[])[] } | null {
  const p = getProduct(slug);
  if (!p || p.samples?.length || !WIDE_CATS.has(p.categorySlug)) return null;
  const base = wideRowsFor(p);
  if (!base.length) return null;
  const ti = WIDE_COLUMNS.indexOf("Title");
  const label = p.categorySlug === "job-titles" ? productSubject(p, "").split(" ").filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(" ") : "";
  return { columns: WIDE_COLUMNS, rows: label ? base.map((r) => r.map((c, i) => (i === ti ? label : c))) : base };
}
export function sampleRowsOf(slug: string): readonly SampleRowT[] {
  const p = getProduct(slug);
  if (p?.samples?.length) return p.samples;
  if (p && WIDE_CATS.has(p.categorySlug)) { const ix = (n: string) => WIDE_COLUMNS.indexOf(n as never); return wideRowsFor(p).map((r) => ({ business: r[ix("Company")], address: r[ix("Company Address")], city: r[ix("City")], phone: r[ix("Company Phone")], email: r[ix("Email")], website: r[ix("Website")].replace(/^https?:\/\//, "").replace(/^www\./, ""), category: r[ix("Industry")] })); }
  // Every Local Businesses Database product shows the owner's masked HVAC file; the Category column carries the product's own subject.
  // Only HVAC lists show the HVAC file: other trades (dentists, landscapers...) must not show HVAC companies (owner, 7 Dec 2026). They fall through to the default sample, or the "request a free sample" panel.
  if (p?.categorySlug === "local-businesses-database" && /\b(hvac|heating|cooling|air[ -]?condition\w*|furnace)\b/i.test(`${p.name} ${p.title ?? ""} ${p.slug}`)) { const label = titleSubject(p); return LOCAL_SAMPLE_ROWS.map((r) => ({ ...r, category: label })); }
  return defaultSample;
}
const NAME_NOISE = /\b(emails?|e-mails?|phones?|numbers?|lists?|databases?|mailing|contacts?|leads?|data|directory|b2b|b2c|usa|us|united states|america|american|worldwide|global|updated|verified|new|latest|business(?:es)?)\b/gi;
/** The audience named in a product's own title ("10,000 USA Landscapers Email Database 2027 Updated List" -> "landscapers"). Falls back to the category word only when nothing is left. */
export function productSubject(p: Pick<Product, "name" | "countrySlug" | "region">, fallback = "local businesses"): string {
  let s = p.name.replace(/\([^)]*\)/g, " ").replace(/\b\d[\d,.]*\s*[kKmM]?\+?/g, " ").replace(/\b20\d\d\b/g, " ");
  if (p.region) s = s.replace(new RegExp(`\\b${p.region.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi"), " ");
  const k = getCountry(p.countrySlug); if (k?.name) s = s.replace(new RegExp(`\\b${k.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi"), " ");
  s = s.replace(NAME_NOISE, " ").replace(/\b(in|for|the|of)\b\s*$/i, " ").replace(/\s*[-–—|:,]+\s*/g, " ").replace(/\s{2,}/g, " ").trim().toLowerCase();
  return s.length >= 3 ? s.slice(0, 60) : fallback;
}
const titleSubject = (p: Product) => productSubject(p, "Local businesses").split(" ").map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w)).join(" ");
export const getDefaultSample = (): readonly SampleRowT[] => defaultSample;
export function registerImported(x: { products: readonly Product[]; categories: readonly Category[]; countries: readonly Country[]; hidden?: readonly string[]; aliases?: Readonly<Record<string, string>>; defaultSample?: readonly SampleRowT[] }) {
  importedProducts = x.products;
  defaultSample = x.defaultSample ?? [];
  hiddenStatic = new Set([...(x.hidden ?? []), ...Object.keys(x.aliases ?? {})]);
  slugAliases = new Map(Object.entries(x.aliases ?? {}));
  importedCategories.clear(); importedCountries.clear();
  for (const c of x.categories) importedCategories.set(c.slug, c);
  for (const c of x.countries) importedCountries.set(c.slug, c);
}
// A database row with the same slug REPLACES the built-in product (built-ins edited in the admin); an unpublished built-in is hidden.
let rawKey: [readonly Product[], ReadonlySet<string>] | null = null;
let rawVal: readonly Product[] = [];
const rawProducts = (): readonly Product[] => {
  if (!importedProducts.length && !hiddenStatic.size) return staticProducts;
  if (rawKey && rawKey[0] === importedProducts && rawKey[1] === hiddenStatic) return rawVal;
  const over = new Set(importedProducts.map((p) => p.slug));
  rawKey = [importedProducts, hiddenStatic];
  rawVal = [...staticProducts.filter((p) => !over.has(p.slug) && !hiddenStatic.has(p.slug)), ...importedProducts];
  return rawVal;
};

// Every product page states the same field catalog and verification date (owner decision, 20 Nov 2026). No accuracy percentage is shown or passed on (owner, 26 Dec 2026).
let normFrom: readonly Product[] | null = null;
let normTo: readonly Product[] = [];
const allProducts = (): readonly Product[] => {
  const raw = rawProducts();
  if (raw !== normFrom) { normFrom = raw; normTo = raw.map((p) => ({ ...p, fields: p.fieldsCustom && p.fields.length ? p.fields : p.categorySlug === "local-businesses-database" ? LOCAL_FIELD_NAMES : FIELD_NAMES, ...(p.categorySlug === "local-businesses-database" && !(p.fieldsCustom && p.fields.length) ? { fieldCount: LOCAL_FIELD_COUNT } : {}), lastVerified: p.lastVerified && p.lastVerified > PRODUCT_VERIFIED ? p.lastVerified : PRODUCT_VERIFIED, accuracyPct: null })); }
  return normTo;
};
/** The products defined in code (used to copy them into the database). */
export const getStaticProducts = () => staticProducts;

/** Packages a buyer may be offered. A package larger than the list's real record count is never offered.
 *  While a list is still placeholder data the count is unknown, so every configured package is shown (the page says so). */
export const offeredPackages = (p: Product): readonly Package[] =>
  p.placeholderData || p.recordCount === null ? (p.packages ?? []) : (p.packages ?? []).filter((k) => k.records <= (p.recordCount ?? 0));

export const formatUsd = (cents: number) =>
  `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;

/** Lowest price among the packages actually offered (a package larger than the real record count is never shown, so it must not set the "from" price). */
export const startingPriceCents = (p: Product) => {
  const list = offeredPackages(p).filter((x) => x.priceUsdCents > 0);
  return list.length ? Math.min(...list.map((x) => x.priceUsdCents)) : null;
};

/** Other products to link to and recommend, most related first: same industry (other markets), then same market and channel, then same state. */
export const getRelatedProducts = (p: Product, limit = 3) => {
  const score = (x: Product) =>
    Number(x.categorySlug === p.categorySlug) * 8 + Number(x.countrySlug === p.countrySlug) * 4 + Number(!!x.channel && x.channel === p.channel) * 2 + Number(!!p.region && x.region === p.region);
  // Ties are broken by a stable hash of the pair, so links spread over many products instead of always pointing at the same few.
  const h = (x: Product) => { let n = 2166136261; for (const ch of `${p.slug}|${x.slug}`) n = Math.imul(n ^ ch.charCodeAt(0), 16777619); return n >>> 0; };
  return getListedProducts().filter((x) => x.slug !== p.slug).map((x) => [score(x), h(x), x] as const).sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, limit).map((r) => r[2]);
};

export type ProductFaq = readonly [question: string, answer: string];

/**
 * Product-specific FAQs. TEMPORARY: templates filled from product data. When the admin panel
 * exists, read the `product_faqs` table (rows per product) and fall back to these.
 */
export function getProductFaqs(p: Product, c: Category, k: Country): ProductFaq[] {
  if (p.faqs?.length) return p.faqs.map((f) => [f.q, f.a] as const);
  return autoProductFaqs(p, c, k);
}

/** The automatic FAQs: search-style questions (what people type into Google), each answered directly in the first sentence, from the product's own data and our published policies only. */
export function autoProductFaqs(p: Product, c: Category, k: Country): ProductFaq[] {
  // The product's OWN audience keyword ("landscapers"), never the category word ("local businesses database").
  const subj = productSubject(p, c.singular.toLowerCase());
  const verified = p.lastVerified ?? null;
  const real = !p.placeholderData && p.status === "live";
  const offered = offeredPackages(p).filter((x) => x.priceUsdCents > 0);
  const from = offered.length ? Math.min(...offered.map((x) => x.priceUsdCents)) : null;
  const countText = p.recordCount === null || p.placeholderData ? null : `${p.recordCount.toLocaleString("en-US")} records`;
  const place = p.coverage?.trim() || k.name;
  const local = p.categorySlug === "local-businesses-database";
  const faqs: ProductFaq[] = [
    [`What is included in the ${subj} email list for ${place}?`,
      `It is a ready-made ${subj} email database for ${place}, sold as a file you download and keep. Each record is a business with contact details, so you can load it into your email tool or CRM and start outreach.${countText ? ` The list holds ${countText}.` : ""}`],
    [`What contact details come with each ${subj} record?`, p.fields.length
      ? `Each record can include ${fieldSummary(p.fields).toLowerCase()}. Not every business publishes every detail, so some cells can be empty. The fields section above shows what the file can contain.`
      : "The exact columns depend on the list. Request the free sample to see the fields and a set of masked rows before you buy."],
    [`How much does a ${subj} contact list cost?`, from !== null
      ? `${p.name} is sold in ${offered.length} one-time package${offered.length === 1 ? "" : "s"}: ${offered.map((x) => `${x.name} is ${x.records.toLocaleString("en-US")} records for $${(x.priceUsdCents / 100).toLocaleString("en-US", { maximumFractionDigits: 2 })} (about $${((x.priceUsdCents / 100) / (x.records / 1000)).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} per 1,000 records)`).join("; ")}. Each price is paid once, with no subscription, no per-export fee and no account.`
      : "You pay once per package, with no subscription and no per-export fee. Package sizes and prices show in the pricing section once the list is on sale."],
    ["Do I pay once, or is there a monthly fee?", "You pay once, download the file and keep it. There are no credits, seats or renewals, and no account is needed. Payment is in crypto, and checkout shows the coins that are open."],
    [`Can I see a sample of the ${subj} mailing list before I buy?`, "Yes. Request a free sample by email, or look at the masked sample rows on this page. Sample files only contain masked data, so you can check the layout and fields before you pay."],
    [`How are the ${subj} email addresses checked?`, "Our team checks email addresses with SMTP checks, and BeigeLeads refreshes its databases every 90 days. No check is perfect, because some mail servers accept every address, so a small share can still bounce. The Refund & Returns policy explains what we do about that."],
    [`What if many ${subj} emails bounce when I send?`, "If more than 5% of the emails bounce, we replace the bounced emails until the list is back to 95%. If a replacement is not possible, you get a proportional refund in crypto. The Refund & Returns policy has the claim window and the steps."],
    ["How fresh is this data?", verified
      ? `All BeigeLeads databases are refreshed every 90 days. This list was last updated on ${verified}.`
      : "All BeigeLeads databases are refreshed every 90 days. The last updated date for this list shows on the page once it is set."],
    [`Does this ${subj} database cover only ${place}?`, `This list covers ${place}. For another country, state or city, browse the other lists or ask for a custom ${subj} database.`],
    ["How long until I get the file after payment?", "Once your payment is confirmed, we email you the download link. Delivery is mostly instant and takes up to 12 hours at most in some cases. You can download the file as many times as you like."],
    ["Which file type will I receive, and does it open in my CRM?", `${p.fileFormats?.trim() || "CSV, Excel or TXT"}. These open in Excel, Google Sheets and most email tools and CRMs.`],
    [`Is it legal to send cold emails to ${subj}?`, `Yes, it is legal to send cold emails to ${subj} in many countries, as long as you follow the rules where you and the contact are based, such as CAN-SPAM in the US. You are responsible for how you use the data. Read the lawful use policy and the GDPR, CAN-SPAM and CASL pages before you send. We are not a law firm and this is not legal advice.`],
    [`Can you build a ${subj} email list for one city or a narrower niche?`, "Yes. Use the custom list page to describe the places, fields and size you need. We review each request and tell you what is possible."],
  ];
  if (local) faqs.push(["Do you offer more local businesses email databases?", "Yes. Beyond this list, BeigeLeads has many more local business email databases, grouped by trade and by place, such as home services, health and wellness, restaurants and local shops. Browse more local businesses email databases and pick the audience that matches your outreach. If your trade is not listed, the custom list page lets you request it."]);
  return faqs;
}

export const getCategories = () => categories.filter((c) => c.kind !== "general");
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug) ?? importedCategories.get(slug);
export const getCountries = () => countries;
export const getCountry = (slug: string) => countries.find((c) => c.slug === slug) ?? importedCountries.get(slug);
export const getCities = (countrySlug: string) => cities.filter((c) => c.countrySlug === countrySlug);
export const getCity = (countrySlug: string, slug: string) =>
  cities.find((c) => c.countrySlug === countrySlug && c.slug === slug);
/** True when the product is filed under this category as its main one or as an extra one. */
export const inCategory = (p: Pick<Product, "categorySlug" | "extraCategories">, slug: string) => p.categorySlug === slug || !!p.extraCategories?.includes(slug);
export const getProducts = (categorySlug?: string) =>
  categorySlug ? allProducts().filter((p) => inCategory(p, categorySlug)) : allProducts();
/** Lists whose page is in the sitemaps. Use this for every grid, hub and Related block (section 208); getProducts() stays the full, buyable catalog. */
export const getListedProducts = (categorySlug?: string) => listedLists(getProducts(categorySlug));
export const getProduct = (slug: string) => {
  const all = allProducts();
  return all.find((p) => p.slug === slug) ?? (slugAliases.has(slug) ? all.find((p) => p.slug === slugAliases.get(slug)) : undefined);
};
/** The current slug for a possibly old (renamed) one; unknown slugs come back unchanged. */
export const resolveSlug = (slug: string) => getProduct(slug)?.slug ?? slug;
export const getProductFor = (categorySlug: string, countrySlug: string) =>
  staticProducts.find((p) => p.categorySlug === categorySlug && p.countrySlug === countrySlug);
