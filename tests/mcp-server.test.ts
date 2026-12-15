// T045 — MCP stdio scaffold responds to initialize + tools/list (no network).
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const server = path.join(root, "mcp", "server.mjs");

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
    const names = (replies[1] as any).result.tools.map((t: any) => t.name);
    expect(names).toEqual(["uk_company_search", "uk_company_risk", "uk_company_changes"]);
  });
});
