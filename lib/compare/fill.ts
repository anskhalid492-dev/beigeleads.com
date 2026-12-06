// Helpers for hand-researched vendor files: any feature or data point not stated stays "not publicly disclosed".
import type { DataPoint, V } from "./model";
import { uplead } from "./uplead";

const nd: V = { s: "nd" };
export const FEATURE_KEYS = Object.keys(uplead.features);
export const POINT_NAMES = uplead.dataPoints.map((d) => d.name);

export function fillFeatures(given: Record<string, V>): Record<string, V> {
  return Object.fromEntries(FEATURE_KEYS.map((k) => [k, given[k] ?? nd]));
}
export function fillPoints(given: Record<string, V>): DataPoint[] {
  return POINT_NAMES.map((name) => ({ name, them: given[name] ?? nd }));
}
