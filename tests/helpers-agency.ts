import { part1 } from "@/lib/glossary/new/part1";
import { part2 } from "@/lib/glossary/new/part2";
import { STARTERS as G } from "@/lib/glossary/starters";
export const glossarySlugs = () => new Set<string>([...part1, ...part2, ...(G as { slug: string }[])].map((e) => e.slug));
