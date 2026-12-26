import { SITE_EMAIL, SITE_MAILTO } from "@/lib/site-contact";
import type { Metadata } from "next";
import Link from "@/components/shared/link";
import { LifeBuoy, ListPlus, ShieldOff } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CommonQuestions } from "@/components/help/common-questions";
import { HelpSearch } from "@/components/help/search";
import { JsonLd } from "@/components/shared/json-ld";
import { commonArticles } from "@/lib/help/data";
import { getHelp } from "@/lib/help/server";
import { plainText } from "@/lib/help";
import { toDoc } from "@/lib/help/search";
import { SITE_URL } from "@/lib/site";

import { fitMeta } from "@/lib/seo/fit";
export const dynamic = "force-dynamic";

const metadataRaw: Metadata = {
  title: "Help Center",
  description: "Answers about BeigeLeads business contact lists: buying, payments, delivery, data verification and custom list requests.",
  alternates: { canonical: "/help-center" },
};

const help = [
  { href: "/contact", Icon: LifeBuoy, title: "Contact support", text: "Ask a question and include your order ID if you have one." },
  { href: "/custom-list", Icon: ListPlus, title: "Request a custom list", text: "Tell us the industry, place and fields you need." },
  { href: "/opt-out", Icon: ShieldOff, title: "Remove your data", text: "Ask to be removed from our lists." },
] as const;

export default async function HelpCenterPage() {
  const d = await getHelp();
  const helpCategories = d.categories;
  const helpArticles = d.articles;
  const catName = (slug: string) => helpCategories.find((c) => c.slug === slug)?.name ?? slug;
  const docs = helpArticles.map((a) => toDoc(a, catName(a.category), plainText(a)));
  const common = commonArticles(d);

  return (
    <>
      <Breadcrumbs items={[{ name: "Help Center", href: "/help-center" }]} wide />
      <section className="px-2 sm:px-4" aria-labelledby="hc-h1">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest-900 via-forest-700 to-forest-500 px-5 pb-16 pt-14 text-center sm:px-8 sm:pb-20 sm:pt-20">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-[26rem] rounded-full bg-forest-300/10 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 size-[22rem] rounded-full bg-sand-50/5 blur-3xl" />
          <div className="relative">
            <h1 id="hc-h1" className="display mx-auto max-w-4xl text-balance text-[2.75rem] leading-[0.98] !text-sand-50 sm:text-7xl lg:text-[5.25rem]">Everything You Need to Know. All in One Place.</h1>
            <p className="mx-auto mt-5 max-w-2xl text-balance text-lg leading-relaxed text-sand-200 sm:mt-6 sm:text-xl">Find clear answers, helpful guides, and step-by-step instructions to make the most of BeigeLeads.</p>
            <div className="mt-9 sm:mt-11"><HelpSearch docs={docs} categories={helpCategories.map((c) => ({ slug: c.slug, name: c.name }))} /></div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        {common.length > 0 && <section aria-labelledby="common" className="grid gap-6 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 id="common" className="display text-3xl text-forest-900 sm:text-4xl">Common questions</h2>
            <p className="mt-2">Short answers to what buyers ask most. Open one for the details.</p>
          </div>
          <CommonQuestions items={common} />
        </section>}

        <section aria-labelledby="contact-h" className="rounded-[2rem] bg-sand-100 p-6 sm:p-8">
          <h2 id="contact-h" className="display text-3xl text-forest-900 sm:text-4xl">Couldn&apos;t find what you&apos;re looking for?</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-3">
            {help.map(({ href, Icon, title, text }) => (
              <li key={href}>
                <Link href={href} className="flex h-full gap-3 rounded-2xl border border-sand-200 bg-white p-5 hover:border-forest-900 focus-visible:outline-2 focus-visible:outline-purple-600">
                  <Icon className="mt-0.5 size-5 shrink-0 text-forest-700" aria-hidden />
                  <span><span className="block font-bold text-forest-900">{title}</span><span className="mt-0.5 block text-sm">{text}</span></span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">Or email us at <a href={SITE_MAILTO} className="font-semibold text-forest-900 underline underline-offset-4">{SITE_EMAIL}</a>.</p>
        </section>
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "BeigeLeads Help Center", url: `${SITE_URL}/help-center`, description: "Answers about BeigeLeads business contact lists." }} />
    </>
  );
}

export const metadata: Metadata = fitMeta(metadataRaw);
