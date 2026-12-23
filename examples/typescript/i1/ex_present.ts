function assertPresent<T>(value: T): asserts value is NonNullable<T> {
  if (value === null || value === undefined) {
    throw new Error("missing value");
  }
}

const stock = new Map([["a", 2]]);
const a = stock.get("a");
assertPresent(a);
console.log(a * 2);

try {
  assertPresent(stock.get("z"));
} catch (error) {
  console.log(error instanceof Error ? error.message : error);
}
