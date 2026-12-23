import type { Equal } from "./tt_assert.ts";

type Mutual<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;

const loose1: Mutual<any, string> = true;
const loose2: Mutual<{ readonly id: 1 }, { id: 1 }> = true;

const strict1: Equal<any, string> = false;
const strict2: Equal<{ readonly id: 1 }, { id: 1 }> = false;

console.log(loose1, loose2, strict1, strict2);
