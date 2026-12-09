"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/require-admin";
import { addOrderNote, resendOrderDelivery, setOrderEmail, setOrderStatus, type EditResult } from "@/lib/orders/admin-edit";

const id = z.string().uuid();
function done(orderId: string, r: EditResult): never {
  revalidatePath(`/admin/orders/${orderId}`);
  revalidatePath("/admin/orders");
  redirect(`/admin/orders/${orderId}?${r.ok ? "done" : "err"}=${encodeURIComponent(r.message)}`);
}

export async function updateEmailAction(form: FormData): Promise<void> {
  const admin = await requireAdmin(); const oid = id.parse(form.get("orderId"));
  done(oid, await setOrderEmail(getCloudflareContext().env, admin.email, oid, String(form.get("email") ?? "")));
}
export async function updateStatusAction(form: FormData): Promise<void> {
  const admin = await requireAdmin(); const oid = id.parse(form.get("orderId"));
  if (form.get("confirm") !== "yes") done(oid, { ok: false, message: "Tick the box to confirm the status change." });
  done(oid, await setOrderStatus(getCloudflareContext().env, admin.email, oid, String(form.get("status") ?? ""), String(form.get("reason") ?? "")));
}
export async function addNoteAction(form: FormData): Promise<void> {
  const admin = await requireAdmin(); const oid = id.parse(form.get("orderId"));
  done(oid, await addOrderNote(getCloudflareContext().env, admin.email, oid, String(form.get("note") ?? "")));
}
export async function resendDeliveryAction(form: FormData): Promise<void> {
  const admin = await requireAdmin(); const oid = id.parse(form.get("orderId"));
  done(oid, await resendOrderDelivery(getCloudflareContext().env, admin.email, oid));
}
