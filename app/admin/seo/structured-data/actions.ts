"use server";
import { revalidatePath } from "next/cache";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { requireAdmin } from "@/lib/admin/require-admin";
import { clearImportedCache } from "@/lib/catalog-db";

/** Product schema is generated on every request from the catalog, so "regenerate" = drop the 60 s catalog caches and re-render. */
export async function regenerateSchemaAction(): Promise<{ ok: boolean; message: string }> {
  try {
    await requireAdmin();
    await clearImportedCache(getCloudflareContext().env);
    revalidatePath("/lists", "layout"); revalidatePath("/admin/seo/structured-data");
    return { ok: true, message: "Catalog caches cleared. Product pages rebuild their schema from the current data within about a minute." };
  } catch { return { ok: false, message: "Could not clear the caches." }; }
}
