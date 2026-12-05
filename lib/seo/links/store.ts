import { applyLinksToDoc, findOpportunities, hasAnchor, type LinkTarget } from "./contextual";
import type { DocNode } from "@/lib/blog/doc";
import { KINDS, asKind } from "@/lib/blog/kind";
import { readBody } from "@/lib/blog/store";
import { solutions } from "@/lib/solutions";
import { getDbFromEnv, schema } from "@/lib/db";

type Env = CloudflareEnv;
export type Suggestion = { id: number; sourceKind: string; sourceId: number; sourcePath: string; targetPath: string; anchor: string; score: number; reasons: string[]; context: string; status: "suggested" | "approved" | "rejected" | "rolled_back"; updatedAt: number; decidedBy: string | null };
const now = () => Math.floor(Date.now() / 1000);

/** True when migration 0053 has been run. */
export async function linksReady(env: Env): Promise<boolean> {
  try { await env.DB.prepare("SELECT 1 FROM link_suggestions LIMIT 1").first(); return true; } catch { return false; }
}

/** Real destinations only: published glossary terms, solution pages and a few hand-chosen hub phrases. Never invented URLs. */
export async function buildTargets(env: Env): Promise<LinkTarget[]> {
  const t: LinkTarget[] = [
    { phrase: "healthcare email lists", href: "/lists/healthcare-lists", weight: 20, why: "Category hub" },
    { phrase: "local business email lists", href: "/lists/local-businesses-database", weight: 20, why: "Category hub" },
    { phrase: "job title lists", href: "/lists/job-title-lists", weight: 20, why: "Category hub" },
    { phrase: "business email database", href: "/lists/business-email-lists", weight: 20, why: "Category hub" },
    { phrase: "free sample", href: "/sample", weight: 12, why: "Commercial next step" },
    { phrase: "custom list", href: "/custom-list", weight: 12, why: "Commercial next step" },
    ...solutions.map((s) => ({ phrase: s.name, href: `/solutions/${s.slug}`, weight: 16, why: "Solution page" })),
  ];
  try {
    const g = await env.DB.prepare("SELECT slug, term FROM glossary_terms WHERE status = 'published' AND length(term) >= 5 LIMIT 500").all<{ slug: string; term: string }>();
    for (const r of g.results ?? []) t.push({ phrase: r.term, href: `/glossary/${r.slug}`, weight: 14, why: "Glossary definition" });
  } catch { /* glossary not set up */ }
  return t;
}

async function scanRow(env: Env, targets: LinkTarget[], r: { id: number; slug: string; title: string; kind: string }): Promise<number> {
  const kind = asKind(r.kind); const path = `${KINDS[kind].pub}/${r.slug}`;
  const doc = await readBody(env, r.id).catch(() => null); if (!doc) return 0;
  const taken = new Set(((await env.DB.prepare("SELECT target_path FROM link_suggestions WHERE source_path = ?").bind(path).all<{ target_path: string }>()).results ?? []).map((x) => x.target_path));
  let added = 0;
  for (const o of findOpportunities({ path, title: r.title, doc }, targets, taken)) {
    const res = await env.DB.prepare("INSERT OR IGNORE INTO link_suggestions (source_kind, source_id, source_path, target_path, anchor, score, reasons, context, status, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?, 'suggested', ?, ?)").bind(kind, r.id, path, o.href, o.anchor, o.score, JSON.stringify(o.reasons), o.context, now(), now()).run();
    if (res.meta.changes) added++;
  }
  return added;
}

/** Scan published articles, guides and case studies for places to link. Existing suggestions are never overwritten. */
export async function scan(env: Env): Promise<{ posts: number; added: number }> {
  const targets = await buildTargets(env);
  const rows = (await env.DB.prepare("SELECT id, slug, title, kind FROM blog_posts WHERE status = 'published' LIMIT 400").all<{ id: number; slug: string; title: string; kind: string }>()).results ?? [];
  let added = 0;
  for (const r of rows) added += await scanRow(env, targets, r);
  return { posts: rows.length, added };
}

export async function autoEnabled(env: Env): Promise<boolean> {
  try { const r = await env.DB.prepare("SELECT value FROM system_settings WHERE key = 'links.auto'").first<{ value: string }>(); return r?.value !== "off"; } catch { return true; }
}
export async function setAuto(env: Env, on: boolean, actor: string) {
  await env.DB.prepare("INSERT INTO system_settings (key, value, updated_by) VALUES ('links.auto', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_by = excluded.updated_by, updated_at = unixepoch()").bind(on ? "on" : "off", actor).run();
}

