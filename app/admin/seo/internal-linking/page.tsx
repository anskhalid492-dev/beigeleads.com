import Link from "next/link";
import { PageHeader } from "@/components/admin/ui";
import { guardAdmin } from "@/lib/admin/guard";
import { LinkRunner } from "./runner";

export const dynamic = "force-dynamic";

export default async function InternalLinkingPage() {
  await guardAdmin();
  return (
    <>
      <PageHeader title="Internal linking" text="Crawls the pages in your sitemap, reads the real links in the rendered HTML and measures the link graph: orphans, click depth, broken and redirected links. Measurements only; nothing on the site is changed." />
      <p className="mb-4 text-sm"><Link className="font-semibold underline underline-offset-4" href="/admin/seo/internal-linking/opportunities">Link opportunities and anchor text →</Link></p>
      <LinkRunner />
    </>
  );
}
