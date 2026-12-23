function longest<T extends { length: number }>(a: T, b: T): T {
  return b.length > a.length ? b : a;
}

const word = longest("pear", "banana");
const list = longest([1, 2, 3], [4]);

console.log(word.toUpperCase());
console.log(list.join("+"));
