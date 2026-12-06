// hunter: research pass, 6 Dec 2026. Facts come from the vendor's own pages (see sources). Not stated = "nd".
import type { Detail } from "./model";
import { fillFeatures, fillPoints } from "./fill";

export const hunter: Detail = {
  slug: "hunter",
  researchedAt: "2026-12-06",
  depth: "full",
  headline: "BeigeLeads vs Hunter: which is worth your money?",
  overview: [
    "Hunter is an email-finding and outreach platform. It publishes prices for Free, Starter, Growth and Scale plans, with one pool of credits shared by the whole team and no per-seat charge.",
    "Credits cover email finding (1 credit per email found) and verification (0.5 per check), plus Discover, Sequences and Signals, per its own pages.",
    "BeigeLeads is a store of ready-made business lists. You read a masked sample, buy once in crypto and get a file, with no credits or renewal.",
  ],
  glance: {
    desc: "Email finder and outreach platform with published plans",
    model: "Monthly or yearly plans with shared credits",
    price: "From $34 a month on yearly billing",
    trial: "Free plan, 50 credits a month, no card",
    best: "Finding and verifying individual emails and sending sequences",
  },
  plans: [
    {
      name: "Free",
      monthly: "$0",
      credits: "50 credits a month",
      seats: "Unlimited team members",
      includes:
        "1 email account, 500 recipients per sequence, basic Discover filters",
    },
    {
      name: "Starter",
      monthly: "$49 per month",
      annual: "$34 per month ($408 a year)",
      credits: "2,000 a month (24,000 a year)",
      seats: "Unlimited team members",
      includes:
        "3 email accounts, auto-verification, lead enrichment, advanced Discover filters",
    },
    {
      name: "Growth",
      monthly: "$149 per month",
      annual: "$104 per month ($1,248 a year)",
      credits: "10,000 a month (120,000 a year)",
      seats: "Unlimited team members",
      includes: "10 email accounts and a custom tracking domain",
    },
    {
      name: "Scale",
      monthly: "$299 per month",
      annual: "$209 per month",
      credits: "25,000 a month (300,000 a year)",
      seats: "Unlimited team members",
      includes: "For high-volume outreach",
    },
  ],
  pricingNotes: [
    {
      label: "Shared credits",
      value:
        "Credits are shared across the team, and per-member limits can be set in Team settings.",
    },
    {
      label: "Extra credits",
      value:
        "Credit packs start at 100 credits ($10 on Starter, $7.50 on Growth, $5 on Scale) and expire 3 months after purchase. They are not available on Free, Data Platform or Enterprise.",
    },
    {
      label: "Credit use",
      value: "1 credit per email found, 0.5 per verification.",
    },
    {
      label: "Other plan families",
      value:
        "Data Platform (API only, no Sequences, Discover or Signals) and Enterprise (custom).",
    },
    {
      label: "Refunds",
      value: "Not stated on the pages we read.",
    },
  ],
  calc: {
    label: "Starter",
    monthly: 49,
    annualMonthly: 34,
  },
  coverage: [
    "The pricing and help pages we read give no database size or country count.",
    "We found no ready-made local-business category lists.",
  ],
  provider: [
    "Hunter describes its tools as finding and verifying emails. The pages we read give no accuracy percentage.",
  ],
  independent: [
    "We did not test Hunter's accuracy, and we have not independently tested ours.",
    "A small paid test on your own target list is the fairest check.",
  ],
  journey: [
    "Create a free account or choose a plan.",
    "Search with Discover or Email Finder, or verify addresses you already have.",
    "Spend credits: 1 per email found, 0.5 per verification.",
    "Send with Sequences from a connected mailbox, or export.",
    "Top up with a credit pack, which expires after 3 months, or change plan.",
  ],
  licensing:
    "We did not find license scope on the pages we read. Check Hunter's Terms before relying on found data for a specific use.",
  pros: [
    "Published prices for every paid plan.",
    "A free plan with no time limit.",
    "Unlimited team members at no extra cost.",
    "Finder, verifier and sequences in one tool.",
    "Credit packs let you top up without changing plan.",
  ],
  cons: [
    "Credits reset on a plan cycle and are a metered cost.",
    "Credit packs expire after 3 months.",
    "Built for finding individual emails, not buying a finished list.",
    "No ready-made local-business lists found.",
    "Refund terms were not stated.",
  ],
  useCases: {
    local:
      "No local-business category lists on the pages we read. BeigeLeads is built for this.",
    oneoff: "Plans renew; a one-time list does not.",
    weekly: "Monthly credits and Sequences suit steady individual outreach.",
    agency: "Unlimited team members help; credits are shared.",
    abm: "Signals and Discover help with target accounts; check the fit.",
    recruit:
      "Email finding fits individual outreach; check roles in the free plan.",
    research: "The free plan gives 50 credits a month to test.",
    niche: "Discover filters help, but credits meter every email.",
    phone: "We found no phone-number data on the pages we read.",
    europe: "Country coverage is not stated.",
  },
  switching: [
    "Export what you still need before you cancel and confirm what you may keep.",
    "Use or plan around your remaining credits; packs expire after 3 months.",
    "Open a BeigeLeads list page and read the masked sample. Compare its fields to what you use.",
    "Buy one package as a test and send a small batch before you scale.",
    "Keep Hunter for single email lookups if you still need them.",
  ],
  verdict: {
    them: "Choose Hunter if you want to find and verify individual emails, send sequences from one tool and like published prices.",
    us: "Choose BeigeLeads if you want a finished list of local or regional businesses for a campaign, a sample first, no renewal and no credits.",
    summary:
      "Different tools. Hunter is an email finder you subscribe to. BeigeLeads is a list store. Pick by how you prospect, then test a small send.",
  },
  faqs: [
    [
      "Is Hunter cheaper than BeigeLeads?",
      "For a finished list, a one-time BeigeLeads price is usually lower. Hunter Starter is $49 a month ($34 on yearly billing) for 2,000 credits a month, and the plan renews.",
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
      "Does BeigeLeads integrate with my CRM?",
      "Lists arrive as CSV, Excel or TXT, ready to import into any CRM or sending tool.",
    ],
    [
      "How do I pay for BeigeLeads?",
      "In crypto, with no account needed. The order page shows the exact amount and network, and payments cannot be reversed.",
    ],
    [
      "Does Hunter have a free plan?",
      "Yes. Its Free plan has 50 credits a month, no card and no time limit, per its help center.",
    ],
    [
      "Can I use BeigeLeads and Hunter together?",
      "Yes. Use a BeigeLeads file for finished local or regional campaigns and Hunter where you need its finder and sequences.",
    ],
  ],
  sources: [
    {
      label: "Hunter pricing",
      url: "https://hunter.io/pricing",
    },
    {
      label: "Hunter: All-in-One Outreach plans",
      url: "https://help.hunter.io/en/articles/6001212-hunter-all-in-one-outreach-plans",
    },
    {
      label: "Hunter: pricing, plans and feature FAQs",
      url: "https://help.hunter.io/en/articles/11131690-pricing-plans-and-feature-faqs",
    },
    {
      label: "Hunter: credit packs",
      url: "https://help.hunter.io/en/articles/11738860-credit-packs-how-to-buy-extra-credits-in-hunter",
    },
    {
      label: "Hunter: Free plan",
      url: "https://help.hunter.io/en/articles/11060999-what-s-included-in-hunter-s-free-plan",
    },
  ],
  features: fillFeatures({
    oneTime: {
      s: "partial",
      note: "Credit packs are one-off, but they expire after 3 months.",
    },
    subscription: { s: "yes", note: "Monthly or yearly plans." },
    freeTier: { s: "yes", note: "50 credits a month, no card, no time limit." },
    publicPrice: {
      s: "yes",
      note: "Plan and credit-pack prices are published.",
    },
    credits: { s: "yes", note: "One shared pool of credits." },
    readyLists: { s: "no", note: "No ready-made local-business lists found." },
    liveSearch: { s: "yes", note: "Discover and Email Finder." },
    seats: { s: "yes", note: "Unlimited team members, no per-seat charge." },
    api: { s: "yes", note: "Data Platform plans are API only." },
    accountReq: { s: "yes", note: "An account is needed for the plans." },
  }),
  dataPoints: fillPoints({
    "Contact name": {
      s: "yes",
      note: "Reverse lookup returns name, job title, company and social profiles.",
    },
    "Job title": { s: "yes" },
    "Business email": { s: "yes", note: "Found and verified by credit." },
    "Company LinkedIn": {
      s: "partial",
      note: "Social profiles on reverse lookup.",
    },
  }),
};
