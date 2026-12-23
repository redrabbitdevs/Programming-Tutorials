import { format } from "./money.ts";

const prices = new Map<string, number>([["tea", 250]]);

function priceOf(name: string): string {
  const cents = prices.get(name);
  return cents === undefined ? "unknown" : format(cents);
}

console.log(priceOf("tea"), priceOf("coffee"));
