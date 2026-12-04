import { describe, expect, it } from "vitest";
import { mintWatchlistToken, verifyWatchlistToken } from "../src/lib/watchlist-token";

const SECRET = "test-watchlist-secret-not-for-prod";

describe("signed watchlist token prototype", () => {
  it("mints and verifies a round-trip", async () => {
    const minted = await mintWatchlistToken(SECRET, ["445790", "03977902"]);
    expect("token" in minted).toBe(true);
    if ("error" in minted) throw new Error(minted.error);
    expect(minted.payload.numbers).toEqual(["00445790", "03977902"]);
    const verified = await verifyWatchlistToken(SECRET, minted.token);
    expect(verified).toEqual({ payload: minted.payload });
  });

  it("rejects tampered payload", async () => {
    const minted = await mintWatchlistToken(SECRET, ["00445790"]);
    if ("error" in minted) throw new Error(minted.error);
    const parts = minted.token.split(".");
    const bad = `${parts[0]}.${parts[1]}.AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA`;
    const verified = await verifyWatchlistToken(SECRET, bad);
    expect(verified).toEqual({ error: "invalid signature" });
  });

  it("rejects expired tokens", async () => {
    const now = new Date("2026-01-01T00:00:00Z");
    const minted = await mintWatchlistToken(SECRET, ["00445790"], { now, ttlSeconds: 60 });
    if ("error" in minted) throw new Error(minted.error);
    const later = new Date(now.getTime() + 120_000);
    expect(await verifyWatchlistToken(SECRET, minted.token, { now: later })).toEqual({
      error: "token expired",
    });
  });

  it("rejects empty / oversized lists", async () => {
    expect(await mintWatchlistToken(SECRET, [])).toEqual({ error: "no valid company numbers" });
    const many = Array.from({ length: 21 }, (_, i) => String(10000000 + i));
    const r = await mintWatchlistToken(SECRET, many);
    expect("error" in r).toBe(true);
  });
});
