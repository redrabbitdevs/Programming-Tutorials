function logged<This, Args extends unknown[], Return>(
  method: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<This>,
) {
  const name = String(context.name);
  return function (this: This, ...args: Args): Return {
    console.log(`${name}(${args.join(", ")})`);
    return method.call(this, ...args);
  };
}

class Cart {
  total = 0;

  @logged
  add(price: number): number {
    this.total += price;
    return this.total;
  }
}

const cart = new Cart();
cart.add(5);
console.log(cart.add(7));
