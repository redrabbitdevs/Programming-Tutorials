declare const brand: unique symbol;
type Brand<T, Name extends string> = T & { readonly [brand]: Name };

export type UserId = Brand<string, "UserId">;
export type OrderId = Brand<string, "OrderId">;

export function userId(raw: string): UserId {
  if (!raw.startsWith("u_")) throw new Error(`not a user id: ${raw}`);
  return raw as UserId;
}

export function orderId(raw: string): OrderId {
  if (!raw.startsWith("o_")) throw new Error(`not an order id: ${raw}`);
  return raw as OrderId;
}
