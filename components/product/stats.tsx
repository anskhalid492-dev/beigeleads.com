import Link from "next/link";
import { Database, Layers3, MapPinned, ShieldCheck, CalendarCheck2 } from "lucide-react";
import type { Country, Product } from "@/lib/catalog";
import { fmtDate, fmtNum } from "./meta";

function Ring({ pct }: { pct: number }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 100 100" className="size-28" role="img" aria-label={`${pct} percent`}>
      <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="8" />
      <circle
        cx="50" cy="50" r={r} fill="none" stroke="var(--color-forest-300)" strokeWidth="8" strokeLinecap="round"
        strokeDasharray={`${(pct / 100) * c} ${c}`} transform="rotate(-90 50 50)"
      />
      <text x="50" y="57" textAnchor="middle" fontSize="22" fontWeight="800" fill="var(--color-sand-50)" style={{ fontStretch: "75%" }}>
        {pct}%
      </text>
    </svg>
  );
}

/** Only stats that exist in the product data are drawn (no phone/website counts yet). */
export function ProductStats({ product, country, cityCount: _cityCount }: { product: Product; country: Country; cityCount: number }) {
  const records = fmtNum(product.recordCount);
  const verified = fmtDate(product.lastVerified);
  const cov = product.coverage?.trim() || country.name;
  const rows: { icon: typeof Database; k: string; v: string }[] = [];
  if (verified) rows.push({ icon: CalendarCheck2, k: "Last updated", v: `${verified}. Re-checked every 90 days.` });
  if (product.fields.length > 0) rows.push({ icon: Layers3, k: `${product.fieldCount ?? product.fields.length} data fields`, v: `${product.fields.slice(0, 5).join(", ")} and more.` });
  rows.push({ icon: MapPinned, k: "Coverage", v: cov });
  return (
    <section className="bg-forest-900 text-sand-100">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2 className="display text-5xl text-sand-50 sm:text-6xl">At a glance</h2>
        <p className="mt-3 max-w-2xl text-lg text-sand-200">The key facts about the {product.name}, in one place.</p>
        <div className="mt-10 grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col justify-between gap-8 p-8 sm:p-10">
            {records ? (
              <div>
                <Database className="size-6 text-forest-300" aria-hidden />
                <p className="display mt-5 text-7xl text-sand-50 sm:text-8xl">{records}</p>
                <p className="mt-1 text-lg">Total records</p>
              </div>
            ) : (
              <div>
                <Database className="size-6 text-forest-300" aria-hidden />
                <p className="display mt-5 text-4xl text-sand-50">Count shown once confirmed</p>
              </div>
            )}
            {product.accuracyPct !== null && (
              <div className="flex items-center gap-5 border-t border-white/10 pt-6">
                <Ring pct={product.accuracyPct} />
                <div>
                  <p className="flex items-center gap-2 text-lg font-semibold text-sand-50"><ShieldCheck className="size-5 text-forest-300" aria-hidden /> Accuracy</p>
                  <p className="mt-1 text-sm">95% accurate. If more than 5% of emails bounce, we replace them or refund proportionally. See the <Link href="/legal/refund-replacement" className="font-semibold text-sand-50 underline underline-offset-2">refund policy</Link>.</p>
                </div>
              </div>
            )}
          </div>
          <ul className="divide-y divide-white/10 border-t border-white/10 lg:border-l lg:border-t-0">
            {rows.map(({ icon: Icon, k, v }) => (
              <li key={k} className="flex items-start gap-4 p-7 sm:px-10">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/10"><Icon className="size-5 text-forest-300" aria-hidden /></span>
                <div className="min-w-0">
                  <p className="display text-3xl text-sand-50">{k}</p>
                  <p className="mt-1 break-words">{v}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
