// Drop-in for next/link on the public site (CLAUDE.md section 208). A target that is not in the sitemaps never becomes a
// crawlable <a href>: by default the text is shown without a link; with `buyer` it stays usable through JavaScript only.
import NextLink from "next/link";
import type { ComponentProps, MouseEventHandler, ReactNode } from "react";
import { isSupportPage, isUnlisted } from "@/lib/seo/recovery/keepers";
import { JsLink } from "./js-link";

type Props = ComponentProps<typeof NextLink> & { buyer?: boolean };

export default function Link({ buyer, ...p }: Props) {
  if (typeof p.href === "string" && isUnlisted(p.href)) {
    const { href, children, className, id, title } = p;
    const a11y = { "aria-label": p["aria-label"] };
    if (buyer || isSupportPage(href as string)) return <JsLink to={href as string} className={className} id={id} title={title} onNavigate={p.onClick as (() => void) | undefined} onMouseDown={p.onMouseDown as unknown as MouseEventHandler<HTMLSpanElement> | undefined} {...a11y}>{children as ReactNode}</JsLink>;
    return <span className={className} id={id} data-unlinked="">{children as ReactNode}</span>;
  }
  return <NextLink {...p} />;
}
