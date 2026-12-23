function size<T extends { length: number }>(value: T): number {
  return value.length;
}

console.log(size(42));
