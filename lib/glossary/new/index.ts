import type { Entry } from "../clean";
import { withV2 } from "../v2/apply";
import { part1 } from "./part1";
import { part2 } from "./part2";
export const NEW_GLOSSARY: Entry[] = withV2([...part1, ...part2]);
