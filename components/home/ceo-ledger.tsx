import Link from "@/components/shared/link";
import { Lock } from "lucide-react";
import { CEO_COLUMNS, CEO_ROWS } from "@/lib/ceo-sample";

const MASKED = new Set<string>(["Last Name", "Email", "Person LinkedIn URL", "Company Phone", "Company Address"]);

/** Real masked rows with every data point of a record. Scrolls both ways; header and first column stay in view. */
export function CeoLedger() {
  return (
    <div className="rounded-xl border-2 border-forest-900 bg-white shadow-[6px_6px_0_0_var(--color-forest-900)]">
      <div className="max-h-[34rem] overflow-auto rounded-t-[0.6rem]" tabIndex={0} role="region" aria-label="Sample table with all data points, scrollable">
        <table className="w-max min-w-full text-left text-sm">
          <thead className="sticky top-0 z-20 bg-forest-900 text-sand-100">
            <tr>
              {CEO_COLUMNS.map((c, i) => (
                <th key={c} scope="col" className={`whitespace-nowrap px-4 py-3 font-semibold ${i === 0 ? "sticky left-0 z-30 bg-forest-900" : ""}`}>
                  {MASKED.has(c) && <Lock className="mr-1.5 inline size-3 text-forest-300" aria-hidden />}{c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CEO_ROWS.map((r, ri) => (
              <tr key={ri} className={`border-t border-sand-200 hover:bg-forest-100/60 ${ri % 2 ? "bg-sand-50" : "bg-white"}`}>
                {r.map((v, i) => (
                  <td key={i} className={`max-w-[22rem] truncate px-4 py-3 ${i === 0 ? "sticky left-0 z-10 bg-inherit font-semibold text-forest-900" : ""} ${MASKED.has(CEO_COLUMNS[i]) ? "font-mono text-xs" : ""}`} title={v}>{v || "—"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-b-[0.6rem] bg-forest-900 px-4 py-3 text-sm text-sand-100">
        <span className="flex items-center gap-2"><Lock className="size-4 shrink-0" aria-hidden />Emails, phone numbers, last names and personal LinkedIn links are masked. The full file has every row, unmasked.</span>
        <Link href="/sample" className="font-semibold underline underline-offset-4 hover:text-white">Request a free sample</Link>
      </div>
    </div>
  );
}
