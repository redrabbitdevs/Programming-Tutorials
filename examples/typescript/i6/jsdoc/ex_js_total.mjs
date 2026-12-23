// @ts-check

/** @typedef {{ name: string, price: number, qty: number }} Line */

/** @param {readonly Line[]} lines */
function total(lines) {
  return lines.reduce((sum, line) => sum + line.price * line.qty, 0);
}

console.log(total([
  { name: "tea", price: 3, qty: 2 },
  { name: "cake", price: 4, qty: 1 },
]));
