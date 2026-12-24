function choose<T>(a: T, b: T): T {
  return Math.random() < 2 ? a : b;
}

const value = choose("ten", 10);
console.log(value);
