import type { Entry } from "../clean";
import { V2_ALL } from "./index";

const BY_TERM = new Map(V2_ALL.map((v) => [v.term, v]));

/** Overlay the rewritten text (v2) on an entry with the same term. Slug, category, status, guides and products stay as they were. */
export function withV2(list: Entry[]): Entry[] {
  return list.map((e) => {
    const v = BY_TERM.get(e.term);
    if (!v) return e;
    return {
      ...e,
      shortDefinition: v.short,
      content: v.body,
      whyItMatters: v.why,
      example: v.example,
      relatedTerms: v.related,
      seoTitle: v.seoTitle,
      metaDescription: v.meta,
      keywords: v.kw,
    };
  });
}
