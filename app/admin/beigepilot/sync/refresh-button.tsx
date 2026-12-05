"use client";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { refreshPiloAction } from "../actions";

export function RefreshButton() {
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  return (
    <div className="space-y-3">
      <Button type="button" disabled={pending} onClick={() => start(async () => { setMsg(null); setMsg(await refreshPiloAction()); })}>{pending ? "Refreshing…" : "Refresh Pilo's content"}</Button>
      {msg && <p role={msg.ok ? "status" : "alert"} className={`rounded-xl p-3 text-sm ${msg.ok ? "bg-forest-100 text-forest-900" : "bg-red-50 text-red-800"}`}>{msg.text}</p>}
    </div>
  );
}
