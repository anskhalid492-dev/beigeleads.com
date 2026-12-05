// Fixes the products that were uploaded from the owner's Excel into Local Businesses Database (section 177).
// Pure and deterministic: built ONLY from the product's own name. Fields are never touched.
// "10,000" in the name matches the Complete package; it is an owner-directed figure, not a measured count.
import { slugify } from "@/lib/import/seo-text";

export const UPLOAD_PACKAGES = [
  { name: "Starter", records: 2500, priceUsdCents: 3900, highlighted: false },
  { name: "Professional", records: 5000, priceUsdCents: 5900, highlighted: true },
  { name: "Complete", records: 10000, priceUsdCents: 9900, highlighted: false },
] as const;

const NEW_NAME = /\b2027 Updated List$/i;
const FIXED_NAME = /^10,000 .*\b2027 Updated List$/i;

/** True for products that still carry the old upload wording, or were fixed earlier with the wrong country word ("10,000 USA Australia ..."). */
export function needsUploadFix(i: { name: string; slug: string }): boolean {
  if (FIXED_NAME.test(i.name.trim())) return true;
  if (NEW_NAME.test(i.name.trim())) return false;
  return /\bemail list\b/i.test(i.name) || /\bin the\b/i.test(i.name) || /-email-list-|-in-the-/.test(i.slug);
}

const titleCase = (s: string) => s.split(" ").map((w) => (!w ? w : w === w.toUpperCase() && w.length > 1 ? w : w[0].toUpperCase() + w.slice(1))).join(" ");
const escRe = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** "Patent Attorneys In The Email List in USA" -> "Patent Attorneys"; "10,000 USA Australia Med Spas Email Database 2027 Updated List" (country Australia) -> "Med Spas". */
export function uploadSubject(name: string, countryName = ""): string {
  let s = name
    .replace(/^10,000\s+/i, " ")
    .replace(/\b2027 updated list\b/gi, " ")
    .replace(/\bemail\s+(list|database)s?\b/gi, " ")
    .replace(/\b(in|for|across)?\s*(the\s+)?(united states(\s+of\s+america)?|usa|u\.s\.a?\.?|us)\b/gi, " ");
  const c = countryName.trim();
  if (c && !/^(united states|usa|us|worldwide|global)$/i.test(c)) s = s.replace(new RegExp(`\\b(in|for|across)?\\s*(the\\s+)?${escRe(c)}\\b`, "gi"), " ");
  s = s.replace(/\([^)]*\)/g, " ").replace(/\s{2,}/g, " ").trim();
  for (let k = 0; k < 4; k++) s = s.replace(/\s+(in|the|for|of|and)\s*$/i, "").replace(/^(the|in)\s+/i, "").trim();
  s = s.replace(/\s+\bin\s+the\b/gi, "").replace(/\s{2,}/g, " ").trim();
  return titleCase(s).slice(0, 70).trim() || "Local Businesses";
}

/** "USA" only for the United States; every other country uses its own name. */
export function placeLabel(countryName: string): string {
  const c = countryName.trim();
  if (!c || /^(united states|united states of america|usa|us)$/i.test(c)) return "USA";
  if (/^(worldwide|global|ww)$/i.test(c)) return "Global";
  return c;
}
const THE = new Set(["united kingdom", "united arab emirates", "netherlands", "philippines", "czech republic", "bahamas", "gambia"]);
const inPlace = (label: string) => (label === "USA" ? "the USA" : THE.has(label.toLowerCase()) ? `the ${label}` : label === "Global" ? "the world" : label);

const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return h >>> 0; };
// Different sentence shapes on purpose. No count claims beyond the owner's package sizes, no "masked".
const META = [
  (s: string, p: string) => `Get a ready-made ${s} email database for ${p}. Look at a free sample, choose 2,500, 5,000 or 10,000 contacts and pay once.`,
  (s: string, p: string) => `Buy ${s} contacts in ${p}. Checked by our team, refreshed every 90 days, delivered once as CSV, Excel or TXT.`,
  (s: string, p: string) => `Reach ${s} across ${p} without a subscription. Pick a size, pay one time and keep the file.`,
  (s: string, p: string) => `${s} in ${p}: business emails, phones and addresses in one database. Request a free sample before you buy.`,
  (s: string, p: string) => `Start outreach to ${s} in ${p} today. Three sizes, one payment, no recurring fees.`,
  (s: string, p: string) => `Own a database of ${s} in ${p}, built from business listings and public registries. Free sample on request.`,
  (s: string, p: string) => `Looking for ${s} in ${p}? Check a free sample of this email database, then choose a size and pay once.`,
  (s: string, p: string) => `Email database of ${s} for ${p}, with addresses checked by our team. 2,500, 5,000 or 10,000 contacts, one-time price.`,
  (s: string, p: string) => `Find ${s} in ${p} fast. Download a ready list as CSV, Excel or TXT after one payment.`,
  (s: string, p: string) => `Need leads from ${s} in ${p}? This database is refreshed every 90 days. See a sample first, pay once.`,
  (s: string, p: string) => `A one-time purchase: ${s} email list for ${p}. No account, no monthly plan, instant delivery in most cases.`,
  (s: string, p: string) => `Sell to ${s} in ${p}. Pick 2,500, 5,000 or 10,000 contacts and get the file by email after payment.`,
  (s: string, p: string) => `${s} contact list for ${p}. Pay in crypto once, own the file, and ask for a free sample first.`,
  (s: string, p: string) => `Build your next campaign on ${s} in ${p}. Business emails with phone numbers, ready to download.`,
  (s: string, p: string) => `Verified-style outreach data for ${s} in ${p}: one price, one file, replaced if more than 5% bounce.`,
  (s: string, p: string) => `Contact ${s} in ${p} with a database you keep. Free sample available, three package sizes.`,
];

export type UploadFix = { skip: boolean; subject: string; name: string; seoTitle: string; metaDescription: string; slugBase: string };

export function fixUpload(i: { name: string; slug: string; countryName?: string; countrySlug?: string }, taken: Set<string> = new Set()): UploadFix {
  const country = i.countryName ?? "";
  const subject = uploadSubject(i.name, country);
  const label = placeLabel(country);
  const place = inPlace(label);
  const name = `10,000 ${label} ${subject} Email Database 2027 Updated List`.slice(0, 200);
  let seoTitle = name;
  if (seoTitle.length > 59) seoTitle = `${label} ${subject} Email Database 2027`;
  if (seoTitle.length > 59) seoTitle = `${subject} Email Database 2027`;
  if (seoTitle.length > 59) seoTitle = seoTitle.slice(0, 58).replace(/\s+\S*$/, "");
  const h = hash(i.slug + subject + label);
  let metaDescription = "";
  for (let k = 0; k < META.length && !metaDescription; k++) {
    const m = META[(h + k) % META.length](subject, place);
    if (m.length <= 149 && !taken.has(m.toLowerCase())) metaDescription = m;
  }
  if (!metaDescription) metaDescription = `${subject} email database for ${place}. Free sample, pay once.`.slice(0, 149);
  return { skip: !needsUploadFix(i), subject, name, seoTitle, metaDescription, slugBase: `${slugify(label === "Global" ? "global" : label)}-${slugify(subject)}-email-database`.slice(0, 120).replace(/-+$/, "") };
}
