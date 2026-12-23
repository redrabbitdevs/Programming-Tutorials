declare const brand: unique symbol;
type Cents = number & { readonly [brand]: "Cents" };
type Percent = number & { readonly [brand]: "Percent" };

function percent(value: number): Percent {
  if (value < 0 || value > 100) throw new Error(`out of range: ${value}`);
  return value as Percent;
}

function discount(price: Cents, off: Percent): Cents {
  return Math.round(price * (1 - off / 100)) as Cents;
}

const price = 2000 as Cents;
console.log(discount(price, percent(15)));
// @ts-expect-error the arguments are in the wrong order
discount(percent(15), price);
