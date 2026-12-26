import Link from "@/components/shared/link";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/catalog";
import { fmtNum } from "./meta";

const MASKED = new Set(["Last Name", "Email", "Person LinkedIn URL", "Company Phone", "Company Address"]);

/** All data points of a record in one table that scrolls both ways (header and first columns stay in view). Contact details are masked. */
export function WideSample({ product, columns, rows }: { product: Product; columns: readonly string[]; rows: readonly (readonly string[])[] }) {
  return (
    <section id="sample" className="scroll-mt-20 bg-sand-100 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="display max-w-3xl text-5xl text-forest-900 sm:text-6xl">{product.name} sample: every data point</h2>
            <p className="mt-4 max-w-2xl text-lg">Scroll the table to see all {columns.length} data points of a record. Contact details are masked.</p>
          </div>
          <Button asChild size="lg"><Link href={`/sample?product=${product.slug}`}>Request your free sample</Link></Button>
        </div>
        <div className="mt-10 overflow-hidden rounded-2xl border border-sand-300 bg-white shadow-[0_24px_60px_-30px_rgba(15,42,29,0.45)]">
          <div className="max-h-[32rem] overflow-auto" tabIndex={0} role="region" aria-label={`${product.name} sample table, scrollable`}>
            <table className="w-max min-w-full text-left text-sm">
              <thead className="sticky top-0 z-20 bg-forest-900 text-sand-100">
                <tr>
                  {columns.map((c, i) => (
                    <th key={c} scope="col" className={`whitespace-nowrap px-4 py-3 font-semibold ${i === 0 ? "sticky left-0 z-30 bg-forest-900" : ""}`}>
                      {MASKED.has(c) && <Lock className="mr-1.5 inline size-3 text-forest-300" aria-hidden />}{c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, ri) => (
                  <tr key={ri} className={`border-t border-sand-200 hover:bg-forest-100/60 ${ri % 2 ? "bg-sand-50" : "bg-white"}`}>
                    {r.map((v, i) => (
                      <td key={i} className={`max-w-[22rem] truncate px-4 py-3 ${i === 0 ? "sticky left-0 z-10 bg-inherit font-semibold text-forest-900" : ""} ${MASKED.has(columns[i]) ? "font-mono text-xs" : ""}`} title={v}>{v || "—"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sand-200 bg-forest-900 px-5 py-4 text-sm text-sand-100">
            <span className="flex items-center gap-2"><Lock className="size-4" aria-hidden /> Real rows with emails, phone numbers, last names and personal LinkedIn links masked. The full file has every row, unmasked.</span>
            <span>{rows.length} of {fmtNum(product.recordCount) ?? "all"} records shown</span>
          </div>
        </div>
      </div>
    </section>
  );
}
