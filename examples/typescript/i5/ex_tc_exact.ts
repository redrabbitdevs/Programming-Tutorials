type Options = { timeout?: number; retries?: number };

function build(timeout: number | undefined): Options {
  const options: Options = { retries: 2 };
  if (timeout !== undefined) options.timeout = timeout;
  return options;
}

const defaults = { timeout: 100, retries: 0 };
console.log({ ...defaults, ...build(undefined) });
console.log({ ...defaults, ...build(500) });
export {};
