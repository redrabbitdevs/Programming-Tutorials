function pipe<A, B, C>(f: (a: A) => B, g: (b: B) => C): (a: A) => C {
  return (a) => g(f(a));
}

const shout = pipe((text: string) => text.trim(), (t) => t.toUpperCase());
const size = pipe((text: string) => text.length, (n) => n * 2);

console.log(shout("  hi "), size("four"));
