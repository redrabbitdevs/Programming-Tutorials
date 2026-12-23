function frozen(
  _target: object,
  _key: string,
  descriptor: PropertyDescriptor,
): void {
  descriptor.writable = false;
}

class Cart {
  @frozen
  total(): number {
    return 42;
  }
}

const cart = new Cart();
try {
  cart.total = () => 0;
} catch (error) {
  console.log(String(error));
}
console.log(cart.total());
