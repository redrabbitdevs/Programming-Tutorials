import type { CreateLink, Link } from "../shared/api.ts";
import type { parseCreateLink, parseLink } from "../shared/api.ts";
import type { ShortCode, toShortCode } from "../shared/links.ts";

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;
type Expect<T extends true> = T;
type Parsed = Extract<ReturnType<typeof parseCreateLink>, { ok: true }>;

export type Tests = [
  Expect<Equal<ReturnType<typeof toShortCode>, ShortCode | null>>,
  Expect<Equal<ReturnType<typeof parseLink>, Link | null>>,
  Expect<Equal<Parsed["value"], CreateLink>>,
];

// @ts-expect-error a plain string is not a ShortCode
export const code: ShortCode = "g8";
