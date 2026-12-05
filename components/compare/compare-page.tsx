import Link from "next/link";
import { ArrowRight, Check, ChevronDown, HelpCircle, Minus, X } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { SolutionFaq } from "@/components/solutions/sections";
import { JsonLd } from "@/components/shared/json-ld";
import { Button } from "@/components/ui/button";
import { Calculator } from "@/components/compare/calculator";
import { Toc } from "@/components/compare/toc";
import { compareHref } from "@/lib/compare";
import type { Comparison } from "@/lib/compare-data";
import { compareFaqs } from "@/lib/compare-view";
import { FEATURE_GROUPS } from "@/lib/compare/features";
import type { Avail, Detail } from "@/lib/compare/model";
import { calcPackages, priceLine, recommend } from "@/lib/compare/recommend";
import { US_FEATURES, US_GLANCE, US_JOURNEY, US_LIMITS, US_POINTS } from "@/lib/compare/us";
import { SITE_URL } from "@/lib/site";
import { formatUsd, offeredPackages } from "@/lib/catalog";

const h2 = "display text-center text-4xl text-forest-900 sm:text-5xl";
const sub = "mx-auto mt-3 max-w-2xl text-center text-lg";
const dark = "rounded-3xl bg-forest-900 p-6 text-sand-100";
const card = "rounded-3xl border border-sand-200 bg-white p-6 shadow-sm";
const sec = "mx-auto max-w-6xl scroll-mt-32 px-4 py-14";
const TOC = [
  { id: "overview", label: "Overview" }, { id: "pricing", label: "Pricing" }, { id: "coverage", label: "Data" }, { id: "quality", label: "Quality" },
  { id: "features", label: "Features" }, { id: "purchasing", label: "Buying" }, { id: "limitations", label: "Pros and cons" }, { id: "usecases", label: "Use cases" }, { id: "faqs", label: "FAQs" },
];

/** First sentence, trimmed, for compact cards. */
const first = (t: string, max = 120) => { const s = (t.split(/(?<=\.)\s/)[0] ?? t).replace(/^Choose [^ ]+( [^ ]+)? if /, ""); const o = s.length > max ? `${s.slice(0, max - 1).trim()}…` : s; return o.charAt(0).toUpperCase() + o.slice(1); };

function Icon({ s }: { s: Avail }) {
  const c = "grid size-6 shrink-0 place-items-center rounded-full";
  if (s === "yes") return <span className={`${c} bg-forest-100 text-forest-700`} role="img" aria-label="Yes"><Check className="size-3.5" /></span>;
  if (s === "partial") return <span className={`${c} bg-amber-100 text-amber-800`} role="img" aria-label="Partly"><Minus className="size-3.5" /></span>;
  if (s === "no") return <span className={`${c} bg-sand-200 text-forest-900`} role="img" aria-label="No"><X className="size-3.5" /></span>;
  return <span className={`${c} bg-sand-100 text-forest-500`} role="img" aria-label="Not verified"><HelpCircle className="size-3.5" /></span>;
}
function Tile({ name, d, size, dark }: { name: string; d: Detail | null; size: number; dark?: boolean }) {
  if (!d) {
    // eslint-disable-next-line @next/next/no-img-element -- static brand asset
    return <img src="/brand/png/beigeleads-symbol-light.png" alt="BeigeLeads logo" width={size} height={size} style={{ width: size, height: size }} className="rounded-2xl" />;
  }
  return d.logo ? (
    // eslint-disable-next-line @next/next/no-img-element -- owner-supplied logo files, images are unoptimised by design
    <img src={d.logo.src} alt={`${name} logo`} width={size} height={size} style={{ width: size, height: size }} className="rounded-2xl bg-white object-contain p-2 ring-1 ring-sand-200" />
  ) : (
    <span className={`grid place-items-center rounded-2xl px-2 text-center text-sm font-extrabold ${dark ? "bg-forest-700 text-sand-50" : "bg-sand-100 text-forest-900"}`} style={{ width: size, height: size }}>{name.split(" ")[0]}</span>
  );
}

