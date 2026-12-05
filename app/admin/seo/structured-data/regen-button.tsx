"use client";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { regenerateSchemaAction } from "./actions";

export function RegenButton() {
  const [msg, setMsg] = useState(""); const [pending, start] = useTransition();
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button disabled={pending} onClick={() => start(async () => { const r = await regenerateSchemaAction(); setMsg(r.message); })}>{pending ? "Working…" : "Regenerate all product schema"}</Button>
      {msg && <span role="status" className="text-sm">{msg}</span>}
    </div>
  );
}
