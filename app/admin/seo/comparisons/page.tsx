import Link from "next/link";
import { Badge, PageHeader, Panel } from "@/components/admin/ui";
import { guardAdmin } from "@/lib/admin/guard";
import { compareHref } from "@/lib/compare";
import { comparisons } from "@/lib/compare-data";
import { detailBySlug } from "@/lib/compare/index";

export const dynamic = "force-dynamic";
const STALE_DAYS = 90;

/** Read-only research status of every comparison page. Content lives in code (lib/compare/*), like the catalog. */
export default async function ComparisonResearch() {
  await guardAdmin();
  const now = new Date().getTime();
  return (
    <>
      <PageHeader title="Comparison research" text="When each competitor page was last researched, how deep, and which sources it relies on." />
      <Panel>
        <p className="mb-4 text-sm">A page is flagged outdated after {STALE_DAYS} days. Vendors change plans often: re-read the sources, update <code>lib/compare/</code>, and change the research date. Partly researched pages mark unverified details on the public page.</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead><tr className="border-b border-sand-200"><th className="p-2">Page</th><th className="p-2">Researched</th><th className="p-2">Depth</th><th className="p-2">Status</th><th className="p-2">Sources</th></tr></thead>
            <tbody className="divide-y divide-sand-200 align-top">
              {comparisons.map((c) => {
                const d = detailBySlug[c.slug];
                const age = Math.floor((now - Date.parse(`${d.researchedAt}T00:00:00Z`)) / 86_400_000);
                const stale = age > STALE_DAYS;
                return (
                  <tr key={c.slug}>
                    <td className="p-2"><Link href={compareHref(c.slug)} className="font-semibold underline">BeigeLeads vs {c.name}</Link></td>
                    <td className="p-2">{d.researchedAt} ({age} days ago)</td>
                    <td className="p-2"><Badge tone={d.depth === "full" ? "good" : "warn"}>{d.depth === "full" ? "Full" : "Partial"}</Badge></td>
                    <td className="p-2"><Badge tone={stale ? "bad" : "good"}>{stale ? "Outdated" : "Current"}</Badge></td>
                    <td className="p-2">{d.sources.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noopener" className="mr-3 inline-block underline">{s.label}</a>)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
