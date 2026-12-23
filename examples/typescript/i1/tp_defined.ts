function isDefined<T>(value: T): value is NonNullable<T> {
  return value !== null && value !== undefined;
}

const input = [3, null, 0, undefined, 8];
const numbers = input.filter(isDefined);

console.log(numbers.map((n) => n.toFixed(1)));
