// Picks REAL catalog products (live, not placeholder) for a use case. Never invents a list: no match = empty.
import { getListedProducts, offeredPackages, getCategory, getCountry, formatUsd, type Product } from "@/lib/catalog";
import { isRealProduct } from "@/lib/cart/model";

const hay = (p: Product) => `${p.name} ${p.categorySlug} ${getCategory(p.categorySlug)?.name ?? ""} ${getCountry(p.countrySlug)?.name ?? ""} ${p.region ?? ""}`.toLowerCase();

export function realProducts(): Product[] { return getListedProducts().filter((p) => isRealProduct(p) && offeredPackages(p).length > 0); }

export function recommend(match: string[], limit = 2): Product[] {
  const all = realProducts();
  if (!match.length) return [];
  return all
    .map((p) => ({ p, s: match.reduce((n, m) => n + (hay(p).includes(m.toLowerCase()) ? 1 : 0), 0) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((x) => x.p);
}

export type CalcPackage = { label: string; usd: number };
/** Real package prices for the calculator (cap 12). */
export function calcPackages(): CalcPackage[] {
  const out: CalcPackage[] = [];
  for (const p of realProducts().slice(0, 6)) for (const k of offeredPackages(p)) out.push({ label: `${p.name}: ${k.name}`, usd: k.priceUsdCents / 100 });
  return out.slice(0, 12);
}
export const priceLine = (p: Product) => { const k = offeredPackages(p); return k.length ? `from ${formatUsd(Math.min(...k.map((x) => x.priceUsdCents)))}` : ""; };
