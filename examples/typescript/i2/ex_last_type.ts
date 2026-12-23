type Last<T> = T extends [...unknown[], infer L] ? L : never;

const end: Last<[1, 2, "z"]> = "z";
console.log(end);
