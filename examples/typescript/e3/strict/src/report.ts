import { priceOf } from "./prices.ts";
import type { Item } from "./stock.ts";

export function first(items: Item[]): string {
  return items[0].name;
}

export function value(items: Item[]): number {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].qty * priceOf(items[i].sku);
  }
  return total;
}
