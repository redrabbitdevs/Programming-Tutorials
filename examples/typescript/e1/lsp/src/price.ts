const prices = new Map([
  ["tea", 3],
  ["cake", 5],
]);

export const total = [...prices.values()].reduce((sum, p) => sum + p, 0);
console.log(total);
