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
