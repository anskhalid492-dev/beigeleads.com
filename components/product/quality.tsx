import Link from "@/components/shared/link";
import { AlertTriangle, CalendarCheck, Database, FileSpreadsheet, Globe2, MailCheck, RefreshCw, ShieldCheck, Table2 } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { fmtDate } from "./meta";

const link = "font-semibold underline underline-offset-4 decoration-forest-500/60 hover:decoration-forest-900";

export function ProductQuality({ product }: { product: Product }) {
  const contactFields = product.fields.filter((f) => ["Email", "Phone", "Website"].includes(f));
  const updated = fmtDate(product.lastVerified);
  const checks = [
    { icon: MailCheck, title: "SMTP-checked emails", text: "Email addresses are checked by our team with SMTP checks." },
    { icon: RefreshCw, title: "Refreshed every 90 days", text: "BeigeLeads re-checks its databases on a 90-day cycle." },
    { icon: CalendarCheck, title: updated ?? "Date not set yet", text: updated ? "Last updated" : "Shown here once the list has an update date." },
  ];
  const facts: { icon: typeof Database; k: string; v: React.ReactNode }[] = [
    { icon: Table2, k: "Contact fields", v: contactFields.length ? contactFields.join(", ") : product.fields.length ? "None" : "Request the free sample to see the exact fields." },
    { icon: Database, k: "Completeness", v: "Not every business publishes every detail, so some cells can be empty." },
    { icon: Globe2, k: "Data sourcing", v: <>Public listings, websites, registries, directories, licensed data, surveys and our own research. <Link href="/data-sources" className={`${link} text-forest-900`}>See every source type</Link>.</> },
    { icon: FileSpreadsheet, k: "File format", v: product.fileFormats?.trim() || "CSV, Excel or TXT" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <h2 className="display max-w-3xl text-5xl text-forest-900 sm:text-6xl">Data quality and verification</h2>
      <p className="mt-4 max-w-2xl text-lg">How the {product.name} is checked, what you get, and where the limits are, stated plainly.</p>

      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {checks.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-start gap-4 rounded-3xl bg-forest-900 p-6 text-sand-50">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-sand-50/10"><Icon className="size-5 text-forest-100" aria-hidden /></span>
            <div>
              <p className="text-xl font-bold leading-snug">{title}</p>
              <p className="mt-1 text-sm text-sand-200">{text}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <dl className="divide-y divide-sand-300 self-start rounded-3xl border border-sand-300 bg-sand-50">
          {facts.map(({ icon: Icon, k, v }) => (
            <div key={k} className="grid gap-1 p-6 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <dt className="flex items-center gap-2 font-bold text-forest-900"><Icon className="size-4 shrink-0 text-forest-500" aria-hidden /> {k}</dt>
              <dd className="text-[0.95rem] leading-relaxed">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col gap-4">
          <div className="rounded-3xl border border-forest-100 bg-forest-100 p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold text-forest-900"><ShieldCheck className="size-5 text-forest-500" aria-hidden /> If emails bounce</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed">Above a 5% bounce rate, we replace the bounced emails until the list is back to 95%. Details in the <Link href="/legal/refund-replacement" className={`${link} text-forest-900`}>Refund &amp; Returns policy</Link>.</p>
          </div>
          <div className="flex-1 rounded-3xl bg-sand-200/70 p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold text-forest-900"><AlertTriangle className="size-5 text-forest-500" aria-hidden /> Limits you should know about</h3>
            <ul className="mt-3 space-y-2.5 text-[0.95rem] leading-relaxed">
              <li>No verification is perfect. Some mail servers accept every address, so a small share can still bounce.</li>
              <li>Businesses change, so data can go stale between 90-day re-checks.</li>
              <li>You are responsible for how you use it. Follow the <Link href="/legal/lawful-use" className={`${link} text-forest-900`}>lawful use policy</Link> and the laws that apply to you.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
