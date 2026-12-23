interface Source<in T> {
  next(): T;
}

const numbers: Source<number> = { next: () => 1 };
console.log(numbers.next());