function VsCard({ side, them, d }: { side: 0 | 1; them: string; d: Detail }) {
  const rows: [string, string, string][] = [
    ["Model", US_GLANCE.model, d.glance.model], ["Price", US_GLANCE.price, d.glance.price],
    ["Try first", US_GLANCE.trial, d.glance.trial], ["Best for", US_GLANCE.best, d.glance.best],
  ];
  {
    const us = side === 0;
    const line = us ? "border-forest-700" : "border-sand-200";
    return (
      <article className={`flex h-full flex-col rounded-3xl p-6 sm:p-7 ${us ? "bg-forest-900 text-sand-100 shadow-lg" : "border border-sand-200 bg-white text-forest-700"}`}>
        <header className="flex items-center gap-4">
          <Tile name={us ? "BeigeLeads" : them} d={us ? null : d} size={56} />
          <div className="min-w-0">
            <h3 className={`text-xl font-extrabold ${us ? "text-sand-50" : "text-forest-900"}`}>{us ? "BeigeLeads" : them}</h3>
            <p className="mt-0.5 text-sm">{us ? US_GLANCE.desc : d.glance.desc}</p>
          </div>
        </header>
        <dl className={`mt-6 flex-1 divide-y ${us ? "divide-forest-700" : "divide-sand-200"} border-t ${line}`}>
          {rows.map(([k, u, t]) => (
            <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[6rem_1fr] sm:gap-4">
              <dt className={`text-sm font-bold ${us ? "text-forest-300" : "text-forest-500"}`}>{k}</dt>
              <dd className={`text-sm font-semibold ${us ? "text-sand-50" : "text-forest-900"}`}>{us ? u : t}</dd>
            </div>
          ))}
        </dl>
        <p className={`mt-5 rounded-2xl px-4 py-3 text-sm ${us ? "bg-forest-700 text-sand-50" : "bg-sand-100 text-forest-900"}`}>
          <strong>Pick {us ? "BeigeLeads" : them}</strong> {first(us ? d.verdict.us : d.verdict.them, 220).toLowerCase()}
        </p>
      </article>
    );
  }
}

function Versus({ them, d }: { them: string; d: Detail }) {
  return (
    <div className="relative mt-8 grid items-stretch gap-4 md:grid-cols-2 md:gap-6">
      <VsCard side={0} them={them} d={d} />
      <div aria-hidden className="absolute left-1/2 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-sand-50 bg-purple-600 text-sm font-extrabold text-white shadow-md md:flex">vs</div>
      <VsCard side={1} them={them} d={d} />
    </div>
  );
}

