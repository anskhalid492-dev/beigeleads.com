// SEO recovery (26 Dec 2026, CLAUDE.md section 208). Pure and small: safe in the browser.
// Only pages in the submitted sitemaps may be linked from nav, footer, hubs, grids and Related blocks. The keeper list
// (not the 2,996-row noindex list) is used here so the browser bundle stays small; a test proves both sets agree.
import keepers from "./keepers.json";

const KEEP: ReadonlySet<string> = new Set(keepers);
const SCOPED = /^\/(lists|glossary|help|solutions)\/./;
const EXACT: ReadonlySet<string> = new Set(["/order-lookup", "/team-purchase-requests"]);

/** Path of an internal link without host, query, hash or trailing slash; null for external, mail and in-page links. */
export function internalPath(href: string): string | null {
  const h = href.trim().replace(/^https?:\/\/(www\.)?beigeleads\.com(?=[/?#]|$)/i, "") || "/";
  if (!h.startsWith("/") || h.startsWith("//")) return null;
  return h.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
}
/** True when the target is live but not in the sitemaps: it must not get a crawlable link. */
export function isUnlisted(href: string): boolean {
  const p = internalPath(href);
  return p !== null && (EXACT.has(p) || (SCOPED.test(p) && !KEEP.has(p)));
}
/** Help and order pages: buyers need them, so in-text mentions keep working through JavaScript (no crawlable link). */
export const isSupportPage = (href: string) => { const p = internalPath(href); return p !== null && (EXACT.has(p) || p.startsWith("/help/")); };
export const isListed = (href: string) => !isUnlisted(href);
/** Lists whose own page is a keeper. */
export const listedLists = <T extends { slug: string }>(items: readonly T[]): T[] => items.filter((p) => KEEP.has(`/lists/${p.slug}`));
/** For category grids: only lists in the sitemaps. When a category has none, its lists stay visible for buyers (their links are JavaScript only), so the page is never empty. */
export const gridLists = <T extends { slug: string }>(items: readonly T[]): T[] => { const l = listedLists(items); return l.length ? l : [...items]; };
