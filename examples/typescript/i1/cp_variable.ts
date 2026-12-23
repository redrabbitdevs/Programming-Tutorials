function list<const T>(items: T): T {
  return items;
}

const names = ["ada", "alan"];
const result = list(names);
const first: "ada" = result[0];

console.log(first);
