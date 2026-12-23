import type { Equal, Expect } from "./tt_assert.ts";

type Created = { kind: "created"; id: string; name: string };
type Deleted = { kind: "deleted"; id: string };

type DropId<T> = T extends unknown ? Omit<T, "id"> : never;

export type DropIdCases = [
  Expect<
    Equal<
      DropId<Created | Deleted>,
      Omit<Created, "id"> | Omit<Deleted, "id">
    >
  >,
];
