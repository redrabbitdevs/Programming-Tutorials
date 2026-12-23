function logged<A extends unknown[], R>(fn: (...args: A) => R) {
  return (...args: A): R => {
    console.log(args);
    return fn(...args);
  };
}

const add = logged((a: number, b: number) => a + b);
console.log(add(2, 3));
