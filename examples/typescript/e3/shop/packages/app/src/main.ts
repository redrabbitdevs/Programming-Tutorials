import { total, type Line } from "@shop/cart";
import { cents, format } from "@shop/money";

const lines: Line[] = [
  { name: "tea", price: cents(450), quantity: 2 },
  { name: "mug", price: cents(1200), quantity: 1 },
];
console.log(`${lines.length} lines, total ${format(total(lines))}`);
