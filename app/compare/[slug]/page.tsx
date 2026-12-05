import { TopicLinks } from "@/components/shared/topic-links";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComparePage } from "@/components/compare/compare-page";
import { compareHref, compareTitle } from "@/lib/compare";
import { comparisonBySlug, comparisons } from "@/lib/compare-data";
import { detailBySlug } from "@/lib/compare";
import { hydrateCatalog } from "@/lib/catalog-db";

import { fitMeta } from "@/lib/seo/fit";
// Slug format: beigeleads-vs-<competitor>. Content and sources live in lib/compare-data.ts.
export const dynamicParams = false;
export const dynamic = "force-dynamic";

const find = (slug: string) => comparisonBySlug[slug.replace(/^beigeleads-vs-/, "")];

export function generateStaticParams() {
  return comparisons.map((c) => ({ slug: `beigeleads-vs-${c.slug}` }));
}

async function generateMetadataRaw(props: PageProps<"/compare/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const c = find(slug);
  if (!c) return {};
  return {
    title: `${compareTitle(c.name)}: Price, Data and Fit`,
    description: `Pricing, data, limits and fit: BeigeLeads (one-time lists) vs ${c.name}, with sources and the date we researched them.`,
    alternates: { canonical: compareHref(c.slug) },
  };
}

export default async function CompareRoute(props: PageProps<"/compare/[slug]">) {
  const { slug } = await props.params;
  const c = find(slug);
  if (!c) notFound();
  const d = detailBySlug[c.slug];
  await hydrateCatalog();
  return <><ComparePage c={c} d={d} /><TopicLinks path={`/compare/beigeleads-vs-${c.slug}`} h1={c.slug} /></>;
}

export async function generateMetadata(...args: Parameters<typeof generateMetadataRaw>) { return fitMeta(await generateMetadataRaw(...args)); }
