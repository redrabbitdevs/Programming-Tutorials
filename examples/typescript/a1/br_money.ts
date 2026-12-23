declare const brand: unique symbol;
type Cents = number & { readonly [brand]: "Cents" };

function cents(amount: number): Cents {
  if (!Number.isInteger(amount)) throw new Error(`not whole cents: ${amount}`);
  return amount as Cents;
}

function add(a: Cents, b: Cents): Cents {
  return (a + b) as Cents;
}

function format(amount: Cents): string {
  return `$${(amount / 100).toFixed(2)}`;
}

const total = add(cents(1999), cents(250));
console.log(format(total));
