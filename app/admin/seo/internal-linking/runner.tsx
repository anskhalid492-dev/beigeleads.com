"use client";
import { useMemo, useState } from "react";
import { Badge, Empty, Panel } from "@/components/admin/ui";
import { Button } from "@/components/ui/button";
import { analyzeGraph } from "@/lib/seo/links/graph";
import { analyzeClusters, orphanRecovery } from "@/lib/seo/links/clusters";
import type { CrawledPage } from "@/lib/seo/links/types";
import { linkCrawlBatchAction, linkTargetsAction } from "../actions";

const MAX_EXTRA = 120;
export function LinkRunner() {
  const [pages, setPages] = useState<CrawledPage[]>([]);
  const [products, setProducts] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [view, setView] = useState<"orphans" | "bad" | "depth" | "linked" | "topics">("orphans");

  async function run() {
    setRunning(true); setError(""); setPages([]); setDone(false);
    let all: CrawledPage[] = []; let offset: number | null = 0; let prods: string[] = []; let skipped = 0;
    while (offset !== null) {
      setMsg(`Reading pages… ${all.length}${total ? ` of ${total}` : ""}`);
      let r: Awaited<ReturnType<typeof linkCrawlBatchAction>> | null = null;
      for (let t = 0; t < 3 && !r?.ok; t++) { try { r = await linkCrawlBatchAction(offset); } catch { r = null; await new Promise((x) => setTimeout(x, 1500)); } }
      if (!r || !r.ok) {
        // A request that keeps failing must never freeze the run: skip that group of pages and say so.
        skipped += 6; offset = offset + 6; if (total && offset >= total) break; continue;
      }
      setTotal(r.total); all = [...all, ...r.pages]; if (r.products.length) { prods = r.products; setProducts(prods); } offset = r.next;
    }
    if (skipped) setError(`${skipped} pages could not be read after 3 tries and were skipped, so the numbers below are incomplete. Run again to retry.`);
    // Targets outside the sitemap: check them so a link to a redirect or a missing page is reported, not guessed.
    const known = new Set(all.map((p) => p.path));
    const extra = [...new Set(all.flatMap((p) => p.links.map((l) => l.to)).filter((t) => !known.has(t)))].slice(0, MAX_EXTRA);
    for (let i = 0; i < extra.length; i += 12) {
      setMsg(`Checking link targets outside the sitemap… ${Math.min(i + 12, extra.length)} of ${extra.length}`);
      try { const r = await linkTargetsAction(extra.slice(i, i + 12)); if (r.ok) all = [...all, ...r.pages]; } catch { /* a target that cannot be checked stays unchecked */ }
    }
    setPages(all); setRunning(false); setDone(true); setMsg("");
  }

  const report = useMemo(() => (done ? analyzeGraph(pages, "/", new Set(products)) : null), [done, pages, products]);
  const topics = useMemo(() => (done ? analyzeClusters(pages) : null), [done, pages]);
  const orphans = report?.nodes.filter((n) => n.orphan && n.inSitemap) ?? [];
  const byType = useMemo(() => { const m = new Map<string, { n: number; orphans: number; depth: number; d: number }>(); for (const n of report?.nodes ?? []) { const e = m.get(n.type) ?? { n: 0, orphans: 0, depth: 0, d: 0 }; e.n++; if (n.orphan) e.orphans++; if (n.depth !== null) { e.depth += n.depth; e.d++; } m.set(n.type, e); } return [...m.entries()].sort((a, b) => b[1].n - a[1].n); }, [report]);

  return (
    <div className="space-y-6">
      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="text-sm" role="status">{running ? msg : done ? `Crawled ${pages.length} URLs (${total} from the sitemap).` : "No crawl has been run yet."}</p>
          <Button onClick={run} disabled={running}>{running ? "Crawling…" : done ? "Run again" : "Run crawl"}</Button>
        </div>
        {error && <p role="alert" className="border-t border-sand-200 bg-red-50 px-5 py-3 text-sm text-red-800">{error}</p>}
        <p className="border-t border-sand-200 px-5 py-3 text-xs">Links are read from the rendered HTML of each page. Links inside &lt;main&gt; count as <b>contextual</b>; header, menu and footer links count as <b>structural</b>. Click depth is counted from the home page. The link-value estimate is a diagnostic approximation, not Google&apos;s PageRank. Results are not saved yet. The site-wide noindex is expected before launch and is not reported. Only {MAX_EXTRA} link targets outside the sitemap are checked per run.</p>
      </Panel>

      {report && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Pages analysed", report.nodes.length],
              ["Internal links", report.edges],
              ["Orphans (in sitemap)", orphans.length],
              ["Broken / redirected links", report.bad.length],
              ["Average click depth", report.avgDepth === null ? "n/a" : report.avgDepth.toFixed(1)],
              ["Deepest page", report.maxDepth ?? "n/a"],
              ["Unreachable from home", report.depthHistogram.unreachable ?? 0],
              ["Disconnected groups", report.components],
            ].map(([k, v]) => <div key={String(k)} className="rounded-2xl border border-sand-200 bg-white p-4"><p className="text-xs text-forest-700">{k}</p><p className="mt-1 text-2xl font-bold text-forest-900">{v}</p></div>)}
          </div>

          <Panel title="By page type">
            <table className="w-full text-sm"><thead><tr className="text-left text-xs text-forest-700"><th className="px-5 py-2">Type</th><th>Pages</th><th>Orphans</th><th>Avg depth</th></tr></thead>
              <tbody className="divide-y divide-sand-200">{byType.map(([t, e]) => <tr key={t}><td className="px-5 py-2 font-medium">{t}</td><td>{e.n}</td><td>{e.orphans}</td><td>{e.d ? (e.depth / e.d).toFixed(1) : "n/a"}</td></tr>)}</tbody></table>
          </Panel>

          <div className="flex flex-wrap gap-2" role="tablist">
            {([["orphans", `Orphans (${orphans.length})`], ["bad", `Broken & redirected (${report.bad.length})`], ["depth", "Crawl depth"], ["linked", "Most linked"], ["topics", "Topical clusters"]] as const).map(([k, l]) => (
              <button key={k} role="tab" aria-selected={view === k} onClick={() => setView(k)} className={`rounded-full border px-4 py-1.5 text-sm ${view === k ? "border-forest-900 bg-forest-900 text-sand-50" : "border-sand-200 bg-white"}`}>{l}</button>
            ))}
          </div>

          {view === "orphans" && (orphans.length === 0 ? <Empty title="No orphans" text="Every sitemap page has at least one internal link pointing to it." /> : (
            <Panel title="Pages no other page links to"><ul className="divide-y divide-sand-200 text-sm">{orphanRecovery(orphans.map((n) => n.path), pages).map((f, i) => <li key={f.path} className="px-5 py-2"><span className="font-mono text-xs font-bold text-forest-900">{f.path}</span> <Badge tone="mute">{orphans[i].type}</Badge><p className="mt-1 text-xs">Suggested: link from <span className="font-mono">{f.from}</span>. {f.why}</p></li>)}</ul></Panel>
          ))}
          {view === "bad" && (report.bad.length === 0 ? <Empty title="No broken or redirected links" text="Every checked link points to a page that answers 200." /> : (
            <Panel title="Links to fix"><ul className="divide-y divide-sand-200 text-sm">{report.bad.slice(0, 300).map((b, i) => <li key={i} className="px-5 py-2"><Badge tone={b.kind === "broken" ? "bad" : "mute"}>{b.kind === "broken" ? `HTTP ${b.status}` : `Redirect ${b.status}`}</Badge> <span className="font-mono text-xs">{b.from}</span> → <span className="font-mono text-xs font-bold">{b.to}</span>{b.redirectTo ? <> (goes to <span className="font-mono text-xs">{b.redirectTo}</span>)</> : null} <span className="text-xs text-forest-700">anchor: “{b.anchor || "(image/empty)"}”</span></li>)}</ul></Panel>
          ))}
          {view === "depth" && (
            <Panel title="Pages by click depth from home"><ul className="divide-y divide-sand-200 text-sm">{Object.entries(report.depthHistogram).sort(([a], [b]) => (a === "unreachable" ? 1 : b === "unreachable" ? -1 : Number(a) - Number(b))).map(([d, n]) => <li key={d} className="flex justify-between px-5 py-2"><span>{d === "unreachable" ? "Not reachable by links from home" : `${d} click${d === "1" ? "" : "s"}`}</span><b>{n}</b></li>)}</ul></Panel>
          )}
          {view === "linked" && (
            <Panel title="Most linked-to pages"><ul className="divide-y divide-sand-200 text-sm">{report.topLinked.map((n) => <li key={n.path} className="flex justify-between px-5 py-2"><span className="font-mono text-xs">{n.path}</span><b>{n.inTotal} pages link here</b></li>)}</ul></Panel>
          )}
          {view === "topics" && topics && (
            <div className="space-y-4">
              <p className="text-xs text-forest-700">Pages are assigned to a cluster by fixed rules on their URL and H1 (no AI). A hub that does not exist yet, or members that do not link to it, are the gaps to fix in Phase 3. {topics.unclassified.length} sitemap pages belong to no cluster (utility pages such as pricing or contact).</p>
              {topics.clusters.map((c) => (
                <Panel key={c.id} title={`${c.name} — ${c.members} pages`}>
                  <div className="space-y-2 px-5 py-3 text-sm">
                    <p>Hub <span className="font-mono text-xs font-bold">{c.hub}</span>: {c.hubExists ? <Badge tone="good">exists, {c.hubInbound} pages link to it</Badge> : <Badge tone="bad">not found in crawl</Badge>}</p>
                    <p>Links inside the cluster: <b>{c.intraLinks}</b> · to other clusters: <b>{c.crossOut}</b> · from other clusters: <b>{c.crossIn}</b></p>
                    <details><summary className="cursor-pointer">{c.membersNotLinkingToHub.length} members do not link up to the hub</summary><ul className="mt-1 font-mono text-xs">{c.membersNotLinkingToHub.slice(0, 40).map((m) => <li key={m}>{m}</li>)}</ul></details>
                    <details><summary className="cursor-pointer">{c.membersHubDoesNotLinkTo.length} members the hub does not link down to</summary><ul className="mt-1 font-mono text-xs">{c.membersHubDoesNotLinkTo.slice(0, 40).map((m) => <li key={m}>{m}</li>)}</ul></details>
                  </div>
                </Panel>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
