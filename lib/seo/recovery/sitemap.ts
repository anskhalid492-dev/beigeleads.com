// The pages in the fixed sitemaps (public/sitemap*.xml). Server side only: used by the admin audit, link crawl and sitemap screen.
// To add a page: add it to the right public/sitemap-*.xml, to sitemap-paths.json and, for lists, glossary, help and solutions pages, to keepers.json.
import paths from "./sitemap-paths.json";
import { SITE_URL } from "@/lib/site";
export default async function sitemap(): Promise<{ url: string }[]> { return paths.map((p) => ({ url: `${SITE_URL}${p}` })); }