export async function ComparePage({ c, d }: { c: Comparison; d: Detail }) {
  const group = c.slug === "subscription-tools";
  const them = group ? "Subscription tools" : c.name;
  const faqs = d.depth === "full" ? d.faqs : [...compareFaqs(c), [`Can I use BeigeLeads and ${them} together?`, "Yes. A file you buy once and a tool you rent do different jobs. Many teams build a base list from a file and use a tool for individual lookups."] as [string, string]];
  const pkgs = calcPackages();
  const USE = [
    ["local", "Local businesses", ["dentist", "restaurant", "local"]], ["oneoff", "One campaign, one list", ["local", "business"]], ["weekly", "Weekly prospecting", []],
    ["agency", "Agency, many clients", ["local", "business"]], ["recruit", "Recruiting", []], ["europe", "Outreach in Europe", ["germany"]],
  ] as const;
  const iso = d.researchedAt;
  return (
    <>
      <Breadcrumbs spaced items={[{ name: "Compare", href: "/compare" }, { name: `BeigeLeads vs ${them}`, href: compareHref(c.slug) }]} />
      <main>
        {/* Hero */}
        <section className="px-2 sm:px-4">
          <div className="mx-auto max-w-7xl rounded-[2rem] bg-sand-100 px-6 py-14 text-center sm:px-12 sm:py-20">
            <div className="flex items-center justify-center gap-4 sm:gap-6">
              <Tile name="BeigeLeads" d={null} size={88} />
              <span className="display text-2xl text-forest-500 sm:text-3xl">vs</span>
              <Tile name={them} d={d} size={88} />
            </div>
            <h1 className="display mx-auto mt-8 max-w-4xl text-5xl text-forest-900 sm:text-6xl">BeigeLeads vs {them}: which is worth your money?</h1>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 pt-6"><Toc items={TOC} /></div>

        {/* Overview */}
        <section id="overview" className={sec} aria-labelledby="overview-h">
          <h2 id="overview-h" className={h2}>Overview</h2>
          <p className={sub}>Two ways to buy business contacts, side by side.</p>
          <Versus them={them} d={d} />
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-y border-sand-200 bg-sand-100" aria-labelledby="pricing-h">
          <div className={sec}>
            <h2 id="pricing-h" className={h2}>Pricing</h2>
            <p className={sub}>What {them} charges, and what BeigeLeads charges.</p>
            <ul className="mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {d.plans.map((p) => (
                <li key={p.name} className={`${card} flex flex-col`}>
                  <h3 className="text-sm font-bold text-forest-500">{p.name}</h3>
                  <p className="mt-2 text-2xl font-extrabold text-forest-900">{p.monthly}</p>
                  {p.annual && <p className="text-sm">{p.annual}</p>}
                  <p className="mt-3 rounded-xl bg-sand-100 px-3 py-2 text-sm font-semibold text-forest-900">{p.credits}</p>
                  {p.seats && <p className="mt-2 text-sm">{p.seats}</p>}
                  {p.includes && <p className="mt-2 text-sm text-forest-500">{first(p.includes, 100)}</p>}
                </li>
              ))}
            </ul>
            {d.pricingNotes.length > 0 && (
              <details className="group mt-4 rounded-2xl border border-sand-200 bg-white p-4">
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-forest-900">Terms in detail<ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden /></summary>
                <dl className="mt-3 grid gap-3 sm:grid-cols-2">{d.pricingNotes.map((n) => <div key={n.label}><dt className="font-bold text-forest-900">{n.label}</dt><dd className="text-sm">{n.value}</dd></div>)}</dl>
              </details>
            )}
            <div className={`mt-8 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center ${dark}`}>
              <div><h3 className="text-xl font-extrabold text-sand-50">BeigeLeads: pay per list, once</h3><p className="mt-1 text-sm">Packages and prices are on each list page. No seats, credits or renewals. Payment in crypto.</p></div>
              <Button asChild variant="secondary"><Link href="/pricing">See pricing</Link></Button>
            </div>
            {d.calc ? (
              <div className="mt-8"><h3 className="mb-3 text-center text-2xl font-bold text-forest-900">Cost calculator</h3><Calculator name={them} label={d.calc.label} monthly={d.calc.monthly} annualMonthly={d.calc.annualMonthly} packages={pkgs} /></div>
            ) : (
              <p className="mt-8 rounded-2xl bg-white p-4 text-sm">No published monthly price, so no calculator. Compare with a package on the <Link href="/pricing" className="underline">pricing page</Link>.</p>
            )}
          </div>
        </section>

        {/* Data */}
        <section id="coverage" className={sec} aria-labelledby="coverage-h">
          <h2 id="coverage-h" className={h2}>Data and coverage</h2>
          <p className={sub}>What each side covers, and which data points you get.</p>
          {d.coverage.length > 0 && <ul className="mt-8 grid auto-rows-fr gap-4 md:grid-cols-3">{d.coverage.map((t) => <li key={t} className={`${card} flex gap-3 text-sm leading-relaxed`}><Check className="mt-0.5 size-4 shrink-0 text-forest-500" aria-hidden />{t}</li>)}</ul>}
          <h3 className="mt-12 text-center text-2xl font-bold text-forest-900">Data points, one by one</h3>
          <ul className="mt-6 grid auto-rows-fr gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {d.dataPoints.map((p) => {
              const u = US_POINTS[p.name];
              const row = (who: string, s: Avail, note?: string, us?: boolean) => (
                <div className={`flex items-start gap-2 rounded-xl px-3 py-2 ${us ? "bg-forest-900 text-sand-100" : "bg-sand-50"}`}>
                  <Icon s={s} />
                  <p className="text-xs leading-snug"><span className={`block font-bold ${us ? "text-sand-50" : "text-forest-900"}`}>{who}</span>{note ?? (s === "yes" ? "Yes" : s === "no" ? "No" : s === "partial" ? "Partly" : "Not verified")}</p>
                </div>
              );
              return (
                <li key={p.name} className={`${card} flex h-full flex-col justify-between gap-2 !p-4`}>
                  <h4 className="font-bold text-forest-900">{p.name}</h4>
                  {row("BeigeLeads", u?.s ?? "nd", u?.note, true)}
                  {row(them, p.them.s, p.them.note)}
                </li>
              );
            })}
          </ul>
          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm"><span className="inline-flex items-center gap-1"><Icon s="yes" /> Yes</span><span className="inline-flex items-center gap-1"><Icon s="partial" /> Partly or where found</span><span className="inline-flex items-center gap-1"><Icon s="no" /> No</span><span className="inline-flex items-center gap-1"><Icon s="nd" /> Not verified</span></p>
          <p className="mt-3 text-center text-sm">Browse <Link href="/lists" className="font-semibold underline">ready-made lists</Link> or <Link href="/custom-list" className="font-semibold underline">request a custom list</Link>.</p>
        </section>

        {/* Quality */}
        <section id="quality" className="border-y border-sand-200 bg-sand-100" aria-labelledby="quality-h">
          <div className={sec}>
            <h2 id="quality-h" className={h2}>Data quality</h2>
            <p className={sub}>These are each provider&apos;s own claims. We have not tested accuracy for either side.</p>
            <div className="mt-8 grid auto-rows-fr gap-4 md:grid-cols-2">
              <div className={card}><h3 className="text-lg font-bold text-forest-900">{them} says</h3>{d.provider.length ? <ul className="mt-3 space-y-2 text-sm">{d.provider.map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-forest-500" aria-hidden />{t}</li>)}</ul> : <p className="mt-3 text-sm">Not verified yet.</p>}</div>
              <div className={dark}><h3 className="text-lg font-bold text-sand-50">BeigeLeads says</h3><ul className="mt-3 space-y-2 text-sm">{["Every email checked by our team", "Databases refreshed every 90 days", "Bounces above 5% replaced"].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-forest-300" aria-hidden />{t}</li>)}</ul><p className="mt-4 text-sm"><Link href="/data-sources" className="underline">Data sources</Link> · <Link href="/verification" className="underline">Verification</Link></p></div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className={sec} aria-labelledby="features-h">
          <h2 id="features-h" className={h2}>Feature comparison</h2>
          <p className={sub}>36 features in 11 groups, side by side.</p>
          <div className="mt-8 grid auto-rows-fr gap-4 lg:grid-cols-2">
            {FEATURE_GROUPS.map((g) => (
              <article key={g.id} className={`${card} !p-5`}>
                <h3 className="text-lg font-bold text-forest-900">{g.title} <span className="text-sm font-normal text-forest-500">{g.items.length} features</span></h3>
                <ul className="mt-4 space-y-3">
                  {g.items.map((f) => {
                    const u = US_FEATURES[f.key];
                    const t = d.features[f.key];
                    const chip = (who: string, v: typeof u, us?: boolean) => (
                      <div className={`flex items-start gap-2 rounded-xl px-3 py-2 ${us ? "bg-forest-900 text-sand-100" : "bg-sand-50"}`}>
                        <Icon s={v?.s ?? "nd"} />
                        <p className="text-xs leading-snug"><span className={`block font-bold ${us ? "text-sand-50" : "text-forest-900"}`}>{who}</span>{first(v?.note ?? (v?.s === "yes" ? "Yes" : v?.s === "no" ? "No" : v?.s === "partial" ? "Partly" : "Not verified"), 80)}</p>
                      </div>
                    );
                    return (
                      <li key={f.key} className="rounded-2xl border border-sand-200 p-3">
                        <h4 className="text-sm font-bold text-forest-900">{f.name}</h4>
                        <div className="mt-2 grid gap-2 sm:grid-cols-2">{chip("BeigeLeads", u, true)}{chip(them, t)}</div>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Buying */}
        <section id="purchasing" className="border-y border-sand-200 bg-sand-100" aria-labelledby="purchasing-h">
          <div className={sec}>
            <h2 id="purchasing-h" className={h2}>How buying works</h2>
            <p className={sub}>From first click to a file you can use.</p>
            <div className="mt-8 grid auto-rows-fr gap-6 lg:grid-cols-2">
              {([["BeigeLeads", US_JOURNEY, true], [them, d.journey, false]] as const).map(([n, steps, us]) => (
                <div key={n}>
                  <h3 className="mb-3 text-xl font-bold text-forest-900">{n}</h3>
                  {steps.length ? (
                    <ol className="space-y-2">{steps.map((s, i) => (
                      <li key={s} className={`flex gap-3 rounded-2xl p-3 text-sm ${us ? "bg-forest-900 text-sand-100" : "bg-white"}`}><span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold ${us ? "bg-sand-50 text-forest-900" : "bg-forest-900 text-sand-50"}`}>{i + 1}</span>{first(s, 100)}</li>
                    ))}</ol>
                  ) : <p className="rounded-2xl bg-white p-4 text-sm">Not mapped yet. See its pricing page.</p>}
                </div>
              ))}
            </div>
            <div className="mt-6 grid auto-rows-fr gap-4 md:grid-cols-2">
              <article className={`${card} text-sm leading-relaxed`}>
                <h3 className="text-lg font-bold text-forest-900">Ownership and licensing</h3>
                <p className="mt-3"><strong>BeigeLeads.</strong> You keep the file for your own lawful outreach. See <Link href="/legal/lawful-use" className="underline">lawful use</Link> and <Link href="/legal/terms" className="underline">terms</Link>.</p>
                <p className="mt-2"><strong>{them}.</strong> {d.licensing}</p>
              </article>
              <article className={`${card} text-sm`}>
                <h3 className="text-lg font-bold text-forest-900">Switching from {them}</h3>
                <ol className="mt-3 list-decimal space-y-1 pl-5">{d.switching.map((s) => <li key={s}>{s}</li>)}</ol>
              </article>
            </div>
          </div>
        </section>

        {/* Pros and cons */}
        <section id="limitations" className={sec} aria-labelledby="limit-h">
          <h2 id="limit-h" className={h2}>Pros and cons</h2>
          <p className={sub}>The good and the limits of each, plainly.</p>
          <div className="mt-8 grid auto-rows-fr gap-4 md:grid-cols-2">
            <div className={card}>
              <h3 className="text-xl font-bold text-forest-900">{them}</h3>
              <ul className="mt-4 space-y-2 text-sm">{d.pros.slice(0, 4).map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-forest-500" aria-hidden />{first(t, 100)}</li>)}{d.cons.slice(0, 4).map((t) => <li key={t} className="flex gap-2"><X className="mt-0.5 size-4 shrink-0 text-forest-900" aria-hidden />{first(t, 100)}</li>)}</ul>
            </div>
            <div className={dark}>
              <h3 className="text-xl font-bold text-sand-50">BeigeLeads</h3>
              <ul className="mt-4 space-y-2 text-sm">{["Pay once, keep the file", "Free masked sample", "Written replacement policy"].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-forest-300" aria-hidden />{t}</li>)}{US_LIMITS.slice(0, 5).map((l) => <li key={l.title} className="flex gap-2"><X className="mt-0.5 size-4 shrink-0 text-sand-300" aria-hidden />{l.title}</li>)}</ul>
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section id="usecases" className="border-y border-sand-200 bg-sand-100" aria-labelledby="use-h">
          <div className={sec}>
            <h2 id="use-h" className={h2}>Use cases</h2>
            <p className={sub}>Which one fits the job you have.</p>
            <ul className="mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {USE.map(([k, title, match]) => {
                const recs = recommend([...match], 1);
                const p = recs[0];
                return (
                  <li key={k} className={`${card} flex flex-col`}>
                    <h3 className="text-lg font-bold text-forest-900">{title}</h3>
                    <p className="mt-2 flex-1 text-sm"><span className="font-semibold text-forest-900">{them}:</span> {first(d.useCases[k], 140)}</p>
                    {p ? (
                      <Link href={`/lists/${p.slug}`} className="mt-4 flex items-center justify-between rounded-xl bg-forest-900 px-3 py-2 text-sm font-semibold text-sand-50">{p.name} <span className="flex items-center gap-1">{priceLine(p) || formatUsd(offeredPackages(p)[0]?.priceUsdCents ?? 0)}<ArrowRight className="size-4" aria-hidden /></span></Link>
                    ) : (
                      <Link href="/custom-list" className="mt-4 flex items-center justify-between rounded-xl border border-sand-300 px-3 py-2 text-sm font-semibold text-forest-900">Request a custom list <ArrowRight className="size-4" aria-hidden /></Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <div id="faqs" className="scroll-mt-32"><SolutionFaq name={`BeigeLeads vs ${them}`} items={faqs} /></div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: d.headline, url: `${SITE_URL}${compareHref(c.slug)}`, dateModified: iso, author: { "@type": "Organization", name: "BeigeLeads", url: SITE_URL }, publisher: { "@id": `${SITE_URL}/#organization` } }} />
    </>
  );
}
