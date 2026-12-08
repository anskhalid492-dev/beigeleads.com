"use client";
// The small chat bubble Pilo shows above the launcher. Presentational: the schedule lives in use-proactive.ts.
import { useState } from "react";
import { Send, X } from "lucide-react";
import { Pilo, type Intensity } from "./pilo";

export function ProBubble({ name, text, cta, onCta, onClose, secondary, intensity, className = "", inline = false }: { name: string; text: string; cta: string; onCta: () => void; onClose: () => void; secondary?: string; intensity?: Intensity; className?: string; inline?: boolean }) {
  const [more, setMore] = useState(false);
  return (
    <div role="region" aria-label={`A message from ${name}`} onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); onClose(); } }}
      className={`bp-bubble-in ${inline ? "relative" : "fixed z-40"} w-[min(21rem,calc(100vw-1.5rem))] ${className}`}>
      <button type="button" onClick={onClose} aria-label="Dismiss message" className="absolute -top-3 right-1 z-10 grid size-7 place-items-center rounded-full bg-forest-900 text-sand-50 shadow-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"><X className="size-3.5" aria-hidden /></button>
      <div className="overflow-hidden rounded-[1.4rem] border border-sand-200 bg-white shadow-[0_18px_44px_-14px_rgba(15,42,29,.45)]">
        <div className="flex items-start gap-2.5 p-4 pb-3">
          <span className="mt-0.5 shrink-0"><Pilo crop="avatar" mood="wave" size={34} intensity={intensity} /></span>
          <div className="min-w-0 flex-1">
            <p className="text-[0.72rem] font-semibold leading-none text-forest-700"><span className="text-forest-900">{name}</span> · AI Assistant</p>
            <p className={`mt-2 rounded-2xl rounded-tl-md bg-sand-100 px-3.5 py-2.5 text-[0.9rem] leading-snug text-forest-900 ${more ? "" : "line-clamp-5 sm:line-clamp-none"}`}>{text}</p>
            {!more && text.length > 150 && <button type="button" onClick={() => setMore(true)} className="mt-1 text-xs font-semibold text-purple-700 underline sm:hidden">Read more</button>}
            <button type="button" onClick={onCta} className="mt-2.5 rounded-full border border-purple-600 px-3.5 py-1.5 text-[0.82rem] font-bold text-purple-700 transition-colors hover:bg-purple-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600">{cta}</button>
          </div>
        </div>
        <button type="button" onClick={onCta} aria-label={`Reply to ${name}`} className="group flex w-full items-center gap-2 border-t border-sand-200 px-4 py-3 text-left text-[0.88rem] text-forest-700/80 transition-colors hover:bg-sand-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-purple-600">
          <span className="flex-1">Write a reply...</span>
          <span className="grid size-7 place-items-center rounded-full bg-purple-600 text-white transition-colors group-hover:bg-purple-700"><Send className="size-3.5" aria-hidden /></span>
        </button>
      </div>
      {secondary && <button type="button" onClick={onClose} className="mx-auto mt-1.5 block rounded-full px-3 py-1 text-[0.78rem] font-semibold text-forest-700 hover:underline focus-visible:outline-2 focus-visible:outline-purple-600">{secondary}</button>}
    </div>
  );
}
