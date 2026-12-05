import Link from "next/link";
import { Check, Minus, X, HelpCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Faq } from "@/components/shared/faq";
import { JsonLd } from "@/components/shared/json-ld";
import { Button } from "@/components/ui/button";
import { Calculator } from "@/components/compare/calculator";
import { Toc } from "@/components/compare/toc";
import { compareHref } from "@/lib/compare";
import { comparisons, type Comparison } from "@/lib/compare-data";
import { compareFaqs } from "@/lib/compare-view";
import { FEATURE_GROUPS } from "@/lib/compare/features";
import type { Avail, Detail, V } from "@/lib/compare/model";
import { calcPackages, priceLine, recommend } from "@/lib/compare/recommend";
import { US_FEATURES, US_JOURNEY, US_LICENSING, US_LIMITS, US_POINTS } from "@/lib/compare/us";
import { SITE_URL } from "@/lib/site";
import { formatUsd, offeredPackages } from "@/lib/catalog";

const h2 = "display text-4xl text-forest-900 sm:text-5xl";
const card = "rounded-2xl border border-sand-200 bg-white p-6 shadow-sm";
const sec = "mx-auto max-w-6xl scroll-mt-32 px-4 py-14";

const TOC = [
  { id: "overview", label: "Overview" }, { id: "pricing", label: "Pricing" }, { id: "coverage", label: "Data coverage" }, { id: "quality", label: "Data quality" },
  { id: "features", label: "Features" }, { id: "purchasing", label: "Purchasing" }, { id: "limitations", label: "Limitations" }, { id: "usecases", label: "Use cases" },
  { id: "verdict", label: "Verdict" }, { id: "faqs", label: "FAQs" },
];

const builtFor = (t: string) => { const x = t.replace(/^Choose [^ ]+( [^ ]+)? if /, "").split(". ")[0].replace(/\.$/, ""); return x.charAt(0).toUpperCase() + x.slice(1); };
const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Mark({ s, depth }: { s: Avail; depth: Detail["depth"] }) {
  if (s === "yes") return <span className="inline-flex items-center gap-1 font-semibold text-forest-700"><Check className="size-4" aria-hidden />Yes</span>;
  if (s === "partial") return <span className="inline-flex items-center gap-1 font-semibold text-forest-500"><Minus className="size-4" aria-hidden />Partly</span>;
  if (s === "no") return <span className="inline-flex items-center gap-1 font-semibold text-forest-900"><X className="size-4" aria-hidden />No</span>;
  return <span className="inline-flex items-center gap-1 text-forest-500"><HelpCircle className="size-4" aria-hidden />{depth === "full" ? "Not publicly disclosed" : "Not verified yet"}</span>;
}
const Cell = ({ v, depth }: { v: V | undefined; depth: Detail["depth"] }) => (
  <div><Mark s={v?.s ?? "nd"} depth={depth} />{v?.note && <p className="mt-1 text-sm">{v.note}</p>}</div>
);

function Wordmark({ name, d, size }: { name: string; d: Detail; size: number }) {
  return d.logo ? (
    // eslint-disable-next-line @next/next/no-img-element -- owner-supplied logo files, images are unoptimised by design
    <img src={d.logo.src} alt={`${name} logo`} width={size} height={size} style={{ width: size, height: size }} className="rounded-2xl bg-white object-contain p-2" />
  ) : (
    <span className="grid place-items-center rounded-2xl bg-sand-100 px-4 text-center text-xl font-extrabold text-forest-900" style={{ minWidth: size, height: size }}>{name}</span>
  );
}

