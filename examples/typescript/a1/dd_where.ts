type ViaParam<T> = T extends string ? "text" : "other";
type Inline = string | number extends string ? "text" : "other";
type Wrapped<T> = T[] extends string[] ? "text" : "other";

const a: ViaParam<string | number>[] = ["text", "other"];
const b: Inline = "other";
const c: Wrapped<string | number> = "other";

console.log(a, b, c);
