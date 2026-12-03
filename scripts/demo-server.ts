// Local demo server: runs the Worker in Node with the mock Companies House
// fixtures (no API key, no network calls to Companies House). For screenshots
// and manual testing only. Usage: npm run demo  ->  http://127.0.0.1:8788
import { createServer } from "node:http";
import worker from "../src/index";
import { mockChFetch } from "../tests/fixtures";

(globalThis as any).fetch = mockChFetch;
const ctx = { waitUntil() {}, passThroughOnException() {} } as any;

createServer(async (req, res) => {
  const r = await worker.fetch(new Request("http://127.0.0.1:8788" + req.url, { method: req.method }), { CH_API_KEY: "mock" }, ctx);
  res.writeHead(r.status, Object.fromEntries(r.headers));
  res.end(Buffer.from(await r.arrayBuffer()));
}).listen(8788, "127.0.0.1", () => console.log("demo on http://127.0.0.1:8788 (mock Companies House data)"));
