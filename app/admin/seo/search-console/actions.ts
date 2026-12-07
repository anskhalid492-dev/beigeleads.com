"use server";
import { revalidatePath } from "next/cache";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { requireAdmin } from "@/lib/admin/require-admin";
import { GscError, clearGscToken, getGscToken, saveGscToken } from "@/lib/seo/gsc";
import { SITE_URL } from "@/lib/site";

type R = { ok: true; message: string } | { ok: false; error: string };

export async function saveGscAction(raw: string): Promise<R> {
  try {
    const admin = await requireAdmin();
    await saveGscToken(getCloudflareContext().env, admin.email, raw);
    revalidatePath("/admin/seo/search-console");
    return { ok: true, message: "Saved. The tag is added to the homepage within about a minute. Then press Check the live homepage." };
  } catch (e) {
    return { ok: false, error: e instanceof GscError ? e.message : "Could not save. Try again." };
  }
}

export async function removeGscAction(): Promise<R> {
  try {
    const admin = await requireAdmin();
    await clearGscToken(getCloudflareContext().env, admin.email);
    revalidatePath("/admin/seo/search-console");
    return { ok: true, message: "Saved tag removed. The built-in tag from the site code is used again." };
  } catch { return { ok: false, error: "Could not remove it. Try again." }; }
}

/** Reads the LIVE homepage and reports whether the tag is really there. */
export async function checkGscAction(): Promise<R> {
  try {
    await requireAdmin();
    const saved = await getGscToken(getCloudflareContext().env);
    const res = await fetch(`${SITE_URL}/?gsc=${Date.now()}`, { redirect: "manual", headers: { "user-agent": "BeigeLeads-admin-check" }, signal: AbortSignal.timeout(8000) });
    if (res.status !== 200) return { ok: false, error: `The homepage answered with HTTP ${res.status}, so the tag could not be checked.` };
    const html = await res.text();
    const found = [...html.matchAll(/<meta\b[^>]*\bname=["']google-site-verification["'][^>]*\bcontent=["']([^"']+)["']/gi)].map((m) => m[1]);
    if (!found.length) return { ok: false, error: "No google-site-verification tag was found on the live homepage. If you just saved, wait a minute and check again." };
    if (saved && !found.includes(saved)) return { ok: false, error: "The homepage shows a different token than the one you saved. Wait a minute and check again." };
    return { ok: true, message: "The tag is on the live homepage. Now press Verify in Google Search Console." };
  } catch { return { ok: false, error: "Could not reach the live homepage from here. Open view-source of the homepage and search for google-site-verification." }; }
}
