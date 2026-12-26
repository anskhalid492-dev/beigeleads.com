import { isListed } from "@/lib/seo/recovery/keepers";
import type { Metadata } from "next";
import { PromoBanner } from "@/components/promos/banner";
import Link from "@/components/shared/link";
import { ArrowRight, Check, Download, Eye, FileText, Mail, Search, ShieldCheck, Users, Wallet } from "lucide-react";
import { Copilot } from "@/components/home/copilot";
import { BrowseSection } from "@/components/home/browse";
import { CompareMatrix } from "@/components/home/compare-matrix";
import { hydrateCatalog } from "@/lib/catalog-db";
import { CeoLedger } from "@/components/home/ceo-ledger";
import { CEO_COLUMNS } from "@/lib/ceo-sample";
import { DbBadge } from "@/components/shared/db-icon";
import { fmtNum } from "@/components/product/meta";
import { PublicReviews } from "@/components/reviews/public-reviews";
import { SolutionFaq } from "@/components/solutions/sections";
import { Button } from "@/components/ui/button";
import { formatUsd, getCategories, getCategory, getCities, getCountries, getCountry, getListedProducts, startingPriceCents } from "@/lib/catalog";
import { solutions } from "@/lib/solutions";

import { fitMeta } from "@/lib/seo/fit";
// Home. No invented stats, reviews, customers or counts (CLAUDE.md section 2). Never state how many lists exist (section 37).
// Placeholder product numbers are labelled as such wherever they appear.

const metadataRaw: Metadata = {
  title: { absolute: "BeigeLeads: Business Contact Lists, Pay Once, No Plan" },
  description: "Search business contact lists by industry and location. Preview a free masked sample, pay once, get your file by email. No subscription.",
  alternates: { canonical: "/" },
};

const h2 = "display text-4xl text-forest-900 sm:text-6xl";

const value = [
  { Icon: Wallet, t: "One-time purchase", d: "Pay once per list. No monthly fee, no seats, no credits, nothing to cancel." },
  { Icon: Eye, t: "Preview before you buy", d: "Every list page shows its fields and a free masked sample, so you know the layout first." },
  { Icon: Download, t: "Contact data you keep", d: "After the payment confirms, a link to your file arrives by email. No account needed." },
] as const;

const steps = [
  { Icon: Search, t: "Search", d: "Describe the businesses you need, or browse by industry and city." },
  { Icon: Eye, t: "Preview", d: "Open the masked sample and check the fields." },
  { Icon: Wallet, t: "Purchase", d: "Choose a package and pay once in crypto. No account." },
  { Icon: Download, t: "Download", d: "When the payment confirms on the blockchain, we email your link." },
] as const;

const why = [
  ["No recurring subscription", "You pay for the list you need. Stop whenever you like: there is nothing to stop."],
  ["Individual list pricing", "Each list has its own page and packages, so you see the price of the list you want."],
  ["Simple product discovery", "Search in plain words or browse by industry and city."],
  ["Preview-first purchasing", "Masked samples are free and need no payment details."],
  ["Custom list requests", "Not in the catalog? Describe it and we reply after checking whether we can source it."],
  ["A clear delivery process", "Payment confirms on the blockchain, then your download link is emailed."],
] as const;

const audiences = [
  ["sales-prospecting", "Sales teams", "Give reps accounts to call instead of lists to build."],
  ["marketing-agencies", "Marketing agencies", "Find new clients without renting a data platform."],
  ["b2b-lead-generation", "Lead generation agencies", "Fill a client pipeline with businesses that match."],
  ["market-research", "Market researchers", "Map who is in a market before you decide how to enter it."],
  ["business-expansion", "Business development", "Understand a new city before you open there."],
  ["recruitment-staffing", "Recruiters", "Find employers to work with before they post the job."],
] as const;

