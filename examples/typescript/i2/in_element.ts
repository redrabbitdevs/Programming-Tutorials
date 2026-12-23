type ElementOf<T> = T extends (infer Item)[] ? Item : never;

const n: ElementOf<number[]> = 1;
const s: ElementOf<string[][]> = ["a"];

console.log(n, s);
