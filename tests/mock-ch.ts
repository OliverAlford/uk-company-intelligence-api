// Mock Companies House API for tests. Records every upstream path requested.
import { vi } from "vitest";
import worker from "../src/index";
import { clearMemoryCache } from "../src/lib/companies-house";
import { mockChFetch, upstream, Mode } from "./fixtures";
export { upstream, NOW, PROFILES } from "./fixtures";

export function installMockFetch() {
  vi.stubGlobal("fetch", vi.fn(mockChFetch));
}

export function reset(mode: Mode = "normal") {
  upstream.paths = [];
  upstream.mode = mode;
  upstream.signals = 0;
  clearMemoryCache();
}
export const ENV = { CH_API_KEY: "test-key-not-real" };
const ctx = { waitUntil: (_: Promise<unknown>) => {}, passThroughOnException: () => {} } as any;

export async function call(path: string, init: RequestInit = {}) {
  const res = await worker.fetch(new Request("https://example.test" + path, init), ENV, ctx);
  return res;
}

export async function getJson(path: string) {
  const res = await call(path);
  const body = await res.json();
  return { res, body: body as any };
}