const trust = [
  { Icon: FileText, t: "What is in a file", d: "Business name, address, city, country, phone, email and website. Each list page shows the exact fields.", href: "/data-sources", cta: "Where the data comes from" },
  { Icon: Eye, t: "How samples work", d: "A free sample with masked contact details, so you can check the layout without seeing working data.", href: "/sample", cta: "Request a sample" },
  { Icon: ShieldCheck, t: "What verification means", d: "BeigeLeads refreshes its databases every 90 days.", href: "/verification", cta: "How we verify" },
  { Icon: Mail, t: "How delivery works", d: "Once your payment is confirmed on the blockchain, a download link is emailed to you.", href: "/legal/delivery", cta: "Delivery policy" },
  { Icon: Users, t: "Using the data lawfully", d: "Lists are for lawful business outreach. Anyone can ask to be removed, and removals are honored.", href: "/legal/lawful-use", cta: "Lawful use" },
  { Icon: ShieldCheck, t: "If emails bounce", d: "Above 5% bounces we replace emails until the list is back at 95% verified, or refund proportionally.", href: "/legal/refund-replacement", cta: "Replacement policy" },
] as const;

const faq = [
  ["What is BeigeLeads?", "BeigeLeads sells ready-made business contact databases. You pick a list for the industry and place you want to reach, pay once, and receive the file by email. There is no platform to log in to and no account to create."],
  ["Is this a subscription?", "No. Every list is a one-time purchase. Nothing renews, there are no seats or credits, and there is nothing to cancel."],
  ["Can I see the data before I pay?", "Yes. Every list page shows a sample, and you can request a free sample by email. Neither needs payment details."],
  ["What is in each record?", "Each record carries more than 40 data fields, such as business name, address, phone, website and email. The list page shows what is included for that database."],
  ["How do I pay, and how do I get the file?", "You pay in cryptocurrency, and checkout shows the coins that are open. Once the payment is confirmed on the blockchain we email you the download link. Delivery is usually instant and can take up to 12 hours. The file comes as CSV, Excel or TXT."],
  ["How fresh is the data, and what if emails bounce?", "BeigeLeads refreshes its databases every 90 days. If more than 5% of the emails bounce, we replace them until the list is back at 95% verified, or refund you proportionally. The replacement policy page has the details."],
  ["What if I need something you do not list?", "Describe the industry, place, quantity and fields on the custom list page. We check whether we can source it and reply by email. Sending a request is free and does not commit you to buy."],
  ["Can I use the data for any outreach?", "Use it for lawful business outreach only. You are responsible for following the rules that apply where you send, and anyone can ask to be removed. See the lawful use policy before you buy."],
  ["How is BeigeLeads different from subscription tools like Apollo, ZoomInfo or Lusha?", "Those platforms are built for live prospecting and charge a recurring plan or credits. BeigeLeads is built for buyers who want a finished list: you choose a database, check the masked sample, pay once and keep the file. If you only need a list, there is nothing to renew. The comparison pages set the two models side by side."],
  ["Do I need an account to buy?", "No. You only need an email address for the delivery link. There is no login, no dashboard and no credits to manage."],
  ["Which industries and countries do you cover?", "The lists page shows every database we have today, and you can filter by industry, country, state or city. If your market is not there yet, the custom list builder is the quickest way to ask for it."],
  ["Can I buy more than one list, or get a better price for a bigger order?", "Yes. You can add several lists to one cart and pay once. Any volume saving or bundle price that applies to your cart is shown in the cart before you pay, so you always see the final total first."],
  ["Can my team approve a purchase?", "Yes. If someone else signs off on spending, send them a team purchase request from the cart. They review the order and pay, and the delivery email goes to them."],
  ["I already have a list. Can you check it for me?", "Yes. Our email list verification service checks a list you upload and sends the results back. It is a separate one-time service, so you can use it with or without a BeigeLeads database."],
  ["Can you also run the outreach for me?", "Yes. Done-for-you outbound is a managed, one-time service where our team builds and sets up your campaign. The DFY page explains what is included."],
  ["Can someone ask to be removed from your data?", "Yes, and we take it seriously. Anyone can use the opt-out page, and removals are applied to the lists we sell. We want your outreach to reach people who are happy to hear from you."],
  ["I paid but cannot find my file. What should I do?", "First check your spam folder, then use the order lookup page with your order number and email. It shows your order status and can send the delivery email again. If anything still looks wrong, contact us and we will help."],
  ["Can I resell the data or become a partner?", "Reseller partners can apply on the Data Reseller Partners page. Approved partners get a partner discount on catalog lists. Please read the partner terms there before you plan any resale."],
  ["Can I get help choosing the right list?", "Of course. Ask Pilo, our AI assistant, or try the list fit check: describe who you want to reach and it points you to the closest real lists. You can also request a free sample first."],
] as const;

