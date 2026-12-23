import type { Equal, Expect } from "./tt_assert.ts";
import { orderId, type OrderId, type UserId } from "./br_ids.ts";

export type BrandCases = [
  Expect<Equal<Equal<UserId, OrderId>, false>>,
  Expect<Equal<ReturnType<typeof orderId>, OrderId>>,
];

export function rejectsPlainStrings(): void {
  // @ts-expect-error a plain string is not an OrderId
  const id: OrderId = "o_1";
}
