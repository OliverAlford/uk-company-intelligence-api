// Shared concern ranking for bulk sort + historical concern_delta.

export const CONCERN_RANK: Record<string, number> = {
  severe: 6,
  high: 5,
  elevated: 4,
  not_trading: 3,
  not_assessed: 2,
  low: 1,
};

export type ConcernDirection = "worsened" | "improved" | "unchanged" | "incomparable";

export function concernDirection(prior: string, current: string): ConcernDirection {
  const a = CONCERN_RANK[prior];
  const b = CONCERN_RANK[current];
  if (a == null || b == null) return "incomparable";
  if (b > a) return "worsened";
  if (b < a) return "improved";
  return "unchanged";
}