/** Called after an article is published. Only ever ADDS suggestions for review; never changes content, never throws. */
export async function scanAfterPublish(env: Env, id: number): Promise<void> {
  try {
    if (!(await linksReady(env)) || !(await autoEnabled(env))) return;
    const r = await env.DB.prepare("SELECT id, slug, title, kind FROM blog_posts WHERE id = ? AND status = 'published'").bind(id).first<{ id: number; slug: string; title: string; kind: string }>();
    if (!r) return;
    const added = await scanRow(env, await buildTargets(env), r);
    if (added) await writeAudit(env, "auto-linking", "Internal link scan on publish", `${r.slug}: ${added} new suggestion${added === 1 ? "" : "s"}`);
  } catch { /* the engine must never block publishing */ }
}

export async function list(env: Env, status?: string): Promise<Suggestion[]> {
  const q = status ? env.DB.prepare("SELECT * FROM link_suggestions WHERE status = ? ORDER BY score DESC, id DESC LIMIT 300").bind(status) : env.DB.prepare("SELECT * FROM link_suggestions ORDER BY score DESC, id DESC LIMIT 300");
  return ((await q.all<Record<string, unknown>>()).results ?? []).map((r) => ({ id: Number(r.id), sourceKind: String(r.source_kind), sourceId: Number(r.source_id), sourcePath: String(r.source_path), targetPath: String(r.target_path), anchor: String(r.anchor), score: Number(r.score), reasons: JSON.parse(String(r.reasons || "[]")), context: String(r.context), status: r.status as Suggestion["status"], updatedAt: Number(r.updated_at), decidedBy: (r.decided_by as string) ?? null }));
}

export async function decide(env: Env, id: number, status: "approved" | "rejected" | "rolled_back" | "suggested", actor: string, anchor?: string): Promise<{ ok: boolean; message: string }> {
  const row = await env.DB.prepare("SELECT * FROM link_suggestions WHERE id = ?").bind(id).first<Record<string, unknown>>();
  if (!row) return { ok: false, message: "Suggestion not found." };
  let a = String(row.anchor);
  if (anchor !== undefined && anchor.trim() !== a) {
    a = anchor.trim().slice(0, 120);
    if (a.length < 3) return { ok: false, message: "The anchor needs at least 3 characters." };
    const doc = await readBody(env, Number(row.source_id)).catch(() => null);
    if (!doc || !hasAnchor(doc, a)) return { ok: false, message: "That exact text does not appear in a plain paragraph of the article." };
  }
  await env.DB.prepare("UPDATE link_suggestions SET status = ?, anchor = ?, updated_at = ?, decided_by = ? WHERE id = ?").bind(status, a, now(), actor, id).run();
  return { ok: true, message: status === "approved" ? "Approved. The link shows on the page within about a minute." : "Updated." };
}

/** Public render hook: returns the document with approved links added. Any failure returns the original document. */
export async function withApprovedLinks(env: Env, path: string, doc: DocNode): Promise<DocNode> {
  try {
    const r = await env.DB.prepare("SELECT anchor, target_path FROM link_suggestions WHERE source_path = ? AND status = 'approved' ORDER BY score DESC").bind(path).all<{ anchor: string; target_path: string }>();
    const links = (r.results ?? []).map((x) => ({ anchor: x.anchor, href: x.target_path }));
    return links.length ? applyLinksToDoc(doc, links) : doc;
  } catch { return doc; }
}

export async function anchorStats(env: Env): Promise<{ target: string; anchors: { anchor: string; n: number }[] }[]> {
  try {
    const r = await env.DB.prepare("SELECT target_path, anchor, count(*) n FROM link_suggestions WHERE status = 'approved' GROUP BY target_path, lower(anchor) ORDER BY target_path, n DESC").all<{ target_path: string; anchor: string; n: number }>();
    const m = new Map<string, { anchor: string; n: number }[]>();
    for (const x of r.results ?? []) m.set(x.target_path, [...(m.get(x.target_path) ?? []), { anchor: x.anchor, n: x.n }]);
    return [...m.entries()].map(([target, anchors]) => ({ target, anchors }));
  } catch { return []; }
}

export async function writeAudit(env: Env, actor: string, action: string, detail: string) {
  await getDbFromEnv(env).insert(schema.settingsAuditLog).values({ actor, category: "seo", settingKey: action, oldValue: "", newValue: detail.slice(0, 1500), result: "saved" });
}
