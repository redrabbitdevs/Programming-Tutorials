function concat<A extends unknown[], B extends unknown[]>(
  a: [...A],
  b: [...B],
): [...A, ...B] {
  return [...a, ...b];
}

const row = concat([1, "Ada"], [true]);
console.log(row[1].toUpperCase(), row[2]);
