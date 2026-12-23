function best<T extends { score: number }>(items: T[]): T | undefined {
  let winner: T | undefined;
  for (const item of items) {
    if (!winner || item.score > winner.score) {
      winner = item;
    }
  }
  return winner;
}

const players = [
  { name: "Kim", score: 7 },
  { name: "Ash", score: 9 },
];
console.log(best(players)?.name);