export const dynamic = "force-dynamic"; // reads the full catalog and the real sample

export default async function Home() {
  await hydrateCatalog();
  const categories = getCategories();
  const products = getListedProducts();
  // Eight lists, live ones first, spread over different industries and countries.
  const featured = (() => {
    const seen = new Set<string>(); const out: (typeof products)[number][] = [];
    for (const p of [...products].sort((a, b) => Number(b.status === "live") - Number(a.status === "live"))) {
      const key = `${p.categorySlug}|${p.countrySlug}`;
      if (seen.has(key)) continue;
      seen.add(key); out.push(p);
      if (out.length === 8) break;
    }
    return out;
  })();
  const countries = getCountries();
  // Industry pages that are in the sitemaps and really exist in the catalog, the best-known ones first.
  const browseCats = ["local-businesses-database", "hvac", "manufacturers", "legal-service", "education", "engineers", ...categories.map((c) => c.slug)]
    .filter((s) => isListed(`/lists/${s}`)).flatMap((s) => { const c = getCategory(s); return c ? [{ slug: c.slug, name: c.name, blurb: c.blurb === c.name ? "" : c.blurb }] : []; }).slice(0, 6);
  const browsePlaces = countries.slice(0, 4).map((k) => ({ slug: k.slug, code: k.code, name: k.name, cities: getCities(k.slug).slice(0, 6).map((c) => ({ slug: c.slug, name: c.name })) }));
  return (
    <>
      <PromoBanner place="home" className="mt-4 mx-4" />
      {/* 1. Hero + co-pilot */}
      <section id="find-leads" className="scroll-mt-24 px-2 pt-6 sm:px-4">
        <div className="relative isolate mx-auto max-w-[96rem] overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest-900 via-forest-700 to-forest-500 px-4 pb-16 pt-14 text-center sm:pb-20 sm:pt-20">
          <div aria-hidden className="drift pointer-events-none absolute -left-24 bottom-[-6rem] -z-10 size-[28rem] rounded-full bg-forest-900/60 blur-3xl" />
          <div aria-hidden className="drift pointer-events-none absolute -right-16 -top-16 -z-10 size-[24rem] rounded-full bg-sand-200/20 blur-3xl" />
          <p className="hero-in mx-auto inline-block rounded-full border border-sand-200/30 px-4 py-1.5 text-xs font-semibold tracking-wide text-sand-100" style={{ animationDelay: "0ms" }}>
            THE SMARTER WAY TO FIND BUSINESS CONTACT LISTS
          </p>
          <h1 className="hero-in display mt-6 text-5xl text-sand-50 sm:text-7xl" style={{ animationDelay: "80ms" }}>
            Buy the data you need.
            <br />
            Leave subscriptions behind.
          </h1>
          <p className="hero-in mx-auto mt-5 max-w-2xl text-lg text-sand-100" style={{ animationDelay: "160ms" }}>
            Discover ready-made email databases for your ideal prospect. Preview the contacts, and start building your next B2B campaigns.
          </p>
          <div className="hero-in mt-10" style={{ animationDelay: "240ms" }}><Copilot /></div>
          <p className="mt-12 text-sm text-sand-200">One-time purchase · No subscription · No account · Masked sample on every list page</p>
        </div>
      </section>

      {/* 2. Value proposition: editorial split, ruled rows instead of cards */}
      <section aria-labelledby="value" className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <h2 id="value" className="display text-5xl leading-[0.95] text-forest-900 sm:text-7xl">Business contacts. <span className="text-forest-500">No subscription.</span></h2>
            <p className="mt-6 max-w-md text-lg">BeigeLeads sells ready-made business contact lists. Pick one, check the masked sample, pay once and keep the file.</p>
            <Link href="/how-it-works" className="mt-6 inline-flex items-center gap-2 font-semibold text-forest-900 underline underline-offset-4 hover:text-purple-700">See how it works <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <ul className="divide-y divide-sand-300 border-y border-sand-300">
            {value.map(({ Icon, t, d }) => (
              <li key={t} className="flex gap-5 py-6">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-forest-900 text-forest-300"><Icon className="size-5" aria-hidden /></span>
                <div><h3 className="text-xl font-bold text-forest-900">{t}</h3><p className="mt-1">{d}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Explore available lists: a directory, one row per list */}
      <section aria-labelledby="lists" className="border-y border-sand-200 bg-sand-100 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="lists" className="display text-4xl text-forest-900 sm:text-6xl">Start with a list that exists.</h2>
            <Link href="/lists" className="inline-flex items-center gap-2 font-semibold text-forest-900 underline underline-offset-4 hover:text-purple-700">Browse all lists <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <ul className="mt-10 grid overflow-hidden rounded-[1.6rem] border border-sand-300 bg-white lg:grid-cols-2">
            {featured.map((p, i) => {
              const price = startingPriceCents(p);
              const k = getCountry(p.countrySlug);
              return (
                <li key={p.slug} className={`flex items-center gap-4 border-sand-200 p-5 ${i > 0 ? "border-t" : ""} ${i === 1 ? "lg:border-t-0" : ""} ${i % 2 === 0 ? "lg:border-r" : ""}`}>
                  <DbBadge category={p.categorySlug} hint={p.name} country={k?.code} region={p.region} size="lg" />
                  <div className="min-w-0 flex-1">
                    <Link href={`/lists/${p.slug}`} className="block truncate text-lg font-bold leading-snug text-forest-900 hover:text-purple-700">{p.name}</Link>
                    <p className="truncate text-sm">
                      {k?.name ?? ""}
                      {!p.placeholderData && p.recordCount ? ` · ${fmtNum(p.recordCount)} records` : ""}
                      {!p.placeholderData && price ? ` · from ${formatUsd(price)}` : ""}
                    </p>
                  </div>
                  <Link href={`/sample?product=${p.slug}`} className="hidden shrink-0 text-sm font-semibold text-forest-700 underline underline-offset-4 hover:text-purple-700 sm:block">Free sample</Link>
                  <Link href={`/lists/${p.slug}`} aria-label={`View ${p.name}`} className="grid size-10 shrink-0 place-items-center rounded-full border border-sand-300 text-forest-900 transition-colors hover:border-purple-600 hover:text-purple-600"><ArrowRight className="size-4" aria-hidden /></Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 4. How it works: a real sequence, so numbered; steps step down the page */}
      <section aria-labelledby="how" className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[18rem_1fr]">
          <div>
            <h2 id="how" className="display text-4xl text-forest-900 sm:text-6xl">From search to file in four steps.</h2>
            <p className="mt-4 text-sm">After payment, delivery is by email link once the transaction confirms.</p>
            <Link href="/how-it-works" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-forest-900 underline underline-offset-4 hover:text-purple-700">Full walkthrough <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {steps.map(({ Icon, t, d }, i) => (
              <li key={t} className={`relative overflow-hidden rounded-[1.4rem] border border-sand-300 bg-white p-6 ${i % 2 ? "sm:mt-10" : ""}`}>
                <span aria-hidden className="display absolute -right-1 -top-3 text-[6.5rem] leading-none text-sand-200">{i + 1}</span>
                <span className="relative grid size-11 place-items-center rounded-xl bg-forest-900 text-forest-300"><Icon className="size-5" aria-hidden /></span>
                <h3 className="relative mt-5 text-xl font-bold text-forest-900">{t}</h3>
                <p className="relative mt-1 max-w-[16rem]">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Why BeigeLeads: editorial */}
      <section aria-labelledby="why" className="bg-forest-900 py-24 text-sand-100">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="why" className="display text-5xl text-sand-50 sm:text-6xl">Why BeigeLeads?</h2>
            <p className="mt-5 max-w-sm text-lg text-sand-200">Subscription tools rent you access. We sell you the list.</p>
            <Button asChild size="lg" className="mt-8"><Link href="/compare/beigeleads-vs-subscription-tools">See the difference</Link></Button>
          </div>
          <dl className="divide-y divide-forest-700">
            {why.map(([t, d]) => (
              <div key={t} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <dt className="text-lg font-bold text-sand-50">{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 6. Interactive data preview */}
      <section aria-labelledby="preview" className="mx-auto max-w-6xl px-4 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 id="preview" className={h2}>Look inside before you buy</h2>
            <p className="mt-4 text-lg">Scroll the table to see all {CEO_COLUMNS.length} data points of a record. Contact details are masked in samples.</p>
          </div>
          <Button asChild size="lg"><Link href="/sample">Request a free sample</Link></Button>
        </div>
        <div className="mt-10 min-w-0"><CeoLedger /></div>
      </section>

      {/* 7. Browse by industry and place */}
      <BrowseSection categories={browseCats} places={browsePlaces} />

      {/* 8. Ready-made vs custom */}
      <section aria-labelledby="paths" className="mx-auto max-w-6xl px-4 py-24">
        <h2 id="paths" className={`${h2} text-center`}>Ready-made or custom</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg">Start with a list that already exists, or tell us exactly who you need. Either way you pay once and get a file you keep.</p>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <article className="flex flex-col rounded-[2rem] border-2 border-forest-900 bg-white p-7 sm:p-9">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-forest-100 px-3 py-1 text-sm font-bold text-forest-900"><Download className="size-4" aria-hidden /> Buy today</span>
            <h3 className="display mt-4 text-4xl text-forest-900 sm:text-5xl">Ready-made lists</h3>
            <p className="mt-3 text-lg">Browse databases that are already built, inspect the fields and the masked sample, and buy in one payment.</p>
            <ul className="mt-6 space-y-3">
              {[
                ["Masked sample on every list page", "See real record layouts with emails and phone numbers hidden before you pay."],
                ["48+ data fields per record", "Business, location, contact, online presence and operations details."],
                ["Pay once in crypto", "No subscription, no seats, no credits and no account."],
                ["CSV, Excel or TXT by email", "Delivery is mostly instant, in some cases up to 12 hours."],
                ["Replacement promise", "If more than 5% of emails bounce, we replace them or refund proportionally."],
              ].map(([h, d]) => (
                <li key={h} className="flex gap-3"><span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-forest-100 text-forest-900"><Check className="size-3.5" aria-hidden /></span><span><strong className="text-forest-900">{h}.</strong> {d}</span></li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl bg-sand-100 p-4 text-sm"><strong className="text-forest-900">Best when</strong> your target is an industry, a country or a state we already cover and you want the file today.</div>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
              <Button asChild size="lg"><Link href="/lists">Browse lists</Link></Button>
              <Link href="/sample" className="inline-flex h-11 items-center rounded-full px-2 text-sm font-semibold text-forest-900 underline underline-offset-4">Request a free sample</Link>
            </div>
          </article>
          <article className="flex flex-col rounded-[2rem] bg-forest-900 p-7 text-sand-100 sm:p-9">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-sand-50"><FileText className="size-4" aria-hidden /> Built for you</span>
            <h3 className="display mt-4 text-4xl text-sand-50 sm:text-5xl">Custom list builder</h3>
            <p className="mt-3 text-lg">Tell us the industry, place, quantity and fields you need. We reply by email with what is possible.</p>
            <ul className="mt-6 space-y-3">
              {[
                ["Four short steps", "Prospects, location, data fields and a review, then you send the request."],
                ["Any industry or place", "Niches and regions that are not in the catalog are welcome."],
                ["Choose your fields", "Say which fields matter, such as job titles, website or social links."],
                ["Quoted separately", "No price is promised on the form. We confirm what can be sourced first."],
                ["A reference number", "Every request gets one, so you can follow up by email."],
              ].map(([h, d]) => (
                <li key={h} className="flex gap-3"><span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-forest-300/25 text-forest-300"><Check className="size-3.5" aria-hidden /></span><span><strong className="text-sand-50">{h}.</strong> {d}</span></li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl bg-white/10 p-4 text-sm"><strong className="text-sand-50">Best when</strong> you need a specific mix of niche, role or region that no ready-made list covers.</div>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
              <Button asChild variant="secondary" size="lg"><Link href="/custom-list">Build a custom list</Link></Button>
              <Link href="/help-center" className="inline-flex h-11 items-center rounded-full px-2 text-sm font-semibold text-sand-50 underline underline-offset-4">How requests work</Link>
            </div>
          </article>
        </div>
        <p className="mt-6 text-center text-sm">Not sure which one fits? <Link href="/sample" className="font-semibold text-forest-900 underline underline-offset-4">Start with a free masked sample</Link>. No payment details needed.</p>
      </section>

      {/* 9. Who is it for: ruled list beside the heading */}
      <section aria-labelledby="who" className="border-y border-sand-200 bg-sand-100 py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[18rem_1fr]">
          <h2 id="who" className="display text-4xl text-forest-900 sm:text-6xl">Built for teams that sell.</h2>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {audiences.filter(([slug]) => solutions.some((s) => s.slug === slug)).map(([slug, t, d]) => (
              <li key={slug} className="border-b border-sand-300">
                <Link href={`/solutions/${slug}`} className="group flex items-start justify-between gap-4 py-5">
                  <span><span className="block text-xl font-bold text-forest-900 group-hover:text-purple-700">{t}</span><span className="mt-1 block">{d}</span></span>
                  <ArrowRight className="mt-1.5 size-4 shrink-0 text-forest-500 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. Trust and transparency */}
      <section aria-labelledby="trust" className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[18rem_1fr]">
          <h2 id="trust" className="display text-4xl text-forest-900 sm:text-6xl lg:sticky lg:top-28 lg:self-start">Know what you are buying.</h2>
          <ul className="divide-y divide-sand-300 border-y border-sand-300">
            {trust.map(({ Icon, t, d, href, cta }) => (
              <li key={t} className="grid gap-3 py-6 sm:grid-cols-[2.5rem_1fr_auto] sm:items-start sm:gap-5">
                <Icon className="size-6 text-forest-500" aria-hidden />
                <div><h3 className="text-lg font-bold text-forest-900">{t}</h3><p className="mt-1">{d}</p></div>
                <Link href={href} className="inline-flex items-center gap-1 text-sm font-semibold text-forest-900 underline underline-offset-4 hover:text-purple-700">{cta}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 11. Comparison with named providers */}
      <CompareMatrix />

      <PublicReviews />
      {/* 12. FAQ */}
      <SolutionFaq name="BeigeLeads" items={faq} />
    </>
  );
}

export const metadata: Metadata = fitMeta(metadataRaw);
