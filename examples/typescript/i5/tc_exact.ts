type Options = { timeout?: number };

const defaults = { timeout: 100 };
const mine: Options = { timeout: undefined };

console.log({ ...defaults, ...mine }.timeout);
export {};
