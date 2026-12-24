import type { Link } from "../lnk/shared/api.ts";

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;
type Expect<T extends true> = T;

declare function parseLink(body: unknown): Link | undefined;

export type Tests = [Expect<Equal<ReturnType<typeof parseLink>, Link | null>>];