export async function ComparePage({ c, d }: { c: Comparison; d: Detail }) {
  const group = c.slug === "subscription-tools";
  const them = group ? "Subscription tools" : c.name;
  const faqs = d.depth === "full" ? d.faqs : [...compareFaqs(c), [`Can I use BeigeLeads and ${them} together?`, `Yes. A file you buy once and a tool you rent do different jobs. Many teams build a base list from a file and use a tool for individual lookups.`] as [string, string]];
  const pkgs = calcPackages();
  const related = comparisons.filter((x) => x.slug !== c.slug).slice(0, 4);
  const USE = [
    ["local", "Reaching local businesses (dentists, restaurants and similar)", ["dentist", "restaurant", "local"]],
    ["oneoff", "One campaign, one list", ["local", "business"]],
    ["weekly", "Weekly prospecting with new contacts each week", []],
    ["agency", "Agency serving several clients", ["local", "business"]],
    ["abm", "Account-based targeting of named companies", []],
    ["recruit", "Recruiting and sourcing", []],
    ["research", "Market research and sizing", ["business"]],
    ["niche", "Testing a new niche cheaply", ["restaurant", "dentist", "ski"]],
    ["phone", "Phone-led outbound", ["phone"]],
    ["europe", "Outreach in Europe", ["germany"]],
  ] as const;
  const iso = d.researchedAt;
  return (
    <>
      <Breadcrumbs items={[{ name: "Compare", href: "/compare" }, { name: `BeigeLeads vs ${them}`, href: compareHref(c.slug) }]} />
      <main>
        {/* Hero */}
        <section className="px-2 sm:px-4">
          <div className="mx-auto max-w-[96rem] rounded-[2rem] bg-forest-900 px-4 py-14 text-center sm:py-20">
            <div className="flex items-center justify-center gap-4 sm:gap-8">
              {/* eslint-disable-next-line @next/next/no-img-element -- static brand asset */}
              <img src="/compare-logos/beigeleads.svg" alt="BeigeLeads logo" width={96} height={96} className="size-20 sm:size-24" />
              <span className="display text-3xl text-sand-300 sm:text-5xl">vs</span>
              <Wordmark name={them} d={d} size={96} />
            </div>
            <h1 className="display mx-auto mt-8 max-w-4xl text-4xl text-sand-50 sm:text-6xl">{d.headline}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-sand-100">{c.tagline} A plain comparison of price, data, limits and who each one fits.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg"><Link href="/lists">Browse Email Lists</Link></Button>
              <Button asChild variant="secondary" size="lg"><Link href="/sample">Try a Free Sample</Link></Button>
            </div>
            <dl className="mx-auto mt-10 grid max-w-4xl gap-3 text-left sm:grid-cols-3">
              {[
                ["How you pay", US_FEATURES.oneTime.note ?? "", d.features.subscription?.note ?? d.plans[0]?.monthly ?? ""],
                ["Try first", "Free masked sample", d.features.freeTier?.note ?? d.plans[0]?.name ?? ""],
                ["Built for", "A finished list for a campaign", builtFor(d.verdict.them)],
              ].map(([k, us, th]) => (
                <div key={k} className="rounded-2xl bg-forest-700/60 p-4 text-sm text-sand-100">
                  <dt className="font-bold text-sand-50">{k}</dt>
                  <dd className="mt-2"><span className="font-semibold text-sand-50">BeigeLeads:</span> {us}</dd>
                  <dd className="mt-1"><span className="font-semibold text-sand-50">{them}:</span> {th || "See pricing page"}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-sand-200">Published by BeigeLeads, so we compete with {them}. {d.depth === "full" ? `Researched ${fmt(iso)} from ${d.sources.length} official pages.` : `Partly researched on ${fmt(iso)}; unverified details are marked.`}</p>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 pt-6"><Toc items={TOC} /></div>

        {/* Overview + quick verdict */}
        <section id="overview" className={sec} aria-labelledby="overview-h">
          <h2 id="overview-h" className={h2}>Overview</h2>
          <div className="mt-6 grid gap-8 lg:grid-cols-[3fr_2fr]">
            <div className="space-y-4 text-lg">{d.overview.map((p) => <p key={p}>{p}</p>)}</div>
            <aside className={`${card} bg-sand-100`}>
              <h3 className="text-xl font-bold text-forest-900">Quick verdict</h3>
              <p className="mt-3"><strong>Choose {them} if</strong> {d.verdict.them.replace(/^Choose [^ ]+ if /, "")}</p>
              <p className="mt-3"><strong>Choose BeigeLeads if</strong> {d.verdict.us.replace(/^Choose BeigeLeads if /, "")}</p>
            </aside>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-y border-sand-200 bg-sand-100" aria-labelledby="pricing-h">
          <div className={sec}>
            <h2 id="pricing-h" className={h2}>Pricing: what each one costs</h2>
            <p className="mt-3 max-w-3xl text-lg">Published prices as read on {fmt(iso)}. Prices change, so check the official page before you buy.</p>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-sand-200 bg-white">
              <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
                <caption className="sr-only">{them} plans</caption>
                <thead className="bg-sand-100 text-forest-900"><tr><th scope="col" className="p-3">Plan</th><th scope="col" className="p-3">Monthly</th><th scope="col" className="p-3">Annual</th><th scope="col" className="p-3">Credits or allowance</th><th scope="col" className="p-3">Seats</th><th scope="col" className="p-3">Includes</th></tr></thead>
                <tbody className="divide-y divide-sand-200 align-top">
                  {d.plans.map((p) => (
                    <tr key={p.name}><th scope="row" className="p-3 font-semibold text-forest-900">{p.name}</th><td className="p-3">{p.monthly}</td><td className="p-3">{p.annual ?? "Not stated"}</td><td className="p-3">{p.credits}</td><td className="p-3">{p.seats ?? "Not stated"}</td><td className="p-3">{p.includes ?? ""}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            {d.pricingNotes.length > 0 && (
              <dl className="mt-6 grid gap-3 md:grid-cols-2">
                {d.pricingNotes.map((n) => <div key={n.label} className={card}><dt className="font-bold text-forest-900">{n.label}</dt><dd className="mt-1 text-sm">{n.value}</dd></div>)}
              </dl>
            )}
            <h3 className="mt-10 text-2xl font-bold text-forest-900">BeigeLeads packages</h3>
            <p className="mt-2 max-w-3xl">Every list is a one-time purchase with its own packages and price on its page. No seats, credits or renewals. Payment is in crypto only.</p>
            <Link href="/pricing" className="mt-2 inline-block font-semibold underline underline-offset-4">See BeigeLeads pricing</Link>
            {d.calc ? (
              <div className="mt-10"><h3 className="mb-4 text-2xl font-bold text-forest-900">Cost calculator</h3><Calculator name={them} label={d.calc.label} monthly={d.calc.monthly} annualMonthly={d.calc.annualMonthly} packages={pkgs} /></div>
            ) : (
              <p className="mt-8 rounded-2xl bg-white p-5 text-sm">A calculator needs a published monthly price. {them} does not show one on the pages we read, so we do not estimate it. Look up the current price and compare it with a BeigeLeads package on the <Link href="/pricing" className="underline">pricing page</Link>.</p>
            )}
          </div>
        </section>

        {/* Coverage */}
        <section id="coverage" className={sec} aria-labelledby="coverage-h">
          <h2 id="coverage-h" className={h2}>Data coverage and fields</h2>
          {d.coverage.length > 0 ? <ul className="mt-5 max-w-3xl list-disc space-y-2 pl-5 text-lg">{d.coverage.map((t) => <li key={t}>{t}</li>)}</ul> : <p className="mt-5 max-w-3xl text-lg">We have not yet verified {them}&apos;s coverage from its own pages, so we state none here. Ask for a sample in your market before you pay.</p>}
          <p className="mt-4 max-w-3xl text-lg">BeigeLeads sells lists by industry, country and place. See what is on sale on the <Link href="/lists" className="font-semibold underline">lists page</Link>, or <Link href="/custom-list" className="font-semibold underline">request a custom list</Link>.</p>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-sand-200 bg-white">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <caption className="sr-only">Data points available</caption>
              <thead className="bg-sand-100"><tr><th scope="col" className="p-3">Data point</th><th scope="col" className="bg-forest-900 p-3 text-sand-50">BeigeLeads</th><th scope="col" className="p-3">{them}</th></tr></thead>
              <tbody className="divide-y divide-sand-200 align-top">
                {d.dataPoints.map((p) => {
                  const u = US_POINTS[p.name];
                  return <tr key={p.name}><th scope="row" className="p-3 font-semibold text-forest-900">{p.name}</th><td className="bg-forest-100/40 p-3"><Cell v={u ? { s: u.s, note: u.note } : undefined} depth={d.depth} /></td><td className="p-3"><Cell v={p.them} depth={d.depth} /></td></tr>;
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm">BeigeLeads fields are the ones in our standard field catalog; not every record has every field. Check the masked sample on a list page.</p>
        </section>

        {/* Quality */}
        <section id="quality" className="border-y border-sand-200 bg-sand-100" aria-labelledby="quality-h">
          <div className={sec}>
            <h2 id="quality-h" className={h2}>Data quality and sourcing</h2>
            <p className="mt-3 max-w-3xl text-lg">Providers describe their own quality. We keep what they claim apart from what has been independently checked.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className={card}><h3 className="text-lg font-bold text-forest-900">{them} says</h3>{d.provider.length ? <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">{d.provider.map((t) => <li key={t}>{t}</li>)}</ul> : <p className="mt-3 text-sm">Not yet verified from its own pages.</p>}</div>
              <div className={card}><h3 className="text-lg font-bold text-forest-900">BeigeLeads says</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm"><li>Our team collects from business listings, company websites, public registries, directories, licensed providers and public profiles.</li><li>Every email is checked by our team and databases are refreshed every 90 days.</li><li>Bounces above 5% are replaced until the list is back at 95%.</li></ul><p className="mt-3 text-sm"><Link href="/data-sources" className="underline">Data sources</Link> · <Link href="/verification" className="underline">Verification</Link></p></div>
              <div className={card}><h3 className="text-lg font-bold text-forest-900">Independently verified</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm">{d.independent.map((t) => <li key={t}>{t}</li>)}</ul></div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className={sec} aria-labelledby="features-h">
          <h2 id="features-h" className={h2}>Feature comparison</h2>
          <p className="mt-3 max-w-3xl text-lg">36 features in 11 groups. Open any row for why it matters. Items we could not confirm are marked, not guessed.</p>
          <div className="mt-8 space-y-8">
            {FEATURE_GROUPS.map((g) => (
              <div key={g.id}>
                <h3 className="text-2xl font-bold text-forest-900">{g.title}</h3>
                <div className="mt-3 overflow-x-auto rounded-2xl border border-sand-200 bg-white">
                  <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
                    <caption className="sr-only">{g.title}</caption>
                    <thead className="bg-sand-100"><tr><th scope="col" className="w-2/5 p-3">Feature</th><th scope="col" className="bg-forest-900 p-3 text-sand-50">BeigeLeads</th><th scope="col" className="p-3">{them}</th></tr></thead>
                    <tbody className="divide-y divide-sand-200 align-top">
                      {g.items.map((f) => (
                        <tr key={f.key}>
                          <th scope="row" className="p-3 font-semibold text-forest-900">{f.name}<span className="block font-normal">{f.desc}</span><details className="mt-1 font-normal"><summary className="cursor-pointer text-forest-500 underline">Why it matters</summary><p className="mt-1">{f.explain}</p></details></th>
                          <td className="bg-forest-100/40 p-3"><Cell v={US_FEATURES[f.key]} depth={d.depth} /></td>
                          <td className="p-3"><Cell v={d.features[f.key]} depth={d.depth} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Purchasing + ownership */}
        <section id="purchasing" className="border-y border-sand-200 bg-sand-100" aria-labelledby="purchasing-h">
          <div className={sec}>
            <h2 id="purchasing-h" className={h2}>Buying journey and ownership</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className={`${card} border-2 border-forest-900`}><h3 className="text-xl font-bold text-forest-900">BeigeLeads</h3><ol className="mt-3 list-decimal space-y-2 pl-5">{US_JOURNEY.map((s) => <li key={s}>{s}</li>)}</ol></div>
              <div className={card}><h3 className="text-xl font-bold text-forest-900">{them}</h3>{d.journey.length ? <ol className="mt-3 list-decimal space-y-2 pl-5">{d.journey.map((s) => <li key={s}>{s}</li>)}</ol> : <p className="mt-3">We have not yet mapped {them}&apos;s purchase steps from its own pages. Check its pricing page for the current sign-up flow.</p>}</div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className={card}><h3 className="text-lg font-bold text-forest-900">Ownership and licensing: BeigeLeads</h3><p className="mt-2">{US_LICENSING} See <Link href="/legal/lawful-use" className="underline">lawful use</Link> and <Link href="/legal/terms" className="underline">terms</Link>.</p></div>
              <div className={card}><h3 className="text-lg font-bold text-forest-900">Ownership and licensing: {them}</h3><p className="mt-2">{d.licensing}</p></div>
            </div>
          </div>
        </section>

        {/* Limitations */}
        <section id="limitations" className={sec} aria-labelledby="limit-h">
          <h2 id="limit-h" className={h2}>Pros, cons and limits</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className={card}><h3 className="text-xl font-bold text-forest-900">{them}</h3><h4 className="mt-3 font-semibold text-forest-700">Strengths</h4><ul className="mt-1 list-disc space-y-1 pl-5">{d.pros.map((t) => <li key={t}>{t}</li>)}</ul>{d.cons.length > 0 && <><h4 className="mt-4 font-semibold text-forest-700">Limits</h4><ul className="mt-1 list-disc space-y-1 pl-5">{d.cons.map((t) => <li key={t}>{t}</li>)}</ul></>}</div>
            <div className={`${card} border-2 border-forest-900`}><h3 className="text-xl font-bold text-forest-900">BeigeLeads</h3><h4 className="mt-3 font-semibold text-forest-700">Strengths</h4><ul className="mt-1 list-disc space-y-1 pl-5"><li>Pay once, keep the file, nothing renews.</li><li>Free masked sample before you pay.</li><li>Written replacement and refund policy.</li><li>No account, no seats, no credits.</li></ul><h4 className="mt-4 font-semibold text-forest-700">What we do not do</h4><ul className="mt-1 space-y-2">{US_LIMITS.map((l) => <li key={l.title}><strong>{l.title}.</strong> {l.body}</li>)}</ul></div>
          </div>
        </section>

        {/* Use cases */}
        <section id="usecases" className="border-y border-sand-200 bg-sand-100" aria-labelledby="use-h">
          <div className={sec}>
            <h2 id="use-h" className={h2}>Which fits your use case?</h2>
            <div className="mt-8 space-y-4">
              {USE.map(([k, title, match]) => {
                const recs = recommend([...match], 2);
                return (
                  <article key={k} className={card}>
                    <h3 className="text-lg font-bold text-forest-900">{title}</h3>
                    <div className="mt-3 grid gap-3 md:grid-cols-2 text-sm">
                      <p><strong>{them}:</strong> {d.useCases[k]}</p>
                      <p><strong>BeigeLeads:</strong> {recs.length ? "Start from a ready-made list in the catalog, check the sample, then buy once." : "No ready-made list is on sale for this yet. Request a custom list."}</p>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {recs.map((p) => <Link key={p.slug} href={`/lists/${p.slug}`} className="rounded-full border border-sand-300 bg-sand-50 px-3 py-1 text-sm font-semibold text-forest-900 hover:bg-sand-100">{p.name} ({priceLine(p) || formatUsd(offeredPackages(p)[0]?.priceUsdCents ?? 0)})</Link>)}
                      {!recs.length && <Link href="/custom-list" className="rounded-full border border-sand-300 bg-sand-50 px-3 py-1 text-sm font-semibold text-forest-900">Request a custom list</Link>}
                    </div>
                  </article>
                );
              })}
            </div>
            <h3 className="mt-12 text-2xl font-bold text-forest-900">Switching from {them}?</h3>
            <ol className="mt-3 max-w-3xl list-decimal space-y-2 pl-5 text-lg">{d.switching.map((s) => <li key={s}>{s}</li>)}</ol>
          </div>
        </section>

        {/* Verdict */}
        <section id="verdict" className={sec} aria-labelledby="verdict-h">
          <h2 id="verdict-h" className={h2}>Final verdict</h2>
          <p className="mt-4 max-w-3xl text-lg">{d.verdict.summary}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className={card}><h3 className="font-bold text-forest-900">Choose {them} if</h3><p className="mt-2">{d.verdict.them}</p></div>
            <div className={`${card} border-2 border-forest-900`}><h3 className="font-bold text-forest-900">Choose BeigeLeads if</h3><p className="mt-2">{d.verdict.us}</p></div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3"><Button asChild size="lg"><Link href="/lists">Find My Email List</Link></Button><Button asChild variant="secondary" size="lg"><Link href="/sample">Try a Free Sample</Link></Button></div>
          <div className="mt-10 rounded-2xl border border-sand-200 bg-white p-5 text-sm">
            <h3 className="font-bold text-forest-900">Sources and research date</h3>
            <p className="mt-1">Read on {fmt(iso)}{d.depth === "partial" ? " (partly researched; items marked \"Not verified yet\" still need a research pass)" : ""}. BeigeLeads publishes this page and competes with {them}. We checked these official pages:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">{d.sources.map((s) => <li key={s.url}><a href={s.url} rel="nofollow noopener" target="_blank" className="underline">{s.label}</a></li>)}</ul>
            <p className="mt-3">More comparisons: {related.map((x, i) => <span key={x.slug}>{i > 0 && ", "}<Link href={compareHref(x.slug)} className="underline">BeigeLeads vs {x.name}</Link></span>)}. See also the <Link href="/glossary" className="underline">glossary</Link> and <Link href="/guides" className="underline">guides</Link>.</p>
          </div>
        </section>
      </main>
      <div id="faqs" className="scroll-mt-32"><Faq items={faqs} heading={`Questions about BeigeLeads vs ${them}`} /></div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: d.headline, url: `${SITE_URL}${compareHref(c.slug)}`, dateModified: iso, author: { "@type": "Organization", name: "BeigeLeads", url: SITE_URL }, publisher: { "@id": `${SITE_URL}/#organization` } }} />
    </>
  );
}
