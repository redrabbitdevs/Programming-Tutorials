type Flags<Name extends string> = { [K in Name]: boolean };

const flags: Flags<"dark" | "beta"> = { dark: true, beta: false };

console.log(flags);
