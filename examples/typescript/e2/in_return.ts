function empty<T>(): T[] {
  return [];
}

const names: string[] = empty();
const things = empty();

names.push("Ada");
things.push(42, "x");
console.log(names, things);
