function memo(_target: object, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value as (n: number) => number;
  const cache = new Map<number, number>();
  descriptor.value = function (this: unknown, n: number): number {
    if (!cache.has(n)) {
      console.log(`computing ${key}(${n})`);
      cache.set(n, original.call(this, n));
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
