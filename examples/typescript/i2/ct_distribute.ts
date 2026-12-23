type ToArray<T> = T extends unknown ? T[] : never;

const mixed: ToArray<string | number> = ["a", 1];
console.log(mixed);
