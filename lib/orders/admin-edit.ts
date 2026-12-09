import { and, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { getDbFromEnv, schema } from "@/lib/db";
import { deliverOrder } from "@/lib/delivery/deliver";
import { notifyOwner } from "@/lib/forms/email";
import { releaseOrder } from "@/lib/promos/store";
import { markOrderPaid, markOrderRefunded } from "@/lib/orders/manual";

type Db = ReturnType<typeof getDbFromEnv>;
export type EditResult = { ok: true; message: string } | { ok: false; message: string };
const fail = (message: string): EditResult => ({ ok: false, message });
const good = (message: string): EditResult => ({ ok: true, message });

async function audit(db: Db, orderId: string, actor: string, action: string, detail?: string) {
  await db.insert(schema.orderAuditLog).values({ orderId, actor, action, detail: detail ?? null });
}

/** Statuses an admin may move an order to, and from where. Paying and refunding reuse the guarded manual flows. */
export const STATUS_MOVES: Record<string, readonly string[]> = {
  paid: ["pending", "partial", "late_payment", "expired"],
  refunded: ["paid", "partial", "late_payment"],
  expired: ["pending", "partial"],
};
export const STATUS_TARGETS = Object.keys(STATUS_MOVES);

export async function setOrderEmail(env: CloudflareEnv, actor: string, orderId: string, raw: string): Promise<EditResult> {
  const email = z.string().trim().toLowerCase().email().max(200).safeParse(raw);
  if (!email.success) return fail("Enter a valid email address.");
  const db = getDbFromEnv(env);
  const [o] = await db.select({ email: schema.orders.email }).from(schema.orders).where(eq(schema.orders.id, orderId));
  if (!o) return fail("Order not found.");
  if (o.email.toLowerCase() === email.data) return fail("That is already the order email.");
  await db.update(schema.orders).set({ email: email.data }).where(eq(schema.orders.id, orderId));
  await audit(db, orderId, actor, "email_changed", `${o.email} -> ${email.data}`);
  await notifyOwner(env, "Order email changed", `${actor} changed the email on order ${orderId}. Delivery emails now go to the new address.`);
  return good("Customer email updated. Use “Send delivery email again” to send the files to the new address.");
}

export async function setOrderStatus(env: CloudflareEnv, actor: string, orderId: string, target: string, reason: string): Promise<EditResult> {
  const why = reason.trim().slice(0, 500);
  if (why.length < 3) return fail("Write a short reason (at least 3 characters). It is saved in the order history.");
  const allowedFrom = STATUS_MOVES[target];
  if (!allowedFrom) return fail("That status cannot be set by hand.");
  const db = getDbFromEnv(env);
  const [o] = await db.select({ status: schema.orders.status }).from(schema.orders).where(eq(schema.orders.id, orderId));
  if (!o) return fail("Order not found.");
  if (o.status === target) return fail(`The order is already ${target.replace("_", " ")}.`);
  if (!allowedFrom.includes(o.status)) return fail(`An order that is ${o.status.replace("_", " ")} cannot be moved to ${target.replace("_", " ")}.`);
  if (target === "paid") {
    const r = await markOrderPaid(env, actor, orderId, `Set to paid in the order editor. Reason: ${why}`);
    return r === "paid" ? good("Marked paid. The delivery email is being sent.") : fail("The order could not be marked paid.");
  }
  if (target === "refunded") {
    const r = await markOrderRefunded(env, actor, orderId, `Set to refunded in the order editor. Reason: ${why}`);
    return r === "refunded" ? good("Marked refunded. This only records a refund made outside the site.") : fail("The order could not be marked refunded.");
  }
  // expired: close the open payment session and free any promo code that was reserved.
  const r = await db.update(schema.orders).set({ status: "expired" }).where(and(eq(schema.orders.id, orderId), inArray(schema.orders.status, ["pending", "partial"]))).returning({ id: schema.orders.id });
  if (!r.length) return fail("The order changed while you were editing. Reload and try again.");
  await db.update(schema.paymentAttempts).set({ status: "expired" }).where(and(eq(schema.paymentAttempts.orderId, orderId), inArray(schema.paymentAttempts.status, ["open", "partial"])));
  await releaseOrder(db, orderId);
  await audit(db, orderId, actor, "set_expired", why);
  await notifyOwner(env, "Order closed by hand", `${actor} closed order ${orderId}. Reason: ${why}`);
  return good("Order closed (expired).");
}

export async function addOrderNote(env: CloudflareEnv, actor: string, orderId: string, text: string): Promise<EditResult> {
  const t = text.trim().slice(0, 1000);
  if (!t) return fail("Write a note first.");
  const db = getDbFromEnv(env);
  const [o] = await db.select({ id: schema.orders.id }).from(schema.orders).where(eq(schema.orders.id, orderId));
  if (!o) return fail("Order not found.");
  await audit(db, orderId, actor, "note", t);
  return good("Note saved.");
}

export async function resendOrderDelivery(env: CloudflareEnv, actor: string, orderId: string): Promise<EditResult> {
  const db = getDbFromEnv(env);
  const [o] = await db.select({ status: schema.orders.status }).from(schema.orders).where(eq(schema.orders.id, orderId));
  if (!o) return fail("Order not found.");
  if (o.status !== "paid") return fail("Only paid orders can be delivered.");
  const r = await deliverOrder(env, orderId, { force: true });
  await audit(db, orderId, actor, "resend_delivery", r);
  return r === "sent" ? good("Delivery email sent.") : fail(`Delivery did not go out (${r}). Check that every list in the order has a delivery link.`);
}
