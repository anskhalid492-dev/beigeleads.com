import { getCloudflareContext } from "@opennextjs/cloudflare";
import { sampleRowsOf, getCategory, getCountries, getProducts } from "@/lib/catalog";
import { hydrateCatalog } from "@/lib/catalog-db";
import { livePopups } from "@/lib/popups/store";

/** What the browser needs to run live campaigns. Small, public, cached. Empty while every campaign is a draft. */
export async function GET() {
  const campaigns = await livePopups(getCloudflareContext().env);
  if (!campaigns.length) return Response.json({ campaigns: [] }, { headers: { "cache-control": "public, max-age=30, s-maxage=60" } });
  await hydrateCatalog();
  // Every industry that really has a list (imported ones included), most lists first, capped so the payload stays small.
  const byCat = new Map<string, ReturnType<typeof getProducts>>();
  for (const p of getProducts()) byCat.set(p.categorySlug, [...(byCat.get(p.categorySlug) ?? []), p]);
  const top = [...byCat.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, 80);
  const categories = top.map(([slug]) => ({ slug, name: getCategory(slug)?.name ?? "" })).filter((c) => c.name).sort((a, b) => a.name.localeCompare(b.name));
  const products = top.flatMap(([, list]) => list.slice(0, 6));
  return Response.json({
    campaigns,
    catalog: {
      categories,
      countries: getCountries().map((c) => ({ slug: c.slug, name: c.name })),
      products: products.map((p) => ({ slug: p.slug, title: p.title, category: p.categorySlug, country: p.countrySlug })),
      // Real rows, already masked on save (own sample or the site-wide default).
      samples: Object.fromEntries(products.slice(0, 60).map((p) => [p.slug, sampleRowsOf(p.slug).slice(0, 3).map((r) => [r.business, r.city || r.address, r.email, r.phone])])),
    },
  }, { headers: { "cache-control": "public, max-age=30, s-maxage=60" } });
}
