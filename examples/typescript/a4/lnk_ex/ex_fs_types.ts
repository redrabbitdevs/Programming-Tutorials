import type { Link } from "../lnk/shared/api.ts";
import { encodeId, type ShortCode } from "../lnk/shared/links.ts";
import type { Store } from "../lnk/server/store.ts";

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;
type Expect<T extends true> = T;

type _get = Expect<Equal<Parameters<Store["get"]>[0], ShortCode>>;
type _code = Expect<Equal<Link["code"], ShortCode>>;

declare const store: Store;
// @ts-expect-error a plain string is not a ShortCode
const check = () => store.get("g8");

console.log("types ok", encodeId(1000), typeof check);
