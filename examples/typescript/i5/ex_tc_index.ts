function lastScore(scores: readonly number[]): number {
  const last = scores.at(-1);
  return last ?? 0;
}

console.log(lastScore([90, 72]), lastScore([]));
export {};
