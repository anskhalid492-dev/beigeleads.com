import Link from "next/link";
import { Badge, PageHeader, Panel, StatCard } from "@/components/admin/ui";
import { hydrateCatalog } from "@/lib/catalog-db";
import { getProduct, getProducts } from "@/lib/catalog";
import { buildProductGraph } from "@/lib/schema/product-graph";
import { UNSUPPORTED, reportFor } from "@/lib/schema/validate";
import { RegenButton } from "./regen-button";
import { guardAdmin } from "@/lib/admin/guard";

export const dynamic = "force-dynamic";

/** Inventory of what the code actually emits. Update when a page's JSON-LD changes. */
const ROWS: [string, string, string][] = [
  ["Every page", "Organization (@id, logo)", "app/layout.tsx"],
  ["Product pages (/lists/<slug>)", "One @graph: Organization, Brand, ImageObject, WebSite, DataCatalog, DefinedTerm, Country / AdministrativeArea / City, WebPage, BreadcrumbList, Dataset (+ DataDownload, PropertyValue), Product (+ AggregateOffer, Offer, MerchantReturnPolicy), FAQPage; Review and AggregateRating only with approved visible reviews", "lib/schema/product-graph.ts"],
  ["Blog articles", "BlogPosting (author linked by @id), BreadcrumbList", "components/blog/article-view.tsx"],
  ["Author pages", "ProfilePage + Person", "app/blog/author/[slug]"],
  ["Home, How it works, Sample, Custom list", "WebSite / WebPage, HowTo (How it works)", "page files"],
  ["Pages with FAQs", "FAQPage (questions and answers shown on the page)", "components/shared/faq.tsx"],
  ["Breadcrumb trails", "BreadcrumbList", "components/shared/breadcrumbs.tsx"],
];

export default async function StructuredData({ searchParams }: { searchParams: Promise<{ slug?: string; show?: string }> }) {
  await guardAdmin();
  await hydrateCatalog();
  const sp = await searchParams;
  const reports = getProducts().map(reportFor);
  const total = reports.length;
  const withCritical = reports.filter((r) => r.critical > 0).length;
  const priced = reports.filter((r) => r.priced).length;
  const shown = sp.show === "critical" ? reports.filter((r) => r.critical > 0) : reports;
  const sel = sp.slug ? getProduct(sp.slug) : undefined;
  const graph = sel ? buildProductGraph(sel, sel.status === "live", null) : null;
  const selReport = sel ? reportFor(sel) : null;
  return (
    <>
      <PageHeader title="Structured data" text="The schema.org JSON-LD the site publishes today. This list is read from the code, not from search engines." />
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <StatCard label="Products checked" value={total} hint="Every product in the catalog, drafts included" />
        <StatCard label="With critical errors" value={withCritical} />
        <StatCard label="Publishing offers" value={priced} hint="Live, real prices, not placeholders" />
        <StatCard label="Schema types per product" value="up to 20" hint="Only where the data exists" />
      </div>
      <div className="mb-6 flex flex-wrap items-center gap-4"><RegenButton /><Link prefetch={false} className="text-sm font-semibold underline underline-offset-4" href="/admin/seo/structured-data/export">Download validation report (CSV)</Link></div>
      <Panel title="Products: validation" className="mb-6">
        <div className="flex gap-3 px-5 py-3 text-sm"><Link className="underline" href="/admin/seo/structured-data">All</Link><Link className="underline" href="/admin/seo/structured-data?show=critical">Only critical errors</Link></div>
        <div className="max-h-[28rem] overflow-auto"><table className="w-full min-w-[640px] text-left text-sm">
          <thead className="sticky top-0 bg-white"><tr className="border-b border-sand-200 text-xs"><th className="px-4 py-2">Product</th><th className="px-4 py-2">Status</th><th className="px-4 py-2">Offers</th><th className="px-4 py-2">Critical</th><th className="px-4 py-2">Optional gaps</th><th className="px-4 py-2" /></tr></thead>
          <tbody className="divide-y divide-sand-200">{shown.slice(0, 500).map((r) => <tr key={r.slug}><td className="px-4 py-2"><span className="font-semibold text-forest-900">{r.name}</span><br /><span className="font-mono text-xs">{r.slug}</span></td><td className="px-4 py-2">{r.status}</td><td className="px-4 py-2">{r.priced ? <Badge tone="good">published</Badge> : <Badge tone="mute">none</Badge>}</td><td className="px-4 py-2">{r.critical ? <Badge tone="bad">{r.critical}</Badge> : <Badge tone="good">0</Badge>}</td><td className="px-4 py-2">{r.optional}</td><td className="px-4 py-2"><Link className="underline" href={`/admin/seo/structured-data?slug=${encodeURIComponent(r.slug)}`}>Preview</Link></td></tr>)}</tbody>
        </table></div>
        {shown.length > 500 && <p className="px-5 py-2 text-xs">Showing the first 500. Download the CSV for all.</p>}
      </Panel>
      {sel && selReport && (
        <Panel title={`JSON-LD preview: ${sel.name}`} className="mb-6">
          <div className="space-y-3 px-5 py-4 text-sm">
            <p><a className="underline" href={`/lists/${sel.slug}`} target="_blank" rel="noreferrer">Open the page</a> · Check the live page with Google&apos;s Rich Results Test and the Schema Markup Validator once the site is open to search engines.</p>
            <ul className="space-y-1">{[...selReport.issues, ...UNSUPPORTED].map((i, k) => <li key={k}><Badge tone={i.severity === "critical" ? "bad" : i.severity === "optional" ? "warn" : "mute"}>{i.severity === "unsupported" ? "Not supported by Google" : i.severity}</Badge> {i.message}</li>)}</ul>
            <pre className="max-h-[32rem] overflow-auto rounded-xl bg-forest-900 p-4 text-xs text-sand-50">{JSON.stringify(graph, null, 2)}</pre>
          </div>
        </Panel>
      )}
      <Panel title="What each page publishes">
        <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left text-sm">
          <thead><tr className="border-b border-sand-200 text-xs"><th className="px-4 py-3">Where</th><th className="px-4 py-3">Types</th><th className="px-4 py-3">Source</th></tr></thead>
          <tbody className="divide-y divide-sand-200">{ROWS.map(([a, b, c]) => <tr key={a}><td className="px-4 py-3 font-semibold text-forest-900">{a}</td><td className="px-4 py-3">{b}</td><td className="px-4 py-3 font-mono text-xs">{c}</td></tr>)}</tbody>
        </table></div>
      </Panel>
      <Panel title="Rules in place" className="mt-6">
        <ul className="list-disc space-y-1 px-9 py-4 text-sm">
          <li>Prices are published only for live products with real prices. Ratings and reviews only when approved, visible product reviews meet the admin&apos;s minimum.</li>
          <li>Schema is generated on every page request from the catalog (no AI, no extra database read), so a price, package or date change appears with the page within about a minute. Dates are never set automatically.</li>
          <li>Each type is generated once per page by one component, so there are no duplicate blocks.</li>
          <li>Editing these types from the admin is not built: the Organization block sits in the shared layout, and making it editable would add a database read to every page.</li>
          <li>Check a live page with Google&apos;s Rich Results Test once the site is open to search engines.</li>
        </ul>
      </Panel>
    </>
  );
}
