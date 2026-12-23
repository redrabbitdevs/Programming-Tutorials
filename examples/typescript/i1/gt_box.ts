type Box<T> = { value: T };

const count: Box<number> = { value: 3 };
const label: Box<string> = { value: "three" };

function unwrap<T>(box: Box<T>): T {
  return box.value;
}

console.log(unwrap(count) + 1);
console.log(unwrap(label).length);
