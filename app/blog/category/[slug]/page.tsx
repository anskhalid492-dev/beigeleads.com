import type { Metadata } from "next";
import Link from "@/components/shared/link";
import { notFound } from "next/navigation";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PostCard } from "@/components/blog/cards";
import { CategoryBar } from "@/components/blog/category-bar";
import { Button } from "@/components/ui/button";
import { listPublished, publishedCategories } from "@/lib/blog/posts";
import { listCategories } from "@/lib/blog/taxonomy";

import { fitMeta } from "@/lib/seo/fit";
export const dynamic = "force-dynamic";

async function load(slug: string, page: number) {
  try {
    const env = getCloudflareContext().env;
    const cat = (await listCategories(env)).find((c) => c.slug === slug);
    if (!cat) return null;
    const [l, cats] = await Promise.all([listPublished(env, { categoryId: cat.id, page, per: 9 }), publishedCategories(env)]);
    return { cat, l, cats };
  } catch { return null; }
}

async function generateMetadataRaw(props: PageProps<"/blog/category/[slug]">): Promise<Metadata> {
  const d = await load((await props.params).slug, 1);
  if (!d) return { title: "Category not found", robots: { index: false } };
  return {
    title: d.cat.seoTitle || `${d.cat.name} articles`,
    description: d.cat.metaDescription || d.cat.description || undefined,
    alternates: { canonical: `/blog/category/${d.cat.slug}` },
    ...(d.l.total === 0 ? { robots: { index: false, follow: true } } : {}), // no thin empty category pages in search
  };
}

export default async function BlogCategory(props: PageProps<"/blog/category/[slug]">) {
  const { slug } = await props.params;
  const page = Math.max(1, Number((await props.searchParams).page) || 1);
  const d = await load(slug, page);
  if (!d) notFound();
  const pages = Math.max(1, Math.ceil(d.l.total / d.l.per));
  return (
    <>
      <Breadcrumbs wide items={[{ name: "Blog", href: "/blog" }, { name: d.cat.name, href: `/blog/category/${d.cat.slug}` }]} />
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <header className="relative isolate overflow-hidden rounded-[2rem] bg-forest-900 px-6 py-14 text-center sm:px-10 sm:py-20">
          <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 -z-10 size-80 rounded-full bg-forest-500/40 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-28 -right-20 -z-10 size-96 rounded-full bg-forest-700/70 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]" />
          <Link href="/blog" className="inline-flex items-center gap-1.5 rounded-full border border-forest-500 px-3.5 py-1.5 text-sm font-semibold text-sand-100 transition-colors hover:border-sand-200 hover:text-sand-50">
            <span aria-hidden>&larr;</span> The BeigeLeads Journal
          </Link>
          <h1 className="display mx-auto mt-6 max-w-4xl !text-sand-50 text-5xl sm:text-7xl">{d.cat.name}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-sand-200 sm:text-xl">{d.cat.description || `Articles about ${d.cat.name} from the BeigeLeads Journal.`}</p>
          <p className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest-700 px-4 py-1.5 text-sm font-bold text-sand-50">
            <span className="size-2 rounded-full bg-forest-100" aria-hidden />
            {d.l.total} {d.l.total === 1 ? "article" : "articles"}
          </p>
        </header>
        <CategoryBar cats={d.cats} activeId={d.cat.id} />
        {d.l.cards.length === 0 ? (
          <div className="mx-auto mt-12 max-w-xl rounded-2xl border border-sand-200 bg-white p-10 text-center">
            <p className="font-bold text-forest-900">No articles in this category yet.</p>
            <p className="mt-1 text-sm">Meanwhile, <Link className="underline" href="/blog">read the latest articles</Link>.</p>
          </div>
        ) : (
          <ul className="mt-10 flex flex-wrap justify-center gap-5">
            {d.l.cards.map((p) => <li key={p.id} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)]"><PostCard p={p} /></li>)}
          </ul>
        )}
        {pages > 1 && (
          <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-3 text-sm">
            {page > 1 && <Button asChild variant="secondary" size="sm"><Link href={`?page=${page - 1}`}>Previous</Link></Button>}
            <span>Page {page} of {pages}</span>
            {page < pages && <Button asChild variant="secondary" size="sm"><Link href={`?page=${page + 1}`}>Next</Link></Button>}
          </nav>
        )}
        {d.l.cards.length > 0 && pages === 1 && (
          <p className="mt-12 text-center text-sm">Looking for something else? <Link className="font-semibold text-forest-900 underline" href="/blog">Browse all articles</Link>.</p>
        )}
      </div>
    </>
  );
}

export async function generateMetadata(...args: Parameters<typeof generateMetadataRaw>) { return fitMeta(await generateMetadataRaw(...args)); }
