type OrderPage = {
  total: number;
  items: { sku: string; price: number }[];
};

type Item = OrderPage["items"][number];

function label(item: Item): string {
  return `${item.sku}: ${item.price.toFixed(2)}`;
}

console.log(label({ sku: "A1", price: 9.5 }));
