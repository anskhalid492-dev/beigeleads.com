// SEO recovery plan (26 Dec 2026, CLAUDE.md section 208). These numbers are the plan: a failing test means "stop, do not deploy".
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import noindex from "@/lib/seo/recovery/noindex.json";
import keepers from "@/lib/seo/recovery/keepers.json";
import paths from "@/lib/seo/recovery/sitemap-paths.json";
import { gridLists, isListed, isUnlisted } from "@/lib/seo/recovery/keepers";
import { applyNoindex, isNoindexed, NOINDEX_TAG, RECOVERY_301, recoveryRedirect } from "@/lib/seo/recovery/robots";
import { RESOURCE_LINKS } from "@/lib/resources-nav";

const locs = (f: string) => [...readFileSync(`public/${f}.xml`, "utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace("https://beigeleads.com", "") || "/");
const core = locs("sitemap-core"), lists = locs("sitemap-lists"), glossary = locs("sitemap-glossary"), content = locs("sitemap-content");
const all = [...core, ...lists, ...glossary, ...content];
const RESTORED = ["/pricing", "/sample", "/verification", "/custom-list", "/dfy-outbound", "/about", "/contact", "/how-it-works", "/creators", "/legal/privacy", "/legal/refund-replacement"];

describe("SEO recovery counts", () => {
  it("sitemaps are 22 / 283 / 35 / 35 = 375 and the index has exactly four files", () => {
    expect([core.length, lists.length, glossary.length, content.length]).toEqual([22, 283, 35, 35]);
    expect(new Set(all).size).toBe(375);
    expect(locs("sitemap")).toEqual(["/sitemap-core.xml", "/sitemap-lists.xml", "/sitemap-glossary.xml", "/sitemap-content.xml"]);
    expect([...paths].sort()).toEqual([...new Set(all)].sort());
  });
  it("2,996 noindex + 1 redirect + 364 keepers = 3,361, and 364 + 11 restored = 375", () => {
    expect(new Set(noindex).size).toBe(2996);
    expect(RESTORED.every((p) => all.includes(p))).toBe(true);
    const old = all.filter((p) => !RESTORED.includes(p));
    expect(old.length).toBe(364);
    expect(noindex.length + 1 + old.length).toBe(3361);
  });
  it("no noindexed or redirected URL is in any sitemap", () => {
    const set = new Set(all);
    expect(noindex.filter((p) => set.has(p))).toEqual([]);
    expect(set.has(RECOVERY_301.from)).toBe(false);
    expect(set.has(RECOVERY_301.to)).toBe(true);
  });
  it("the glossary hub keeps exactly 34 terms", () => expect(glossary.filter((p) => p.startsWith("/glossary/")).length).toBe(34));
  it("the browser-side keeper list and the noindex list agree on every URL", () => {
    expect(noindex.filter((p) => !isUnlisted(p))).toEqual([]);
    expect(all.filter((p) => !isListed(p))).toEqual([]);
    expect(keepers.every((k) => all.includes(k))).toBe(true);
    expect(isUnlisted("https://beigeleads.com/lists/dentists?x=1#a")).toBe(true);
    expect(isUnlisted("/lists?industry=dentists")).toBe(false);
    expect(isUnlisted("https://example.com/lists/dentists")).toBe(false);
  });
});

describe("SEO recovery behaviour", () => {
  it("puts one noindex, follow tag in the head and removes any other robots tag", () => {
    const html = applyNoindex('<html><head><title>x</title><meta name="robots" content="index"/></head><body></body></html>');
    expect(html).toContain(`<head>${NOINDEX_TAG}`);
    expect(html.match(/name="robots"/g)).toHaveLength(1);
    expect(isNoindexed("/lists/dentists/")).toBe(true);
    expect(isNoindexed("/glossary/data-decay")).toBe(false);
  });
  it("redirects exactly one URL", () => {
    expect(recoveryRedirect(RECOVERY_301.from, "?a=1")).toBe(`${RECOVERY_301.to}?a=1`);
    expect([...noindex, ...all].filter((p) => recoveryRedirect(p))).toEqual([]);
  });
  it("robots.txt never blocks pruned pages and names the sitemap index", async () => {
    const r = (await import("@/app/robots")).default();
    const rules = Array.isArray(r.rules) ? r.rules : [r.rules];
    for (const x of rules) for (const d of [x.disallow].flat()) expect(noindex.some((p) => d && p.startsWith(d))).toBe(false);
    expect(r.sitemap).toBe("https://beigeleads.com/sitemap.xml");
  });
  it("menus link to listed pages only, and an all-pruned category is never empty", () => {
    expect(RESOURCE_LINKS.filter((l) => isUnlisted(l.href))).toEqual([]);
    expect(gridLists([{ slug: "dentists-us" }])).toHaveLength(1);
    expect(gridLists([{ slug: "dentists-us" }, { slug: "usa-database" }])).toEqual([{ slug: "usa-database" }]);
  });
  it("the 8B+ and 95% accurate marketing claims are gone", () => {
    for (const f of ["app/page.tsx", "components/our-data/sections.tsx", "components/product/stats.tsx", "lib/site-links/llms-default.ts"]) expect(readFileSync(f, "utf8")).not.toMatch(/8B\+|95% accura/);
  });
});
