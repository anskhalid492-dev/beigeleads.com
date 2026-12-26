import Link from "@/components/shared/link";
import {
  ArrowRight,
  Briefcase,
  CalendarClock,
  Check,
  Globe2,
  HelpCircle,
  Megaphone,
  Minus,
  Store,
  UserSearch,
  X,
  type LucideIcon,
} from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { SolutionFaq } from "@/components/solutions/sections";
import { JsonLd } from "@/components/shared/json-ld";
import { Button } from "@/components/ui/button";
import { Calculator } from "@/components/compare/calculator";
import { Toc } from "@/components/compare/toc";
import { compareHref } from "@/lib/compare";
import type { Comparison } from "@/lib/compare-data";
import { compareFaqs } from "@/lib/compare-view";
import type { Avail, Detail, Plan } from "@/lib/compare/model";
import { calcPackages, priceLine, recommend } from "@/lib/compare/recommend";
import { US_GLANCE, US_JOURNEY, US_LIMITS, US_POINTS } from "@/lib/compare/us";
import { SITE_URL } from "@/lib/site";
import { formatUsd, offeredPackages } from "@/lib/catalog";

const h2 = "display text-center text-4xl text-forest-900 sm:text-5xl";
const sub = "mx-auto mt-3 max-w-2xl text-center text-lg";
const dark = "rounded-3xl bg-forest-900 p-6 text-sand-100";
const card = "rounded-3xl border border-sand-200 bg-white p-6 shadow-sm";
const sec = "mx-auto max-w-6xl scroll-mt-32 px-4 py-14";
const TOC = [
  { id: "overview", label: "Overview" },
  { id: "pricing", label: "Pricing" },
  { id: "coverage", label: "Data" },
  { id: "quality", label: "Quality" },
  { id: "purchasing", label: "Buying" },
  { id: "limitations", label: "Pros and cons" },
  { id: "usecases", label: "Use cases" },
  { id: "faqs", label: "FAQs" },
];

/** First sentence, trimmed, for compact cards. */
const first = (t: string, max = 120) => {
  const s = (t.split(/(?<=\.)\s/)[0] ?? t).replace(
    /^Choose [^ ]+( [^ ]+)? if /,
    "",
  );
  const o = s.length > max ? `${s.slice(0, max - 1).trim()}…` : s;
  return o.charAt(0).toUpperCase() + o.slice(1);
};

