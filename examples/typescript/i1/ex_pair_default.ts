type Pair<A, B = A> = [A, B];

const point: Pair<number> = [1, 2];
const flag: Pair<string, boolean> = ["on", true];

console.log(point);
console.log(flag);
