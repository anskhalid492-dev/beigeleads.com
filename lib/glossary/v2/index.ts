import type { V2 } from "./types";
import { p1 } from "./p1";
import { p2 } from "./p2";
import { p3 } from "./p3";
import { p4 } from "./p4";
import { p5 } from "./p5";
import { p6 } from "./p6";
import { withListLink } from "./lists";
export const V2_ALL: V2[] = [...p1, ...p2, ...p3, ...p4, ...p5, ...p6].map(withListLink);
