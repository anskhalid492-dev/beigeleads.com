// Admin order editor end to end against a LOCAL D1 + KV.
import { mkdtempSync, readFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { getPlatformProxy, type PlatformProxy } from "wrangler";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { getDbFromEnv } from "@/lib/db";
import { addOrderNote, setOrderEmail, setOrderStatus } from "@/lib/orders/admin-edit";

let proxy: PlatformProxy<CloudflareEnv>; let base: CloudflareEnv; let env: CloudflareEnv;
const NOW = () => Math.floor(Date.now() / 1000);
const mockResend = (ok = true) => vi.spyOn(globalThis, "fetch").mockImplementation(async () => ok ? new Response(JSON.stringify({ id: "m1" }), { status: 200 }) : new Response("no", { status: 500 }));

beforeAll(async () => {
  proxy = await getPlatformProxy<CloudflareEnv>({ configPath: "wrangler.jsonc", persist: { path: mkdtempSync(join(tmpdir(), "order-edit-e2e-")) } });
  base = proxy.env as CloudflareEnv;
  const over: Record<string, string> = { CHECKOUT_ENABLED: "true", CHECKOUT_ALLOW_PLACEHOLDER: "true", RESEND_API_KEY: "re_test", NOTIFY_EMAIL: "owner@test.dev", EMAIL_FROM: "BeigeLeads <hi@test.dev>" };
  env = new Proxy(base, { get: (t, k) => (typeof k === "string" && k in over ? over[k] : (t as never)[k]) }) as CloudflareEnv;
  const files = readdirSync("drizzle").filter((f) => /^00\d\d_.*\.sql$/.test(f)).sort();
  const sql = files.map((f) => readFileSync(join("drizzle", f), "utf8")).join(";\n").split("\n").filter((l) => !l.trim().startsWith("--")).join("\n");
  for (const stmt of sql.split(";").map((x) => x.trim()).filter(Boolean)) await base.DB.prepare(stmt).run();
  await base.CACHE.put("rate:BTC", "60000.00000000", { expirationTtl: 3600 });
  await base.DB.prepare("INSERT INTO wallets (coin, network, address_or_xpub, next_index, enabled, activates_at, min_confirmations) VALUES ('BTC','testnet','tb1qw508d6qejxtdg4y5r3zarvary0c5xw7kxpjzsx',0,1,0,1)").run();
}, 60_000);
afterAll(async () => { await proxy?.dispose(); });
afterEach(() => { vi.restoreAllMocks(); });
const mk = async (id: string, status: string) => { await base.DB.prepare("INSERT INTO orders (id, email, status, total_usd_cents, created_at) VALUES (?, 'a@b.co', ?, 1000, unixepoch())").bind(id, status).run(); };
const st = async (id: string) => (await base.DB.prepare("SELECT status FROM orders WHERE id=?").bind(id).first<{ status: string }>())?.status;

describe("admin order editor", () => {
  it("changes the email with validation and history", async () => {
    await mk("o1", "pending"); mockResend();
    expect((await setOrderEmail(env, "admin@x", "o1", "nope")).ok).toBe(false);
    expect((await setOrderEmail(env, "admin@x", "o1", "New@Buyer.com")).ok).toBe(true);
    expect((await base.DB.prepare("SELECT email FROM orders WHERE id='o1'").first<{ email: string }>())?.email).toBe("new@buyer.com");
    expect((await base.DB.prepare("SELECT COUNT(*) c FROM order_audit_log WHERE order_id='o1' AND action='email_changed'").first<{ c: number }>())?.c).toBe(1);
  });
  it("closes a pending order and refuses impossible moves", async () => {
    await mk("o2", "pending"); mockResend();
    expect((await setOrderStatus(env, "admin@x", "o2", "expired", "")).ok).toBe(false);
    expect((await setOrderStatus(env, "admin@x", "o2", "refunded", "test reason")).ok).toBe(false);
    expect((await setOrderStatus(env, "admin@x", "o2", "expired", "customer asked")).ok).toBe(true);
    expect(await st("o2")).toBe("expired");
    expect((await setOrderStatus(env, "admin@x", "o2", "expired", "again")).ok).toBe(false);
  });
  it("saves notes and refunds only paid orders", async () => {
    await mk("o3", "paid"); mockResend();
    expect((await addOrderNote(env, "admin@x", "o3", "  called him  ")).ok).toBe(true);
    expect((await setOrderStatus(env, "admin@x", "o3", "refunded", "refund sent outside")).ok).toBe(true);
    expect(await st("o3")).toBe("refunded");
  });
});
