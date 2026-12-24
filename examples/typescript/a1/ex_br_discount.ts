declare const brand: unique symbol;
type Cents = number & { readonly [brand]: "Cents" };
type Percent = number & { readonly [brand]: "Percent" };

function percent(value: number): Percent {
  if (value < 0 || value > 100) throw new Error(`out of range: ${value}`);
  return value as Percent;
}

function cents(amount: number): Cents {
  if (!Number.isInteger(amount)) throw new Error(`not whole cents: ${amount}`);
  return amount as Cents;
}

function discount(price: Cents, off: Percent): Cents {
  return cents(Math.round(price * (1 - off / 100)));
}

const price = cents(2000);
console.log(discount(price, percent(15)));
// @ts-expect-error the arguments are in the wrong order
discount(percent(15), price);
