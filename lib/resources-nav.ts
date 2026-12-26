import { isListed } from "@/lib/seo/recovery/keepers";
import { BookOpen, BookText, CircleDollarSign, FileCheck2, Gauge, GraduationCap, HelpCircle, Image as ImageIcon, Newspaper, PackageSearch, Route, Sparkles, Users, Bot, Target, type LucideIcon } from "lucide-react";

export type ResourceLink = { name: string; href: string; text: string; icon: LucideIcon };

/** Single source for the header Resources menu and the footer Resources column (same order). */
const ALL_GROUPS: { heading: string; links: ResourceLink[] }[] = [
  {
    heading: "Buy with confidence",
    links: [
      { name: "Pricing", href: "/pricing", text: "How one-time pricing works", icon: CircleDollarSign },
      { name: "How It Works", href: "/how-it-works", text: "From search to delivery", icon: Route },
      { name: "Request a Sample", href: "/sample", text: "See a masked sample first", icon: Sparkles },
      { name: "Email List Verification", href: "/email-list-verification", text: "Verify a list you already own", icon: FileCheck2 },
      { name: "Team Purchase Requests", href: "/team-purchase-requests", text: "Ask a manager to approve", icon: Users },
    ],
  },
  {
    heading: "Learn",
    links: [
      { name: "Blog", href: "/blog", text: "Articles on B2B data and outreach", icon: Newspaper },
      { name: "Guides", href: "/guides", text: "Step-by-step playbooks", icon: BookOpen },
      { name: "Glossary", href: "/glossary", text: "Plain-English data terms", icon: BookText },
      { name: "Case Studies", href: "/case-studies", text: "Illustrative use cases", icon: GraduationCap },
      { name: "Benchmarks", href: "/benchmarks", text: "Sourced industry numbers", icon: Gauge },
    ],
  },
  {
    heading: "Help and tools",
    links: [
      { name: "Help Center", href: "/help-center", text: "Answers and how-tos", icon: HelpCircle },
      { name: "Find My Order", href: "/order-lookup", text: "Check status, no account", icon: PackageSearch },
      { name: "List Fit Check", href: "/list-fit-check", text: "Does a list match your customer?", icon: Target },
      { name: "AI Assistant", href: "/ai-assistant", text: "Meet Pilo", icon: Bot },
      { name: "Media Kit", href: "/media-kit", text: "Logos, colours, fonts", icon: ImageIcon },
    ],
  },
];

/** Pages outside the sitemaps are never linked from the menu or the footer. */
export const RESOURCE_GROUPS = ALL_GROUPS.map((g) => ({ ...g, links: g.links.filter((l) => isListed(l.href)) }));
export const RESOURCE_LINKS = RESOURCE_GROUPS.flatMap((g) => g.links);
