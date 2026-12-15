import { describe, expect, it } from "vitest";
import { buildXlsx } from "../src/lib/xlsx-zip";
import { parseXlsxColumnA, sheetColumnA } from "../src/lib/xlsx-read";

describe("xlsx column A reader", () => {
  it("parses inlineStr cells from buildXlsx output", async () => {
    const bytes = buildXlsx([
      ["Company Number"],
      ["00445790"],
      ["13508008"],
      ["03977902"],
    ]);
    const values = await parseXlsxColumnA(bytes);
    expect(values).toEqual(["00445790", "13508008", "03977902"]);
  });

  it("reads shared-string style cells from sheet XML", () => {
    const sst = ["00445790", "Company Number", "13508008"];
    const xml = `<sheetData>
      <row r="1"><c r="A1" t="s"><v>1</v></c></row>
      <row r="2"><c r="A2" t="s"><v>0</v></c></row>
      <row r="3"><c r="A3" t="s"><v>2</v></c></row>
    </sheetData>`;
    expect(sheetColumnA(xml, sst)).toEqual(["00445790", "13508008"]);
  });
});
