// The npm MCP package, registry metadata and Glama config must stay consistent.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p: string) => readFileSync(path.join(root, p), "utf8");
const pkg = JSON.parse(read("mcp/package.json"));
const registry = JSON.parse(read("mcp/server.json"));

describe("MCP npm package", () => {
  it("is publishable with an npx bin and a small file list", () => {
    expect(pkg.private).not.toBe(true);
    expect(pkg.name).toBe("uk-company-risk-mcp");
    expect(pkg.bin["uk-company-risk-mcp"]).toBe("server.mjs");
    expect(pkg.license).toBe("MIT");
    expect(pkg.engines.node).toBe(">=18");
    expect(pkg.dependencies ?? {}).toEqual({});
    for (const f of pkg.files) expect(existsSync(path.join(root, "mcp", f))).toBe(true);
    expect(read("mcp/server.mjs").startsWith("#!/usr/bin/env node")).toBe(true);
  });

  it("server.json matches package.json for the official MCP Registry", () => {
    expect(registry.name).toBe(pkg.mcpName);
    expect(registry.name.startsWith("io.github.OliverAlford/")).toBe(true);
    expect(registry.description.length).toBeLessThanOrEqual(100);
    expect(registry.version).toBe(pkg.version);
    const npm = registry.packages.find((p: any) => p.registryType === "npm");
    expect(npm.identifier).toBe(pkg.name);
    expect(npm.version).toBe(pkg.version);
    expect(npm.transport.type).toBe("stdio");
    for (const env of npm.environmentVariables ?? []) expect(env.isRequired).toBe(false);
  });

  it("glama.json names the maintainer", () => {
    const glama = JSON.parse(read("glama.json"));
    expect(glama.maintainers).toContain("OliverAlford");
  });

  it("READMEs document the npx install path and every tool", () => {
    for (const file of ["README.md", "mcp/README.md"]) {
      const text = read(file);
      expect(text).toContain("npx -y uk-company-risk-mcp");
      for (const tool of ["uk_company_search", "uk_company_risk", "uk_company_changes", "uk_company_risk_bulk"]) {
        expect(text).toContain(tool);
      }
    }
  });
});
