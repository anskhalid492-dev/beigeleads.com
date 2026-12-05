"use client";
import { useState } from "react";
import { uploadFixApplyAction, uploadFixFinishAction, uploadFixIdsAction, uploadFixPreviewAction } from "./actions";

type Row = Awaited<ReturnType<typeof uploadFixPreviewAction>>["rows"][number];

export function UploadFixRunner() {
  const [rows, setRows] = useState<Row[]>([]); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false); const [confirm, setConfirm] = useState(false);

  async function preview() {
    setBusy(true); setMsg("");
    const ids = await uploadFixIdsAction();
    if (!ids.ok) { setMsg(ids.message ?? "Failed."); setBusy(false); return; }
    const r = await uploadFixPreviewAction(ids.ids.slice(0, 20));
    setRows(r.rows);
    setMsg(`${ids.ids.length} of ${ids.total} products still have the old upload wording. First ${r.rows.length} shown; nothing is saved.`);
    setBusy(false);
  }
  async function apply() {
    setBusy(true); setConfirm(false);
    try {
      const ids = await uploadFixIdsAction();
      if (!ids.ok) { setMsg(ids.message ?? "Failed."); setBusy(false); return; }
      let changed = 0, kept = 0; const failed: string[] = []; const STEP = 5;
      for (let i = 0; i < ids.ids.length; i += STEP) {
        setMsg(`Working: ${Math.min(i + STEP, ids.ids.length)} of ${ids.ids.length}...`);
        let r: Awaited<ReturnType<typeof uploadFixApplyAction>> | null = null;
        for (let a = 0; a < 3 && !r; a++) { try { r = await uploadFixApplyAction(ids.ids.slice(i, i + STEP)); } catch { await new Promise((res) => setTimeout(res, 1500 * (a + 1))); } }
        if (!r || !r.ok) { setMsg(`Stopped at ${i} of ${ids.ids.length}. ${r?.message ?? "The connection kept dropping."} Press Apply again: finished products are skipped.`); setBusy(false); return; }
        changed += r.changed; kept += r.slugKept; failed.push(...r.failed);
      }
      await uploadFixFinishAction(`${changed} changed, ${kept} slugs kept, ${failed.length} failed`);
      setMsg(`Done: ${changed} products updated. ${kept ? `${kept} kept their old slug (no free name). ` : ""}${failed.length ? `Failed: ${failed.slice(0, 5).join(" | ")}` : ""} Live within about a minute.`);
    } catch (e) { setMsg(`Stopped: ${e instanceof Error ? e.message : "unknown error"}`); }
    setBusy(false);
  }
  return (
    <div className="mt-8 max-w-4xl space-y-4 text-sm">
      <div className="rounded-2xl border border-sand-200 bg-white p-5 space-y-3">
        <h2 className="text-base font-semibold">Fix uploaded products (Excel upload)</h2>
        <p>For products with the old wording, or fixed earlier with the wrong country: name becomes “10,000 {"{country}"} {"{subject}"} Email Database 2027 Updated List” (the word USA only for United States products), the slug follows the country (old links redirect), Records is set to 10,000, each gets its own meta description and SEO title, and three packages: Starter 2,500 / $39, Professional 5,000 / $59 (recommended), Complete 10,000 / $99. Selected data fields are not changed. Existing delivery links stay on the packages with the same name.</p>
        <p className="text-xs text-forest-500">“10,000” in the name is an owner-declared figure: only keep it if each list can supply that many records.</p>
        <div className="flex flex-wrap gap-2">
          <button disabled={busy} onClick={preview} className="rounded-full border border-forest-700 px-4 py-2 font-semibold">Preview</button>
          {!confirm ? <button disabled={busy} onClick={() => setConfirm(true)} className="rounded-full bg-purple-600 px-4 py-2 font-semibold text-white">Apply</button>
            : <button disabled={busy} onClick={apply} className="rounded-full bg-forest-900 px-4 py-2 font-semibold text-white">Yes, fix all matching products</button>}
        </div>
      </div>
      {msg && <p role="status" className="rounded-xl bg-sand-100 p-3">{msg}</p>}
      {rows.length > 0 && <div className="overflow-x-auto rounded-2xl border border-sand-200 bg-white"><table className="w-full text-left text-xs"><thead><tr><th className="p-2">Old name</th><th>New name</th><th>Old slug</th><th>New slug</th><th>Meta description</th></tr></thead><tbody>{rows.map((r) => <tr key={r.id} className="border-t border-sand-200"><td className="p-2">{r.oldName}</td><td>{r.name}</td><td className="font-mono">{r.slug}</td><td className="font-mono">{r.newSlug}</td><td>{r.metaDescription}</td></tr>)}</tbody></table></div>}
    </div>
  );
}
