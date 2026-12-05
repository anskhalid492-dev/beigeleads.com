/** Pure link extraction from rendered HTML. "content" = inside <main> (contextual); everything else is structural (header, nav, footer). */
export type LinkArea = "content" | "structural";
export type PageLink = { to: string; anchor: string; area: LinkArea; nofollow: boolean };

const ORIGIN = /^https?:\/\/(www\.)?beigeleads\.com/i;
const SKIP = /^\/(admin|api|_next|media|checkout|download|cart|opt-out|purchase-request|review|email-preferences|customer-feedback)(\/|$)/;

const attr = (tag: string, name: string) => {
  const m = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i").exec(tag);
  return m ? (m[1] ?? m[2] ?? "") : null;
};
const text = (s: string) => s.replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();

/** Normalise an href to a site path ("/lists/x"), or null when external, non-page or not worth tracking. */
export function normalizeHref(href: string): string | null {
  let h = href.trim();
  if (!h || h.startsWith("#") || /^(mailto|tel|javascript|data):/i.test(h)) return null;
  if (ORIGIN.test(h)) h = h.replace(ORIGIN, "") || "/";
  if (!h.startsWith("/") || h.startsWith("//")) return null;
  h = h.split("#")[0].split("?")[0];
  if (h.length > 1) h = h.replace(/\/+$/, "");
  if (!h || SKIP.test(h) || /\.(png|jpe?g|webp|svg|gif|ico|pdf|zip|txt|xml|css|js|woff2?)$/i.test(h)) return null;
  return h;
}

export function extractLinks(html: string): PageLink[] {
  const clean = html.replace(/<(script|style|template)[\s\S]*?<\/\1>/gi, " ");
  const mainStart = clean.search(/<main\b/i);
  const mainEnd = clean.search(/<\/main>/i);
  const hasMain = mainStart >= 0 && mainEnd > mainStart;
  const out: PageLink[] = [];
  for (const m of clean.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const to = normalizeHref(attr(m[1], "href") ?? "");
    if (!to) continue;
    const idx = m.index ?? 0;
    const inMain = hasMain && idx > mainStart && idx < mainEnd;
    const rel = (attr(m[1], "rel") ?? "").toLowerCase();
    const label = attr(m[1], "aria-label") ?? "";
    out.push({ to, anchor: (text(m[2]) || label).slice(0, 120), area: inMain ? "content" : "structural", nofollow: /nofollow/.test(rel) });
  }
  return out;
}

export function canonicalOf(html: string): string | null {
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) if ((attr(m[0], "rel") ?? "").toLowerCase() === "canonical") return normalizeHref(attr(m[0], "href") ?? "") ?? attr(m[0], "href");
  return null;
}
export function isNoindex(html: string): boolean {
  return [...html.matchAll(/<meta\b[^>]*>/gi)].some((m) => (attr(m[0], "name") ?? "").toLowerCase() === "robots" && /noindex/i.test(attr(m[0], "content") ?? ""));
}
export function h1Of(html: string): string {
  return text(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i.exec(html)?.[1] ?? "").slice(0, 160);
}
