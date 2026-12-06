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

export type MarketingTagEnv = {
  GOOGLE_ADS_ID?: string;
  GOOGLE_ADS_CONVERSION_LABEL?: string;
};

/** Normalise Owner-provided Google Ads ID to `AW-…` or null if unsafe/unset. */
export function normalisedGoogleAdsId(raw: string | undefined): string | null {
  const t = typeof raw === "string" ? raw.trim() : "";
  if (!t) return null;
  if (/^AW-[0-9]{6,12}$/.test(t)) return t;
  if (/^[0-9]{6,12}$/.test(t)) return `AW-${t}`;
  return null;
}

export function safeGoogleAdsConversionLabel(raw: string | undefined): string | null {
  const t = typeof raw === "string" ? raw.trim() : "";
  if (!t || !/^[A-Za-z0-9_-]{4,64}$/.test(t)) return null;
  return t;
}

/** First-party JS config for gtag — avoids inline scripts under CSP. */
export function marketingTagsJs(env: MarketingTagEnv): string | null {
  const adsId = normalisedGoogleAdsId(env.GOOGLE_ADS_ID);
  if (!adsId) return null;
  const label = safeGoogleAdsConversionLabel(env.GOOGLE_ADS_CONVERSION_LABEL);
  const lines = [
    "window.dataLayer=window.dataLayer||[];",
    "function gtag(){dataLayer.push(arguments);}",
    "gtag('js',new Date());",
    `gtag('config','${adsId}');`,
  ];
  if (label) {
    lines.push(`gtag('event','conversion',{'send_to':'${adsId}/${label}'});`);
  }
  return lines.join("\n") + "\n";
}

/** Inject Google Ads gtag loader + /marketing-tags.js when GOOGLE_ADS_ID is set. */
export function withOptionalGoogleAdsTags(html: string, env: MarketingTagEnv): string {
  const adsId = normalisedGoogleAdsId(env.GOOGLE_ADS_ID);
  if (!adsId || !marketingTagsJs(env)) return html;
  if (html.includes("googletagmanager.com/gtag/js")) return html;
  const snippet =
    `<script async src="https://www.googletagmanager.com/gtag/js?id=${adsId}"></script>\n` +
    `<script defer src="/marketing-tags.js"></script>\n`;
  const idx = html.lastIndexOf("</body>");
  if (idx === -1) return html + snippet;
  return html.slice(0, idx) + snippet + html.slice(idx);
}

export type HtmlCspEnv = MarketingTagEnv & { CF_WEB_ANALYTICS_TOKEN?: string };

/**
 * HTML CSP for product pages.
 * Always allow Cloudflare Web Analytics hosts: the zone may inject
 * `beacon.min.js` even when `CF_WEB_ANALYTICS_TOKEN` is unset on the Worker.
 * When Google Ads ID is configured, allow gtag / doubleclick hosts.
 */
export function htmlCspWithOptionalWa(envOrToken?: HtmlCspEnv | string): string {
  const env: HtmlCspEnv =
    typeof envOrToken === "string" || envOrToken === undefined
      ? { CF_WEB_ANALYTICS_TOKEN: envOrToken }
      : envOrToken;
  const google = Boolean(normalisedGoogleAdsId(env.GOOGLE_ADS_ID));
  const scriptExtra = google
    ? " https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com"
    : "";
  const imgExtra = google
    ? " https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com https://googleads.g.doubleclick.net"
    : "";
  const connectExtra = google
    ? " https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com https://googleads.g.doubleclick.net"
    : "";
  return (
    "default-src 'self'; " +
    `script-src 'self' https://static.cloudflareinsights.com${scriptExtra}; ` +
    "style-src 'self' 'unsafe-inline'; " +
    `img-src 'self' data:${imgExtra}; ` +
    `connect-src 'self' https://cloudflareinsights.com https://*.cloudflareinsights.com${connectExtra}; ` +
    "base-uri 'none'; form-action 'self'; frame-ancestors 'none'"
  );
}
