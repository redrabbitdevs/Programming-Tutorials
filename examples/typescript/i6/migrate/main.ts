import { total, type Line } from "./cart.ts";
import { format } from "./money.ts";

const lines: Line[] = [
  { name: "tea", price: 250, qty: 2 },
  { name: "cake", price: 400, qty: 1 },
];

console.log(format(total(lines)));
