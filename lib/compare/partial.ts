// Pages whose per-vendor research pass is not done yet. They use ONLY facts already recorded (with sources) in lib/compare-data.ts
// (read 17 Nov 2026). Anything else is "nd" and the page says it was not verified yet. Never copied between vendors.
import type { Comparison } from "@/lib/compare-data";
import { CHECKED } from "@/lib/compare-data";
import type { Detail, Plan, V } from "./model";
import { DATA_POINT_NAMES } from "./us";

const LOGOS: Record<string, { src: string; w: number; h: number }> = {
  apollo: { src: "/compare-logos/apollo.webp", w: 196, h: 148 },
  zoominfo: { src: "/compare-logos/zoominfo.webp", w: 204, h: 192 },
  lusha: { src: "/compare-logos/lusha.png", w: 447, h: 447 },
};

type Kind = "platform" | "store" | "group";
export type PartialInput = {
  kind: Kind;
  plans: Plan[];
  features: Record<string, V>;
  calc?: Detail["calc"];
  note?: string;
};

const USE_KEYS = ["local", "oneoff", "weekly", "agency", "abm", "recruit", "research", "niche", "phone", "europe"] as const;

function casesFor(kind: Kind, name: string): Record<string, string> {
  if (kind === "store") {
    const s = `${name} also sells lists you buy once, so most of these jobs work either way. Compare catalogs and samples.`;
    return Object.fromEntries(USE_KEYS.map((k) => [k, s]));
  }
  const sub = `${name} is sold as a plan, credits or usage. Check its pricing page for the limits that apply to this job.`;
  return {
    local: sub, oneoff: `${name}'s access is billed by plan or usage, so a single campaign still means choosing a plan.`, weekly: `Ongoing access to a platform fits steady weekly prospecting. Check ${name}'s plan limits.`,
    agency: sub, abm: sub, recruit: sub, research: `Free plans or trials, where ${name} offers one, are small. Check its page.`, niche: sub, phone: sub, europe: sub,
  };
}

export function derive(c: Comparison, i: PartialInput): Detail {
  const name = c.name;
  const group = i.kind === "group";
  return {
    slug: c.slug,
    researchedAt: CHECKED,
    depth: "partial",
    logo: LOGOS[c.slug],
    headline: `BeigeLeads vs ${name}: which is worth your money?`,
    overview: [c.about, i.note ?? "", "BeigeLeads is a store of ready-made business lists. You read a masked sample, buy once in crypto and receive a file. It is not a search platform, so the real question is whether you need a list or ongoing access."].filter(Boolean),
    glance: {
      desc: group ? "Plan, seat or credit based prospecting tools" : i.kind === "store" ? "Store of ready-made contact lists" : "Prospecting platform",
      model: i.features.subscription?.note ?? i.features.oneTime?.note ?? i.plans[0]?.name ?? "See pricing page",
      price: i.plans[0]?.monthly ?? "See pricing page",
      trial: i.features.freeTier?.note ?? i.features.sampleFirst?.note ?? "Not verified yet",
      best: c.chooseThem[0] ?? "",
    },
    plans: i.plans,
    pricingNotes: c.rows.filter((r) => /price|cost|credit|contract|cancel|how you buy|rollover|seats|plan/i.test(r.label) && !/not stated/i.test(r.them)).map((r) => ({ label: r.label, value: r.them })),
    calc: i.calc,
    features: i.features,
    dataPoints: DATA_POINT_NAMES.map((n) => ({ name: n, them: { s: "nd" as const } })),
    coverage: [],
    provider: [],
    independent: ["We have not tested accuracy for any provider on this page, including BeigeLeads."],
    journey: [],
    licensing: `We have not yet read ${name}'s full license terms. Check them for how exported data may be used.`,
    pros: c.chooseThem,
    cons: [],
    useCases: casesFor(i.kind, group ? "These tools" : name),
    switching: [
      `Export anything you still need from ${group ? "your current tool" : name} before your plan period ends.`,
      "Check your renewal date and any notice period in your account.",
      "Open a BeigeLeads list page and read the masked sample. Compare the fields to what you use.",
      "Buy one package as a test and send a small batch before you scale.",
      "Keep the tool you need for live search or CRM sync. The two can work together.",
    ],
    verdict: { them: c.chooseThem.slice(0, 3).join(" "), us: c.chooseUs.slice(0, 3).join(" "), summary: c.verdict },
    faqs: c.faqs,
    sources: c.sources,
  };
}
