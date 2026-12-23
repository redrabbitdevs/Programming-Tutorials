import { total, type Line } from "./cart.ts";
import { format } from "./money.ts";

function receipt(lines: readonly Line[]): string {
  const rows = lines.map((l) => `${l.name} x${l.qty}`);
  return [...rows, `total ${format(total(lines))}`].join("\n");
}

console.log(receipt([{ name: "tea", price: 250, qty: 2 }]));
