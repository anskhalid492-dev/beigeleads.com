import { eq } from "drizzle-orm";
import { getDbFromEnv, schema } from "@/lib/db";
import { parseVerificationInput } from "./page-rewrite";

type Env = { DB: D1Database; CACHE: KVNamespace };
export const GSC_KV_KEY = "seo:gsc:v1";
const DB_KEY = "seo.gsc";
export class GscError extends Error {}

/** Saved verification token ("" = none saved: the built-in tag in the layout stays). Never throws. */
export async function getGscToken(env: Env): Promise<string> {
  try { const r = await getDbFromEnv(env).select().from(schema.systemSettings).where(eq(schema.systemSettings.key, DB_KEY)); return r[0]?.value ?? ""; } catch { return ""; }
}

export async function saveGscToken(env: Env, actor: string, raw: string): Promise<string> {
  const token = parseVerificationInput(raw);
  if (!token) throw new GscError("Paste the verification meta tag from Google, or just its content value (letters, numbers, - and _).");
  const db = getDbFromEnv(env);
  await db.insert(schema.systemSettings).values({ key: DB_KEY, value: token, updatedBy: actor }).onConflictDoUpdate({ target: schema.systemSettings.key, set: { value: token, updatedBy: actor, updatedAt: new Date() } });
  await env.CACHE.put(GSC_KV_KEY, token);
  await db.insert(schema.settingsAuditLog).values({ actor, category: "seo", settingKey: "search-console-tag", newValue: "token saved", result: "saved" }).catch(() => {});
  return token;
}

export async function clearGscToken(env: Env, actor: string) {
  const db = getDbFromEnv(env);
  await db.delete(schema.systemSettings).where(eq(schema.systemSettings.key, DB_KEY));
  await env.CACHE.delete(GSC_KV_KEY);
  await db.insert(schema.settingsAuditLog).values({ actor, category: "seo", settingKey: "search-console-tag", newValue: "token removed", result: "saved" }).catch(() => {});
}
