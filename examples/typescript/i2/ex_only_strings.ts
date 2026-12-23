type OnlyStrings<T> = T extends string ? T : never;

const kept: OnlyStrings<"a" | 1 | "b" | true>[] = ["a", "b"];
console.log(kept);
