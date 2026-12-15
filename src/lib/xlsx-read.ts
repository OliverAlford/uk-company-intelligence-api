// Minimal XLSX column-A reader (Workers-safe). Supports store + deflate-raw ZIP entries
// and sharedStrings / inlineStr / plain <v> cells. Used by API multipart upload and
// mirrored in /tools/bulk-screen.js for browser uploads.

function u16(v: Uint8Array, o: number): number {
  return v[o]! | (v[o + 1]! << 8);
}

function u32(v: Uint8Array, o: number): number {
  return (v[o]! | (v[o + 1]! << 8) | (v[o + 2]! << 16) | (v[o + 3]! << 24)) >>> 0;
}

async function inflateRaw(bytes: Uint8Array): Promise<Uint8Array> {
  if (typeof DecompressionStream === "undefined") {
    throw new Error("deflate-raw inflation is not available in this runtime");
  }
  const ds = new DecompressionStream("deflate-raw");
  const stream = new Blob([bytes]).stream().pipeThrough(ds);
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function unzip(buf: Uint8Array): Promise<Record<string, Uint8Array>> {
  const files: Record<string, Uint8Array> = {};
  let o = 0;
  while (o + 30 < buf.length && u32(buf, o) === 0x04034b50) {
    const method = u16(buf, o + 8);
    const comp = u32(buf, o + 18);
    const nlen = u16(buf, o + 26);
    const xlen = u16(buf, o + 28);
    const name = new TextDecoder().decode(buf.subarray(o + 30, o + 30 + nlen));
    const start = o + 30 + nlen + xlen;
    const data = buf.subarray(start, start + comp);
    let out = data;
    if (method === 8) out = await inflateRaw(data);
    else if (method !== 0) throw new Error(`Unsupported XLSX compression method ${method}`);
    files[name] = out;
    o = start + comp;
  }
  return files;
}

function xmlText(s: string): string {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function sharedStrings(xml: string): string[] {
  const out: string[] = [];
  const re = /<si\b[^>]*>([\s\S]*?)<\/si>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml))) {
    const parts: string[] = [];
    const tre = /<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g;
    let t: RegExpExecArray | null;
    while ((t = tre.exec(m[1]!))) parts.push(xmlText(t[1]!));
    out.push(parts.join(""));
  }
  return out;
}

/** Read non-empty values from column A (skip a header like "Company Number"). */
export function sheetColumnA(xml: string, sst: string[]): string[] {
  const rows: string[] = [];
  const re = /<c\s+r="A(\d+)"([^>]*)>([\s\S]*?)<\/c>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml))) {
    const attrs = m[2] || "";
    const body = m[3] || "";
    let val = "";
    if (/t="inlineStr"/.test(attrs)) {
      const im = /<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/.exec(body);
      val = im ? xmlText(im[1]!) : "";
    } else {
      const vm = /<v>([\s\S]*?)<\/v>/.exec(body);
      val = vm ? vm[1]!.trim() : "";
      if (/t="s"/.test(attrs) && val !== "") val = sst[Number(val)] || "";
    }
    if (val && !/^company\s*(number|name)?$/i.test(val.trim())) rows.push(val.trim());
  }
  return rows;
}

/** Parse an .xlsx ArrayBuffer / Uint8Array and return column-A cell strings. */
export async function parseXlsxColumnA(input: ArrayBuffer | Uint8Array): Promise<string[]> {
  const buf = input instanceof Uint8Array ? input : new Uint8Array(input);
  const files = await unzip(buf);
  const sstXml = files["xl/sharedStrings.xml"]
    ? new TextDecoder().decode(files["xl/sharedStrings.xml"])
    : "";
  const sst = sstXml ? sharedStrings(sstXml) : [];
  const sheetName =
    Object.keys(files).find((k) => /^xl\/worksheets\/sheet1\.xml$/i.test(k)) ||
    Object.keys(files).find((k) => /^xl\/worksheets\/sheet\d+\.xml$/i.test(k));
  if (!sheetName) throw new Error("No worksheet found in Excel file");
  const sheetXml = new TextDecoder().decode(files[sheetName]!);
  const values = sheetColumnA(sheetXml, sst);
  if (!values.length) throw new Error("No values found in column A");
  return values;
}
