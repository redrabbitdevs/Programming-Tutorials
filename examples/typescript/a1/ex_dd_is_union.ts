type IsUnion<T, Whole = T> =
  T extends unknown ? ([Whole] extends [T] ? false : true) : never;

const one: IsUnion<"a"> = false;
const two: IsUnion<"a" | "b"> = true;
const flag: IsUnion<boolean> = true;

console.log(one, two, flag);
