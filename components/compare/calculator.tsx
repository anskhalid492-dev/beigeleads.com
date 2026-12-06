"use client";
import { useMemo, useState } from "react";

type Pkg = { label: string; usd: number };
const HORIZONS = [3, 6, 12, 24] as const;
const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const field = "mt-1.5 w-full rounded-xl border border-sand-300 bg-white px-3 py-2.5 text-forest-900 focus-visible:outline-2 focus-visible:outline-purple-600";

export function Calculator({ name, label, monthly, annualMonthly, packages }: { name: string; label: string; monthly: number; annualMonthly?: number; packages: Pkg[] }) {
  const [months, setMonths] = useState<number>(12);
  const [price, setPrice] = useState(monthly);
  const [annual, setAnnual] = useState(false);
  const [pkg, setPkg] = useState(0);
  const [manual, setManual] = useState(packages[0]?.usd ?? 99);
  const [count, setCount] = useState(1);
  const [every, setEvery] = useState(0);

  const r = useMemo(() => {
    const per = annual && annualMonthly ? annualMonthly : price;
    const subTotal = annual && annualMonthly ? annualMonthly * 12 * Math.ceil(months / 12) : price * months;
    const unit = packages.length ? packages[pkg]?.usd ?? 0 : manual;
    const buys = every <= 0 ? 1 : Math.floor((months - 1) / every) + 1;
    const usTotal = unit * Math.max(1, count) * buys;
    return { per, subTotal, unit, buys, usTotal };
  }, [months, price, annual, annualMonthly, pkg, manual, count, every, packages]);

  const diff = r.subTotal - r.usTotal;
  return (
    <div className="rounded-3xl border border-sand-200 bg-white p-5 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Time period">
        {HORIZONS.map((h) => (
          <button key={h} type="button" onClick={() => setMonths(h)} aria-pressed={months === h} className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${months === h ? "border-forest-900 bg-forest-900 text-sand-50" : "border-sand-300 bg-sand-50 text-forest-900 hover:bg-sand-100"}`}>{h} months</button>
        ))}
      </div>
      <div className="mt-6 grid items-stretch gap-4 md:grid-cols-2">
        <div className="flex flex-col rounded-3xl border border-sand-200 bg-sand-50 p-6">
          <h3 className="text-lg font-bold text-forest-900">{name}: {label}</h3>
          <label className="mt-3 block text-sm font-semibold text-forest-900">Subscription price per month ($)
            <input type="number" min={0} step={1} value={price} onChange={(e) => setPrice(Math.max(0, Number(e.target.value) || 0))} disabled={annual && !!annualMonthly} className={field} />
          </label>
          {annualMonthly ? (
            <label className="mt-3 flex items-center gap-2 text-sm"><input type="checkbox" checked={annual} onChange={(e) => setAnnual(e.target.checked)} /> Billed annually (${annualMonthly} a month, paid for 12 months up front)</label>
          ) : null}
          <div className="mt-auto border-t border-sand-200 pt-4"><p className="text-4xl font-extrabold text-forest-900" aria-live="polite">{money(r.subTotal)}</p>
          <p className="text-sm">over {months} months ({money(r.per)} a month)</p></div>
        </div>
        <div className="flex flex-col rounded-3xl bg-forest-900 p-6 text-sand-100">
          <h3 className="text-lg font-bold text-sand-50">BeigeLeads: one-time lists</h3>
          {packages.length ? (
            <label className="mt-3 block text-sm font-semibold text-sand-50">Package
              <select value={pkg} onChange={(e) => setPkg(Number(e.target.value))} className={`${field} text-forest-900`}>
                {packages.map((p, i) => <option key={p.label} value={i}>{p.label} ({money(p.usd)})</option>)}
              </select>
            </label>
          ) : (
            <label className="mt-3 block text-sm font-semibold text-sand-50">Price of one list ($)
              <input type="number" min={0} value={manual} onChange={(e) => setManual(Math.max(0, Number(e.target.value) || 0))} className={`${field} text-forest-900`} />
            </label>
          )}
          <div className="mt-3 grid grid-cols-2 gap-3">
            <label className="block text-sm font-semibold text-sand-50">Lists per purchase
              <input type="number" min={1} max={20} value={count} onChange={(e) => setCount(Math.min(20, Math.max(1, Number(e.target.value) || 1)))} className={`${field} text-forest-900`} />
            </label>
            <label className="block text-sm font-semibold text-sand-50">Buy again every
              <select value={every} onChange={(e) => setEvery(Number(e.target.value))} className={`${field} text-forest-900`}>
                <option value={0}>Never (once)</option><option value={1}>1 month</option><option value={3}>3 months</option><option value={6}>6 months</option><option value={12}>12 months</option>
              </select>
            </label>
          </div>
          <div className="mt-auto border-t border-sand-50/15 pt-4"><p className="text-4xl font-extrabold text-sand-50" aria-live="polite">{money(r.usTotal)}</p>
          <p className="text-sm">over {months} months ({r.buys} purchase{r.buys > 1 ? "s" : ""} of {Math.max(1, count)} list{count > 1 ? "s" : ""})</p></div>
        </div>
      </div>
      <p className="mt-4 rounded-2xl bg-purple-100 px-5 py-4 text-center text-base font-bold text-forest-900" aria-live="polite">
        {diff === 0 ? "In this scenario both cost the same." : diff > 0 ? `In this scenario the subscription costs ${money(diff)} more.` : `In this scenario the subscription costs ${money(-diff)} less.`}
      </p>
      <ul className="mt-4 grid list-disc gap-x-8 gap-y-1 pl-5 text-sm md:grid-cols-2">
        <li>This compares money only. It does not compare how many contacts you get, or how well they fit.</li>
        <li>Subscription total = price × months. Annual billing is charged for 12 months at a time.</li>
        <li>Extra credits, taxes and plan changes are not included. Change the numbers to match your case.</li>
        <li>The first BeigeLeads purchase is in month 1; repeats follow the interval you pick.</li>
      </ul>
    </div>
  );
}
