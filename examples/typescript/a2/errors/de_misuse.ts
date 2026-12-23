function logged<This, Args extends unknown[], Return>(
  method: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<This>,
) {
  console.log(`decorating ${String(context.name)}`);
  return method;
}

class Cart {
  @logged
  total = 0;
}

console.log(new Cart().total);
