import { total, type Line } from "@shop/cart";
import { cents, format } from "@shop/money";
import { tax } from "@shop/tax";

const lines: Line[] = [
  { name: "tea", price: cents(450), quantity: 2 },
  { name: "mug", price: cents(1200), quantity: 1 },
];
const subtotal = total(lines);
const vat = tax(subtotal, 8);
const due = cents(subtotal + vat);
console.log(`${format(subtotal)} + ${format(vat)} tax = ${format(due)}`);
