type Options = { retries?: number; verbose?: boolean };

const fromFile = { retry: 3 };
const options: Options = fromFile;
console.log(options);
