// HTTP helpers: JSON/error responses, CORS, security headers, HTML escaping.

export const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
  "Access-Control-Max-Age": "86400",
};

export const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
  "Strict-Transport-Security": "max-age=31536000",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

/** Honest stub until domain/auth rate limits ship (T046). Upstream CH 429 still sets Retry-After. */
export const RATE_LIMIT_STUB_HEADERS: Record<string, string> = {
  "X-UKCI-Client-RateLimit": "not_enforced",
};

const JSON_CSP = "default-src 'none'; frame-ancestors 'none'";
/** Default HTML CSP — allows Cloudflare Insights (zone or Worker beacon). */
export const HTML_CSP =
  "default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://cloudflareinsights.com https://*.cloudflareinsights.com; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";

export function withStandardHeaders(
  res: Response,
  opts: { cors?: boolean; htmlCsp?: string } = {}
): Response {
  const headers = new Headers(res.headers);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) headers.set(k, v);
  for (const [k, v] of Object.entries(RATE_LIMIT_STUB_HEADERS)) {
    if (!headers.has(k)) headers.set(k, v);
  }
  if (opts.cors !== false) for (const [k, v] of Object.entries(CORS_HEADERS)) headers.set(k, v);
  const ct = headers.get("Content-Type") || "";
  if (!headers.has("Content-Security-Policy")) {
    const htmlCsp = opts.htmlCsp || HTML_CSP;
    headers.set("Content-Security-Policy", ct.includes("text/html") ? htmlCsp : JSON_CSP);
  }
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

export function json(data: unknown, status = 200, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": status === 200 ? "public, max-age=300" : "no-store",
      ...extra,
    },
  });
}

export function errorJson(
  status: number,
  code: string,
  message: string,
  extra: Record<string, unknown> = {},
  headers: Record<string, string> = {}
): Response {
  return json({ error: message, code, ...extra }, status, headers);
}

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function csvCell(value: unknown): string {
  const s = String(value ?? "");
  // Neutralise spreadsheet formula injection and quote when needed.
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}
