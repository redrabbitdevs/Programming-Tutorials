import { cents, type Cents } from "@shop/money";

export type Line = { name: string; price: Cents; quantity: number };

export function total(lines: readonly Line[]): Cents {
  return cents(lines.reduce((sum, l) => sum + l.price * l.quantity, 0));
}
