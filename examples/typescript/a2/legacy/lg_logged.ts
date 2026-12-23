function logged(
  _target: object,
  key: string,
  descriptor: PropertyDescriptor,
): void {
  const original = descriptor.value as (...args: unknown[]) => unknown;
  descriptor.value = function (this: unknown, ...args: unknown[]) {
    console.log(`${key}(${args.join(", ")})`);
    return original.apply(this, args);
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
