import { describe, expect, it } from "vitest";
import { extractLinks, normalizeHref, canonicalOf, isNoindex } from "@/lib/seo/links/extract";
import { analyzeGraph } from "@/lib/seo/links/graph";
import type { CrawledPage } from "@/lib/seo/links/types";

const pg = (path: string, links: string[], o: Partial<CrawledPage> = {}): CrawledPage => ({ path, status: 200, redirectTo: null, canonical: path, noindex: false, h1: path, inSitemap: true, links: links.map((to) => ({ to, anchor: to, area: "content" as const, nofollow: false })), ...o });

describe("link extraction", () => {
  it("normalises hrefs", () => {
    expect(normalizeHref("https://beigeleads.com/lists/x/?a=1#b")).toBe("/lists/x");
    expect(normalizeHref("https://other.com/x")).toBeNull();
    expect(normalizeHref("/admin/seo")).toBeNull();
    expect(normalizeHref("mailto:a@b.c")).toBeNull();
    expect(normalizeHref("/logo.png")).toBeNull();
  });
  it("splits contextual from structural and ignores scripts", () => {
    const html = `<header><a href="/pricing">Pricing</a></header><main><p><a href="/lists/x" rel="nofollow">X <b>list</b></a></p></main><footer><a href="/about">About</a></footer><script>"<a href='/no'>"</script>`;
    const l = extractLinks(html);
    expect(l.map((x) => [x.to, x.area, x.anchor, x.nofollow])).toEqual([["/pricing", "structural", "Pricing", false], ["/lists/x", "content", "X list", true], ["/about", "structural", "About", false]]);
  });
  it("reads canonical and noindex", () => {
    expect(canonicalOf(`<link rel="canonical" href="https://beigeleads.com/a/"/>`)).toBe("/a");
    expect(isNoindex(`<meta name="robots" content="noindex, follow">`)).toBe(true);
  });
});

describe("graph", () => {
  const pages = [pg("/", ["/a", "/gone", "/old"]), pg("/a", ["/b"]), pg("/b", ["/a"]), pg("/orphan", []), pg("/gone", [], { status: 404 }), pg("/old", [], { status: 301, redirectTo: "/a" })];
  const r = analyzeGraph(pages);
  it("computes depth and orphans", () => {
    const n = Object.fromEntries(r.nodes.map((x) => [x.path, x]));
    expect(n["/"].depth).toBe(0); expect(n["/a"].depth).toBe(1); expect(n["/b"].depth).toBe(2);
    expect(n["/orphan"].orphan).toBe(true); expect(n["/orphan"].depth).toBeNull(); expect(n["/a"].orphan).toBe(false);
  });
  it("reports broken and redirected links", () => {
    expect(r.bad.map((b) => [b.to, b.kind])).toEqual([["/gone", "broken"], ["/old", "redirect"]]);
  });
  it("counts components and ranks", () => {
    expect(r.components).toBe(2);
    expect(r.nodes.reduce((s, x) => s + x.rank, 0)).toBeCloseTo(1, 5);
  });
});

import { analyzeClusters, clusterOf } from "@/lib/seo/links/clusters";
describe("clusters", () => {
  it("classifies by fixed rules", () => {
    expect(clusterOf("/lists/dentists-us")).toBe("healthcare");
    expect(clusterOf("/lists/hvac-contractors")).toBe("local");
    expect(clusterOf("/compare/beigeleads-vs-apollo")).toBe("providers");
    expect(clusterOf("/blog/cold-email-deliverability")).toBe("cold-email");
    expect(clusterOf("/pricing")).toBeNull();
  });
  it("finds members that do not link to the hub", () => {
    const r = analyzeClusters([pg("/compare", ["/compare/beigeleads-vs-a"]), pg("/compare/beigeleads-vs-a", ["/compare"]), pg("/compare/beigeleads-vs-b", [])]);
    const c = r.clusters.find((x) => x.id === "providers")!;
    expect(c.hubExists).toBe(true); expect(c.members).toBe(2);
    expect(c.membersNotLinkingToHub).toEqual(["/compare/beigeleads-vs-b"]);
    expect(c.membersHubDoesNotLinkTo).toEqual(["/compare/beigeleads-vs-b"]);
  });
});

import { topicLinksFor } from "@/lib/seo/links/clusters";
describe("topic links", () => {
  it("links the own hub and neighbours, never the page itself", () => {
    const t = topicLinksFor("/lists/dentists-us", "Dentists healthcare");
    expect(t.own?.href).toBe("/lists/healthcare-lists");
    expect(t.related.map((r) => r.href)).toEqual(["/lists/local-businesses-database", "/lists/job-title-lists"]);
    const hub = topicLinksFor("/lists/healthcare-lists");
    expect(hub.own).toBeNull();
  });
  it("gives utility pages sensible defaults", () => { expect(topicLinksFor("/pricing").related.length).toBe(2); });
});

