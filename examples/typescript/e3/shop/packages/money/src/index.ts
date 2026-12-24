declare const brand: unique symbol;
export type Cents = number & { readonly [brand]: "Cents" };

export function cents(amount: number): Cents {
  if (!Number.isInteger(amount)) throw new RangeError(`bad cents: ${amount}`);
  return amount as Cents;
}

export function format(amount: Cents): string {
  return `$${(amount / 100).toFixed(2)}`;
}
