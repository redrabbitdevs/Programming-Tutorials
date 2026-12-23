function get<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

const book = { id: 1, title: "Emma" };
const title = get(book, "title");
const id = get(book, "id");

console.log(title.toUpperCase());
console.log(id + 1);
