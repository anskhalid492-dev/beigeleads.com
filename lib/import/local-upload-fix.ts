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

/** True for products that still carry the old upload wording ("… In The Email List in USA", slug "...-in-the-in-email-list-usa"). */
export function needsUploadFix(i: { name: string; slug: string }): boolean {
  if (NEW_NAME.test(i.name.trim())) return false;
  return /\bemail list\b/i.test(i.name) || /\bin the\b/i.test(i.name) || /-email-list-|-in-the-/.test(i.slug);
}

const titleCase = (s: string) => s.split(" ").map((w) => (!w ? w : w === w.toUpperCase() && w.length > 1 ? w : w[0].toUpperCase() + w.slice(1))).join(" ");

/** "Patent Attorneys In The Email List in USA" -> "Patent Attorneys". */
export function uploadSubject(name: string): string {
  let s = name
    .replace(/\bemail\s+(list|database)s?\b/gi, " ")
    .replace(/\b(in|for|across)?\s*(the\s+)?(united states(\s+of\s+america)?|usa|u\.s\.a?\.?|us)\b/gi, " ")
    .replace(/\([^)]*\)/g, " ")
    .replace(/\s{2,}/g, " ").trim();
  for (let k = 0; k < 4; k++) s = s.replace(/\s+(in|the|for|of|and)\s*$/i, "").replace(/^(the)\s+/i, "").trim();
  s = s.replace(/\s+\bin\s+the\b/gi, "").replace(/\s{2,}/g, " ").trim();
  return titleCase(s).slice(0, 70).trim() || "Local Businesses";
}

const hash = (s: string) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h; };
const META = [
  (s: string) => `Get a USA ${s} email database with a free masked sample. Choose 2,500, 5,000 or 10,000 contacts and pay once, no subscription.`,
  (s: string) => `Buy a ready-made list of ${s} in the USA. Checked by our team, refreshed every 90 days. See a free sample, then pay one time.`,
  (s: string) => `Reach ${s} across the USA with one email database. Pick 2,500, 5,000 or 10,000 contacts, download CSV, Excel or TXT.`,
  (s: string) => `USA ${s} contacts: business emails, phones and addresses. Preview a masked sample first, then buy once and own the file.`,
  (s: string) => `Start outreach to ${s} in the USA. A ready-made, refreshed database in three sizes, one payment and no recurring fees.`,
  (s: string) => `Own a database of ${s} in the USA. Built from business listings and public registries. Free masked sample, one-time price.`,
  (s: string) => `Looking for ${s} in the USA? Check a free masked sample of this email database, then choose a size and pay once.`,
  (s: string) => `${s} email database for the USA with emails checked by our team. Sizes from 2,500 to 10,000 contacts, CSV, Excel or TXT.`,
];

export type UploadFix = { skip: boolean; subject: string; name: string; seoTitle: string; metaDescription: string; slugBase: string };

export function fixUpload(i: { name: string; slug: string }, taken: Set<string> = new Set()): UploadFix {
  const subject = uploadSubject(i.name);
  const name = `10,000 USA ${subject} Email Database 2027 Updated List`.slice(0, 200);
  let seoTitle = name;
  if (seoTitle.length > 59) seoTitle = `USA ${subject} Email Database 2027`;
  if (seoTitle.length > 59) seoTitle = `${subject} Email Database 2027`;
  if (seoTitle.length > 59) seoTitle = seoTitle.slice(0, 58).replace(/\s+\S*$/, "");
  const h = hash(i.slug + subject);
  let metaDescription = "";
  for (let k = 0; k < META.length && !metaDescription; k++) {
    const m = META[(h + k) % META.length](subject);
    if (m.length <= 149 && !taken.has(m.toLowerCase())) metaDescription = m;
  }
  if (!metaDescription) metaDescription = `USA ${subject} email database. Free masked sample, pay once.`.slice(0, 149);
  return { skip: !needsUploadFix(i), subject, name, seoTitle, metaDescription, slugBase: `usa-${slugify(subject)}-email-database`.slice(0, 120).replace(/-+$/, "") };
}
