// SEO recovery: the noindex tag for the fixed list of 2,996 URLs, and the ONE redirect of the plan. Pure; used by the Worker entry.
import noindex from "./noindex.json";

const NOINDEX: ReadonlySet<string> = new Set(noindex);
export const NOINDEX_COUNT = NOINDEX.size;
const clean = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") || "/" : path);
export const isNoindexed = (path: string) => NOINDEX.has(clean(path));
export const NOINDEX_TAG = '<meta name="robots" content="noindex, follow"/>';

/** Puts the tag first in <head> and removes any other robots tag, so a crawler never sees two answers. */
export function applyNoindex(html: string): string {
  const out = html.replace(/<meta\b[^>]*\bname=["']robots["'][^>]*>/gi, "");
  return /<head\b[^>]*>/i.test(out) ? out.replace(/<head\b[^>]*>/i, (h) => h + NOINDEX_TAG) : out;
}

export const RECOVERY_301 = { from: "/lists/usa-hair-replacement-services-email-database-2", to: "/lists/usa-hair-replacement-services-email-database" } as const;
export const recoveryRedirect = (path: string, search = ""): string | null => (clean(path) === RECOVERY_301.from ? RECOVERY_301.to + search : null);
