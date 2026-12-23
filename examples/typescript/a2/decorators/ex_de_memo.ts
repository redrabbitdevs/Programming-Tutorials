function memo<This>(
  method: (this: This, n: number) => number,
  context: ClassMethodDecoratorContext<This>,
) {
  const cache = new Map<number, number>();
  return function (this: This, n: number): number {
    if (!cache.has(n)) {
      console.log(`computing ${String(context.name)}(${n})`);
      cache.set(n, method.call(this, n));
    }
    return cache.get(n)!;
  };
}

class Maths {
  @memo
  square(n: number): number {
    return n * n;
  }
}

const maths = new Maths();
console.log(maths.square(4), maths.square(4));
