const pair = <A, B>(left: A, right: B): [A, B] => [left, right];

function mapAll<In, Out>(items: In[], change: (item: In) => Out): Out[] {
  return items.map(change);
}

const entry = pair("age", 36);
const lengths = mapAll(["a", "bcd"], (word) => word.length);

console.log(entry);
console.log(lengths);
