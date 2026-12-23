function sorted(values: readonly number[]): number[] {
  return values.toSorted((a, b) => a - b);
}

const times = [31, 4, 12] as const;
console.log(sorted(times));
console.log(times);
