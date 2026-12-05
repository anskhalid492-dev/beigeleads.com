"use client";
import { useEffect, useState } from "react";

export function Toc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver((es) => { const v = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) setActive(v.target.id); }, { rootMargin: "-20% 0px -65% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="On this page" className="sticky top-16 z-30 -mx-4 border-y border-sand-200 bg-sand-50/95 px-4 backdrop-blur sm:mx-auto sm:w-fit sm:max-w-full sm:rounded-full sm:border">
      <ul className="flex gap-1 overflow-x-auto px-1 py-2 text-sm font-semibold sm:justify-center">
        {items.map((i) => (
          <li key={i.id} className="shrink-0">
            <a href={`#${i.id}`} aria-current={active === i.id ? "true" : undefined} className={`block rounded-full px-3 py-1.5 ${active === i.id ? "bg-forest-900 text-sand-50" : "text-forest-900 hover:bg-sand-100"}`}>{i.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
