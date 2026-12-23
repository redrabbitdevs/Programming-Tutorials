import type { Equal, Expect } from "./tt_assert.ts";

type Paths<T> = {
  [K in keyof T & string]: T[K] extends object
    ? K | `${K}.${Paths<T[K]>}`
    : K;
}[keyof T & string];

type Config = { db: { host: string; port: number }; debug: boolean };

export type PathsCases = [
  Expect<Equal<Paths<{ a: 1 }>, "a">>,
  Expect<Equal<Paths<Config>, "db" | "db.host" | "db.port" | "debug">>,
];

// @ts-expect-error a misspelt path is not a Path
export const typo: Paths<Config> = "db.hots";
