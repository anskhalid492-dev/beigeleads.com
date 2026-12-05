// Comparison page model (Dec 2026). Supersedes the visible-notes rules of CLAUDE.md section 37: pages now show sources and a research date.
// Rules: a fact about a competitor must come from that vendor's own pages (listed in `sources`). If it could not be verified
// the value is "nd" and the page says so. Nothing is copied from one competitor's page to another.

export type Avail = "yes" | "partial" | "no" | "nd";
export type V = { s: Avail; note?: string };

export type Plan = {
  name: string;
  monthly: string;
  annual?: string;
  credits: string;
  seats?: string;
  includes?: string;
};

export type FeatureDef = { key: string; name: string; desc: string; explain: string };
export type FeatureGroup = { id: string; title: string; items: FeatureDef[] };

export type Source = { label: string; url: string; note?: string };

export type DataPoint = { name: string; them: V };
export type UseCase = { title: string; them: string; us: string; match: string[] };
export type Pair = { title: string; body: string };

export type Detail = {
  slug: string;
  /** ISO date the vendor pages were read. */
  researchedAt: string;
  /** "full" = per-vendor research pass done; "partial" = only facts already sourced, rest marked not verified. */
  depth: "full" | "partial";
  logo?: { src: string; w: number; h: number };
  /** Hero headline question. */
  headline: string;
  overview: string[];
  /** Short facts for the profile cards (a few words each). */
  glance: { desc: string; model: string; price: string; trial: string; best: string };
  plans: Plan[];
  pricingNotes: { label: string; value: string }[];
  /** Calculator defaults. */
  calc?: { label: string; monthly: number; annualMonthly?: number };
  features: Record<string, V>;
  dataPoints: DataPoint[];
  coverage: string[];
  provider: string[];
  independent: string[];
  journey: string[];
  licensing: string;
  pros: string[];
  cons: string[];
  useCases: Record<string, string>;
  switching: string[];
  verdict: { them: string; us: string; summary: string };
  faqs: [string, string][];
  sources: Source[];
};
