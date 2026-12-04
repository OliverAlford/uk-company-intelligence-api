// Public origin helpers for domain cutover.
// When PUBLIC_* unset, keep host-agnostic relative docs (workers.dev safe).
// See engineering/DOMAIN_CUTOVER_PLAN.md.

export const LEGACY_WORKERS_ORIGIN = "https://company-api.ukcompanyintel.workers.dev";
export const PLANNED_SITE_ORIGIN = "https://ukcompanyintelligence.com";
export const PLANNED_API_ORIGIN = "https://api.ukcompanyintelligence.com";

export type PublicOriginEnv = {
  PUBLIC_SITE_ORIGIN?: string;
  PUBLIC_API_ORIGIN?: string;
};

function cleanOrigin(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const v = raw.trim().replace(/\/+$/, "");
  if (!/^https:\/\/[a-z0-9.-]+$/i.test(v)) return null;
  return v;
}

/** Configured site origin, or null when unset (host-agnostic mode). */
export function configuredSiteOrigin(env: PublicOriginEnv = {}): string | null {
  return cleanOrigin(env.PUBLIC_SITE_ORIGIN);
}

/** Configured API origin, or null when unset. */
export function configuredApiOrigin(env: PublicOriginEnv = {}): string | null {
  return cleanOrigin(env.PUBLIC_API_ORIGIN) || configuredSiteOrigin(env);
}

/** Effective site origin for absolute URLs (falls back to workers.dev). */
export function siteOrigin(env: PublicOriginEnv = {}): string {
  return configuredSiteOrigin(env) || LEGACY_WORKERS_ORIGIN;
}

/** Effective API origin for absolute URLs (falls back to workers.dev). */
export function apiOrigin(env: PublicOriginEnv = {}): string {
  return configuredApiOrigin(env) || LEGACY_WORKERS_ORIGIN;
}

/** Absolute URL on the site origin. */
export function siteUrl(path: string, env: PublicOriginEnv = {}): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${siteOrigin(env)}${p === "/" ? "/" : p}`;
}

/** Absolute URL on the API origin. */
export function apiUrl(path: string, env: PublicOriginEnv = {}): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${apiOrigin(env)}${p === "/" ? "/" : p}`;
}

export function openApiServers(env: PublicOriginEnv = {}): Array<{ url: string; description: string }> {
  const configured = configuredApiOrigin(env);
  if (!configured) {
    return [{ url: LEGACY_WORKERS_ORIGIN, description: "Production" }];
  }
  const servers = [{ url: configured, description: "Production API" }];
  if (configured !== LEGACY_WORKERS_ORIGIN) {
    servers.push({ url: LEGACY_WORKERS_ORIGIN, description: "Legacy workers.dev (fallback)" });
  }
  return servers;
}

/** Sitemap XML: relative paths until PUBLIC_SITE_ORIGIN is set, then absolute. */
export function absoluteSitemapXml(paths: string[], env: PublicOriginEnv = {}): string {
  const origin = configuredSiteOrigin(env);
  const locs = paths.map((p) => {
    const path = p.startsWith("/") ? p : `/${p}`;
    const loc = origin ? `${origin}${path === "/" ? "/" : path}` : path === "/" ? "/" : path;
    return `  <url><loc>${loc}</loc></url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${locs.join("\n")}
</urlset>
`;
}

/** robots.txt: relative Sitemap until PUBLIC_SITE_ORIGIN is set. */
export function robotsTxt(env: PublicOriginEnv = {}): string {
  const origin = configuredSiteOrigin(env);
  const sitemap = origin ? `${origin}/sitemap.xml` : "/sitemap.xml";
  return `User-agent: *\nAllow: /\nSitemap: ${sitemap}\n`;
}
