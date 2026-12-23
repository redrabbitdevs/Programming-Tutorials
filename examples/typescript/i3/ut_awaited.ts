async function loadScores() {
  return [90, 72, 85];
}

type Scores = Awaited<ReturnType<typeof loadScores>>;

function best(scores: Scores): number {
  return Math.max(...scores);
}

console.log(best(await loadScores()));
export {};
