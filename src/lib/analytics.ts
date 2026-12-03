// Cloudflare Web Analytics beacon helpers (cookieless).
// Token is Owner-gated (CF dashboard). Until set, HTML ships without the beacon.

const WA_SCRIPT = "https://static.cloudflareinsights.com/beacon.min.js";

/** HTML CSP that permits the WA beacon when enabled. */
export const HTML_CSP_WITH_WEB_ANALYTICS =
  "default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://cloudflareinsights.com; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";

export function webAnalyticsSnippet(token: string | undefined | null): string {
  const t = (token || "").trim();
  if (!t || !/^[a-zA-Z0-9_-]{8,128}$/.test(t)) return "";
  // Cloudflare's standard SPA-safe beacon tag.
  return `<script defer src='${WA_SCRIPT}' data-cf-beacon='{"token":"${t}"}'></script>`;
}

/** Inject beacon before </body> when a valid token is configured. */
export function withWebAnalytics(html: string, token: string | undefined | null): string {
  const snip = webAnalyticsSnippet(token);
  if (!snip) return html;
  if (html.includes("static.cloudflareinsights.com/beacon.min.js")) return html;
  if (/<\/body>/i.test(html)) return html.replace(/<\/body>/i, `${snip}</body>`);
  return html + snip;
}
