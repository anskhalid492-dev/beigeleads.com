import { desc, eq, inArray, ne, and } from "drizzle-orm";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Badge, PageHeader, Panel, fmtDate, usd } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/require-admin";
import { getDb, schema } from "@/lib/db";
import { explorerTxUrl } from "@/lib/payments/explorer";
import { STATUS_MOVES, STATUS_TARGETS } from "@/lib/orders/admin-edit";
import { addNoteAction, resendDeliveryAction, updateEmailAction, updateStatusAction } from "../edit-actions";

export const dynamic = "force-dynamic";
const tone = { paid: "good", pending: "info", partial: "warn", late_payment: "warn", expired: "mute", refunded: "mute" } as const;
const field = "w-full rounded-xl border border-sand-300 bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-purple-600";
const btn = "h-10 rounded-full bg-forest-900 px-5 text-sm font-semibold text-sand-50";
const ghost = "h-10 rounded-full border border-sand-300 bg-white px-5 text-sm font-semibold text-forest-900";
const Row = ({ k, v }: { k: string; v: React.ReactNode }) => <div className="flex justify-between gap-6 py-2 text-sm"><dt className="text-forest-700">{k}</dt><dd className="text-right font-semibold text-forest-900 break-all">{v}</dd></div>;

export default async function OrderDetail({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ done?: string; err?: string }> }) {
  try { await requireAdmin(); } catch (e) {
    const m = e instanceof Error ? e.message : "";
    redirect(`/admin/login?reason=${["no-cookie", "bad-session", "email-mismatch"].includes(m) ? m : "forbidden"}`);
  }
  const { id } = await params; const sp = await searchParams;
  const db = getDb();
  const [o] = await db.select({ id: schema.orders.id, email: schema.orders.email, status: schema.orders.status, total: schema.orders.totalUsdCents, createdAt: schema.orders.createdAt, paidAt: schema.orders.paidAt }).from(schema.orders).where(eq(schema.orders.id, id));
  if (!o) notFound();
  let disc: { code: string | null; cents: number | null; subtotal: number | null } = { code: null, cents: null, subtotal: null };
  try { const [d] = await db.select({ code: schema.orders.discountCode, cents: schema.orders.discountCents, subtotal: schema.orders.subtotalCents }).from(schema.orders).where(eq(schema.orders.id, id)); if (d) disc = d; } catch { /* migration not applied */ }
  const [items, attempts, delivery, claims, log, others] = await Promise.all([
    db.select().from(schema.orderItems).where(eq(schema.orderItems.orderId, id)).orderBy(schema.orderItems.id),
    db.select().from(schema.paymentAttempts).where(eq(schema.paymentAttempts.orderId, id)).orderBy(desc(schema.paymentAttempts.id)),
    db.select().from(schema.deliveries).where(eq(schema.deliveries.orderId, id)),
    db.select().from(schema.paymentClaims).where(eq(schema.paymentClaims.orderId, id)).orderBy(desc(schema.paymentClaims.id)),
    db.select().from(schema.orderAuditLog).where(eq(schema.orderAuditLog.orderId, id)).orderBy(desc(schema.orderAuditLog.id)),
    db.select({ id: schema.orders.id, status: schema.orders.status, cents: schema.orders.totalUsdCents, createdAt: schema.orders.createdAt }).from(schema.orders).where(and(eq(schema.orders.email, o.email), ne(schema.orders.id, id))).orderBy(desc(schema.orders.createdAt)).limit(10),
  ]);
  const events = attempts.length ? await db.select().from(schema.paymentEvents).where(inArray(schema.paymentEvents.attemptId, attempts.map((a) => a.id))).orderBy(desc(schema.paymentEvents.id)) : [];
  const moves = STATUS_TARGETS.filter((t) => STATUS_MOVES[t].includes(o.status));
  const d0 = delivery[0];
  const notes = log.filter((l) => l.action === "note");

  return (
    <>
      <PageHeader title={`Order ${o.id.slice(0, 8)}`} text="Customer details, payment, delivery and history. Every change is saved in the history below and emailed to the owner." actions={<Link href="/admin/orders" className={`${ghost} inline-flex items-center`}>Back to orders</Link>} />
      {sp.done && <p role="status" className="mb-4 rounded-xl bg-forest-100 px-4 py-3 text-sm font-semibold text-forest-900">{sp.done}</p>}
      {sp.err && <p role="alert" className="mb-4 rounded-xl border border-sand-300 bg-sand-100 px-4 py-3 text-sm font-semibold text-forest-900">{sp.err}</p>}
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Order">
          <dl className="divide-y divide-sand-200 px-5 pb-3">
            <Row k="Order ID" v={<span className="font-mono text-xs">{o.id}</span>} />
            <Row k="Payment status" v={<Badge tone={tone[o.status]}>{o.status.replace("_", " ")}</Badge>} />
            <Row k="Delivery" v={d0 ? <Badge tone={d0.status === "sent" ? "good" : d0.status === "failed" ? "bad" : "info"}>{d0.status}</Badge> : "Not sent"} />
            <Row k="Created" v={fmtDate(o.createdAt)} />
            <Row k="Paid" v={fmtDate(o.paidAt)} />
            {disc.subtotal ? <Row k="List price" v={usd(disc.subtotal)} /> : null}
            {disc.cents ? <Row k={`Discount${disc.code ? ` (${disc.code})` : ""}`} v={`−${usd(disc.cents)}`} /> : null}
            <Row k="Total" v={usd(o.total)} />
          </dl>
        </Panel>
        <Panel title="Customer">
          <div className="space-y-4 px-5 pb-5">
            <form action={updateEmailAction} className="space-y-2">
              <input type="hidden" name="orderId" value={o.id} />
              <label className="block text-xs font-semibold text-forest-900">Email (delivery goes here)
                <input name="email" type="email" required defaultValue={o.email} className={`${field} mt-1 font-normal`} />
              </label>
              <div className="flex flex-wrap gap-2"><button className={btn}>Save email</button><a href={`mailto:${o.email}`} className={`${ghost} inline-flex items-center`}>Write to customer</a></div>
            </form>
            <p className="text-xs text-forest-700">Checkout only collects an email address, so that is all we hold about a customer. No name, address or IP is stored on the order.</p>
            <div>
              <h3 className="text-sm font-bold text-forest-900">Other orders from this email</h3>
              {others.length ? <ul className="mt-1 divide-y divide-sand-200 text-sm">{others.map((x) => <li key={x.id} className="flex items-center justify-between py-1.5"><Link className="font-mono text-xs underline underline-offset-4" href={`/admin/orders/${x.id}`}>{x.id.slice(0, 8)}</Link><span>{usd(x.cents)}</span><Badge tone={tone[x.status]}>{x.status.replace("_", " ")}</Badge><span className="text-xs">{fmtDate(x.createdAt).slice(0, 10)}</span></li>)}</ul> : <p className="mt-1 text-sm text-forest-700">None.</p>}
            </div>
          </div>
        </Panel>
      </div>

      <Panel title="Lists in this order" className="mt-6">
        <div className="overflow-x-auto"><table className="w-full min-w-[32rem] text-left text-sm">
          <thead className="bg-sand-100 text-xs font-bold text-forest-900"><tr><th className="px-4 py-3">Product</th><th className="px-4 py-3">Package</th><th className="px-4 py-3">Records</th><th className="px-4 py-3 text-right">Price</th></tr></thead>
          <tbody className="divide-y divide-sand-200">{items.map((i) => <tr key={i.id}><td className="px-4 py-3">{i.productSlug}</td><td className="px-4 py-3">{i.packageName}</td><td className="px-4 py-3">{i.records ? i.records.toLocaleString("en-US") : "—"}</td><td className="px-4 py-3 text-right font-semibold">{usd(i.priceUsdCents)}</td></tr>)}</tbody>
        </table></div>
      </Panel>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Change order status">
          <form action={updateStatusAction} className="space-y-3 px-5 pb-5">
            <input type="hidden" name="orderId" value={o.id} />
            {moves.length ? (<>
              <label className="block text-xs font-semibold text-forest-900">Set status to
                <select name="status" required className={`${field} mt-1 font-normal`}>{moves.map((m) => <option key={m} value={m}>{m.replace("_", " ")}</option>)}</select>
              </label>
              <label className="block text-xs font-semibold text-forest-900">Reason (saved in the history)
                <input name="reason" required minLength={3} maxLength={500} className={`${field} mt-1 font-normal`} placeholder="e.g. Checked the transaction on the explorer" />
              </label>
              <label className="flex items-start gap-2 text-sm"><input type="checkbox" name="confirm" value="yes" className="mt-1" /><span>I understand. “Paid” sends the delivery email; “Refunded” only records a refund made outside the site.</span></label>
              <button className={btn}>Change status</button>
            </>) : <p className="text-sm text-forest-700">An order that is {o.status.replace("_", " ")} has no further status changes.</p>}
          </form>
        </Panel>
        <Panel title="Delivery">
          <div className="space-y-3 px-5 pb-5 text-sm">
            {d0 ? <dl className="divide-y divide-sand-200"><Row k="Status" v={d0.status} /><Row k="Attempts" v={d0.attempts} /><Row k="Sent" v={fmtDate(d0.sentAt)} /></dl> : <p className="text-forest-700">No delivery email has been sent for this order yet.</p>}
            {o.status === "paid" ? <form action={resendDeliveryAction}><input type="hidden" name="orderId" value={o.id} /><button className={ghost}>Send delivery email again</button></form> : <p className="text-xs text-forest-700">Only paid orders can be delivered.</p>}
          </div>
        </Panel>
      </div>

      <Panel title="Payment" className="mt-6">
        <div className="space-y-4 px-5 pb-5 text-sm">
          {attempts.length === 0 ? <p className="text-forest-700">No payment session was opened.</p> : attempts.map((a) => (
            <div key={a.id} className="rounded-xl border border-sand-200 p-4">
              <dl className="divide-y divide-sand-200">
                <Row k="Coin / network" v={`${a.coin} · ${a.network}`} /><Row k="Amount asked" v={a.expectedAmount} /><Row k="Address" v={<span className="font-mono text-xs">{a.address}</span>} />
                <Row k="Status" v={a.status} /><Row k="Quote expires" v={fmtDate(a.expiresAt)} />{a.overpaidAmount ? <Row k="Overpaid by" v={a.overpaidAmount} /> : null}
              </dl>
              {events.filter((e) => e.attemptId === a.id).map((e) => { const url = explorerTxUrl(a.coin, a.network, e.txHash); return <p key={e.id} className="mt-2 text-xs">Transfer {e.amount} · {e.confirmations} confirmations · {fmtDate(e.seenAt)} · {url ? <a className="underline underline-offset-4" href={url} target="_blank" rel="noreferrer">{e.txHash.slice(0, 14)}…</a> : <span className="font-mono">{e.txHash.slice(0, 14)}…</span>}</p>; })}
            </div>
          ))}
          {claims.length > 0 && <div><h3 className="font-bold text-forest-900">“I already paid” claims</h3><ul className="mt-1 space-y-1">{claims.map((c) => <li key={c.id} className="text-xs">#{c.id} · {c.status} · <span className="font-mono">{c.txHash.slice(0, 18)}…</span>{c.note ? ` · ${c.note}` : ""}</li>)}</ul><p className="mt-1 text-xs text-forest-700">Decide claims under Orders → Needs a decision.</p></div>}
        </div>
      </Panel>

      <Panel title="Notes and history" className="mt-6">
        <div className="space-y-4 px-5 pb-5">
          <form action={addNoteAction} className="flex flex-wrap gap-2"><input type="hidden" name="orderId" value={o.id} /><input name="note" required maxLength={1000} placeholder="Add an internal note (never shown to the customer)" className={`${field} min-w-56 flex-1`} aria-label="Internal note" /><button className={btn}>Add note</button></form>
          {log.length === 0 ? <p className="text-sm text-forest-700">No changes yet.</p> : <ul className="divide-y divide-sand-200 text-sm">{log.map((l) => <li key={l.id} className="py-2"><span className="text-xs text-forest-700">{fmtDate(l.createdAt)} · {l.actor}</span><br /><b>{l.action === "note" ? "Note" : l.action.replace(/_/g, " ")}</b>{l.detail ? `: ${l.detail}` : ""}</li>)}</ul>}
          {notes.length === 0 ? null : <p className="text-xs text-forest-700">{notes.length} note{notes.length === 1 ? "" : "s"} saved.</p>}
        </div>
      </Panel>
    </>
  );
}
