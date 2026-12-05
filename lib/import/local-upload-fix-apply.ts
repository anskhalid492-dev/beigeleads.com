// Applies the upload fix (section 177): name, slug (old one redirects), SEO title, meta description and three packages. Fields stay as they are.
import { eq } from "drizzle-orm";
import { schema } from "@/lib/db";
type Db = ReturnType<typeof import("@/lib/db").getDbFromEnv>;
import { getProductRow, rowFields, setProductSlug, uniqueSlug, updateProduct } from "@/lib/import/store";
import { LOCAL_SLUG } from "@/lib/import/local-business";
import { fixUpload, needsUploadFix, UPLOAD_PACKAGES } from "@/lib/import/local-upload-fix";

const fieldsCustomOf = (s: string | null) => { try { return !!(JSON.parse(s || "{}") as { fieldsCustom?: boolean }).fieldsCustom; } catch { return false; } };

export async function uploadFixIds(db: Db): Promise<{ total: number; todo: number[] }> {
  const rows = await db.select({ id: schema.catalogProducts.id, name: schema.catalogProducts.name, slug: schema.catalogProducts.slug }).from(schema.catalogProducts).where(eq(schema.catalogProducts.categorySlug, LOCAL_SLUG));
  return { total: rows.length, todo: rows.filter((r) => needsUploadFix(r)).map((r) => r.id) };
}

async function takenMetas(db: Db) {
  return new Set((await db.select({ m: schema.catalogProducts.metaDescription }).from(schema.catalogProducts).where(eq(schema.catalogProducts.categorySlug, LOCAL_SLUG))).map((r) => (r.m ?? "").toLowerCase()).filter(Boolean));
}

export type UploadPreview = { id: number; slug: string; newSlug: string; oldName: string; name: string; seoTitle: string; metaDescription: string };
export async function previewUploadFix(db: Db, ids: number[]): Promise<UploadPreview[]> {
  const taken = await takenMetas(db); const out: UploadPreview[] = [];
  for (const id of ids) {
    const row = await getProductRow(db, id); if (!row || row.categorySlug !== LOCAL_SLUG) continue;
    if (row.metaDescription) taken.delete(row.metaDescription.toLowerCase());
    const f = fixUpload(row, taken); if (f.skip) continue;
    taken.add(f.metaDescription.toLowerCase());
    out.push({ id, slug: row.slug, newSlug: f.slugBase, oldName: row.name, name: f.name, seoTitle: f.seoTitle, metaDescription: f.metaDescription });
  }
  return out;
}

export async function applyUploadFix(db: Db, ids: number[]): Promise<{ changed: number; skipped: number; slugKept: number; failed: string[] }> {
  const taken = await takenMetas(db);
  let changed = 0, skipped = 0, slugKept = 0; const failed: string[] = [];
  for (const id of ids) {
    const row = await getProductRow(db, id);
    if (!row || row.categorySlug !== LOCAL_SLUG) { skipped++; continue; }
    if (row.metaDescription) taken.delete(row.metaDescription.toLowerCase());
    const f = fixUpload(row, taken);
    if (f.skip) { skipped++; continue; }
    if (row.name === f.name && row.seoTitle === f.seoTitle && row.metaDescription === f.metaDescription && (row.slug === f.slugBase || row.slug.startsWith(`${f.slugBase}-`))) { taken.add(f.metaDescription.toLowerCase()); skipped++; continue; }
    const r = await updateProduct(db, id, {
      name: f.name, title: f.name, description: row.description ?? "", seoTitle: f.seoTitle, metaDescription: f.metaDescription,
      recordCount: 10000, dataFields: rowFields(row), fieldsCustom: fieldsCustomOf(row.sourceJson), fileFormats: row.fileFormats ?? "", coverage: row.coverage ?? "", lastUpdated: row.lastUpdated ?? "",
      placeholder: !!row.placeholder, forSale: !!row.forSale,
      packages: UPLOAD_PACKAGES.map((k) => ({ ...k })),
    });
    if (!r.ok) { failed.push(`${row.slug}: ${r.message}`); continue; }
    taken.add(f.metaDescription.toLowerCase()); changed++;
    let ok = false;
    for (const cand of [f.slugBase, await uniqueSlug(db, f.slugBase, row.slug)]) { if ((await setProductSlug(db, id, cand)).ok) { ok = true; break; } }
    if (!ok) slugKept++;
  }
  return { changed, skipped, slugKept, failed };
}
