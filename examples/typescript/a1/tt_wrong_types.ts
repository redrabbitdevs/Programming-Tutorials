import type { Equal, Expect } from "./tt_assert.ts";
import type { Params } from "./sp_route.ts";

export type ParamsCases = [
  Expect<Equal<Params<"/a/:x/b/:y">, "x">>,
];
