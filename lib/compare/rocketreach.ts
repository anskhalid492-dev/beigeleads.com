// RocketReach: research pass, 6 Dec 2026. Facts come from the vendor's own pages (see sources). Not stated = "nd".
import type { Detail } from "./model";
import { fillFeatures, fillPoints } from "./fill";

export const rocketreach: Detail = {
  slug: "rocketreach",
  researchedAt: "2026-12-06",
  depth: "full",
  headline: "BeigeLeads vs RocketReach: which is worth your money?",
  overview: [
    "RocketReach is a contact-lookup platform with published prices for three individual plans: Essentials, Pro + Phone and Ultimate + Phone. Its pricing page shows annual and monthly billing, and says annual billing gives unlimited lookups with a fixed yearly number of exports.",
    "Annual plans are paid in full up front and auto-renew, per its help center. Monthly plans give a set number of lookups each month.",
    "BeigeLeads is a store of ready-made business lists. You read a masked sample, buy once in crypto and get a file, with no lookups, exports or renewal.",
  ],
  glance: {
    desc: "Contact-lookup platform with published plans",
    model: "Monthly or annual plans, auto-renewing",
    price: "From $33 a month on annual billing",
    trial: "Free account with limited lookups",
    best: "Looking up individual people and emails",
  },
  plans: [
    {
      name: "Essentials",
      monthly: "$69 per month",
      annual: "$33 per month ($399 a year)",
      credits:
        "Annual: unlimited lookups, 1,200 exports a year. Monthly: 100 lookups and 100 exports a month",
      includes:
        "Verified emails, send up to 500 emails a day, MCP and API access",
    },
    {
      name: "Pro + Phone",
      monthly: "$119 per month",
      annual: "$75 per month ($899 a year)",
      credits: "Not set out in the pages we read",
      includes: "Adds phone numbers",
    },
    {
      name: "Ultimate + Phone",
      monthly: "$209 per month",
      annual: "$142 per month ($1,699 a year)",
      credits: "Not set out in the pages we read",
      includes: "Adds phone numbers; higher export allowance",
    },
    {
      name: "Custom team plans",
      monthly: "From $6K per year",
      credits: "Unlimited lookups",
      seats: "Teams of 5+",
      includes: "Account manager, CRM integrations, technographics",
    },
  ],
  pricingNotes: [
    {
      label: "Annual billing",
      value:
        "Paid in full immediately and all credits issued at once. Subscriptions are auto-renewing and billed again on the same date.",
    },
    {
      label: "Lookups vs exports",
      value:
        "Unlimited lookups let you reveal contacts inside RocketReach. Export credits are needed for Autopilot, Upload List and API, and do not refill monthly on annual plans.",
    },
    {
      label: "Fair use",
      value:
        "Annual unlimited lookups have a fair-use limit of about 10,000 a month.",
    },
    {
      label: "Refunds",
      value: "Not stated on the pages we read.",
    },
  ],
  calc: { label: "Essentials", monthly: 69, annualMonthly: 33 },
  features: fillFeatures({
    oneTime: {
      s: "no",
      note: "Subscriptions.",
    },
    subscription: {
      s: "yes",
      note: "Monthly or annual, auto-renewing.",
    },
    freeTier: {
      s: "partial",
      note: "Free accounts get three sets of credits in total, not a monthly allowance.",
    },
    publicPrice: {
      s: "yes",
      note: "Individual plan prices are published.",
    },
    autoRenew: {
      s: "yes",
      note: "All subscriptions auto-renew.",
    },
    refund: {
      s: "nd",
    },
    readyLists: {
      s: "no",
      note: "No ready-made lists found.",
    },
    liveSearch: {
      s: "yes",
      note: "Search and lookup of people and companies.",
    },
    credits: {
      s: "yes",
      note: "Lookup and export credits.",
    },
    exportLimit: {
      s: "yes",
      note: "1,200 exports a year on Essentials annual.",
    },
    api: {
      s: "yes",
      note: "MCP and API access on Essentials.",
    },
    directDials: {
      s: "partial",
      note: "Phone numbers need a +Phone plan.",
    },
    seats: {
      s: "partial",
      note: "Team plans; custom plans for 5+ users.",
    },
    techno: {
      s: "partial",
      note: "Technographics on custom plans.",
    },
    crm: {
      s: "partial",
      note: "CRM integrations are listed on custom plans.",
    },
    accountReq: {
      s: "yes",
      note: "An account is needed.",
    },
    crypto: {
      s: "nd",
    },
  }),
  dataPoints: fillPoints({
    "Business email": {
      s: "yes",
      note: "Verified emails.",
    },
    "Mobile or direct dial": {
      s: "partial",
      note: "+Phone plans only.",
    },
    "Technology data": {
      s: "partial",
      note: "Custom plans.",
    },
  }),
  coverage: [
    "The pricing page gives no database size or country count.",
    "We found no ready-made local-business category lists.",
  ],
  provider: [
    "RocketReach describes its emails as verified. The pricing page gives no accuracy percentage.",
  ],
  independent: [
    "We did not test RocketReach's accuracy, and we have not independently tested ours.",
    "A small paid test on your own target list is the fairest check.",
  ],
  journey: [
    "Create a free account or choose a plan.",
    "Search for people or companies and use Get Contact Info.",
    "Spend lookup credits (monthly) or use unlimited lookups (annual).",
    "Export with export credits, or use the API.",
    "Subscriptions auto-renew on the same date.",
  ],
  licensing:
    "We did not find license scope on the pages we read. Check RocketReach's Terms before relying on exported data for a specific use.",
  pros: [
    "Published prices for three individual plans.",
    "Annual plans: unlimited lookups (fair use) at a lower monthly cost.",
    "MCP and API on Essentials.",
    "Monthly billing option.",
    "Custom team plans from $6K a year.",
  ],
  cons: [
    "Auto-renewing subscriptions.",
    "Annual exports are a fixed yearly number and do not refill monthly.",
    "Phone numbers need a +Phone plan.",
    "Refund terms were not stated.",
    "No ready-made local-business lists found.",
  ],
  useCases: {
    local:
      "No local-business category lists on the pages we read. BeigeLeads is built for this.",
    oneoff:
      "Annual plans are paid up front and renew; a one-time list does not.",
    weekly: "Unlimited lookups (annual) suit steady individual lookups.",
    agency: "Team and custom plans exist; ask about seats.",
    abm: "Technographics are on custom plans.",
    recruit:
      "Contact lookup fits individual outreach; check roles in the free account.",
    research: "A free account gives limited credits.",
    niche: "Lookups are one contact at a time.",
    phone: "Phones need a +Phone plan.",
    europe: "Country coverage is not stated.",
  },
  switching: [
    "Export what you still need before your term ends and confirm what you may keep.",
    "Check the renewal date and notice period in your RocketReach account so you do not renew by accident.",
    "Open a BeigeLeads list page and read the masked sample. Compare its fields to what you use.",
    "Buy one package as a test and send a small batch before you scale.",
    "Keep RocketReach for single lookups if you still need them.",
  ],
  verdict: {
    them: "Choose RocketReach if you look up individual people, want published prices and need email or phone lookups with an API.",
    us: "Choose BeigeLeads if you want a finished list of local or regional businesses for a campaign, a sample first, no renewal and no credits.",
    summary:
      "Different tools. RocketReach is a lookup platform you subscribe to. BeigeLeads is a list store. Pick by how you prospect, then test a small send.",
  },
  faqs: [
    [
      "Is RocketReach cheaper than BeigeLeads?",
      "For a finished list, a one-time BeigeLeads price is usually lower. RocketReach Essentials is $399 a year ($33 a month annual) for 1,200 exports a year and renews automatically.",
    ],
    [
      "Does RocketReach have a free plan?",
      "A free account exists, with three sets of credits in total rather than a monthly allowance, per its help center.",
    ],
    [
      "How much does RocketReach cost?",
      "Essentials is $33 a month billed annually ($399) or $69 monthly; Pro + Phone $75 or $119; Ultimate + Phone $142 or $209.",
    ],
    [
      "Do RocketReach subscriptions auto-renew?",
      "Yes. Its help center says all subscriptions are auto-renewing.",
    ],
    [
      "Does RocketReach have local-business lists?",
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
      "Can I use BeigeLeads and RocketReach together?",
      "Yes. Use a BeigeLeads file for finished local or regional campaigns and RocketReach where you need its platform features.",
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
      label: "RocketReach pricing",
      url: "https://rocketreach.co/pricing",
    },
    {
      label: "RocketReach: annual vs monthly plans",
      url: "https://knowledgebase.rocketreach.co/hc/en-us/articles/43739526208411-Difference-between-Annual-and-Monthly-Subscription-Plans",
    },
    {
      label: "RocketReach: how annual plans work",
      url: "https://knowledgebase.rocketreach.co/hc/en-us/articles/1260804512270-How-Do-Annual-Plans-Work",
    },
    {
      label: "RocketReach: lookup vs export credits",
      url: "https://knowledgebase.rocketreach.co/hc/en-us/articles/25534772227739-Lookup-Credits-vs-Export-Credits",
    },
    {
      label: "RocketReach custom plans",
      url: "https://rocketreach.co/resources/lp/customplans/",
    },
  ],
};
