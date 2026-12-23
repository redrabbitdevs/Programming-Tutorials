function groupBy<T>(
  items: T[],
  keyOf: (item: T) => string,
): Record<string, T[]> {
  const groups: Record<string, T[]> = {};
  for (const item of items) {
    (groups[keyOf(item)] ??= []).push(item);
  }
  return groups;
}

const fruit = ["apple", "avocado", "banana"];
console.log(groupBy(fruit, (word) => word[0]));