import { applyLinksToDoc, findOpportunities, hasAnchor } from "@/lib/seo/links/contextual";
/* eslint-disable @typescript-eslint/no-explicit-any */
const P = (...t: any[]) => ({ type: "paragraph", content: t.map((x) => (typeof x === "string" ? { type: "text", text: x } : x)) });
const doc = (...c: any[]) => ({ type: "doc", content: c });
describe("contextual links", () => {
  const d = doc({ type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Healthcare email lists" }] }, P("Our healthcare email lists help clinics."), P("A suppression list matters too."));
  const targets = [{ phrase: "healthcare email lists", href: "/lists/healthcare-lists", weight: 20, why: "Category hub" }, { phrase: "suppression list", href: "/glossary/suppression-list", weight: 14, why: "Glossary definition" }];
  it("finds plain-paragraph mentions only, never headings", () => {
    const o = findOpportunities({ path: "/blog/x", title: "Healthcare outreach", doc: d }, targets);
    expect(o.map((x) => x.href).sort()).toEqual(["/glossary/suppression-list", "/lists/healthcare-lists"]);
    expect(o.every((x) => x.reasons.length > 0 && x.score >= 25)).toBe(true);
  });
  it("skips targets already linked and the page itself", () => {
    const linked = doc(P("Read ", { type: "text", text: "healthcare email lists", marks: [{ type: "link", attrs: { href: "/lists/healthcare-lists" } }] }, " and suppression list."));
    expect(findOpportunities({ path: "/blog/x", title: "t", doc: linked }, targets).map((x) => x.href)).toEqual(["/glossary/suppression-list"]);
    expect(findOpportunities({ path: "/glossary/suppression-list", title: "t", doc: d }, targets).map((x) => x.href)).not.toContain("/glossary/suppression-list");
  });
  it("applies links to a copy and leaves the original alone", () => {
    const before = JSON.stringify(d);
    const out = applyLinksToDoc(d, [{ anchor: "suppression list", href: "/glossary/suppression-list" }]);
    expect(JSON.stringify(d)).toBe(before);
    expect(JSON.stringify(out)).toContain('"href":"/glossary/suppression-list"');
    expect(JSON.stringify(out)).toContain("A ");
    expect(hasAnchor(d, "suppression list")).toBe(true); expect(hasAnchor(d, "Healthcare email lists")).toBe(true);
  });
});

import { orphanRecovery } from "@/lib/seo/links/clusters";
describe("orphan recovery", () => {
  it("points an orphan at its cluster hub when the hub exists", () => {
    const pages = [pg("/lists/healthcare-lists", []), pg("/lists/dentists-us", [], { h1: "Dentists" })];
    expect(orphanRecovery(["/lists/dentists-us"], pages)[0].from).toBe("/lists/healthcare-lists");
    expect(orphanRecovery(["/pricing"], pages)[0].from).toBe("/lists");
  });
});

import { findCannibalization, keywordIssues, contentGaps, buildReport } from "@/lib/seo/links/phase6";
const pg6 = (path: string, h1: string, extra: Partial<import("@/lib/seo/links/types").CrawledPage> = {}): import("@/lib/seo/links/types").CrawledPage => ({ path, status: 200, redirectTo: null, canonical: path, noindex: false, h1, inSitemap: true, links: [], ...extra });
describe("phase 6", () => {
  it("flags same and near headings, skips canonicalised and noindex pages", () => {
    const o = findCannibalization([pg6("/a", "Dentist Email List USA"), pg6("/b", "Dentist email list, USA"), pg6("/c", "Plumbers email list"), pg6("/d", "Dentist Email List USA", { noindex: true }), pg6("/e", "Dentist Email List USA", { canonical: "/a" })]);
    expect(o).toHaveLength(1); expect(o[0].kind).toBe("same-heading");
  });
  it("finds keyword conflicts", () => {
    const k = keywordIssues([{ keyword: "x", targetPath: "/a", status: "idea" }, { keyword: "y", targetPath: "/a", status: "idea" }, { keyword: "z", targetPath: null, status: "idea" }, { keyword: "w", targetPath: "/gone", status: "idea" }], [pg6("/a", "A")]);
    expect(k.map((i) => i.kind).sort()).toEqual(["missing-target", "shared-target", "target-not-found"]);
  });
  it("reports gaps and builds a report", () => {
    const topics = { clusters: [{ id: "x", name: "X", hub: "/x", hubExists: false, members: 1, intraLinks: 0, crossOut: 0, crossIn: 0, membersNotLinkingToHub: [], membersHubDoesNotLinkTo: [], hubInbound: 0 }], unclassified: [], assignment: {} };
    const g = contentGaps(topics, [{ keyword: "k", targetPath: null, status: "idea" }]);
    expect(g.map((x) => x.kind)).toEqual(["hub-missing", "thin-cluster", "keyword-without-page"]);
    const r = buildReport({ site: "s", at: "t", pages: [], graph: { bad: [], depthHistogram: { "1": 2 } } as never, topics, orphans: ["/o"], overlaps: [], gaps: g, kwIssues: [], skipped: 0 });
    expect(r).toContain("Orphan pages: 1"); expect(r).toContain("/o");
  });
});
