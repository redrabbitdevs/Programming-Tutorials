function last<T>(items: T[]): T | undefined {
  return items.at(-1);
}

console.log(last([1, 2, 3]));
console.log(last([]));
