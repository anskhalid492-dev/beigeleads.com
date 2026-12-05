"use server";
import { revalidatePath } from "next/cache";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { requireAdmin } from "@/lib/admin/require-admin";
import { decide, scan, setAuto, writeAudit } from "@/lib/seo/links/store";

type R = { ok: boolean; message: string };
export async function scanAction(): Promise<R> {
  try {
    const admin = await requireAdmin(); const env = getCloudflareContext().env;
    const r = await scan(env);
    await writeAudit(env, admin.email, "Internal link scan", `${r.posts} articles, ${r.added} new suggestions`).catch(() => {});
    revalidatePath("/admin/seo/internal-linking/opportunities");
    return { ok: true, message: `Scanned ${r.posts} published articles: ${r.added} new suggestion${r.added === 1 ? "" : "s"}.` };
  } catch { return { ok: false, message: "The scan failed. Check that migration 0053 has been run." }; }
}
export async function decideAction(id: number, status: "approved" | "rejected" | "rolled_back" | "suggested", anchor?: string): Promise<R> {
  try {
    const admin = await requireAdmin(); const env = getCloudflareContext().env;
    if (!Number.isInteger(id)) return { ok: false, message: "Invalid suggestion." };
    const r = await decide(env, id, status, admin.email, anchor);
    if (r.ok) { await writeAudit(env, admin.email, `Internal link ${status}`, `suggestion ${id}`).catch(() => {}); revalidatePath("/admin/seo/internal-linking/opportunities"); }
    return r;
  } catch { return { ok: false, message: "Could not save the decision." }; }
}

export async function setAutoAction(on: boolean): Promise<R> {
  try {
    const admin = await requireAdmin(); const env = getCloudflareContext().env;
    await setAuto(env, !!on, admin.email);
    await writeAudit(env, admin.email, "Auto-scan on publish", on ? "on" : "off").catch(() => {});
    revalidatePath("/admin/seo/internal-linking/opportunities");
    return { ok: true, message: on ? "New articles are scanned when published." : "Scanning on publish is off." };
  } catch { return { ok: false, message: "Could not save the setting." }; }
}
