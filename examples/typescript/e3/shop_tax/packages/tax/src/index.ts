import { cents, type Cents } from "@shop/money";

export function tax(amount: Cents, percent: number): Cents {
  return cents(Math.round((amount * percent) / 100));
}
