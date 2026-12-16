// MCP stdio server: initialize, tools/list, and local input validation (no network).
import { spawn, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const server = path.join(root, "mcp", "server.mjs");
const pkg = JSON.parse(readFileSync(path.join(root, "mcp", "package.json"), "utf8"));

function rpc(messages: object[]): Promise<object[]> {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [server], {
      cwd: root,
      env: { ...process.env, UKCI_BASE_URL: "http://127.0.0.1:9" },
      stdio: ["pipe", "pipe", "pipe"],
    });
    const out: object[] = [];
    let buf = "";
    child.stdout.on("data", (chunk) => {
      buf += chunk.toString("utf8");
      const lines = buf.split("\n");
      buf = lines.pop() || "";
      for (const line of lines) {
        if (!line.trim()) continue;
        out.push(JSON.parse(line));
        if (out.length >= messages.length) {
          child.kill();
          resolve(out);
        }
      }
    });
    child.on("error", reject);
    for (const msg of messages) child.stdin.write(JSON.stringify(msg) + "\n");
    child.stdin.end();
    setTimeout(() => {
      child.kill();
      reject(new Error(`MCP timeout; got ${out.length} replies`));
    }, 5000);
  });
}

describe("MCP server scaffold", () => {
  it("initialize and tools/list expose search + risk + changes", async () => {
    const replies = await rpc([
      { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "test", version: "0" } } },
      { jsonrpc: "2.0", id: 2, method: "tools/list" },
    ]);
    expect((replies[0] as any).result.serverInfo.name).toBe("uk-company-intelligence");
    expect((replies[0] as any).result.serverInfo.version).toBe(pkg.version);
    const tools = (replies[1] as any).result.tools;
    expect(tools.map((t: any) => t.name)).toEqual([
      "uk_company_search",
      "uk_company_risk",
      "uk_company_changes",
      "uk_company_risk_bulk",
    ]);
    for (const t of tools) {
      expect(t.title).toBeTruthy();
      expect(t.annotations?.readOnlyHint).toBe(true);
      expect(t.inputSchema?.required?.length).toBeGreaterThan(0);
    }
  });

  it("rejects more than 10 bulk numbers before any network call", async () => {
    const numbers = Array.from({ length: 11 }, (_, i) => String(10000000 + i));
    const replies = await rpc([
      { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "uk_company_risk_bulk", arguments: { numbers } } },
    ]);
    const res = (replies[0] as any).result;
    expect(res.isError).toBe(true);
    expect(res.content[0].text).toContain("At most 10");
  });

  it("returns a tool error (not a crash) when the API is unreachable", async () => {
    const replies = await rpc([
      { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "uk_company_risk", arguments: { number: "00445790" } } },
    ]);
    expect((replies[0] as any).result.isError).toBe(true);
  });

  it("prints version and help without starting the server", () => {
    const v = spawnSync(process.execPath, [server, "--version"], { encoding: "utf8" });
    expect(v.stdout.trim()).toBe(pkg.version);
    const h = spawnSync(process.execPath, [server, "--help"], { encoding: "utf8" });
    expect(h.stdout).toContain("npx -y uk-company-risk-mcp");
  });
});
