export type Item = { name: string; price: number };

export function total(items: Item[]): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}

export const discount = (amount: number, percent = 10) =>
  amount * (1 - percent / 100);

export function cheapest(items: Item[]) {
  return items.toSorted((a, b) => a.price - b.price)[0];
}

export const currency = "EUR";
