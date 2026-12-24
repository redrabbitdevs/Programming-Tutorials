import { priceOf } from "./prices.ts";
import type { Item } from "./stock.ts";

export function first(items: Item[]): string {
  return items[0]?.name ?? "(none)";
}

export function value(items: Item[]): number {
  let total = 0;
  for (const item of items) total += item.qty * priceOf(item.sku);
  return total;
}
