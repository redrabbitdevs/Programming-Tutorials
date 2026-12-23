type Unbox<T> = T extends { value: infer V } ? V : never;

const n: Unbox<{ value: number }> = 5;
console.log(n);
