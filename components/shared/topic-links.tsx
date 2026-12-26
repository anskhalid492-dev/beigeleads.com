import { isListed } from "@/lib/seo/recovery/keepers";
import Link from "@/components/shared/link";
import { topicLinksFor } from "@/lib/seo/links/clusters";

/** Server-rendered "keep exploring" module: the page's topic hub and the neighbouring topics. Plain crawlable links, no tracking. */
export function TopicLinks({ path, h1 = "", title = "Keep exploring" }: { path: string; h1?: string; title?: string }) {
  const { own, related } = topicLinksFor(path, h1);
  const items = [...(own ? [own] : []), ...related].filter((l) => isListed(l.href));
  if (!items.length) return null;
  return (
    <section aria-labelledby="topic-links-h" className="mx-auto max-w-6xl px-4 py-10">
      <h2 id="topic-links-h" className="display text-2xl text-forest-900">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {items.map((l) => (
          <li key={l.href}><Link href={l.href} className="block h-full rounded-2xl border border-sand-200 bg-white p-4 hover:border-forest-700">
            <span className="font-semibold text-forest-900">{l.name}</span><span className="mt-1 block text-sm text-forest-700">{l.text}</span>
          </Link></li>
        ))}
      </ul>
    </section>
  );
}
