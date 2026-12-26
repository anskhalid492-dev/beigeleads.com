import Link from "@/components/shared/link";

type Cat = { id: number | string; slug: string; name: string; posts?: number };

/**
 * Category switcher for /blog and /blog/category/*.
 * One segmented bar (scrolls sideways on phones instead of wrapping), the current
 * category is a solid forest pill, counts are small and quiet.
 */
export function CategoryBar({ cats, activeId, allActive }: { cats: Cat[]; activeId?: Cat["id"]; allActive?: boolean }) {
  const base = "inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600";
  const on = "bg-forest-900 text-sand-50";
  const off = "text-forest-900 hover:bg-sand-100";
  const count = (n: number | undefined, active: boolean) =>
    n == null ? null : <span className={`rounded-full px-1.5 text-xs font-bold tabular-nums ${active ? "bg-sand-50/15 text-sand-100" : "bg-sand-100 text-forest-500"}`}>{n}</span>;
  return (
    <nav aria-label="Categories" className="relative mt-6">
      <div className="-mx-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        <div className="mx-auto flex w-max max-w-none items-center gap-1 rounded-full border border-sand-200 bg-white p-1.5 shadow-sm">
          <Link href="/blog" aria-current={allActive ? "page" : undefined} className={`${base} ${allActive ? on : off}`}>All articles</Link>
          {cats.map((c) => {
            const a = c.id === activeId;
            return (
              <Link key={c.id} href={`/blog/category/${c.slug}`} aria-current={a ? "page" : undefined} className={`${base} ${a ? on : off}`}>
                {c.name}
                {count(c.posts, a)}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
