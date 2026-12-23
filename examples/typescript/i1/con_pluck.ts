function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

const users = [
  { name: "Ada", age: 36 },
  { name: "Alan", age: 41 },
];

const ages = pluck(users, "age");
console.log(pluck(users, "name"));
console.log(Math.max(...ages));
