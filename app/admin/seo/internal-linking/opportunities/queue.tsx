"use client";
import { useState, useTransition } from "react";
import { Badge, Empty, Panel } from "@/components/admin/ui";
import { Button } from "@/components/ui/button";
import type { Suggestion } from "@/lib/seo/links/store";
import { decideAction, scanAction, setAutoAction } from "./actions";

const FILTERS = ["suggested", "approved", "rejected", "rolled_back"] as const;
export function Queue({ items, auto }: { items: Suggestion[]; auto: boolean }) {
  const [view, setView] = useState<(typeof FILTERS)[number]>("suggested");
  const [msg, setMsg] = useState("");
  const [edit, setEdit] = useState<Record<number, string>>({});
  const [pending, start] = useTransition();
  const shown = items.filter((i) => i.status === view);
  const run = (f: () => Promise<{ message: string }>) => start(async () => { const r = await f(); setMsg(r.message); if (typeof window !== "undefined") setTimeout(() => window.location.reload(), 700); });
  return (
    <div className="space-y-4">
      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-3 p-5">
          <p className="text-sm" role="status">{msg || "Scan reads every published article and proposes up to 5 links each."}</p>
          <Button disabled={pending} onClick={() => run(scanAction)}>{pending ? "Working…" : "Scan for opportunities"}</Button>
        </div>
      </Panel>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" defaultChecked={auto} onChange={(e) => run(() => setAutoAction(e.target.checked))} /> Scan new articles for link suggestions when they are published (suggestions only; nothing goes live without approval)</label>
      <div className="flex flex-wrap gap-2" role="tablist">
        {FILTERS.map((f) => <button key={f} role="tab" aria-selected={view === f} onClick={() => setView(f)} className={`rounded-full border px-4 py-1.5 text-sm ${view === f ? "border-forest-900 bg-forest-900 text-sand-50" : "border-sand-200 bg-white"}`}>{f.replace("_", " ")} ({items.filter((i) => i.status === f).length})</button>)}
      </div>
      {shown.length === 0 ? <Empty title="Nothing here" text="No suggestions with this status." /> : (
        <ul className="space-y-3">
          {shown.map((s) => (
            <li key={s.id} className="rounded-2xl border border-sand-200 bg-white p-4 text-sm">
              <p><span className="font-mono text-xs font-bold">{s.sourcePath}</span> → <span className="font-mono text-xs font-bold">{s.targetPath}</span> <Badge tone="info">score {s.score}</Badge></p>
              <p className="mt-2 text-forest-700">{s.context}</p>
              <p className="mt-1 text-xs">Why: {s.reasons.join(" · ")}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <input aria-label="Anchor text" className="rounded-lg border border-sand-200 px-3 py-1.5" value={edit[s.id] ?? s.anchor} onChange={(e) => setEdit({ ...edit, [s.id]: e.target.value })} />
                {s.status !== "approved" && <Button disabled={pending} onClick={() => run(() => decideAction(s.id, "approved", edit[s.id]))}>Approve</Button>}
                {s.status === "suggested" && <Button variant="secondary" disabled={pending} onClick={() => run(() => decideAction(s.id, "rejected"))}>Reject</Button>}
                {s.status === "approved" && <Button variant="secondary" disabled={pending} onClick={() => run(() => decideAction(s.id, "rolled_back"))}>Roll back</Button>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
