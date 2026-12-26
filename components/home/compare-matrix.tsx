import Link from "@/components/shared/link";
import { ArrowRight, Check } from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";

/**
 * Home: BeigeLeads next to four named data providers. Every provider statement restates a fact from that vendor's OWN
 * pages, as recorded in lib/compare-data.ts (sources + CHECKED date), shortened. No accuracy, quality or "better than"
 * claims; where a vendor's page said nothing the statement is left out (never guessed).
 */
// Logo files in public/compare-logos (supplied by the owner).
const LOGOS: Record<string, string> = { apollo: "apollo.webp", zoominfo: "zoominfo.webp", lusha: "lusha.png", uplead: "uplead.png" };
function Mark({ slug, size = 40 }: { slug: string; size?: number }) {
  const f = LOGOS[slug];
  if (!f) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/compare-logos/${f}`} alt="" aria-hidden width={size} height={size} style={{ width: size, height: size }} className="shrink-0 rounded-xl object-contain" />;
}

const ROWS = ["How you pay", "Try it first", "Limits", "Built for"] as const;

const US_CELLS = [
  "One payment per list. Nothing renews.",
  "Free masked sample on every list page.",
  "No seats, no credits. You get the file.",
  "A list for one campaign.",
];

type Vendor = { slug: string; name: string; kind: string; cells: [string, string, string, string] };
const VENDORS: Vendor[] = [
  { slug: "apollo", name: "Apollo", kind: "Sales platform", cells: ["Monthly or annual plan.", "A free plan exists.", "Credits renew each billing cycle.", "Search, enrich and sequences in one place."] },
  { slug: "zoominfo", name: "ZoomInfo", kind: "Go-to-market platform", cells: ["Usage-based credits.", "Free plan and a free trial.", "Credits depend on usage.", "A full platform with API access."] },
  { slug: "lusha", name: "Lusha", kind: "Contact lookup", cells: ["Plan that renews automatically.", "Free plan, up to 40 credits a month.", "Email 1 credit, phone 5 credits.", "Looking up single contacts."] },
  { slug: "uplead", name: "UpLead", kind: "Credit plans", cells: ["Subscription; monthly option.", "7-day trial with 5 credits.", "170 or 400 credits a month.", "A few hundred contacts a month."] },
];

export function CompareMatrix() {
  return (
    <section aria-labelledby="vs" className="overflow-hidden border-y border-sand-200 bg-sand-50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-purple-700">A different way to buy B2B data</p>
          <h2 id="vs" className="display mt-4 text-4xl text-forest-900 sm:text-6xl">You came for business data. Not another subscription.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg">Buy the database your business needs, without committing to monthly subscriptions, recurring credits, or another software platform.</p>
        </div>

        {/* Business model split: BeigeLeads side is the dominant one. */}
        <div className="reveal mt-12 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-forest-900 p-8 text-sand-100 sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-purple-600/25 blur-3xl" aria-hidden />
            <div className="relative">
              <BrandLogo variant="dark" className="h-9 w-auto" />
              <p className="mt-8 text-sm font-bold uppercase tracking-[0.16em] text-forest-300">Pay once. Keep your list.</p>
              <p className="display mt-3 text-5xl text-sand-50 sm:text-6xl">One payment.</p>
              <p className="mt-4 max-w-md text-lg text-sand-100">Purchase the database package you need without recurring billing.</p>
            </div>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <Link href="/lists" className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-purple-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sand-50">Browse ready-made lists <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href="/sample" className="inline-flex items-center gap-2 rounded-full border border-sand-100/40 px-6 py-3 font-semibold text-sand-50 transition-colors hover:bg-sand-50/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sand-50">Get a free sample</Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[2rem] border border-sand-300 bg-white p-8 sm:p-10">
            <div>
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-3" aria-label="Apollo, ZoomInfo and Lusha">
                {VENDORS.filter((v) => v.slug !== "uplead").map((v) => (
                  <li key={v.slug} className="flex items-center gap-2"><Mark slug={v.slug} size={32} /><span className="text-sm font-bold text-forest-900">{v.name}</span></li>
                ))}
              </ul>
              <p className="mt-8 text-sm font-bold uppercase tracking-[0.16em] text-forest-500">Traditional data platforms</p>
              <p className="display mt-3 text-4xl text-forest-900 sm:text-5xl">Recurring plans.</p>
              <p className="mt-4 max-w-md text-lg">Ongoing platform access, features, and plan-dependent usage allowances.</p>
            </div>
            <p className="mt-8 border-t border-sand-200 pt-5 text-sm text-forest-700">Platforms suit teams that prospect every week and want search, enrichment and sequences in one tool.</p>
          </div>
        </div>

        {/* Row-by-row comparison. Desktop: one grid; phones: each row is a card with a labelled line per provider. */}
        <div className="mt-6 hidden grid-cols-[8rem_1.2fr_repeat(4,1fr)] items-end gap-x-2 px-2 lg:grid" aria-hidden>
          <span />
          <span className="px-5 pb-3 display text-2xl text-forest-900">BeigeLeads</span>
          {VENDORS.map((v) => (
            <span key={v.slug} className="flex items-center gap-2 px-3 pb-3"><Mark slug={v.slug} size={28} /><span className="display text-xl text-forest-900">{v.name}</span></span>
          ))}
        </div>
        <div className="reveal mt-3 space-y-3 lg:mt-0 lg:space-y-0 lg:overflow-hidden lg:rounded-[2rem] lg:border lg:border-sand-300 lg:bg-white">
          {ROWS.map((label, r) => (
            <div key={label} className="rounded-[1.5rem] border border-sand-300 bg-white p-5 lg:grid lg:grid-cols-[8rem_1.2fr_repeat(4,1fr)] lg:gap-x-2 lg:rounded-none lg:border-0 lg:border-t lg:border-sand-200 lg:p-0 lg:first:border-t-0">
              <p className="text-sm font-bold text-forest-900 lg:px-5 lg:py-5">{label}</p>
              <p className="mt-2 flex gap-2 rounded-xl bg-forest-900 px-4 py-3 font-semibold text-sand-50 lg:m-1.5 lg:mt-1.5 lg:px-4 lg:py-3.5">
                <Check className="mt-1 size-4 shrink-0 text-forest-300" aria-hidden />
                <span><span className="font-bold text-forest-300 lg:hidden">BeigeLeads: </span>{US_CELLS[r]}</span>
              </p>
              {VENDORS.map((v) => (
                <p key={v.slug} className="mt-2 text-[0.95rem] leading-6 lg:mt-0 lg:px-3 lg:py-5">
                  <span className="font-bold text-forest-900 lg:hidden">{v.name}: </span>{v.cells[r]}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="reveal mt-8 flex flex-col items-center gap-5 text-center">
          <p className="max-w-xl text-lg text-forest-900">Choose BeigeLeads when you need a list for one campaign, want to see a sample first, and would rather pay once than renew.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/lists" className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-purple-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700">Find your list <ArrowRight className="size-4" aria-hidden /></Link>
            <Link href="/sample" className="inline-flex items-center rounded-full border border-forest-900 px-7 py-3.5 font-semibold text-forest-900 transition-colors hover:bg-forest-900 hover:text-sand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700">Request a free sample</Link>
          </div>
          <p className="text-sm text-forest-700">
            Full comparisons:{" "}
            {VENDORS.map((v, i) => (
              <span key={v.slug}>
                {i > 0 && " · "}
                <Link href={`/compare/beigeleads-vs-${v.slug}`} className="font-semibold underline underline-offset-4 hover:text-purple-700">{v.name}</Link>
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
