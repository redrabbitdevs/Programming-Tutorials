function pipe<A, B, C>(f: (a: A) => B, g: (b: B) => C): (a: A) => C {
  return (a) => g(f(a));
}

const shout = pipe((text) => text.trim(), (text) => text.toUpperCase());
console.log(shout("  hi "));
