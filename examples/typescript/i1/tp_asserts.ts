function assertString(value: unknown): asserts value is string {
  if (typeof value !== "string") {
    throw new TypeError("not a string");
  }
}

function shout(value: unknown): string {
  assertString(value);
  return value.toUpperCase();
}

console.log(shout("hi"));
