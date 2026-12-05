import type { DocNode } from "@/lib/blog/doc";
import { clusterOf, topicLinksFor } from "./clusters";

export type LinkTarget = { phrase: string; href: string; weight: number; why: string };
export type Opportunity = { anchor: string; href: string; score: number; reasons: string[]; context: string };

export const WEIGHTS = { topical: 30, related: 15, specific: 15, target: 20, intent: 10 };
export const MIN_SCORE = 25;
export const MAX_PER_PAGE = 5;
export const MAX_APPLIED = 8;

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const re = (anchor: string) => new RegExp(`(?<![\\w-])(${esc(anchor)})(?![\\w-])`, "i");

/** Plain text of the paragraphs that may receive a link (not headings, code, tables, callouts). Existing link hrefs are returned too. */
export function linkableParagraphs(doc: DocNode): { paras: string[]; hrefs: Set<string> } {
  const paras: string[] = []; const hrefs = new Set<string>();
  const walk = (n: DocNode, ok: boolean) => {
    if (n.type === "paragraph" && ok) paras.push((n.content ?? []).filter((c) => c.type === "text" && !c.marks?.some((m) => m.type === "link" || m.type === "code")).map((c) => c.text ?? "").join(""));
    for (const m of n.marks ?? []) if (m.type === "link" && m.attrs?.href) hrefs.add(m.attrs.href.split("#")[0].replace(/\/$/, ""));
    const inner = ok && !["heading", "codeBlock", "callout", "table", "tableRow", "tableHeader", "tableCell", "blockquote"].includes(n.type);
    for (const c of n.content ?? []) walk(c, inner);
  };
  walk(doc, true);
  return { paras, hrefs };
}

/** Explainable scoring. Every point has a reason; nothing here is a ranking prediction. */
export function findOpportunities(src: { path: string; title: string; doc: DocNode }, targets: LinkTarget[], taken = new Set<string>()): Opportunity[] {
  const { paras, hrefs } = linkableParagraphs(src.doc);
  const srcCluster = clusterOf(src.path, src.title);
  const related = new Set(topicLinksFor(src.path, src.title).related.map((r) => r.href));
  const out: Opportunity[] = []; const usedPara = new Set<number>();
  for (const t of [...targets].sort((a, b) => b.phrase.length - a.phrase.length)) {
    if (t.href === src.path || hrefs.has(t.href) || taken.has(t.href)) continue;
    const rx = re(t.phrase);
    const i = paras.findIndex((p, idx) => !usedPara.has(idx) && rx.test(p));
    if (i < 0) continue;
    const m = rx.exec(paras[i])!;
    const reasons: string[] = []; let score = 0;
    const tCluster = clusterOf(t.href, t.phrase);
    if (srcCluster && tCluster === srcCluster) { score += WEIGHTS.topical; reasons.push("Same topic cluster"); }
    else if (related.has(t.href) || (tCluster && [...related].some((h) => clusterOf(h) === tCluster))) { score += WEIGHTS.related; reasons.push("Neighbouring topic cluster"); }
    if (t.phrase.trim().split(/\s+/).length >= 2) { score += WEIGHTS.specific; reasons.push("Specific multi-word anchor"); }
    score += Math.round(t.weight * WEIGHTS.target / 20); reasons.push(t.why);
    if (/^\/(glossary|help)/.test(t.href) && /^\/(blog|guides)/.test(src.path)) { score += WEIGHTS.intent; reasons.push("Explains a term for an informational reader"); }
    if (t.phrase.length < 5) { score -= 20; reasons.push("Penalty: very short anchor"); }
    if (score < MIN_SCORE) continue;
    const at = Math.max(0, m.index - 50);
    out.push({ anchor: m[1], href: t.href, score, reasons, context: `${at > 0 ? "…" : ""}${paras[i].slice(at, m.index + m[1].length + 50)}…` });
    usedPara.add(i);
  }
  return out.sort((a, b) => b.score - a.score).slice(0, MAX_PER_PAGE);
}

/** Adds approved links to a COPY of the document (first match only, plain paragraph text only). Stored content is never changed. */
export function applyLinksToDoc(doc: DocNode, links: { anchor: string; href: string }[]): DocNode {
  const todo = links.slice(0, MAX_APPLIED).map((l) => ({ ...l, rx: re(l.anchor), done: false }));
  const walk = (n: DocNode, ok: boolean): DocNode => {
    if (n.type === "text") return n;
    const inner = ok && !["heading", "codeBlock", "callout", "table", "tableRow", "tableHeader", "tableCell", "blockquote"].includes(n.type);
    let content = n.content?.map((c) => walk(c, inner));
    if (n.type === "paragraph" && ok && content) {
      const next: DocNode[] = [];
      for (const c of content) {
        const t = c.type === "text" && c.text && !c.marks?.some((m) => m.type === "link" || m.type === "code") ? todo.find((x) => !x.done && x.rx.test(c.text!)) : undefined;
        if (!t) { next.push(c); continue; }
        const m = t.rx.exec(c.text!)!; t.done = true;
        const before = c.text!.slice(0, m.index), after = c.text!.slice(m.index + m[1].length);
        if (before) next.push({ ...c, text: before });
        next.push({ ...c, text: m[1], marks: [...(c.marks ?? []), { type: "link", attrs: { href: t.href } }] });
        if (after) next.push({ ...c, text: after });
      }
      content = next;
    }
    return content ? { ...n, content } : n;
  };
  return walk(doc, true);
}

/** True when the exact text appears in a plain paragraph that can take a link. */
export const hasAnchor = (doc: DocNode, anchor: string) => linkableParagraphs(doc).paras.some((p) => re(anchor).test(p));
