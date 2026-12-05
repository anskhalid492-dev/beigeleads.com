import { getCloudflareContext } from "@opennextjs/cloudflare";
import { Empty, PageHeader, Panel } from "@/components/admin/ui";
import { guardAdmin } from "@/lib/admin/guard";
import { anchorStats, autoEnabled, linksReady, list } from "@/lib/seo/links/store";
import { Queue } from "./queue";

export const dynamic = "force-dynamic";

export default async function OpportunitiesPage() {
  await guardAdmin();
  const env = getCloudflareContext().env;
  const ready = await linksReady(env);
  const [items, stats] = ready ? await Promise.all([list(env), anchorStats(env)]) : [[], []];
  const auto = ready ? await autoEnabled(env) : true;
  return (
    <>
      <PageHeader title="Link opportunities" text="Places in published articles, guides and case studies where a mention could link to a real page. Nothing is changed until you approve it, and approved links sit beside the article (the written text is never edited), so rejecting or rolling back removes them." />
      {!ready ? <Empty title="Migration needed" text="Run migration 0053 (link_suggestions) in D1, then reload." /> : (
        <>
          <Queue items={items} auto={auto} />
          {stats.length > 0 && (
            <Panel title="Anchor text in use (approved links)">
              <ul className="divide-y divide-sand-200 text-sm">{stats.map((s) => <li key={s.target} className="px-5 py-2"><span className="font-mono text-xs font-bold">{s.target}</span>: {s.anchors.map((a) => `“${a.anchor}” ×${a.n}`).join(", ")}</li>)}</ul>
            </Panel>
          )}
        </>
      )}
    </>
  );
}
