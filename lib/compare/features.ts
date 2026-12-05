// The shared feature catalog: 36 features in 11 categories. Competitor values live in detail.ts; BeigeLeads values in us.ts.
import type { FeatureGroup } from "./model";

export const FEATURE_GROUPS: FeatureGroup[] = [
  { id: "pricing", title: "Pricing and billing", items: [
    { key: "oneTime", name: "One-time purchase option", desc: "Pay once for data you keep.", explain: "Some providers sell only access by subscription; others also sell fixed lists. Check what you own when the payment ends." },
    { key: "subscription", name: "Subscription needed for core use", desc: "Monthly or annual plan required.", explain: "A subscription gives ongoing access but renews until you cancel, often with a notice window." },
    { key: "freeTier", name: "Free plan or trial", desc: "Try before paying.", explain: "Trials and free plans vary: some need a card, some cap credits. BeigeLeads offers a free masked sample instead." },
    { key: "publicPrice", name: "Published prices", desc: "Prices shown without a sales call.", explain: "Public prices let you estimate cost before talking to anyone." },
    { key: "autoRenew", name: "Automatic renewal", desc: "Plan renews unless cancelled.", explain: "Look for the cancellation notice period and whether unused credits carry over." },
    { key: "refund", name: "Refund terms", desc: "What happens if the data disappoints.", explain: "Refund, credit-back and replacement terms differ. Read the exact policy before you buy." },
  ] },
  { id: "access", title: "Data access", items: [
    { key: "readyLists", name: "Ready-made lists", desc: "Pre-built files you can buy.", explain: "A ready-made list is fixed: you buy the file as it is, at the stated refresh date." },
    { key: "liveSearch", name: "Live prospect search", desc: "Search people with filters.", explain: "Live search lets you build a new list each day. A file does not search." },
    { key: "credits", name: "Credit metering", desc: "Each contact costs credits.", explain: "Credits cap how much you can reveal or export in a billing period." },
    { key: "exportLimit", name: "Export limits", desc: "Caps on how much you can download.", explain: "Some tools cap exports per click or per plan." },
    { key: "api", name: "API access", desc: "Pull data into your own systems.", explain: "APIs help automation. A file delivered by link has no API." },
  ] },
  { id: "quality", title: "Data quality", items: [
    { key: "accuracyClaim", name: "Stated accuracy figure", desc: "A published accuracy percentage.", explain: "An accuracy figure is the provider's own claim unless independently tested." },
    { key: "verifyAtExport", name: "Verification at export", desc: "Emails checked when you download.", explain: "Real-time checks catch recent changes. Batch checks are only as fresh as the last run." },
    { key: "badEmailPolicy", name: "Bounce policy", desc: "Credit, replacement or refund for bad emails.", explain: "Check the conditions, time window and who decides." },
    { key: "refresh", name: "Stated refresh cycle", desc: "How often records are re-checked.", explain: "Business data decays. A stated cycle tells you how stale a record can be." },
  ] },
  { id: "coverage", title: "Coverage", items: [
    { key: "countries", name: "Countries covered", desc: "Geographic reach.", explain: "Broad coverage does not mean every country is equally deep. Ask for a sample in your market." },
    { key: "usLocal", name: "Local business lists", desc: "Small local businesses by category and place.", explain: "Local-business data differs from corporate contacts at larger companies." },
    { key: "dbSize", name: "Stated database size", desc: "Records the provider claims.", explain: "Total size is a headline number. What matters is how many records match your target." },
  ] },
  { id: "fields", title: "Data fields", items: [
    { key: "directDials", name: "Direct dials or mobiles", desc: "Person-level phone numbers.", explain: "Direct dials are often limited by plan and by country." },
    { key: "techno", name: "Technology data", desc: "What tools a company uses.", explain: "Technographics help target by software stack." },
    { key: "intent", name: "Buyer intent signals", desc: "Who is researching a topic.", explain: "Intent data comes from third parties and is usually an add-on or top plan." },
    { key: "linkedin", name: "Social profile links", desc: "LinkedIn and other profile URLs.", explain: "Profile links help research before outreach." },
  ] },
  { id: "enrich", title: "Enrichment", items: [
    { key: "uploadEnrich", name: "Upload-and-enrich", desc: "Append fields to your own list.", explain: "Enrichment fills gaps in a file you already have." },
    { key: "crmSync", name: "Continuous CRM sync", desc: "Keeps CRM records updated.", explain: "Syncing helps teams that live in a CRM. A file is a snapshot." },
  ] },
  { id: "integr", title: "Integrations", items: [
    { key: "crm", name: "Native CRM integrations", desc: "Direct links to Salesforce, HubSpot and others.", explain: "Without a native integration you import the file yourself." },
    { key: "extension", name: "Browser extension", desc: "Find contacts while browsing.", explain: "Extensions help with one-by-one research." },
    { key: "zapier", name: "Zapier or no-code connectors", desc: "Connect to other apps.", explain: "Connectors automate hand-offs between tools." },
  ] },
  { id: "outreach", title: "Outreach tools", items: [
    { key: "sequences", name: "Email sequences or dialer", desc: "Send or call from the platform.", explain: "An all-in-one platform can save tools. A data seller leaves sending to your own tool." },
  ] },
  { id: "owner", title: "Ownership and licensing", items: [
    { key: "keepFile", name: "You keep the file", desc: "A file you hold after paying.", explain: "Owning a file means no ongoing access fee, within the license terms." },
    { key: "accountReq", name: "Account needed to buy", desc: "Sign-up before purchase.", explain: "Fewer steps means faster buying, but also no order dashboard." },
    { key: "seats", name: "Team seats", desc: "Multiple users on one plan.", explain: "Seat limits matter if several people prospect." },
  ] },
  { id: "buy", title: "Buying and support", items: [
    { key: "crypto", name: "Pays in crypto", desc: "Cryptocurrency checkout.", explain: "BeigeLeads is crypto only today; crypto payments cannot be reversed." },
    { key: "sampleFirst", name: "Sample before paying", desc: "See data before you buy.", explain: "A sample lets you check fields and format first." },
    { key: "salesCall", name: "Sales call needed", desc: "Talk to sales to buy.", explain: "Some plans are quote-only." },
  ] },
  { id: "compliance", title: "Compliance", items: [
    { key: "optOut", name: "Public opt-out process", desc: "People can ask to be removed.", explain: "A working opt-out is part of lawful data handling." },
    { key: "dpa", name: "Data processing agreement", desc: "A DPA for business buyers.", explain: "Buyers in regulated regions often need a DPA." },
  ] },
];

export const ALL_FEATURE_KEYS = FEATURE_GROUPS.flatMap((g) => g.items.map((i) => i.key));
