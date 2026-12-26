import type { Metadata } from "next";
import Link from "@/components/shared/link";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { compareHref, compareTitle } from "@/lib/compare";
import { comparisons } from "@/lib/compare-data";

import { fitMeta } from "@/lib/seo/fit";
const metadataRaw: Metadata = {
  title: "Compare BeigeLeads with other list and prospecting tools",
  description:
    "Sourced, plain comparisons between BeigeLeads (buy a list once) and subscription prospecting tools and other list stores.",
  alternates: { canonical: "/compare" },
};

const LOGOS: Record<string, string> = {
  leadsmunch: "leadsmunch.png",
  cognism: "cognism.png",
  zoominfo: "zoominfo.webp",
  apollo: "apollo.webp",
  lusha: "lusha.png",
  "seamless-ai": "seamless-ai.png",
  rocketreach: "rocketreach.png",
  uplead: "uplead.png",
  hunter: "hunter.png",
};

function Mark({ slug, name }: { slug: string; name: string }) {
  const f = LOGOS[slug];
  const box =
    "grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white ring-1 ring-sand-200";
  return f ? (
    <span className={box}>
      {/* eslint-disable-next-line @next/next/no-img-element -- owner-supplied logo files */}
      <img
        src={`/compare-logos/${f}`}
        alt={`${name} logo`}
        className="h-9 w-9 object-contain"
      />
    </span>
  ) : (
    <span className={`${box} text-xl font-extrabold text-forest-900`}>
      {name.charAt(0).toUpperCase()}
    </span>
  );
}

export default function CompareHub() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Compare", href: "/compare" }]} />
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-8">
        <header className="mx-auto max-w-3xl text-center">
          <div
            className="mx-auto flex items-center justify-center gap-3"
            aria-hidden="true"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- static brand asset */}
            <img
              src="/brand/png/beigeleads-symbol-light.png"
              alt=""
              width={56}
              height={56}
              className="rounded-2xl"
            />
            <span className="grid h-8 w-8 place-items-center rounded-full bg-sand-100 text-xs font-bold text-forest-700">
              vs
            </span>
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-2xl font-extrabold text-forest-500 ring-1 ring-sand-200">
              ?
            </span>
          </div>
          <h1 className="display mt-6 text-5xl text-forest-900 sm:text-6xl">
            Compare BeigeLeads
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg">
            BeigeLeads sells a list once. Many other tools sell access. Pick a
            tool to see how buying a ready-made list differs.
          </p>
        </header>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {comparisons.map((c) => (
            <li key={c.slug}>
              <Link
                href={compareHref(c.slug)}
                className="flex h-full flex-col rounded-3xl border border-sand-200 bg-white p-6 transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
              >
                <Mark slug={c.slug} name={c.name} />
                <span className="mt-5 text-lg font-bold text-forest-900">
                  {compareTitle(c.name)}
                </span>
                <span className="mt-2 flex-1 text-sm">{c.tagline}</span>
                <span className="mt-5 text-sm font-semibold text-forest-700">
                  See the comparison →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}

export const metadata: Metadata = fitMeta(metadataRaw);
