// Cognism: research pass, 6 Dec 2026. Facts come from the vendor's own pages (see sources). Not stated = "nd".
import type { Detail } from "./model";
import { fillFeatures, fillPoints } from "./fill";

export const cognism: Detail = {
  slug: "cognism",
  researchedAt: "2026-12-06",
  depth: "full",
  headline: "BeigeLeads vs Cognism: which is worth your money?",
  overview: [
    "Cognism is a sales-data platform aimed at mid-market and enterprise teams. Its pricing page says it uses a credits model where one credit is used each time a contact record is revealed, and that once revealed, your team can keep using the record throughout the contract. It lists two packages, Standard and Pro, each with 5 seats.",
    "Cognism's pricing is tailored to the product, team setup and use. Its own blog posts quote Standard from $12,750 and Pro from $17,000 a year, with 10,000 and 12,000 annual credits. Those are not shown as fixed prices on the pricing page we read.",
    "BeigeLeads is a store of ready-made business lists. You read a masked sample, buy once in crypto and get a file, with no seats, credits or contract. It does not search live or sync to a CRM.",
  ],
  glance: {
    desc: "Seat-based platform with credits, tailored pricing",
    model: "Annual packages with 5 seats",
    price: "Standard from $12,750 a year (its blog)",
    trial: "Demo (no free plan found)",
    best: "Mid-market and enterprise sales teams",
  },
  plans: [
    {
      name: "Standard",
      monthly: "From $12,750 per year (Cognism blog)",
      credits: "10,000 annual credits (blog)",
      seats: "5 seats",
      includes:
        "Prospecting data, firmographic, technographic and signal filters, AI account research, CSV enrichment, MCP and API access",
    },
    {
      name: "Pro",
      monthly: "From $17,000 per year (Cognism blog)",
      credits: "12,000 annual credits (blog)",
      seats: "5 seats",
      includes:
        "Everything in Standard plus premium mobile data, on-demand verification, intent topics",
    },
    {
      name: "Enrichment",
      monthly: "From $12,000 per year, two-year contract (blog)",
      credits: "25,000 credits",
      includes: "CRM and list enrichment",
    },
  ],
  pricingNotes: [
    {
      label: "Credits",
      value:
        '"One credit is used each time a contact record is revealed." A revealed record can be used throughout the contract.',
    },
    {
      label: "Pricing model",
      value:
        "Tailored to product, team setup and use. Its mid-market page says pricing is a per-user subscription plus credits.",
    },
    {
      label: "Platform fee",
      value:
        "Its blog says each package has a flat platform access fee covering maintenance, set-up, onboarding and live chat support.",
    },
    {
      label: "Integrations",
      value: "Its blog says integrations are included in every package.",
    },
    {
      label: "Refunds and cancellation",
      value: "Not stated on the pages we read.",
    },
  ],
  features: fillFeatures({
    oneTime: {
      s: "no",
      note: "Annual packages.",
    },
    subscription: {
      s: "yes",
      note: "Annual packages with seats.",
    },
    freeTier: {
      s: "no",
      note: "No free plan found; a demo is offered.",
    },
    publicPrice: {
      s: "partial",
      note: "The pricing page says pricing is tailored; starting prices appear on its blog.",
    },
    salesCall: {
      s: "yes",
      note: "Pricing is tailored; book a demo.",
    },
    credits: {
      s: "yes",
      note: "One credit per revealed contact.",
    },
    seats: {
      s: "yes",
      note: "5 seats on Standard and Pro.",
    },
    api: {
      s: "yes",
      note: "MCP and API access on Standard.",
    },
    liveSearch: {
      s: "yes",
      note: "Filters on firmographic, technographic and signal data.",
    },
    intent: {
      s: "partial",
      note: "Intent topics are on Pro.",
    },
    crm: {
      s: "yes",
      note: "Integrations included in every package (its blog).",
    },
    readyLists: {
      s: "no",
      note: "No ready-made lists found.",
    },
    uploadEnrich: {
      s: "yes",
      note: "Export and enrich lists via CSV upload.",
    },
    directDials: {
      s: "yes",
      note: "Premium mobile data on Pro; phone-verified mobiles are mentioned for Standard.",
    },
    refund: {
      s: "nd",
    },
    accountReq: {
      s: "yes",
      note: "A platform account is needed.",
    },
    crypto: {
      s: "nd",
    },
  }),
  dataPoints: fillPoints({
    "Business email": {
      s: "yes",
    },
    "Mobile or direct dial": {
      s: "yes",
      note: "Premium mobile on Pro.",
    },
    "Technology data": {
      s: "yes",
      note: "Technographic filters.",
    },
    "Buyer intent": {
      s: "partial",
      note: "Pro.",
    },
  }),
  coverage: [
    "Cognism describes its core as a European contact and company dataset. The pricing page gives no record or country counts.",
    "We found no ready-made local-business category lists.",
  ],
  provider: [
    "Cognism says its data is accurate and compliant; the pricing page gives no accuracy percentage.",
    "On-demand mobile verification is listed on Pro.",
  ],
  independent: [
    "We did not test Cognism's accuracy, and we have not independently tested ours.",
    "A paid pilot on your own target list is the fairest check on either side.",
  ],
  journey: [
    "Book a demo; Cognism tailors the package.",
    "Agree seats, credits and features with sales.",
    "Search with firmographic, technographic and signal filters.",
    "Reveal contacts: one credit each, reusable during the contract.",
    "Confirm renewal and notice terms in the contract.",
  ],
  licensing:
    "The pricing page says a revealed record can be used throughout the contract. We did not find the full license scope or renewal terms on pages we could read, so read the contract.",
  pros: [
    "Two clear packages, each with 5 seats.",
    "A revealed contact stays usable for the contract term.",
    "MCP and API access on Standard.",
    "Integrations included in every package (its blog).",
    "Premium mobile data and intent on Pro.",
  ],
  cons: [
    "Pricing is tailored and starting prices are not on the pricing page.",
    "Annual commitments: its blog quotes from $12,750 a year.",
    "Credits are the unit of use.",
    "Refund and cancellation terms were not stated.",
    "No ready-made local-business lists found.",
  ],
  useCases: {
    local:
      "No local-business category lists on the pages we read. BeigeLeads is built for this.",
    oneoff:
      "Packages start in the thousands a year; a one-time list has no annual minimum.",
    weekly: "Seats, filters and CRM links fit continuous prospecting.",
    agency: "Five seats are included; ask sales about client work.",
    abm: "Signals, technographics and intent (Pro) support account targeting.",
    recruit: "Mobile data helps; check your roles in a demo.",
    research: "A demo is the way in; there is no free plan found.",
    niche: "Filters help narrow; credits are used per reveal.",
    phone: "Premium mobile data is listed on Pro.",
    europe:
      "Cognism describes a European core dataset, a strength for that region.",
  },
  switching: [
    "Export what you still need before your term ends and confirm what you may keep.",
    "Check the renewal date and notice period in your Cognism account so you do not renew by accident.",
    "Open a BeigeLeads list page and read the masked sample. Compare its fields to what you use.",
    "Buy one package as a test and send a small batch before you scale.",
    "Keep Cognism for live search, signals and CRM workflows if you still need them.",
  ],
  verdict: {
    them: "Choose Cognism if you are a mid-market or enterprise team that needs a full prospecting platform with European coverage, seats and CRM integrations.",
    us: "Choose BeigeLeads if you want a finished list of local or regional businesses for a campaign, a sample first, no renewal and no credits.",
    summary:
      "Different tools. Cognism is a platform you license. BeigeLeads is a list store. Pick by how you prospect, then test a small send.",
  },
  faqs: [
    [
      "Is Cognism cheaper than BeigeLeads?",
      "For a finished list, a one-time BeigeLeads price is usually lower. Cognism's own blog quotes Standard from $12,750 a year with 5 seats, and Cognism also includes search, signals and integrations, which BeigeLeads does not.",
    ],
    [
      "Does Cognism have a free plan?",
      "We found none. Its pages point to a demo.",
    ],
    [
      "How do Cognism credits work?",
      "One credit is used each time a contact record is revealed, and a revealed record can be used throughout the contract.",
    ],
    [
      "Does Cognism publish its prices?",
      "Its pricing page says pricing is tailored. Its blog quotes Standard from $12,750 and Pro from $17,000 a year.",
    ],
    [
      "Does Cognism have local-business lists?",
      "We found none. BeigeLeads has ready-made local and regional lists, each with a free masked sample.",
    ],
    [
      "What fields does BeigeLeads include?",
      "Business name, address, phone, email and website on every record, with other fields where found. See the masked sample on each list page.",
    ],
    [
      "How does BeigeLeads keep its emails accurate?",
      "Our team checks every email before a list goes on sale and re-checks lists every 90 days. If more than 5% of a list bounces, our replacement policy makes it right.",
    ],
    [
      "Can I use BeigeLeads and Cognism together?",
      "Yes. Use a BeigeLeads file for finished local or regional campaigns and Cognism where you need its platform features.",
    ],
    [
      "Does BeigeLeads integrate with my CRM?",
      "Lists arrive as CSV, Excel or TXT, ready to import into any CRM or sending tool.",
    ],
    [
      "How do I pay for BeigeLeads?",
      "In crypto, with no account needed. The order page shows the exact amount and network, and payments cannot be reversed.",
    ],
  ],
  sources: [
    {
      label: "Cognism pricing",
      url: "https://www.cognism.com/pricing",
    },
    {
      label: "Cognism: where to buy email lists (pricing section)",
      url: "https://www.cognism.com/blog/buy-email-lists",
    },
    {
      label: "Cognism for mid-market",
      url: "https://www.cognism.com/for-mid-market",
    },
    {
      label: "Cognism: lead enrichment tools",
      url: "https://www.cognism.com/blog/lead-enrichment-tools",
    },
  ],
};
