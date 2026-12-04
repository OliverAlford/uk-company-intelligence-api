/** Public host helpers for brand cutover (`ukcompanyintelligence.com`). */

/** Canonical public API origin (custom domain live). workers.dev remains a preview fallback. */
export const FALLBACK_ORIGIN = "https://api.ukcompanyintelligence.com";
export const PREVIEW_ORIGIN = "https://company-api.ukcompanyintel.workers.dev";
export const BRAND_APEX = "ukcompanyintelligence.com";
export const BRAND_API_HOST = "api.ukcompanyintelligence.com";
export const BRAND_WWW = "www.ukcompanyintelligence.com";

export function requestOrigin(request: Request): string {
  try {
    return new URL(request.url).origin;
  } catch {
    return FALLBACK_ORIGIN;
  }
}

export function isBrandHostname(hostname: string): boolean {
  const h = hostname.toLowerCase();
  return h === BRAND_APEX || h === BRAND_API_HOST || h === BRAND_WWW;
}

/** Prefer the request host so brand + workers.dev + previews all self-describe. */
export function publicOrigin(request: Request): string {
  return requestOrigin(request);
}

export function rewriteOriginPlaceholders(body: string, origin: string): string {
  return body
    .split(FALLBACK_ORIGIN)
    .join(origin)
    .split(PREVIEW_ORIGIN)
    .join(origin);
}

export function absoluteSitemap(origin: string, paths: string[]): string {
  const locs = ["/", "/llms.txt", "/openapi.json", ...paths]
    .map((p) => `  <url><loc>${origin}${p === "/" ? "/" : p}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${locs}
</urlset>
`;
}

export function robotsTxt(origin: string): string {
  return `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`;
}

/** Cloudflare Web Analytics beacon — only when Owner sets CF_WEB_ANALYTICS_TOKEN. */
export function withOptionalWaBeacon(html: string, token: string | undefined): string {
  const t = typeof token === "string" ? token.trim() : "";
  if (!t || !/^[a-zA-Z0-9_-]+$/.test(t)) return html;
  if (html.includes("cloudflareinsights.com/beacon.min.js")) return html;
  const snippet =
    `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${t}"}'></script>\n`;
  const idx = html.lastIndexOf("</body>");
  if (idx === -1) return html + snippet;
  return html.slice(0, idx) + snippet + html.slice(idx);
}

export function htmlCspWithOptionalWa(token: string | undefined): string {
  const base =
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";
  const t = typeof token === "string" ? token.trim() : "";
  if (!t) return base;
  return (
    "default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; " +
    "style-src 'self' 'unsafe-inline'; img-src 'self' data:; " +
    "connect-src 'self' https://cloudflareinsights.com https://*.cloudflareinsights.com; " +
    "base-uri 'none'; form-action 'self'; frame-ancestors 'none'"
  );
}
