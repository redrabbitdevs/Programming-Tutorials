function routes<T extends string>(paths: T[]): T[] {
  return paths;
}

function list<T>(items: T): T {
  return items;
}

const a = routes(["/home", "/about"]);
const b: ("/home" | "/about")[] = list(["/home", "/about"]);
const c = list(["/home", "/about"]);
const d: "/home" = c[0];

console.log(a, b, d);
