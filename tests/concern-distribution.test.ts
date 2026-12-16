import { describe, expect, it } from "vitest";
import { DIST_CSS, DIST_FN } from "../src/pages/dist";
import { BULK_TOOL_HTML, BULK_TOOL_JS } from "../src/pages/bulk-tool";
import { COMPARE_TOOL_HTML, COMPARE_TOOL_JS, WATCHLIST_TOOL_HTML, WATCHLIST_TOOL_JS } from "../src/pages/tools";

class El {
  children: any[] = [];
  attrs: Record<string, string> = {};
  style: Record<string, string> = {};
  listeners: Record<string, Function> = {};
  hidden = false;
  textContent = "";
  className = "";
  title = "";
  type = "";
  constructor(public tag = "div") {}
  appendChild(c: any) { this.children.push(c); return c; }
  append(...cs: any[]) { cs.forEach((c) => this.children.push(c)); }
  replaceChildren() { this.children = []; }
  setAttribute(k: string, v: string) { this.attrs[k] = v; }
  getAttribute(k: string) { return this.attrs[k] ?? null; }
  addEventListener(e: string, f: Function) { this.listeners[e] = f; }
  querySelectorAll(sel: string): El[] {
    const out: El[] = [];
    const walk = (n: any) => { if (n instanceof El) { if (n.tag === sel) out.push(n); n.children.forEach(walk); } };
    this.children.forEach(walk);
    return out;
  }
}

function load() {
  const doc = { createElement: (t: string) => new El(t), createTextNode: (t: string) => ({ t }) };
  return new Function("document", DIST_FN + "\nreturn renderDist;")(doc) as (b: El, c: Record<string, number>, t: El) => void;
}

describe("concern distribution widget", () => {
  it("renders a text-labelled bar ordered by severity and hides when empty", () => {
    const render = load();
    const box = new El();
    const tbody = new El("tbody");
    render(box, { low: 3, severe: 1, unresolved: 2, high: 0 }, tbody);
    expect(box.hidden).toBe(false);
    const bar = box.children[0];
    expect(bar.attrs.role).toBe("img");
    expect(bar.attrs["aria-label"]).toBe("1 severe, 3 low, 2 unresolved");
    expect(bar.children.map((s: El) => s.style.flex)).toEqual(["1", "3", "2"]);
    const buttons = box.querySelectorAll("button");
    expect(buttons.length).toBe(3);
    const empty = new El();
    render(empty, {}, tbody);
    expect(empty.hidden).toBe(true);
  });

  it("filters table rows by concern and toggles back", () => {
    const render = load();
    const box = new El();
    const tbody = new El("tbody");
    const rows = ["severe", "low", "low"].map((c) => {
      const tr = new El("tr");
      tr.setAttribute("data-concern", c);
      tbody.appendChild(tr);
      return tr;
    });
    render(box, { severe: 1, low: 2 }, tbody);
    const [severeBtn] = box.querySelectorAll("button");
    severeBtn!.listeners.click!();
    expect(rows.map((r) => r.hidden)).toEqual([false, true, true]);
    expect(severeBtn!.attrs["aria-pressed"]).toBe("true");
    severeBtn!.listeners.click!();
    expect(rows.map((r) => r.hidden)).toEqual([false, false, false]);
  });

  it("is wired into bulk, compare and watchlist with a data-concern per row", () => {
    for (const html of [BULK_TOOL_HTML, COMPARE_TOOL_HTML, WATCHLIST_TOOL_HTML]) {
      expect(html).toContain('id="dist"');
      expect(html).toContain(".dist-bar");
    }
    for (const js of [BULK_TOOL_JS, COMPARE_TOOL_JS, WATCHLIST_TOOL_JS]) {
      expect(js).toContain("function renderDist");
      expect(js).toContain('renderDist(document.getElementById("dist")');
      expect(js).toContain('"data-concern"');
    }
    expect(DIST_CSS).toContain("min-height:44px");
  });
});