function Icon({ s }: { s: Avail }) {
  const c = "grid size-6 shrink-0 place-items-center rounded-full";
  if (s === "yes")
    return (
      <span
        className={`${c} bg-forest-100 text-forest-700`}
        role="img"
        aria-label="Yes"
      >
        <Check className="size-3.5" />
      </span>
    );
  if (s === "partial")
    return (
      <span
        className={`${c} bg-amber-100 text-amber-800`}
        role="img"
        aria-label="Partly"
      >
        <Minus className="size-3.5" />
      </span>
    );
  if (s === "no")
    return (
      <span
        className={`${c} bg-sand-200 text-forest-900`}
        role="img"
        aria-label="No"
      >
        <X className="size-3.5" />
      </span>
    );
  return (
    <span
      className={`${c} bg-sand-100 text-forest-500`}
      role="img"
      aria-label="Not verified"
    >
      <HelpCircle className="size-3.5" />
    </span>
  );
}
function PlanCard({ p }: { p: Plan }) {
  const raw = p.monthly.replace(/^"|"$/g, "");
  const m = raw.match(/^(\$[\d,.]+)\s*(.*)$/);
  return (
    <li className="flex w-full flex-col rounded-3xl border border-sand-200 bg-white p-6 sm:w-[calc(50%-0.5rem)] lg:w-72">
      <h3 className="text-sm font-bold text-forest-500">{p.name}</h3>
      <p className="mt-3 flex items-baseline gap-1.5 text-forest-900">
        <span className="text-4xl font-extrabold leading-none">
          {m ? m[1] : raw}
        </span>
        {m && m[2] && (
          <span className="text-sm font-medium text-forest-500">{m[2]}</span>
        )}
      </p>
      <p className="mt-1.5 min-h-5 text-sm text-forest-500">{p.annual ?? ""}</p>
      <p className="mt-4 rounded-xl bg-sand-100 px-3 py-2 text-sm font-semibold text-forest-900">
        {p.credits}
      </p>
      <ul className="mt-4 space-y-2 border-t border-sand-200 pt-4 text-sm">
        {p.seats && (
          <li className="flex gap-2">
            <Check
              className="mt-0.5 size-4 shrink-0 text-forest-500"
              aria-hidden
            />
            {p.seats}
          </li>
        )}
        {p.includes && (
          <li className="flex gap-2">
            <Check
              className="mt-0.5 size-4 shrink-0 text-forest-500"
              aria-hidden
            />
            {first(p.includes, 90)}
          </li>
        )}
      </ul>
    </li>
  );
}
function Tile({
  name,
  d,
  size,
  dark,
}: {
  name: string;
  d: Detail | null;
  size: number;
  dark?: boolean;
}) {
  if (!d) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- static brand asset
      <img
        src="/brand/png/beigeleads-symbol-light.png"
        alt="BeigeLeads logo"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="rounded-2xl"
      />
    );
  }
  return d.logo ? (
    // eslint-disable-next-line @next/next/no-img-element -- owner-supplied logo files, images are unoptimised by design
    <img
      src={d.logo.src}
      alt={`${name} logo`}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="rounded-2xl bg-white object-contain p-2 ring-1 ring-sand-200"
    />
  ) : (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden rounded-2xl text-2xl font-extrabold ${dark ? "bg-forest-700 text-sand-50" : "bg-sand-100 text-forest-900"}`}
      style={{ width: size, height: size }}
    >
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}

function Brand({ name, d }: { name: string; d: Detail | null }) {
  return (
    <span className="inline-flex h-10 items-center gap-2.5">
      {d ? (
        d.logo ? (
          // eslint-disable-next-line @next/next/no-img-element -- owner-supplied logo files, images are unoptimised by design
          <img
            src={d.logo.src}
            alt={`${name} logo`}
            className="h-9 w-auto max-w-32 object-contain"
          />
        ) : (
          <span className="grid size-9 place-items-center rounded-xl bg-sand-100 text-sm font-extrabold text-forest-900">
            {name.charAt(0)}
          </span>
        )
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- static brand asset
        <img
          src="/brand/png/beigeleads-symbol-light.png"
          alt="BeigeLeads logo"
          className="size-9 rounded-xl"
        />
      )}
      <span className="text-lg font-bold text-forest-900">{name}</span>
    </span>
  );
}
const noq = (t: string) => t.replace(/\\?"/g, "");

function VsCard({ side, them, d }: { side: 0 | 1; them: string; d: Detail }) {
  const rows: [string, string, string][] = [
    ["Model", US_GLANCE.model, d.glance.model],
    ["Price", US_GLANCE.price, d.glance.price],
    ["Try first", US_GLANCE.trial, d.glance.trial],
    ["Best for", US_GLANCE.best, d.glance.best],
  ];
  {
    const us = side === 0;
    const line = us ? "border-forest-700" : "border-sand-200";
    return (
      <article
        className={`flex h-full flex-col rounded-3xl p-6 sm:p-7 ${us ? "bg-forest-900 text-sand-100 shadow-lg" : "border border-sand-200 bg-white text-forest-700"}`}
      >
        <header className="flex items-center gap-4">
          <Tile name={us ? "BeigeLeads" : them} d={us ? null : d} size={56} />
          <div className="min-w-0">
            <h3
              className={`text-xl font-extrabold ${us ? "text-sand-50" : "text-forest-900"}`}
            >
              {us ? "BeigeLeads" : them}
            </h3>
            <p className="mt-0.5 text-sm">
              {us ? US_GLANCE.desc : d.glance.desc}
            </p>
          </div>
        </header>
        <dl
          className={`mt-6 flex-1 divide-y ${us ? "divide-forest-700" : "divide-sand-200"} border-t ${line}`}
        >
          {rows.map(([k, u, t]) => (
            <div
              key={k}
              className="grid gap-1 py-3.5 sm:grid-cols-[6rem_1fr] sm:gap-4"
            >
              <dt
                className={`text-sm font-bold ${us ? "text-forest-300" : "text-forest-500"}`}
              >
                {k}
              </dt>
              <dd
                className={`text-sm font-semibold ${us ? "text-sand-50" : "text-forest-900"}`}
              >
                {us ? u : t}
              </dd>
            </div>
          ))}
        </dl>
        <p
          className={`mt-5 rounded-2xl px-4 py-3 text-sm ${us ? "bg-forest-700 text-sand-50" : "bg-sand-100 text-forest-900"}`}
        >
          <strong>Pick {us ? "BeigeLeads" : them}</strong>{" "}
          {pickText(first(us ? d.verdict.us : d.verdict.them, 220))}
        </p>
      </article>
    );
  }
}

function pickText(t: string) {
  const l = t.toLowerCase();
  return /^you(r)?\b/.test(l) ? `if ${l}` : l;
}

function Versus({ them, d }: { them: string; d: Detail }) {
  return (
    <div className="relative mt-8 grid items-stretch gap-4 md:grid-cols-2 md:gap-6">
      <VsCard side={0} them={them} d={d} />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-sand-50 bg-purple-600 text-sm font-extrabold text-white shadow-md md:flex"
      >
        vs
      </div>
      <VsCard side={1} them={them} d={d} />
    </div>
  );
}

const USE: {
  k: string;
  title: string;
  job: string;
  Icon: LucideIcon;
  us: string;
  check: string;
  match: string[];
}[] = [
  {
    k: "local",
    title: "Local businesses",
    job: "Reach dentists, restaurants, shops and other local firms.",
    Icon: Store,
    us: "Ready-made local-business lists with a free masked sample. Open a list, read the rows, buy once.",
    check: "Does the list cover your trade and region?",
    match: ["dentist", "restaurant", "local"],
  },
  {
    k: "oneoff",
    title: "One campaign, one list",
    job: "You need contacts for a single push, not a standing tool.",
    Icon: Megaphone,
    us: "Pick a list, pay once in crypto and receive a CSV, Excel or TXT file. There is no plan to cancel.",
    check: "Smallest package that covers your send.",
    match: ["local", "business"],
  },
  {
    k: "weekly",
    title: "Weekly prospecting",
    job: "Daily or weekly searching, saving and syncing to a CRM.",
    Icon: CalendarClock,
    us: "Not built for this. There is no live search or CRM sync, so pair a list with a tool for daily prospecting.",
    check: "Do you need live search more than a file?",
    match: [],
  },
  {
    k: "agency",
    title: "Agency, many clients",
    job: "Several clients, each with their own audience.",
    Icon: Briefcase,
    us: "No seats or credits. Buy a list per client campaign and keep each file. Read the terms on what you may do with it.",
    check: "Seats, client limits and resale rules.",
    match: ["local", "business"],
  },
  {
    k: "recruit",
    title: "Recruiting",
    job: "Find companies that hire, or people in specific roles.",
    Icon: UserSearch,
    us: "Check each masked sample for the role fields you need before you buy. Custom lists are quoted separately.",
    check: "Job-title and seniority fields in the sample.",
    match: [],
  },
  {
    k: "europe",
    title: "Outreach in Europe",
    job: "Companies in Germany, the UK and other European countries.",
    Icon: Globe2,
    us: "Country lists have their own page and sample. See which countries are on sale today on the lists page.",
    check: "Country coverage and local email rules.",
    match: ["germany"],
  },
];

export async function ComparePage({ c, d }: { c: Comparison; d: Detail }) {
  const group = c.slug === "subscription-tools";
  const them = group ? "Subscription tools" : c.name;
  const faqs =
    d.depth === "full"
      ? d.faqs
      : [
          ...compareFaqs(c),
          [
            `Can I use BeigeLeads and ${them} together?`,
            "Yes. A file you buy once and a tool you rent do different jobs. Many teams build a base list from a file and use a tool for individual lookups.",
          ] as [string, string],
        ];
  const pkgs = calcPackages();
  const cover = [...d.coverage, ...d.provider]
    .filter((t, i, a) => a.indexOf(t) === i)
    .slice(0, 3);
  const iso = d.researchedAt;
  return (
    <>
      <Breadcrumbs
        spaced
        items={[
          { name: "Compare", href: "/compare" },
          { name: `BeigeLeads vs ${them}`, href: compareHref(c.slug) },
        ]}
      />
      <main>
        {/* Hero */}
        <section className="px-2 sm:px-4">
          <div className="mx-auto max-w-7xl rounded-[2rem] bg-sand-100 px-6 py-14 text-center sm:px-12 sm:py-20">
            <div className="flex items-center justify-center gap-4 sm:gap-6">
              <Tile name="BeigeLeads" d={null} size={88} />
              <span className="display text-2xl text-forest-500 sm:text-3xl">
                vs
              </span>
              <Tile name={them} d={d} size={88} />
            </div>
            <h1 className="display mx-auto mt-8 max-w-4xl text-5xl text-forest-900 sm:text-6xl">
              BeigeLeads vs {them}: which is worth your money?
            </h1>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 pt-6">
          <Toc items={TOC} />
        </div>

        {/* Overview */}
        <section id="overview" className={sec} aria-labelledby="overview-h">
          <h2 id="overview-h" className={h2}>
            Overview
          </h2>
          <p className={sub}>
            Two ways to buy business contacts, side by side.
          </p>
          <Versus them={them} d={d} />
        </section>

        {/* Pricing */}
        <section
          id="pricing"
          className="border-y border-sand-200 bg-sand-100"
          aria-labelledby="pricing-h"
        >
          <div className={sec}>
            <h2 id="pricing-h" className={h2}>
              Pricing
            </h2>
            <p className={sub}>
              What {them} charges, and what BeigeLeads charges.
            </p>
            <ul className="mt-8 flex flex-wrap justify-center gap-4">
              {d.plans.map((p) => (
                <PlanCard key={p.name} p={p} />
              ))}
            </ul>
            {d.pricingNotes.length > 0 && (
              <dl className="mx-auto mt-4 flex max-w-5xl flex-wrap justify-center gap-3 text-sm">
                {d.pricingNotes.map((n) => (
                  <div
                    key={n.label}
                    className="w-full rounded-2xl border border-sand-200 bg-white p-5 text-center md:w-[calc(50%-0.375rem)]"
                  >
                    <dt className="font-bold text-forest-900">{n.label}</dt>
                    <dd className="mt-1.5 leading-relaxed">{noq(n.value)}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div
              className={`${dark} mt-4 grid items-center gap-5 md:grid-cols-[auto_1fr_auto] md:gap-8`}
            >
              <h3 className="text-2xl font-extrabold text-sand-50">
                BeigeLeads: pay per list, once.
              </h3>
              <ul className="grid gap-2 text-sm sm:grid-cols-3">
                {[
                  "Packages and prices on each list page",
                  "No seats, credits or renewals",
                  "Payment in crypto",
                ].map((x) => (
                  <li key={x} className="flex gap-2">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-forest-300"
                      aria-hidden
                    />
                    {x}
                  </li>
                ))}
              </ul>
              <Button asChild variant="secondary">
                <Link href="/pricing">See pricing</Link>
              </Button>
            </div>
            {d.calc ? (
              <div className="mt-10">
                <h3 className="mb-4 text-center text-2xl font-bold text-forest-900">
                  Cost calculator
                </h3>
                <Calculator
                  name={them}
                  label={d.calc.label}
                  monthly={d.calc.monthly}
                  annualMonthly={d.calc.annualMonthly}
                  packages={pkgs}
                />
              </div>
            ) : (
              <p className="mt-8 rounded-2xl bg-white p-4 text-sm">
                No published monthly price, so no calculator. Compare with a
                package on the{" "}
                <Link href="/pricing" className="underline">
                  pricing page
                </Link>
                .
              </p>
            )}
          </div>
        </section>

        {/* Data */}
        <section id="coverage" className={sec} aria-labelledby="coverage-h">
          <h2 id="coverage-h" className={h2}>
            Data and coverage
          </h2>
          <p className={sub}>
            What each side covers, and which data points you get.
          </p>
          {cover.length > 0 && (
            <ul className="mx-auto mt-8 grid max-w-5xl auto-rows-fr gap-4 md:grid-cols-3">
              {cover.map((t) => (
                <li
                  key={t}
                  className="flex h-full flex-col items-center gap-4 rounded-3xl border border-sand-200 bg-white p-7 text-center"
                >
                  <span className="grid size-10 place-items-center rounded-full bg-forest-100 text-forest-700">
                    <Check className="size-5" aria-hidden />
                  </span>
                  <p className="text-sm leading-relaxed">{t}</p>
                </li>
              ))}
            </ul>
          )}
          <h3 className="mt-12 text-center text-2xl font-bold text-forest-900">
            Data points, one by one
          </h3>
          <ul className="mt-6 grid auto-rows-fr gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {d.dataPoints.map((p) => {
              const u = US_POINTS[p.name];
              const row = (
                who: string,
                s: Avail,
                note?: string,
                us?: boolean,
              ) => (
                <div
                  className={`flex items-start gap-2 rounded-xl px-3 py-2 ${us ? "bg-forest-900 text-sand-100" : "bg-sand-50"}`}
                >
                  <Icon s={s} />
                  <p className="text-xs leading-snug">
                    <span
                      className={`block font-bold ${us ? "text-sand-50" : "text-forest-900"}`}
                    >
                      {who}
                    </span>
                    {note ??
                      (s === "yes"
                        ? "Yes"
                        : s === "no"
                          ? "No"
                          : s === "partial"
                            ? "Partly"
                            : "Not verified")}
                  </p>
                </div>
              );
              return (
                <li
                  key={p.name}
                  className={`${card} flex h-full flex-col justify-between gap-2 !p-4`}
                >
                  <h4 className="font-bold text-forest-900">{p.name}</h4>
                  {row("BeigeLeads", u?.s ?? "nd", u?.note, true)}
                  {row(them, p.them.s, p.them.note)}
                </li>
              );
            })}
          </ul>
          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm">
            <span className="inline-flex items-center gap-1">
              <Icon s="yes" /> Yes
            </span>
            <span className="inline-flex items-center gap-1">
              <Icon s="partial" /> Partly or where found
            </span>
            <span className="inline-flex items-center gap-1">
              <Icon s="no" /> No
            </span>
            <span className="inline-flex items-center gap-1">
              <Icon s="nd" /> Not verified
            </span>
          </p>
          <p className="mt-3 text-center text-sm">
            Browse{" "}
            <Link href="/lists" className="font-semibold underline">
              ready-made lists
            </Link>{" "}
            or{" "}
            <Link href="/custom-list" className="font-semibold underline">
              request a custom list
            </Link>
            .
          </p>
        </section>

        {/* Quality */}
        <section
          id="quality"
          className="border-y border-sand-200 bg-sand-100"
          aria-labelledby="quality-h"
        >
          <div className={sec}>
            <h2 id="quality-h" className={h2}>
              Data quality
            </h2>
            <p className={sub}>
              These are each provider&apos;s own claims. Accuracy has not been
              independently tested for either side.
            </p>
            <div className="mt-8 grid auto-rows-fr gap-4 md:grid-cols-2">
              <div className={card}>
                <h3 className="text-lg font-bold text-forest-900">
                  {them} says
                </h3>
                {d.provider.length ? (
                  <ul className="mt-3 space-y-2 text-sm">
                    {d.provider.map((t) => (
                      <li key={t} className="flex gap-2">
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-forest-500"
                          aria-hidden
                        />
                        {t}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm">Not verified yet.</p>
                )}
              </div>
              <div className={dark}>
                <h3 className="text-lg font-bold text-sand-50">
                  BeigeLeads says
                </h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {[
                    "Every email checked by our team",
                    "Databases refreshed every 90 days",
                    "Bounces above 5% replaced",
                  ].map((t) => (
                    <li key={t} className="flex gap-2">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-forest-300"
                        aria-hidden
                      />
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm">
                  <Link href="/data-sources" className="underline">
                    Data sources
                  </Link>{" "}
                  ·{" "}
                  <Link href="/verification" className="underline">
                    Verification
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Buying */}
        <section
          id="purchasing"
          className="border-y border-sand-200 bg-sand-100"
          aria-labelledby="purchasing-h"
        >
          <div className={sec}>
            <h2 id="purchasing-h" className={h2}>
              How buying works
            </h2>
            <p className={sub}>From first click to a file you can use.</p>
            {d.journey.length ? (
              <>
                <div className="mt-8 hidden grid-cols-[1fr_2.5rem_1fr] gap-x-3 md:grid">
                  <span className="flex justify-center">
                    <Brand name="BeigeLeads" d={null} />
                  </span>
                  <span />
                  <span className="flex justify-center">
                    <Brand name={them} d={d} />
                  </span>
                </div>
                <ol className="relative mt-4 space-y-3">
                  <span
                    className="absolute bottom-6 left-1/2 top-6 hidden w-px -translate-x-1/2 bg-sand-300 md:block"
                    aria-hidden
                  />
                  {US_JOURNEY.map((s, i) => (
                    <li
                      key={s}
                      className="relative grid items-stretch gap-2 md:grid-cols-[1fr_2.5rem_1fr] md:gap-x-3"
                    >
                      <p className="flex items-center rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm">
                        <span className="mr-2 font-bold text-forest-900 md:hidden">
                          BeigeLeads:
                        </span>
                        {first(s, 110)}
                      </p>
                      <span className="z-10 hidden size-9 place-items-center self-center rounded-full border border-sand-300 bg-sand-50 text-sm font-semibold text-forest-700 md:grid">
                        {i + 1}
                      </span>
                      <p className="flex items-center rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm">
                        <span className="mr-2 font-bold text-forest-900 md:hidden">
                          {them}:
                        </span>
                        {d.journey[i] ? first(d.journey[i], 110) : "—"}
                      </p>
                    </li>
                  ))}
                </ol>
              </>
            ) : (
              <p className="mx-auto mt-8 max-w-xl rounded-2xl bg-white p-4 text-center text-sm">
                Not mapped yet. See its pricing page.
              </p>
            )}
            <div className="mt-8 grid items-stretch gap-4 md:grid-cols-2">
              <article
                className={`${card} flex flex-col gap-3 text-sm leading-relaxed`}
              >
                <h3 className="text-xl font-bold text-forest-900">
                  Ownership and licensing
                </h3>
                <div className="rounded-2xl bg-sand-50 p-4">
                  <Brand name="BeigeLeads" d={null} />
                  <p className="mt-1">
                    You keep the file for your own lawful outreach. See{" "}
                    <Link href="/legal/lawful-use" className="underline">
                      lawful use
                    </Link>{" "}
                    and{" "}
                    <Link href="/legal/terms" className="underline">
                      terms
                    </Link>
                    .
                  </p>
                </div>
                <div className="flex-1 rounded-2xl bg-sand-50 p-4">
                  <Brand name={them} d={d} />
                  <p className="mt-1">{d.licensing}</p>
                </div>
              </article>
              <article className={`${card} text-sm`}>
                <h3 className="text-xl font-bold text-forest-900">
                  Switching from {them}
                </h3>
                <ol className="mt-4 space-y-3">
                  {d.switching.map((s, i) => (
                    <li key={s} className="flex gap-3">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full border border-sand-300 bg-sand-50 text-xs font-semibold text-forest-700">
                        {i + 1}
                      </span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </article>
            </div>
          </div>
        </section>

        {/* Pros and cons */}
        <section id="limitations" className={sec} aria-labelledby="limit-h">
          <h2 id="limit-h" className={h2}>
            Pros and cons
          </h2>
          <p className={sub}>The good and the limits of each, plainly.</p>
          <div className="mx-auto mt-8 grid max-w-5xl auto-rows-fr gap-4 md:grid-cols-2">
            <div className={`${card} flex flex-col gap-5`}>
              <Brand name="BeigeLeads" d={null} />
              <ul className="space-y-2.5 text-sm">
                {[
                  "Pay once, keep the file",
                  "Free masked sample",
                  "Written replacement policy",
                ].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-forest-500"
                      aria-hidden
                    />
                    {t}
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5 border-t border-sand-200 pt-5 text-sm">
                {US_LIMITS.slice(0, 5).map((l) => (
                  <li key={l.title} className="flex gap-2.5">
                    <X
                      className="mt-0.5 size-4 shrink-0 text-sand-300"
                      aria-hidden
                    />
                    {l.title}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${card} flex flex-col gap-5`}>
              <Brand name={them} d={d} />
              <ul className="space-y-2.5 text-sm">
                {d.pros.slice(0, 4).map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-forest-500"
                      aria-hidden
                    />
                    {first(t, 100)}
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5 border-t border-sand-200 pt-5 text-sm">
                {d.cons.slice(0, 4).map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <X
                      className="mt-0.5 size-4 shrink-0 text-sand-300"
                      aria-hidden
                    />
                    {first(t, 100)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section
          id="usecases"
          className="border-y border-sand-200 bg-sand-100"
          aria-labelledby="use-h"
        >
          <div className={sec}>
            <h2 id="use-h" className={h2}>
              Use cases
            </h2>
            <p className={sub}>Which one fits the job you have.</p>
            <ul className="mt-8 grid auto-rows-fr gap-4 md:grid-cols-2 lg:grid-cols-3">
              {USE.map((u) => {
                const recs = recommend(u.match, 2);
                return (
                  <li key={u.k} className={`${card} flex h-full flex-col`}>
                    <div className="flex items-start gap-3">
                      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-forest-900 text-sand-50">
                        <u.Icon className="size-5" aria-hidden />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold leading-tight text-forest-900">
                          {u.title}
                        </h3>
                        <p className="mt-1 text-sm text-forest-500">{u.job}</p>
                      </div>
                    </div>
                    <div className="mt-5 space-y-2.5">
                      <div className="rounded-2xl bg-forest-100 p-3.5 text-sm">
                        <p className="font-bold text-forest-900">BeigeLeads</p>
                        <p className="mt-1">{u.us}</p>
                      </div>
                      <div className="rounded-2xl bg-sand-100 p-3.5 text-sm">
                        <p className="font-bold text-forest-900">{them}</p>
                        <p className="mt-1">{d.useCases[u.k]}</p>
                      </div>
                    </div>
                    <p className="mt-4 flex gap-2 text-sm">
                      <HelpCircle
                        className="mt-0.5 size-4 shrink-0 text-forest-500"
                        aria-hidden
                      />
                      <span>
                        <span className="font-semibold text-forest-900">
                          Check first:
                        </span>{" "}
                        {u.check}
                      </span>
                    </p>
                    <div className="mt-auto space-y-2 pt-5">
                      {recs.map((p) => (
                        <Link
                          key={p.slug}
                          href={`/lists/${p.slug}`}
                          className="flex items-center gap-3 rounded-xl bg-forest-900 px-3.5 py-2.5 text-sm font-semibold text-sand-50 transition-colors hover:bg-forest-700"
                        >
                          <span className="min-w-0 flex-1 truncate">
                            {p.name}
                          </span>
                          <span className="shrink-0 text-forest-300">
                            {priceLine(p) ||
                              formatUsd(
                                offeredPackages(p)[0]?.priceUsdCents ?? 0,
                              )}
                          </span>
                          <ArrowRight className="size-4 shrink-0" aria-hidden />
                        </Link>
                      ))}
                      {recs.length === 0 && (
                        <Link
                          href="/custom-list"
                          className="flex items-center justify-between rounded-xl border border-sand-300 px-3.5 py-2.5 text-sm font-semibold text-forest-900 hover:bg-sand-50"
                        >
                          Request a custom list{" "}
                          <ArrowRight className="size-4" aria-hidden />
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <div id="faqs" className="scroll-mt-32">
        <SolutionFaq name={`BeigeLeads vs ${them}`} items={faqs} />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: d.headline,
          url: `${SITE_URL}${compareHref(c.slug)}`,
          dateModified: iso,
          author: {
            "@type": "Organization",
            name: "BeigeLeads",
            url: SITE_URL,
          },
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />
    </>
  );
}
