type ToArrayWhole<T> = [T] extends [unknown] ? T[] : never;

const mixed: ToArrayWhole<string | number> = ["a", 1];
console.log(mixed);
