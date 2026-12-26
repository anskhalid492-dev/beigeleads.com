import { isUnlisted } from "@/lib/seo/recovery/keepers";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { JsonLd } from "@/components/shared/json-ld";
import { getProduct } from "@/lib/catalog";
import { publicReviews } from "@/lib/followups/reviews";
import { buildProductGraph } from "@/lib/schema/product-graph";

/** One connected JSON-LD graph in the first HTML. Reviews are added only when the same approved reviews are visible on the page. */
export async function ProductSchema({ slug, path }: { slug: string; path?: string }) {
  const p = getProduct(slug);
  if (!p) return null;
  let rv = null;
  try { rv = await publicReviews(getCloudflareContext().env, slug); } catch { rv = null; }
  const g = buildProductGraph(p, p.status === "live", rv && rv.items.length > 0 ? rv : null);
  if (!g) return null;
  // A country page that shows a list whose own URL is not in the sitemaps describes itself, not that URL (section 208).
  if (path && isUnlisted(`/lists/${slug}`)) return <JsonLd data={JSON.parse(JSON.stringify(g).replaceAll(new RegExp(`/lists/${slug}(?![a-z0-9-])`, "g"), path)) as typeof g} />;
  return <JsonLd data={g} />;
}
