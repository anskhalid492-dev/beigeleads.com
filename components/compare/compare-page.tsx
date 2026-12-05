import Link from "next/link";
import { ArrowRight, Check, ChevronDown, HelpCircle, Minus, X } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Faq } from "@/components/shared/faq";
import { JsonLd } from "@/components/shared/json-ld";
import { Button } from "@/components/ui/button";
import { Calculator } from "@/components/compare/calculator";
import { Toc } from "@/components/compare/toc";
import { compareHref } from "@/lib/compare";
import type { Comparison } from "@/lib/compare-data";
import { compareFaqs } from "@/lib/compare-view";
import { FEATURE_GROUPS } from "@/lib/compare/features";
import type { Avail, Detail, V } from "@/lib/compare/model";
import { calcPackages, priceLine, recommend } from "@/lib/compare/recommend";
import { US_FEATURES, US_GLANCE, US_JOURNEY, US_LIMITS, US_POINTS } from "@/lib/compare/us";
import { SITE_URL } from "@/lib/site";
import { formatUsd, offeredPackages } from "@/lib/catalog";

const h2 = "display text-4xl text-forest-900 sm:text-5xl";
const card = "rounded-3xl border border-sand-200 bg-white p-6 shadow-sm";
const sec = "mx-auto max-w-6xl scroll-mt-32 px-4 py-14";
const TOC = [
  { id: "overview", label: "Overview" }, { id: "pricing", label: "Pricing" }, { id: "coverage", label: "Data" }, { id: "quality", label: "Quality" },
  { id: "features", label: "Features" }, { id: "purchasing", label: "Buying" }, { id: "limitations", label: "Pros and cons" }, { id: "usecases", label: "Use cases" }, { id: "faqs", label: "FAQs" },
];

const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
/** First sentence, trimmed, for compact cards. */
const first = (t: string, max = 120) => { const s = (t.split(/(?<=\.)\s/)[0] ?? t).replace(/^Choose [^ ]+( [^ ]+)? if /, ""); const o = s.length > max ? `${s.slice(0, max - 1).trim()}…` : s; return o.charAt(0).toUpperCase() + o.slice(1); };

function Icon({ s }: { s: Avail }) {
  const c = "grid size-6 shrink-0 place-items-center rounded-full";
  if (s === "yes") return <span className={`${c} bg-forest-100 text-forest-700`} role="img" aria-label="Yes"><Check className="size-3.5" /></span>;
  if (s === "partial") return <span className={`${c} bg-amber-100 text-amber-800`} role="img" aria-label="Partly"><Minus className="size-3.5" /></span>;
  if (s === "no") return <span className={`${c} bg-sand-200 text-forest-900`} role="img" aria-label="No"><X className="size-3.5" /></span>;
  return <span className={`${c} bg-sand-100 text-forest-500`} role="img" aria-label="Not verified"><HelpCircle className="size-3.5" /></span>;
}
const Mark = ({ v }: { v?: V }) => (
  <div className="flex items-start gap-2"><Icon s={v?.s ?? "nd"} /><span className="text-sm">{v?.note ? first(v.note, 90) : v?.s === "yes" ? "Yes" : v?.s === "no" ? "No" : v?.s === "partial" ? "Partly" : "Not verified"}</span></div>
);

function Tile({ name, d, size, dark }: { name: string; d: Detail | null; size: number; dark?: boolean }) {
  if (!d) {
    // eslint-disable-next-line @next/next/no-img-element -- static brand asset
    return <img src="/compare-logos/beigeleads.svg" alt="BeigeLeads logo" width={size} height={size} style={{ width: size, height: size }} className="rounded-2xl" />;
  }
  return d.logo ? (
    // eslint-disable-next-line @next/next/no-img-element -- owner-supplied logo files, images are unoptimised by design
    <img src={d.logo.src} alt={`${name} logo`} width={size} height={size} style={{ width: size, height: size }} className="rounded-2xl bg-white object-contain p-2 ring-1 ring-sand-200" />
  ) : (
    <span className={`grid place-items-center rounded-2xl px-2 text-center text-sm font-extrabold ${dark ? "bg-forest-700 text-sand-50" : "bg-sand-100 text-forest-900"}`} style={{ width: size, height: size }}>{name.split(" ")[0]}</span>
  );
}

