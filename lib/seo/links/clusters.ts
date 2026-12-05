import type { CrawledPage } from "./types";

/** Topical clusters, adjusted to what the catalog and content really contain. Deterministic rules only (path and H1 words); no AI. */
export type Cluster = { id: string; name: string; hub: string; test: (path: string, h1: string) => boolean };
const has = (s: string, re: RegExp) => re.test(s.toLowerCase());

export const CLUSTERS: Cluster[] = [
  { id: "healthcare", name: "Healthcare & medical", hub: "/lists/healthcare-lists", test: (p, h) => has(p + " " + h, /healthcare|dentist|doctor|clinic|hospital|pharmac|veterinar|nurse|chiropract|physician|medical|eye-care|optometr|mental-health/) },
  { id: "local", name: "Local businesses", hub: "/lists/local-businesses-database", test: (p) => has(p, /local-business|restaurant|landscap|hvac|plumb|salon|gym|hotel|cleaning|real-estate|ski-shop/) },
  { id: "decision-makers", name: "Job titles & decision makers", hub: "/lists/job-title-lists", test: (p, h) => has(p + " " + h, /job-title|job-function|management-level|decision-maker|\bceo\b|\bcfo\b|\bcto\b|\bvp\b|executive/) },
  { id: "cold-email", name: "Cold email & outreach", hub: "/guides", test: (p, h) => has(p + " " + h, /cold-email|outreach|deliverab|bounce|spam|sender|warm|follow-up|email-verification|verification|smtp|benchmark/) },
  { id: "providers", name: "B2B data providers & comparisons", hub: "/compare", test: (p) => p.startsWith("/compare") },
  { id: "lead-gen", name: "Lead generation & go-to-market", hub: "/solutions", test: (p, h) => p.startsWith("/solutions") || has(p + " " + h, /lead-gen|prospect|sales-team|sdr|gtm|agency|agencies|recruit|saas/) },
  { id: "geographic", name: "Geographic coverage", hub: "/lists/geographic-databases", test: (p) => has(p, /geographic|browse-by|united-states|germany|state-region|international/) || p.split("/").length > 4 },
  { id: "business-email", name: "Business email databases", hub: "/lists/business-email-lists", test: (p, h) => has(p + " " + h, /business-email|email-database|email-list|database|\/lists/) },
];

export function clusterOf(path: string, h1 = ""): string | null {
  if (path === "/") return null;
  return CLUSTERS.find((c) => c.test(path, h1))?.id ?? null;
}

export type ClusterReport = {
  id: string; name: string; hub: string; hubExists: boolean; members: number;
  intraLinks: number; crossOut: number; crossIn: number;
  membersNotLinkingToHub: string[]; membersHubDoesNotLinkTo: string[]; hubInbound: number;
};
export type TopicMap = { clusters: ClusterReport[]; unclassified: string[]; assignment: Record<string, string> };

/** Measures how well each cluster is wired: do members link up to the hub, and does the hub link down to members. */
export function analyzeClusters(pages: CrawledPage[]): TopicMap {
  const ok = pages.filter((p) => p.status === 200);
  const byPath = new Map(ok.map((p) => [p.path, p]));
  const assign: Record<string, string> = {}; const unclassified: string[] = [];
  for (const p of ok) { if (!p.inSitemap || p.path === "/") continue; const c = clusterOf(p.path, p.h1); if (c) assign[p.path] = c; else unclassified.push(p.path); }
  const clusters = CLUSTERS.map((c): ClusterReport => {
    const members = ok.filter((p) => assign[p.path] === c.id && p.path !== c.hub);
    const hub = byPath.get(c.hub);
    const toSet = (p: CrawledPage) => new Set(p.links.filter((l) => l.area === "content" || l.area === "structural").map((l) => l.to));
    let intra = 0, crossOut = 0, crossIn = 0;
    for (const p of ok) for (const l of p.links) {
      const a = assign[p.path], b = assign[l.to];
      if (a === c.id && b === c.id) intra++; else if (a === c.id && b && b !== c.id) crossOut++; else if (b === c.id && a && a !== c.id) crossIn++;
    }
    return {
      id: c.id, name: c.name, hub: c.hub, hubExists: !!hub, members: members.length, intraLinks: intra, crossOut, crossIn,
      membersNotLinkingToHub: members.filter((m) => !toSet(m).has(c.hub)).map((m) => m.path),
      membersHubDoesNotLinkTo: hub ? members.filter((m) => !toSet(hub).has(m.path)).map((m) => m.path) : members.map((m) => m.path),
      hubInbound: ok.filter((p) => p.path !== c.hub && toSet(p).has(c.hub)).length,
    };
  });
  return { clusters, unclassified, assignment: assign };
}
