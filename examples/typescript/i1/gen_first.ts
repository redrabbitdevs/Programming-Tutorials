function first<T>(items: T[]): T | undefined {
  return items[0];
}

const leader = first(["Ada", "Linus"]);
const score = first([98, 71]);

console.log(leader?.toUpperCase());
console.log(score?.toFixed(1));
