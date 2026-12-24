function countKeys(value: object): number {
  return Object.keys(value).length;
}

console.log(countKeys([1, 2]), countKeys({ a: 1, b: 2, c: 3 }));
console.log(countKeys(() => {}));

export function neverCalled(): void {
  // @ts-expect-error numbers are primitives
  countKeys(42);
  // @ts-expect-error null is not an object type
  countKeys(null);
}