function Profile({ name, d, glance, us }: { name: string; d: Detail | null; glance: Detail["glance"]; us?: boolean }) {
  const rows: [string, string][] = [["Model", glance.model], ["Price", glance.price], ["Try first", glance.trial], ["Best for", glance.best]];
  return (
    <article className={`rounded-3xl p-6 ${us ? "bg-forest-900 text-sand-100" : "border border-sand-200 bg-white"}`}>
      <header className="flex items-center gap-4">
        <Tile name={name} d={d} size={56} dark={us} />
        <div><h3 className={`text-xl font-extrabold ${us ? "text-sand-50" : "text-forest-900"}`}>{name}</h3><p className="text-sm">{glance.desc}</p></div>
      </header>
      <dl className={`mt-5 divide-y text-sm ${us ? "divide-forest-700" : "divide-sand-200"}`}>
        {rows.map(([k, v]) => (<div key={k} className="grid grid-cols-[5.5rem_1fr] gap-3 py-2.5"><dt className={us ? "text-sand-300" : "text-forest-500"}>{k}</dt><dd className={`font-semibold ${us ? "text-sand-50" : "text-forest-900"}`}>{first(v, 80)}</dd></div>))}
      </dl>
    </article>
  );
}

export async function ComparePage({ c, d }: { c: Comparison; d: Detail }) {
  const group = c.slug === "subscription-tools";
  const them = group ? "Subscription tools" : c.name;
  const faqs = d.depth === "full" ? d.faqs : [...compareFaqs(c), [`Can I use BeigeLeads and ${them} together?`, "Yes. A file you buy once and a tool you rent do different jobs. Many teams build a base list from a file and use a tool for individual lookups."] as [string, string]];
  const pkgs = calcPackages();
  const USE = [
    ["local", "Local businesses", ["dentist", "restaurant", "local"]], ["oneoff", "One campaign, one list", ["local", "business"]], ["weekly", "Weekly prospecting", []],
    ["agency", "Agency, many clients", ["local", "business"]], ["abm", "Account-based targeting", []], ["recruit", "Recruiting", []], ["research", "Market research", ["business"]],
    ["niche", "Testing a new niche", ["restaurant", "dentist", "ski"]], ["phone", "Phone-led outbound", ["phone"]], ["europe", "Outreach in Europe", ["germany"]],
  ] as const;
  const iso = d.researchedAt;
  const hero: [string, string, string][] = [["How you pay", US_GLANCE.model, d.glance.model], ["Try first", US_GLANCE.trial, d.glance.trial], ["Built for", US_GLANCE.best, d.glance.best]];
  return (
    <>
      <Breadcrumbs spaced items={[{ name: "Compare", href: "/compare" }, { name: `BeigeLeads vs ${them}`, href: compareHref(c.slug) }]} />
      <main>
        {/* Hero */}
        <section className="px-2 sm:px-4">
          <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-sand-100 px-6 py-12 sm:px-12 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1 text-sm font-semibold text-forest-900">Compared {fmt(iso)}</p>
              <h1 className="display mt-5 text-5xl text-forest-900 sm:text-6xl">BeigeLeads vs {them}: <span className="text-forest-500">which is worth your money?</span></h1>
              <p className="mt-5 max-w-xl text-lg">Price, data, limits and who each one fits. We publish BeigeLeads, so we compete with {them}.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild size="lg"><Link href="/lists">Browse Email Lists</Link></Button>
                <Button asChild variant="secondary" size="lg"><Link href="/sample">Try a Free Sample</Link></Button>
              </div>
            </div>
            <div className="rounded-3xl border border-sand-200 bg-white p-4 shadow-md sm:p-6">
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-center">
                <div className="flex flex-col items-center gap-2"><Tile name="BeigeLeads" d={null} size={64} /><span className="font-extrabold text-forest-900">BeigeLeads</span></div>
                <span className="display text-2xl text-sand-300">vs</span>
                <div className="flex flex-col items-center gap-2"><Tile name={them} d={d} size={64} /><span className="font-extrabold text-forest-900">{them}</span></div>
              </div>
              <dl className="mt-5 space-y-2">
                {hero.map(([k, a, b]) => (
                  <div key={k} className="rounded-2xl bg-sand-50 p-3">
                    <dt className="text-xs font-semibold text-forest-500">{k}</dt>
                    <dd className="mt-1 grid gap-2 text-sm sm:grid-cols-2"><span className="rounded-xl bg-forest-900 px-3 py-2 font-semibold text-sand-50">{first(a, 60)}</span><span className="rounded-xl bg-white px-3 py-2 font-semibold text-forest-900 ring-1 ring-sand-200">{first(b || "See pricing page", 60)}</span></dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 pt-6"><Toc items={TOC} /></div>

        {/* Overview */}
        <section id="overview" className={sec} aria-labelledby="overview-h">
          <h2 id="overview-h" className={h2}>Overview</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Profile name="BeigeLeads" d={null} glance={US_GLANCE} us />
            <Profile name={them} d={d} glance={d.glance} />
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <p className="rounded-2xl bg-forest-100 p-4 text-sm"><strong>Pick BeigeLeads if</strong> {first(d.verdict.us, 140).toLowerCase()}</p>
            <p className="rounded-2xl bg-sand-100 p-4 text-sm"><strong>Pick {them} if</strong> {first(d.verdict.them, 140).toLowerCase()}</p>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-y border-sand-200 bg-sand-100" aria-labelledby="pricing-h">
          <div className={sec}>
            <h2 id="pricing-h" className={h2}>Pricing</h2>
            <p className="mt-2">{them} prices as read on {fmt(iso)}.</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
            <div className="mt-8 grid gap-4 rounded-3xl bg-forest-900 p-6 text-sand-100 sm:grid-cols-[1fr_auto] sm:items-center">
              <div><h3 className="text-xl font-extrabold text-sand-50">BeigeLeads: pay per list, once</h3><p className="mt-1 text-sm">Packages and prices are on each list page. No seats, credits or renewals. Payment in crypto.</p></div>
              <Button asChild variant="secondary"><Link href="/pricing">See pricing</Link></Button>
            </div>
            {d.calc ? (
              <div className="mt-8"><h3 className="mb-3 text-2xl font-bold text-forest-900">Cost calculator</h3><Calculator name={them} label={d.calc.label} monthly={d.calc.monthly} annualMonthly={d.calc.annualMonthly} packages={pkgs} /></div>
            ) : (
              <p className="mt-8 rounded-2xl bg-white p-4 text-sm">No published monthly price, so no calculator. Compare with a package on the <Link href="/pricing" className="underline">pricing page</Link>.</p>
            )}
          </div>
        </section>

        {/* Data */}
        <section id="coverage" className={sec} aria-labelledby="coverage-h">
          <h2 id="coverage-h" className={h2}>Data and coverage</h2>
          {d.coverage.length > 0 && <ul className="mt-6 grid gap-3 md:grid-cols-3">{d.coverage.map((t) => <li key={t} className={`${card} text-sm`}>{first(t, 150)}</li>)}</ul>}
          <div className="mt-6 overflow-x-auto rounded-3xl border border-sand-200 bg-white">
            <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
              <caption className="sr-only">Data points available</caption>
              <thead><tr className="bg-sand-100"><th scope="col" className="p-3">Data point</th><th scope="col" className="bg-forest-900 p-3 text-sand-50">BeigeLeads</th><th scope="col" className="p-3">{them}</th></tr></thead>
              <tbody className="divide-y divide-sand-200">
                {d.dataPoints.map((p) => { const u = US_POINTS[p.name]; return (
                  <tr key={p.name}><th scope="row" className="p-3 font-semibold text-forest-900">{p.name}</th><td className="bg-forest-100/40 p-3"><Icon s={u?.s ?? "nd"} /></td><td className="p-3"><Icon s={p.them.s} /></td></tr>
                ); })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm"><span className="inline-flex items-center gap-1"><Icon s="yes" /> Yes</span><span className="inline-flex items-center gap-1"><Icon s="partial" /> Partly or where found</span><span className="inline-flex items-center gap-1"><Icon s="no" /> No</span><span className="inline-flex items-center gap-1"><Icon s="nd" /> Not verified</span></p>
          <p className="mt-3 text-sm">Browse <Link href="/lists" className="font-semibold underline">ready-made lists</Link> or <Link href="/custom-list" className="font-semibold underline">request a custom list</Link>.</p>
        </section>

        {/* Quality */}
        <section id="quality" className="border-y border-sand-200 bg-sand-100" aria-labelledby="quality-h">
          <div className={sec}>
            <h2 id="quality-h" className={h2}>Data quality</h2>
            <p className="mt-2">Claims are the provider&apos;s own. We have not tested accuracy for either side.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className={card}><h3 className="text-lg font-bold text-forest-900">{them} says</h3>{d.provider.length ? <ul className="mt-3 space-y-2 text-sm">{d.provider.map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-forest-500" aria-hidden />{first(t, 110)}</li>)}</ul> : <p className="mt-3 text-sm">Not verified yet.</p>}</div>
              <div className={`${card} bg-forest-900 text-sand-100`}><h3 className="text-lg font-bold text-sand-50">BeigeLeads says</h3><ul className="mt-3 space-y-2 text-sm">{["Every email checked by our team", "Databases refreshed every 90 days", "Bounces above 5% replaced"].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-forest-300" aria-hidden />{t}</li>)}</ul><p className="mt-4 text-sm"><Link href="/data-sources" className="underline">Data sources</Link> · <Link href="/verification" className="underline">Verification</Link></p></div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className={sec} aria-labelledby="features-h">
          <h2 id="features-h" className={h2}>Feature comparison</h2>
          <p className="mt-2">36 features in 11 groups. Open a group to see the rows.</p>
          <div className="mt-8 space-y-3">
            {FEATURE_GROUPS.map((g, gi) => (
              <details key={g.id} open={gi === 0} className="group overflow-hidden rounded-3xl border border-sand-200 bg-white">
                <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 text-lg font-bold text-forest-900">
                  <span>{g.title} <span className="text-sm font-normal text-forest-500">{g.items.length} features</span></span>
                  <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <div className="overflow-x-auto border-t border-sand-200">
                  <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                    <caption className="sr-only">{g.title}</caption>
                    <thead><tr className="bg-sand-50"><th scope="col" className="w-1/3 p-3">Feature</th><th scope="col" className="bg-forest-900 p-3 text-sand-50">BeigeLeads</th><th scope="col" className="p-3">{them}</th></tr></thead>
                    <tbody className="divide-y divide-sand-200 align-top">
                      {g.items.map((f) => (
                        <tr key={f.key}>
                          <th scope="row" className="p-3 font-semibold text-forest-900">{f.name}<span className="mt-0.5 block text-xs font-normal text-forest-500">{f.desc}</span></th>
                          <td className="bg-forest-100/40 p-3"><Mark v={US_FEATURES[f.key]} /></td>
                          <td className="p-3"><Mark v={d.features[f.key]} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Buying */}
        <section id="purchasing" className="border-y border-sand-200 bg-sand-100" aria-labelledby="purchasing-h">
          <div className={sec}>
            <h2 id="purchasing-h" className={h2}>How buying works</h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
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
            <details className="group mt-4 rounded-2xl border border-sand-200 bg-white p-4">
              <summary className="flex cursor-pointer items-center justify-between font-semibold text-forest-900">Ownership and licensing<ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden /></summary>
              <div className="mt-3 grid gap-4 text-sm md:grid-cols-2"><p><strong>BeigeLeads.</strong> You keep the file for your own lawful outreach. See <Link href="/legal/lawful-use" className="underline">lawful use</Link> and <Link href="/legal/terms" className="underline">terms</Link>.</p><p><strong>{them}.</strong> {d.licensing}</p></div>
            </details>
            <details className="group mt-3 rounded-2xl border border-sand-200 bg-white p-4">
              <summary className="flex cursor-pointer items-center justify-between font-semibold text-forest-900">Switching from {them}<ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden /></summary>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">{d.switching.map((s) => <li key={s}>{s}</li>)}</ol>
            </details>
          </div>
        </section>

        {/* Pros and cons */}
        <section id="limitations" className={sec} aria-labelledby="limit-h">
          <h2 id="limit-h" className={h2}>Pros and cons</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className={card}>
              <h3 className="text-xl font-bold text-forest-900">{them}</h3>
              <ul className="mt-4 space-y-2 text-sm">{d.pros.slice(0, 4).map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-forest-500" aria-hidden />{first(t, 100)}</li>)}{d.cons.slice(0, 4).map((t) => <li key={t} className="flex gap-2"><X className="mt-0.5 size-4 shrink-0 text-forest-900" aria-hidden />{first(t, 100)}</li>)}</ul>
            </div>
            <div className={`${card} bg-forest-900 text-sand-100`}>
              <h3 className="text-xl font-bold text-sand-50">BeigeLeads</h3>
              <ul className="mt-4 space-y-2 text-sm">{["Pay once, keep the file", "Free masked sample", "Written replacement policy"].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-forest-300" aria-hidden />{t}</li>)}{US_LIMITS.slice(0, 5).map((l) => <li key={l.title} className="flex gap-2"><X className="mt-0.5 size-4 shrink-0 text-sand-300" aria-hidden />{l.title}</li>)}</ul>
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section id="usecases" className="border-y border-sand-200 bg-sand-100" aria-labelledby="use-h">
          <div className={sec}>
            <h2 id="use-h" className={h2}>Use cases</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {USE.map(([k, title, match]) => {
                const recs = recommend([...match], 1);
                const p = recs[0];
                return (
                  <li key={k} className={`${card} flex flex-col`}>
                    <h3 className="text-lg font-bold text-forest-900">{title}</h3>
                    <p className="mt-2 flex-1 text-sm"><span className="font-semibold text-forest-900">{them}:</span> {first(d.useCases[k], 100)}</p>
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
      <div id="faqs" className="scroll-mt-32"><Faq items={faqs} heading={`Questions about BeigeLeads vs ${them}`} /></div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: d.headline, url: `${SITE_URL}${compareHref(c.slug)}`, dateModified: iso, author: { "@type": "Organization", name: "BeigeLeads", url: SITE_URL }, publisher: { "@id": `${SITE_URL}/#organization` } }} />
    </>
  );
}
