import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cleanDoc, headingsOf, imagesOf, linksOf, plainText } from "@/lib/blog/doc";
import { mdToDoc } from "@/lib/blog/markdown";
import { BUYGUIDE_STARTERS } from "@/lib/blog/buyguide-starters";
import { STARTERS } from "@/lib/blog/starters";
import { solutions } from "@/lib/solutions";
import { glossarySlugs } from "./helpers-agency";

const S = BUYGUIDE_STARTERS[0];
const BANNED = /\b(delve|tapestry|pivotal|robust|leverage|unlock|unleash|revolutioni[sz]e|game-changing|seamless|cutting-edge|transformative)\b/i;
const HELP = new Set(["data-quality/masked-sample-data","pricing/understanding-packages","pricing/why-prices-differ","orders-checkout/step-by-step-checkout-guide","payments/accepted-payment-methods","payments/how-payment-confirmation-works","pricing/after-payment","payments/pending-payment","delivery/how-you-receive-your-list","troubleshooting/no-delivery-email","delivery/download-your-list","troubleshooting/download-link-not-working","delivery/access-your-file-again","delivery/file-formats","delivery/wrong-file","privacy-compliance/responsible-use","orders-checkout/what-to-do-when-a-payment-fails","data-quality/report-data-quality","orders-checkout/how-discounts-and-promotional-codes-work"]);

describe("first-time buyer's guide", () => {
  const doc = cleanDoc(mdToDoc(S.markdown));
  it("is registered, fitted and sized", () => {
    expect(STARTERS.some((x) => x.slug === S.slug)).toBe(true);
    expect(S.seoTitle.length).toBeLessThanOrEqual(59);
    expect(S.metaDescription.length).toBeLessThanOrEqual(149);
    const words = plainText(doc).split(/\s+/).length;
    expect(words).toBeGreaterThan(3000);
    expect(words).toBeLessThan(4200);
    expect(S.markdown.slice(0, 250).toLowerCase()).toContain("to buy a b2b email list");
    expect(BANNED.test(S.markdown)).toBe(false);
    expect(/crypto payments?/i.test(S.markdown.replace(/payments in crypto/gi, ""))).toBe(false);
  });
  it("has 20 FAQ questions and the disclosure", () => {
    const h = headingsOf(doc);
    expect(h.filter((x) => x.level === 3 && /\?$/.test(x.text)).length).toBe(20);
    expect(S.markdown).toContain("BeigeLeads publishes this guide");
    expect(h.filter((x) => /^Step \d+:/.test(x.text)).length).toBe(12);
  });
  it("has 40+ internal links that resolve", () => {
    const links = linksOf(doc).filter((l) => l.startsWith("/"));
    expect(links.length).toBeGreaterThanOrEqual(40);
    const gl = glossarySlugs(); const sol = new Set(solutions.map((s) => s.slug));
    for (const l of new Set(links)) {
      const p = l.split("#")[0];
      if (p.startsWith("/glossary/")) expect(gl.has(p.slice(10)), l).toBe(true);
      if (p.startsWith("/solutions/")) expect(sol.has(p.slice(11)), l).toBe(true);
      if (p.startsWith("/help/")) expect(HELP.has(p.slice(6)), l).toBe(true);
    }
  });
  it("has screenshots with alt text and files, and the featured image", () => {
    const imgs = imagesOf(mdToDoc(S.markdown));
    expect(imgs.length).toBeGreaterThanOrEqual(16);
    expect(imgs.filter((i) => !String(i.src).includes("buyguide-")).length).toBe(0);
    for (const i of imgs) { expect(i.alt.length).toBeGreaterThan(20); expect(existsSync(`public${i.src}`), i.src).toBe(true); }
    expect(existsSync("public/blog-images/how-to-buy-b2b-email-lists.webp")).toBe(true);
  });
});
