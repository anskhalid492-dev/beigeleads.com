"use client";
import { useRouter } from "next/navigation";
import type { MouseEventHandler, ReactNode } from "react";

/** Opens a live but unlisted page for a buyer. Not an <a href>, so there is nothing for a crawler to follow. */
export function JsLink({ to, children, className = "", onNavigate, ...rest }: { to: string; children: ReactNode; className?: string; id?: string; title?: string; "aria-label"?: string; onNavigate?: () => void; onMouseDown?: MouseEventHandler<HTMLSpanElement> }) {
  const router = useRouter();
  const go = () => { onNavigate?.(); router.push(to); };
  return <span {...rest} role="link" tabIndex={0} className={`cursor-pointer ${className}`} onClick={go} onKeyDown={(e) => { if (e.key === "Enter") go(); }}>{children}</span>;
}
