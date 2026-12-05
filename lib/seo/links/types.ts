export type PageType = "home" | "product" | "category" | "geography" | "list-hub" | "blog" | "guide" | "case-study" | "glossary" | "help" | "solution" | "comparison" | "benchmark" | "bundle" | "service" | "other";

/** What the crawler recorded for one URL. */
export type CrawledPage = {
  path: string; status: number; redirectTo: string | null; canonical: string | null; noindex: boolean;
  h1: string; inSitemap: boolean; links: { to: string; anchor: string; area: "content" | "structural"; nofollow: boolean }[];
};

export function pageTypeOf(path: string, products?: ReadonlySet<string>): PageType {
  if (path === "/") return "home";
  const s = path.split("/").filter(Boolean);
  switch (s[0]) {
    case "lists": return s.length === 1 ? "list-hub" : s.length === 2 ? (products?.has(s[1]) ? "product" : "category") : "geography";
    case "blog": return "blog";
    case "guides": return "guide";
    case "case-studies": return "case-study";
    case "glossary": return "glossary";
    case "help": case "help-center": return "help";
    case "solutions": return "solution";
    case "compare": return "comparison";
    case "benchmarks": return "benchmark";
    case "bundles": return "bundle";
    case "dfy-outbound": case "email-list-verification": case "custom-list": case "creators": return "service";
    default: return "other";
  }
}
