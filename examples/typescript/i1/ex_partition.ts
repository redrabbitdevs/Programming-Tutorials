function partition<T>(items: T[], keep: (item: T) => boolean): [T[], T[]] {
  const yes: T[] = [];
  const no: T[] = [];
  for (const item of items) {
    (keep(item) ? yes : no).push(item);
  }
  return [yes, no];
}

const [big, small] = partition([5, 12, 8, 30], (n) => n > 10);
console.log(big, small);
