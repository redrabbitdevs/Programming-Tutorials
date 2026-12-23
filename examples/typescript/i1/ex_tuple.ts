function tuple<const T extends readonly unknown[]>(...values: T): T {
  return values;
}

const mixed = tuple("x", 10, true);
const three: 3 = mixed.length;
console.log(mixed, three);
