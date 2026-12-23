type Product = { sku: string; name: string; price: number; cost: number };
type Listing = Pick<Product, "name" | "price">;

function toListing({ name, price }: Product): Listing {
  return { name, price };
}

const mug = { sku: "m1", name: "Mug", price: 9, cost: 4 };
console.log(toListing(mug));
