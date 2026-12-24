export type Counts = Map<string, number>;

export function tally(words: readonly string[]): Counts {
  const counts: Counts = new Map();
  for (const word of words) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return counts;
}
