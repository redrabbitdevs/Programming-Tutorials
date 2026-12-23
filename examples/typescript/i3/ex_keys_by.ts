type KeysOfType<T, V> = {
  [K in keyof T]: T[K] extends V ? K : never;
}[keyof T];

type Item = { name: string; price: number; stock: number };

function total(item: Item, key: KeysOfType<Item, number>): number {
  return item[key] * 2;
}

const pen: Item = { name: "Pen", price: 3, stock: 7 };
console.log(total(pen, "price"), total(pen, "stock"));
// @ts-expect-error: "name" is not a number property
const wrong: KeysOfType<Item, number> = "name";
console.log(wrong);
