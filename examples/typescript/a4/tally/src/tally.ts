export type Tally = Readonly<Record<string, number>>;

export function vote(tally: Tally, option: string): Tally {
  return { ...tally, [option]: (tally[option] ?? 0) + 1 };
}

export function leader(tally: Tally): string | undefined {
  const entries = Object.entries(tally);
  entries.sort(([, a], [, b]) => b - a);
  return entries[0]?.[0];
}
