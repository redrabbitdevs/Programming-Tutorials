import type { Equal, Expect } from "./tt_assert.ts";
import { buildPath, type Params } from "./sp_route.ts";

export type ParamsCases = [
  Expect<Equal<Params<"/users/:id">, "id">>,
  Expect<Equal<Params<"/a/:x/b/:y">, "x" | "y">>,
  Expect<Equal<Params<"/about">, never>>,
];

export function rejectsMissingParams(): void {
  // @ts-expect-error postId is missing
  buildPath("/users/:id/posts/:postId", { id: "7" });
}
