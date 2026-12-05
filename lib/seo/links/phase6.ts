import type { CrawledPage } from "./types";
import type { TopicMap } from "./clusters";
import type { GraphReport } from "./graph";

/** Phase 6: cannibalization, content gaps and the measured report. Pure; no AI, no invented URLs. */

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
const tokens = (s: string) => new Set(norm(s).split(" ").filter((w) => w.length > 2));
const jaccard = (a: Set<string>, b: Set<string>) => {
  if (!a.size || !b.size) return 0;
  let i = 0; for (const x of a) if (b.has(x)) i++;
  return i / (a.size + b.size - i);
};

export type Overlap = { a: string; b: string; kind: "same-heading" | "near-heading"; similarity: number; heading: string };

/** Indexable sitemap pages that compete: identical or almost identical H1. Flagged for a human to decide; nothing is merged. */
export function findCannibalization(pages: CrawledPage[], threshold = 0.85): Overlap[] {
  const cand = pages.filter((p) => p.status === 200 && p.inSitemap && !p.noindex && p.h1 && (!p.canonical || p.canonical === p.path));
  const out: Overlap[] = [];
  const groups = new Map<string, CrawledPage[]>();
  for (const p of cand) { const k = norm(p.h1); groups.set(k, [...(groups.get(k) ?? []), p]); }
  const exact = new Set<string>();
  for (const g of groups.values()) for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) {
    out.push({ a: g[i].path, b: g[j].path, kind: "same-heading", similarity: 1, heading: g[i].h1 }); exact.add(`${g[i].path}|${g[j].path}`);
  }
  const toks = cand.map((p) => tokens(p.h1));
  for (let i = 0; i < cand.length; i++) for (let j = i + 1; j < cand.length; j++) {
    if (exact.has(`${cand[i].path}|${cand[j].path}`) || exact.has(`${cand[j].path}|${cand[i].path}`)) continue;
    if (toks[i].size < 3 || toks[j].size < 3) continue;
    const s = jaccard(toks[i], toks[j]);
    if (s >= threshold) out.push({ a: cand[i].path, b: cand[j].path, kind: "near-heading", similarity: Math.round(s * 100) / 100, heading: cand[i].h1 });
  }
  return out.sort((x, y) => y.similarity - x.similarity).slice(0, 200);
}

export type KeywordLite = { keyword: string; targetPath: string | null; status: string };
export type KeywordIssue = { kind: "shared-target" | "missing-target" | "target-not-found"; keyword: string; targetPath: string | null; others?: string[] };

export function keywordIssues(rows: KeywordLite[], pages: CrawledPage[]): KeywordIssue[] {
  const live = new Set(pages.filter((p) => p.status === 200).map((p) => p.path));
  const byTarget = new Map<string, string[]>();
  for (const r of rows) if (r.targetPath) byTarget.set(r.targetPath, [...(byTarget.get(r.targetPath) ?? []), r.keyword]);
  const out: KeywordIssue[] = [];
  for (const [t, ks] of byTarget) if (ks.length > 1) out.push({ kind: "shared-target", keyword: ks[0], targetPath: t, others: ks.slice(1) });
  for (const r of rows) {
    if (!r.targetPath) { if (r.status !== "published") out.push({ kind: "missing-target", keyword: r.keyword, targetPath: null }); }
    else if (pages.length && !live.has(r.targetPath)) out.push({ kind: "target-not-found", keyword: r.keyword, targetPath: r.targetPath });
  }
  return out;
}

export type Gap = { kind: "hub-missing" | "thin-cluster" | "weak-hub" | "keyword-without-page"; where: string; why: string };

/** Gaps found from the crawl and the keyword list only. Recommendations: nothing is created or published. */
export function contentGaps(topics: TopicMap, rows: KeywordLite[]): Gap[] {
  const gaps: Gap[] = [];
  for (const c of topics.clusters) {
    if (!c.hubExists) gaps.push({ kind: "hub-missing", where: c.name, why: `The hub ${c.hub} was not found in the crawl, so ${c.members} pages have no page to point up to.` });
    else if (c.members > 0 && c.hubInbound < Math.ceil(c.members / 2)) gaps.push({ kind: "weak-hub", where: c.name, why: `Only ${c.hubInbound} of ${c.members} members link to ${c.hub}.` });
    if (c.members < 3) gaps.push({ kind: "thin-cluster", where: c.name, why: `Only ${c.members} page${c.members === 1 ? "" : "s"} in this topic. Consider whether more pages are needed (only if real content exists).` });
  }
  for (const r of rows) if (!r.targetPath && r.status === "idea") gaps.push({ kind: "keyword-without-page", where: r.keyword, why: "Keyword idea with no page assigned yet. Decide a target in Keywords." });
  return gaps;
}

export function buildReport(args: { site: string; at: string; pages: CrawledPage[]; graph: GraphReport; topics: TopicMap; orphans: string[]; overlaps: Overlap[]; gaps: Gap[]; kwIssues: KeywordIssue[]; skipped: number }): string {
  const { pages, graph, topics, orphans, overlaps, gaps, kwIssues } = args;
  const ok = pages.filter((p) => p.status === 200).length;
  const L: string[] = [];
  L.push(`# Internal linking report`, `Site: ${args.site}`, `Crawled: ${args.at}`, `Pages read: ${pages.length} (${ok} answered 200)`, args.skipped ? `WARNING: ${args.skipped} pages could not be read; numbers are incomplete.` : "", "");
  L.push(`## Summary`, `- Orphan pages: ${orphans.length}`, `- Broken or redirected internal links: ${graph.bad.length}`, `- Cannibalization candidates: ${overlaps.length}`, `- Content gaps: ${gaps.length}`, `- Keyword issues: ${kwIssues.length}`, "");
  L.push(`## Click depth`); for (const [d, n] of Object.entries(graph.depthHistogram)) L.push(`- ${d}: ${n}`); L.push("");
  L.push(`## Topical clusters`); for (const c of topics.clusters) L.push(`- ${c.name}: ${c.members} pages, hub ${c.hub} ${c.hubExists ? "found" : "NOT FOUND"}, ${c.membersNotLinkingToHub.length} members not linking up`); L.push("");
  if (orphans.length) { L.push(`## Orphans`); for (const o of orphans.slice(0, 200)) L.push(`- ${o}`); L.push(""); }
  if (graph.bad.length) { L.push(`## Links to fix`); for (const b of graph.bad.slice(0, 200)) L.push(`- ${b.from} -> ${b.to} (${b.kind} ${b.status})`); L.push(""); }
  if (overlaps.length) { L.push(`## Cannibalization candidates (review by hand)`); for (const o of overlaps) L.push(`- ${o.a} vs ${o.b} (${o.kind}, ${o.similarity}) "${o.heading}"`); L.push(""); }
  if (gaps.length) { L.push(`## Content gaps`); for (const g of gaps) L.push(`- [${g.kind}] ${g.where}: ${g.why}`); L.push(""); }
  if (kwIssues.length) { L.push(`## Keyword issues`); for (const k of kwIssues) L.push(`- [${k.kind}] ${k.keyword}${k.targetPath ? ` -> ${k.targetPath}` : ""}${k.others?.length ? ` also: ${k.others.join(", ")}` : ""}`); L.push(""); }
  L.push(`Notes: measured from the site's own HTML. No Search Console data and no AI were used. The link-value figure elsewhere is a diagnostic estimate, not Google PageRank.`);
  return L.filter((x, i, a) => !(x === "" && a[i - 1] === "")).join("\n");
}
