function measure(value: string | number[]): number {
  const isText = typeof value === "string";

  if (isText) {
    return value.length;
  }
  return value.reduce((sum, n) => sum + n, 0);
}

console.log(measure("abc"), measure([1, 2]));
