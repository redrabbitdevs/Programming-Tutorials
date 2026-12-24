export type Votes = Record<string, number>;

export function total(votes: Votes): number {
  return Object.values(votes).reduce((sum, n) => sum + n, 0);
}
