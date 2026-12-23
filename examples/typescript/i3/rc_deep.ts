type DeepReadonly<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;

type Config = { server: { hosts: string[] }; log: () => void };

const config: DeepReadonly<Config> = {
  server: { hosts: ["a"] },
  log: () => console.log("ok"),
};

// @ts-expect-error: nested arrays are readonly
config.server.hosts.push("b");
// @ts-expect-error: nested properties are readonly
config.server.hosts = [];

config.log();
