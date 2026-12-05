// BeigeLeads side of every comparison. Honest: includes what we do NOT do. Facts from CLAUDE.md (policies, owner statements).
import type { DataPoint, Pair, V } from "./model";

export const US_FEATURES: Record<string, V> = {
  oneTime: { s: "yes", note: "Every list is a one-time purchase." },
  subscription: { s: "no", note: "No subscription." },
  freeTier: { s: "partial", note: "A free masked sample on every list page, not a trial plan." },
  publicPrice: { s: "yes", note: "Package sizes and prices appear on each list page once it is on sale." },
  autoRenew: { s: "no", note: "Nothing renews." },
  refund: { s: "partial", note: "If more than 5% of emails bounce we replace them until the list is back at 95%; otherwise a proportional refund in crypto. 30-day claim window." },
  readyLists: { s: "yes", note: "Browse ready-made lists by industry, country and place." },
  liveSearch: { s: "no", note: "No live person-by-person prospect search. You browse and filter lists." },
  credits: { s: "no", note: "No credits." },
  exportLimit: { s: "no", note: "You receive the whole file for the package you buy." },
  api: { s: "no", note: "No API. The file arrives by emailed link." },
  accuracyClaim: { s: "partial", note: "Our replacement policy uses a 95% threshold. We do not publish independent test results." },
  verifyAtExport: { s: "no", note: "Emails are checked in batches by our team and re-checked every 90 days, not at download." },
  badEmailPolicy: { s: "yes", note: "Written replacement and refund policy." },
  refresh: { s: "yes", note: "Databases are refreshed every 90 days." },
  countries: { s: "partial", note: "United States and the other countries shown in the catalog. Browse /lists for what is on sale." },
  usLocal: { s: "yes", note: "Local business lists by category and place." },
  dbSize: { s: "partial", note: "Record counts are shown per list. We do not claim one total." },
  directDials: { s: "partial", note: "Business phone numbers on lists that include them. Not a person-level direct-dial database." },
  techno: { s: "partial", note: "A website-technology field where found. Not a searchable technology filter." },
  intent: { s: "no", note: "No intent signals." },
  linkedin: { s: "partial", note: "Company profile links where a list includes the field." },
  uploadEnrich: { s: "no", note: "No enrichment of your own file. A separate manual Email List Verification service checks emails in a file you upload." },
  crmSync: { s: "no", note: "No CRM sync. You import the file yourself." },
  crm: { s: "no", note: "No native integrations. Files are CSV, Excel or TXT." },
  extension: { s: "no", note: "No browser extension." },
  zapier: { s: "no", note: "No connectors." },
  sequences: { s: "no", note: "No sending or dialing tools." },
  keepFile: { s: "yes", note: "You keep the file you buy, for lawful business outreach under our terms." },
  accountReq: { s: "no", note: "No account. An email address receives your link." },
  seats: { s: "yes", note: "No seats. One purchase, one file." },
  crypto: { s: "yes", note: "Crypto only today. Payments cannot be reversed." },
  sampleFirst: { s: "yes", note: "Free masked sample." },
  salesCall: { s: "no", note: "No call needed. Custom lists are requested by form and answered by email." },
  optOut: { s: "yes", note: "A working opt-out page applied to every future file." },
  dpa: { s: "yes", note: "A data processing agreement page is published." },
};

/** What BeigeLeads lists carry (standard field catalog; owner-declared, not every record has every field). */
export const US_POINTS: Record<string, { s: "yes" | "partial" | "no"; note: string }> = {
  "Business name": { s: "yes", note: "On every record." },
  "Contact name": { s: "partial", note: "Owner name where found." },
  "Job title": { s: "partial", note: "Role of the named contact where found." },
  "Seniority level": { s: "no", note: "Not a field." },
  "Business email": { s: "yes", note: "Checked by our team." },
  "Phone number": { s: "yes", note: "Business phone." },
  "Mobile or direct dial": { s: "partial", note: "Mobile where published." },
  "Business address": { s: "yes", note: "Street, city, state, postal code." },
  "Company LinkedIn": { s: "partial", note: "Where the list includes it." },
  "Employee count": { s: "partial", note: "Size band where found." },
  "Revenue": { s: "partial", note: "Revenue band where found." },
  "Industry codes (NAICS/SIC)": { s: "no", note: "Business category instead." },
  "Technology data": { s: "partial", note: "Website technology where found." },
  "Buyer intent": { s: "no", note: "Not offered." },
  "Funding data": { s: "no", note: "Not offered." },
  "Website": { s: "yes", note: "Website and domain." },
  "Business category": { s: "yes", note: "Industry or local category." },
  "Social media links": { s: "partial", note: "Public profiles where found." },
};

export const DATA_POINT_NAMES = Object.keys(US_POINTS);
export type { DataPoint };

export const US_JOURNEY = [
  "Browse /lists or search by industry and place.",
  "Open a list page and read the masked sample and field list.",
  "Pick a package and add it to the cart. No account.",
  "Pay in crypto. The order page shows the exact amount and network.",
  "After the payment is confirmed, your delivery link arrives by email as CSV, Excel or TXT.",
  "Import the file into your own sending tool or CRM.",
];

export const US_LIMITS: Pair[] = [
  { title: "No live prospect search", body: "You cannot search person by person. You choose from ready-made lists or request a custom one." },
  { title: "No CRM sync or browser extension", body: "You import the file yourself. Nothing keeps your CRM updated after delivery." },
  { title: "No buyer-intent signals", body: "We do not sell who is researching a topic right now." },
  { title: "No continuous enrichment", body: "A list is a snapshot, refreshed every 90 days, not a feed." },
  { title: "Crypto payment only", body: "Payments are in crypto and cannot be reversed. If you cannot pay in crypto today, BeigeLeads is not a fit yet." },
  { title: "A smaller, catalog-based range", body: "We sell lists we have built. If your niche or country is not listed, a custom request is answered by email and is not guaranteed." },
];

export const US_LICENSING = "You buy a file and keep it. Use it for your own lawful business outreach. No spam, fraud, harassment or resale of the file, as set out in our lawful use policy and terms. Opt-out requests are applied to every future file we deliver.";

export const US_GLANCE = { desc: "Store of ready-made business lists", model: "One-time purchase, you keep the file", price: "Per list, shown on each list page", trial: "Free masked sample", best: "A finished list for a campaign" };
