type Item = { name: string; price: number; count: number };

function value(items: readonly Item[]): number {
  return items.reduce((sum, item) => sum + item.price * item.count, 0);
}

function soldOut(items: readonly Item[]): string[] {
  return items.filter((item) => item.count === 0).map((item) => item.name);
}

const items: Item[] = [
  { name: "tea", price: 250, count: 2 },
  { name: "cake", price: 400, count: 0 },
];

console.log(value(items), soldOut(items));
export {};
