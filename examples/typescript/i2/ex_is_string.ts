type IsString<T> = [T] extends [string] ? "yes" : "no";

const a: IsString<"a" | "b"> = "yes";
const b: IsString<"a" | 1> = "no";
console.log(a, b);
