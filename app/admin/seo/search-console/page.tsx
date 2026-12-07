import { PageHeader, Panel, Badge } from "@/components/admin/ui";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { guardAdmin } from "@/lib/admin/guard";
import { getGscToken } from "@/lib/seo/gsc";
import { TokenForm } from "./token-form";

const BUILT_IN = "WB4rvdibkuxgznBzFODRtmE5c8cjf8IVokZtYAqRkZw";

export const dynamic = "force-dynamic";

export default async function SearchConsole() {
  await guardAdmin();
  const saved = await getGscToken(getCloudflareContext().env);
  return (
    <>
      <PageHeader title="Search Console" text="Clicks, impressions and rankings come from Google, not from this site." />
      <Panel title="Site verification">
        <TokenForm saved={saved} builtIn={BUILT_IN} />
      </Panel>
      <Panel title="Connection" className="mt-6">
        <div className="flex items-center justify-between gap-4 px-5 py-4 text-sm">
          <p>No Google account is connected, so no search data is shown here. Nothing on this page is estimated.</p>
          <Badge tone="mute">Not connected</Badge>
        </div>
      </Panel>
      <Panel title="Set it up when the site opens to search engines" className="mt-6">
        <ol className="list-decimal space-y-2 px-9 py-4 text-sm">
          <li>Launch first: the whole site is hidden from search engines until you remove the noindex setting and the robots.txt block, so Google has nothing to report before then.</li>
          <li>In Google Search Console, add <b>https://beigeleads.com</b> as a URL-prefix property, choose the HTML tag method, paste the tag above, save, check the live homepage, then press Verify in Google. (A Domain property needs a DNS record in Cloudflare instead.)</li>
          <li>Submit <span className="font-mono">https://beigeleads.com/sitemap.xml</span> in the Sitemaps section.</li>
          <li>Read the data in Search Console itself. Connecting it to this admin would need a Google sign-in (OAuth) and is not built; it needs your approval first.</li>
        </ol>
      </Panel>
    </>
  );
}
