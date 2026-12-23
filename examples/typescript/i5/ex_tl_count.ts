const words = "to be or not to be".split(" ");
const counts = new Map<string, number>();

for (const word of words) {
  counts.set(word, counts.getOrInsert(word, 0) + 1);
}

console.log([...counts].map(([w, n]) => `${w}=${n}`).join(" "));
export {};
