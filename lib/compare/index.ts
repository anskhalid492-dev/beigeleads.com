import { comparisonBySlug } from "@/lib/compare-data";
import type { Detail } from "./model";
import { derive } from "./partial";
import { uplead } from "./uplead";
import { apollo } from "./apollo";
import { lusha } from "./lusha";
import { zoominfo } from "./zoominfo";
import { cognism } from "./cognism";
import { seamlessAi } from "./seamless-ai";
import { rocketreach } from "./rocketreach";
import { hunter } from "./hunter";
import { leadsmunch } from "./leadsmunch";

const v = (s: "yes" | "no" | "partial" | "nd", note?: string) => ({ s, note });

const partials: Record<string, Detail> = {};
const mk = (slug: string, input: Parameters<typeof derive>[1]) => { partials[slug] = derive(comparisonBySlug[slug], input); };

mk("leadsmunch", {
  kind: "store",
  plans: [{ name: "Ready-made lists", monthly: "From $49 per list", credits: "None (one-time purchase)", includes: "No sign-up required, crypto accepted, instant delivery for ready-made lists" }],
  features: {
    oneTime: v("yes", "One-time purchase of a list."), accountReq: v("no", "\"No sign-up required\" (their wording)."), crypto: v("yes", "\"We accept all major cryptocurrencies.\""), sampleFirst: v("yes", "Free sample before buying."),
    readyLists: v("yes"), refresh: v("yes", "Datasets are refreshed and verified every 90 days."), accuracyClaim: v("yes", "Aims for \"up to 95% accurate\" data."), badEmailPolicy: v("partial", "Replaces inaccurate data free if accuracy falls below 95%. Money-back terms not stated on that page."),
    dbSize: v("yes", "Claims 6B+ records and 180+ countries."), countries: v("yes", "Claims 180+ countries."), subscription: v("partial", "A separate subscriptions page exists; terms not read."),
  },
  note: "LeadsMunch sells ready-made contact lists. Its home page says \"Buy now from $49, no sign-up required\".",
});
mk("cognism", {
  kind: "platform",
  plans: [{ name: "Sales Prospecting Standard and Pro, CRM Enrichment", monthly: "Tailored pricing", credits: "\"1 credit = 1 revealed contact\"", seats: "5 seats on Standard and Pro" }],
  features: { subscription: v("yes"), publicPrice: v("no", "Pricing is tailored to the product, team setup and use."), salesCall: v("yes", "Book a demo."), credits: v("yes", "1 credit = 1 revealed contact."), seats: v("partial", "Standard and Pro each include 5 seats."), intent: v("yes", "Up to 12 intent topics from a library of over 11,000, per their page."), crmSync: v("partial", "A CRM enrichment package exists."), sampleFirst: v("partial", "A \"Free data sample\" link appears in their footer; details not read.") },
});
mk("zoominfo", {
  kind: "platform",
  plans: [{ name: "ZoomInfo Lite and paid plans", monthly: "Consumption credits based on usage", credits: "Usage-based", seats: "No fixed seat tiers" }],
  features: { subscription: v("partial", "Credits based on usage; a permanent free plan exists."), freeTier: v("yes", "ZoomInfo Lite is permanent, with no credit card and no commitment (their wording)."), credits: v("yes", "Consumption credits."), seats: v("no", "\"ZoomInfo does not use fixed seat tiers.\""), api: v("yes", "Headless data access through GTM.AI, described as free with no platform subscription needed."), publicPrice: v("nd", "No dollar figures on the pages we read.") },
});
mk("apollo", {
  kind: "platform",
  plans: [{ name: "Free, Basic, Professional, Custom", monthly: "Monthly or annual", credits: "Pooled across the team, granted each billing cycle, no rollover", includes: "Dollar amounts not shown on the page we read" }],
  features: { subscription: v("yes"), freeTier: v("yes", "A Free plan exists."), autoRenew: v("partial", "Monthly plans cancel any time; annual has a 12-month commitment."), credits: v("yes", "Pooled, no rollover."), exportLimit: v("yes", "Up to 10,000 leads in one click when no record limit applies."), refund: v("no", "Downgrades take effect immediately with no refund for unused time."), sequences: v("yes", "Their pricing page positions it as a sales engagement platform."), crypto: v("nd", "Card on file. Other methods not stated.") },
});
mk("lusha", {
  kind: "platform",
  plans: [{ name: "Free, Starter, Pro, Premium, Scale", monthly: "Not stated on the page we read", credits: "Free: up to 40 credits a month. Email reveal 1 credit, phone reveal 5", seats: "Teams over 5 users contact sales" }],
  features: { subscription: v("yes", "Renews automatically; cancel any time in account settings."), freeTier: v("yes", "Permanent; up to 40 credits a month."), credits: v("yes", "Email 1 credit, phone 5 credits."), autoRenew: v("yes"), seats: v("partial", "Teams over 5 users are asked to contact sales."), directDials: v("yes", "Phone reveals cost 5 credits."), salesCall: v("partial", "For teams over 5 users.") },
});
mk("seamless-ai", {
  kind: "platform",
  plans: [{ name: "Free, Pro and advanced tiers", monthly: "No fixed pricing; tailored per company", credits: "Free plan: 50 credits, no credit card" }],
  features: { freeTier: v("yes", "50 credits and no credit card."), publicPrice: v("no", "\"There's no fixed pricing rate\" (their article)."), salesCall: v("yes", "Paid plans go through a sales team."), subscription: v("yes") },
});
mk("rocketreach", {
  kind: "platform",
  plans: [{ name: "Free, paid monthly tiers, team plans", monthly: "\"Starting at $29/month\" and \"$33 per month\" on different pages", credits: "Per-plan lookups: not stated" }],
  features: { subscription: v("yes"), freeTier: v("yes", "A free plan to test data quality."), publicPrice: v("partial", "Starting prices on some pages; two figures differ."), salesCall: v("partial", "Team plans through a demo.") },
});
mk("hunter", {
  kind: "platform",
  plans: [
    { name: "Free", monthly: "$0", credits: "50 credits a month" },
    { name: "Starter", monthly: "$49 per month", credits: "2,000 a month (24,000 a year on yearly billing)" },
    { name: "Growth", monthly: "$149 per month", credits: "10,000 a month (120,000 a year)" },
    { name: "Scale", monthly: "$299 per month", credits: "25,000 a month (300,000 a year)" },
  ],
  calc: { label: "Starter", monthly: 49 },
  features: { subscription: v("yes", "Monthly or yearly; cancel any time."), freeTier: v("yes", "$0 with 50 credits a month."), publicPrice: v("yes"), credits: v("yes", "1 credit = 1 email found."), autoRenew: v("partial", "Cancel any time; access runs to the end of the cycle."), verifyAtExport: v("partial", "Verifying an email costs 0.5 credit.") },
});
mk("subscription-tools", {
  kind: "group",
  plans: [{ name: "Typical plans", monthly: "Monthly or annual", credits: "Credits, seats or usage" }],
  features: { subscription: v("yes", "Apollo, Hunter, Lusha, UpLead, Cognism, ZoomInfo and Seamless.AI sell access through plans, seats or credits."), credits: v("yes") },
  note: "This page compares the plan-and-credit model in general, not one product.",
});

partials.uplead = uplead;
partials.apollo = apollo;
partials.lusha = lusha;
partials.zoominfo = zoominfo;
partials.cognism = cognism;
partials["seamless-ai"] = seamlessAi;
partials.rocketreach = rocketreach;
partials.hunter = hunter;
partials.leadsmunch = leadsmunch;

export const detailBySlug = partials;
export { FEATURE_GROUPS, ALL_FEATURE_KEYS } from "./features";
