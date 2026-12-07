"use client";
import { useState, useTransition } from "react";
import { useToast } from "@/components/admin/toast";
import { Button } from "@/components/ui/button";
import { checkGscAction, removeGscAction, saveGscAction } from "./actions";

export function TokenForm({ saved, builtIn }: { saved: string; builtIn: string }) {
  const [v, setV] = useState(saved);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const toast = useToast();
  const run = (fn: () => Promise<{ ok: true; message: string } | { ok: false; error: string }>) => start(async () => {
    const r = await fn();
    setNote({ ok: r.ok, text: r.ok ? r.message : r.error });
    toast(r.ok, r.ok ? r.message : r.error);
  });
  return (
    <div className="space-y-4 p-5">
      <div>
        <label htmlFor="gsc" className="mb-1 block text-sm font-semibold text-forest-900">Verification meta tag</label>
        <textarea id="gsc" rows={3} value={v} onChange={(e) => setV(e.target.value)} placeholder={'<meta name="google-site-verification" content="..." />'} className="w-full rounded-xl border border-sand-300 bg-white px-3 py-2 font-mono text-xs" />
        <p className="mt-1 text-xs">Paste the whole tag Google gives you, or only the content value. It is added to the homepage head.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" disabled={pending} onClick={() => run(() => saveGscAction(v))}>{pending ? "Working…" : "Save tag"}</Button>
        <Button type="button" variant="secondary" disabled={pending} onClick={() => run(checkGscAction)}>Check the live homepage</Button>
        {saved && <Button type="button" variant="secondary" disabled={pending} onClick={() => run(removeGscAction)}>Remove saved tag</Button>}
      </div>
      {note && <p role="status" className={`rounded-xl p-3 text-sm ${note.ok ? "bg-forest-100 text-forest-900" : "bg-amber-100 text-amber-900"}`}>{note.text}</p>}
      <p className="text-xs">{saved ? "A saved tag replaces the built-in one on the homepage." : `Currently using the built-in tag from the site code (${builtIn.slice(0, 8)}…).`}</p>
    </div>
  );
}
