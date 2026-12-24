function merge<A, B>(first: A[], second: B[]): (A | B)[] {
  return [...first, ...second];
}

const mixed = merge([1, 2], ["three"]);
const same = merge(["a"], ["b"]);

console.log(mixed, same.join(""));
