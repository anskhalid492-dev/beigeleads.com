import { pageTypeOf, type CrawledPage, type PageType } from "./types";

export type NodeStats = {
  path: string; type: PageType; status: number; indexable: boolean; inSitemap: boolean; canonical: string | null; h1: string;
  out: number; outContent: number; inTotal: number; inContent: number; uniqueLinkers: number; depth: number | null;
  orphan: boolean; component: number; rank: number;
};
export type BadLink = { from: string; to: string; anchor: string; kind: "broken" | "redirect"; status: number; redirectTo: string | null };
export type GraphReport = {
  nodes: NodeStats[]; bad: BadLink[]; components: number; edges: number;
  depthHistogram: Record<string, number>; avgDepth: number | null; maxDepth: number | null;
  topHubs: { path: string; out: number }[]; topLinked: { path: string; inTotal: number }[];
  /** Links whose target was not crawled and could not be classified. */
  unchecked: string[];
};

const isIndexable = (p: CrawledPage) => p.status === 200 && !p.noindex && (!p.canonical || p.canonical === p.path);

/** Pure graph analysis over crawled pages. Only follows links between known pages; depth is clicks from "/". */
export function analyzeGraph(pages: CrawledPage[], root = "/", products?: ReadonlySet<string>): GraphReport {
  const byPath = new Map(pages.map((p) => [p.path, p]));
  const out = new Map<string, Set<string>>(); const inn = new Map<string, Set<string>>(); const inC = new Map<string, Set<string>>();
  const bad: BadLink[] = []; const unchecked = new Set<string>(); let edges = 0;
  for (const p of pages) {
    if (p.status !== 200) continue;
    const seen = new Set<string>();
    for (const l of p.links) {
      if (l.to === p.path) continue;
      const t = byPath.get(l.to);
      if (!t) { unchecked.add(l.to); continue; }
      if (t.status >= 400 || t.status === 0) bad.push({ from: p.path, to: l.to, anchor: l.anchor, kind: "broken", status: t.status, redirectTo: null });
      else if (t.status >= 300) bad.push({ from: p.path, to: l.to, anchor: l.anchor, kind: "redirect", status: t.status, redirectTo: t.redirectTo });
      if (t.status !== 200 || l.nofollow) continue;
      const key = `${p.path}>${l.to}`;
      if (seen.has(key)) { continue; } seen.add(key);
      edges++;
      (out.get(p.path) ?? out.set(p.path, new Set()).get(p.path)!).add(l.to);
      (inn.get(l.to) ?? inn.set(l.to, new Set()).get(l.to)!).add(p.path);
      if (l.area === "content") (inC.get(l.to) ?? inC.set(l.to, new Set()).get(l.to)!).add(p.path);
    }
  }
  // BFS depth
  const depth = new Map<string, number>();
  if (byPath.has(root)) { depth.set(root, 0); const q = [root]; while (q.length) { const c = q.shift()!; for (const n of out.get(c) ?? []) if (!depth.has(n)) { depth.set(n, depth.get(c)! + 1); q.push(n); } } }
  // connected components (undirected) over 200 pages
  const ok = pages.filter((p) => p.status === 200).map((p) => p.path);
  const comp = new Map<string, number>(); let nc = 0;
  for (const s of ok) { if (comp.has(s)) continue; nc++; const st = [s]; comp.set(s, nc); while (st.length) { const c = st.pop()!; for (const n of [...(out.get(c) ?? []), ...(inn.get(c) ?? [])]) if (!comp.has(n)) { comp.set(n, nc); st.push(n); } } }
  // PageRank-style estimate (diagnostic only)
  const N = ok.length || 1; let rank = new Map(ok.map((p) => [p, 1 / N]));
  for (let it = 0; it < 30; it++) {
    const next = new Map(ok.map((p) => [p, 0.15 / N])); let sink = 0;
    for (const p of ok) { const o = [...(out.get(p) ?? [])]; if (!o.length) sink += rank.get(p)!; else for (const t of o) next.set(t, next.get(t)! + 0.85 * rank.get(p)! / o.length); }
    for (const p of ok) next.set(p, next.get(p)! + 0.85 * sink / N);
    rank = next;
  }
  const nodes: NodeStats[] = pages.filter((p) => p.status === 200).map((p) => ({
    path: p.path, type: pageTypeOf(p.path, products), status: p.status, indexable: isIndexable(p), inSitemap: p.inSitemap, canonical: p.canonical, h1: p.h1,
    out: out.get(p.path)?.size ?? 0, outContent: p.links.filter((l) => l.area === "content" && byPath.get(l.to)?.status === 200).length,
    inTotal: inn.get(p.path)?.size ?? 0, inContent: inC.get(p.path)?.size ?? 0, uniqueLinkers: inn.get(p.path)?.size ?? 0,
    depth: depth.get(p.path) ?? null, orphan: p.path !== root && (inn.get(p.path)?.size ?? 0) === 0, component: comp.get(p.path) ?? 0, rank: rank.get(p.path) ?? 0,
  }));
  const hist: Record<string, number> = {}; const ds = nodes.map((n) => n.depth).filter((d): d is number => d !== null);
  for (const n of nodes) { const k = n.depth === null ? "unreachable" : String(n.depth); hist[k] = (hist[k] ?? 0) + 1; }
  return {
    nodes, bad, components: nc, edges, depthHistogram: hist,
    avgDepth: ds.length ? ds.reduce((a, b) => a + b, 0) / ds.length : null, maxDepth: ds.length ? Math.max(...ds) : null,
    topHubs: [...nodes].sort((a, b) => b.out - a.out).slice(0, 10).map((n) => ({ path: n.path, out: n.out })),
    topLinked: [...nodes].sort((a, b) => b.inTotal - a.inTotal).slice(0, 10).map((n) => ({ path: n.path, inTotal: n.inTotal })),
    unchecked: [...unchecked].sort(),
  };
}
