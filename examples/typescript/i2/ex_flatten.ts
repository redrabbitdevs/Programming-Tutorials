type Flatten<T> = T extends unknown[] ? T[number] : T;

const a: Flatten<number[]> = 1;
const b: Flatten<string> = "a";
console.log(a, b);
