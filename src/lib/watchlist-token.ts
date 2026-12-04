// Signed poll watchlist token prototype (T072). Not wired to HTTP routes yet.

import { parseNumberList } from "./numbers";

/** Keep in sync with BATCH_LIMIT in src/routes/batch.ts */
const WATCHLIST_LIMIT = 20;

export type WatchlistPayload = {
  v: 1;
  numbers: string[];
  exp: number;
};

const enc = new TextEncoder();

function b64url(bytes: ArrayBuffer | Uint8Array): string {
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let s = "";
  for (let i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]!);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function b64urlToBytes(s: string): Uint8Array {
  const pad = s.length % 4 === 0 ? "" : "=".repeat(4 - (s.length % 4));
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/") + pad;
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function importKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
    "verify",
  ]);
}

export async function mintWatchlistToken(
  secret: string,
  numbersRaw: string[],
  opts: { now?: Date; ttlSeconds?: number } = {}
): Promise<{ token: string; payload: WatchlistPayload } | { error: string }> {
  const joined = numbersRaw.join(",");
  const list = parseNumberList(joined);
  if (list.invalid.length) return { error: `invalid company numbers: ${list.invalid.join(",")}` };
  if (list.valid.length === 0) return { error: "no valid company numbers" };
  if (list.valid.length > WATCHLIST_LIMIT) return { error: `at most ${WATCHLIST_LIMIT} unique numbers` };

  const ttl = Math.min(Math.max(opts.ttlSeconds ?? 7 * 86400, 60), 30 * 86400);
  const now = opts.now ?? new Date();
  const payload: WatchlistPayload = {
    v: 1,
    numbers: list.valid,
    exp: Math.floor(now.getTime() / 1000) + ttl,
  };
  const body = b64url(enc.encode(JSON.stringify(payload)));
  const key = await importKey(secret);
  const sig = b64url(await crypto.subtle.sign("HMAC", key, enc.encode(`v1.${body}`)));
  return { token: `v1.${body}.${sig}`, payload };
}

export async function verifyWatchlistToken(
  secret: string,
  token: string,
  opts: { now?: Date } = {}
): Promise<{ payload: WatchlistPayload } | { error: string }> {
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return { error: "malformed token" };
  const [, body, sig] = parts as [string, string, string];
  const key = await importKey(secret);
  const ok = await crypto.subtle.verify("HMAC", key, b64urlToBytes(sig), enc.encode(`v1.${body}`));
  if (!ok) return { error: "invalid signature" };

  let payload: WatchlistPayload;
  try {
    payload = JSON.parse(new TextDecoder().decode(b64urlToBytes(body)));
  } catch {
    return { error: "invalid payload" };
  }
  if (payload.v !== 1 || !Array.isArray(payload.numbers) || typeof payload.exp !== "number") {
    return { error: "unsupported payload" };
  }
  if (payload.numbers.length === 0 || payload.numbers.length > WATCHLIST_LIMIT) {
    return { error: "invalid numbers length" };
  }
  const now = Math.floor((opts.now ?? new Date()).getTime() / 1000);
  if (payload.exp < now) return { error: "token expired" };
  return { payload };
}
