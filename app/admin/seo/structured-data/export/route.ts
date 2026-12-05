import { requireAdmin } from "@/lib/admin/require-admin";
import { hydrateCatalog } from "@/lib/catalog-db";
import { getProducts } from "@/lib/catalog";
import { reportFor } from "@/lib/schema/validate";

export const dynamic = "force-dynamic";
const q = (s: string) => `"${s.replace(/"/g, '""')}"`;
const safe = (s: string) => (/^[=+\-@\t\r]/.test(s) ? `'${s}` : s);

/** Admin-only CSV of every product's schema validation (one row per issue; one row for a clean product). */
export async function GET() {
  try { await requireAdmin(); } catch { return new Response("Not found", { status: 404 }); }
  await hydrateCatalog();
  const rows = ["slug,name,status,offers_published,severity,code,message"];
  for (const p of getProducts()) {
    const r = reportFor(p);
    const list = r.issues.length ? r.issues : [{ severity: "ok", code: "ok", message: "No issues" }];
    for (const i of list) rows.push([r.slug, r.name, r.status, String(r.priced), i.severity, i.code, i.message].map((x) => q(safe(x))).join(","));
  }
  return new Response(rows.join("\n"), { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="product-schema-report.csv"`, "cache-control": "no-store", "x-content-type-options": "nosniff" } });
}
