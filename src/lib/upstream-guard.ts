// Per-isolate Companies House circuit breaker.
// After repeated upstream failures in a short window, fail fast with Retry-After
// so we do not amplify outages into more CH traffic. State is isolate-local only.

const WINDOW_MS = 60_000;
const OPEN_AFTER = 5;
const COOLDOWN_MS = 30_000;
/** /status.degraded when breaker open or last upstream error within this window. */
export const DEGRADED_RECENT_MS = 5 * 60_000;

// Rate-limited is not a trip signal — clients already get Retry-After; conflating
// with hard outages would turn CH 429 storms into opaque 503s mid-request.
const TRIP_KINDS = new Set(["timeout", "upstream_error", "upstream_auth"]);

let failureTimes: number[] = [];
let openUntil = 0;

export type CircuitState = {
  open: boolean;
  retry_after_seconds: number;
  recent_failures: number;
  open_until: string | null;
};

export function noteUpstreamFailure(kind: string, now = Date.now()): void {
  if (!TRIP_KINDS.has(kind)) return;
  failureTimes.push(now);
  failureTimes = failureTimes.filter((t) => now - t < WINDOW_MS);
  if (failureTimes.length >= OPEN_AFTER) {
    openUntil = Math.max(openUntil, now + COOLDOWN_MS);
  }
}

/** Soft heal: clear recent failure streak after a successful upstream fetch (cooldown still applies if open). */
export function noteUpstreamSuccess(): void {
  failureTimes = [];
}

export function circuitState(now = Date.now()): CircuitState {
  failureTimes = failureTimes.filter((t) => now - t < WINDOW_MS);
  if (now < openUntil) {
    return {
      open: true,
      retry_after_seconds: Math.max(1, Math.ceil((openUntil - now) / 1000)),
      recent_failures: failureTimes.length,
      open_until: new Date(openUntil).toISOString(),
    };
  }
  return {
    open: false,
    retry_after_seconds: 0,
    recent_failures: failureTimes.length,
    open_until: null,
  };
}

export function isDegraded(
  lastError: { kind: string; at: string } | null,
  now = Date.now()
): boolean {
  if (circuitState(now).open) return true;
  if (!lastError?.at) return false;
  const at = Date.parse(lastError.at);
  return Number.isFinite(at) && now - at < DEGRADED_RECENT_MS;
}

/** Test helper */
export function resetUpstreamGuardForTests(): void {
  failureTimes = [];
  openUntil = 0;
}
