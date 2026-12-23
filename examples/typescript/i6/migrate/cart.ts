import type { Cents } from "./money.ts";

export interface Line {
  name: string;
  price: Cents;
  qty: number;
}

export function total(lines: readonly Line[]): Cents {
  return lines.reduce((sum, line) => sum + line.price * line.qty, 0);
}
