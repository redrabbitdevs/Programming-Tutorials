function get<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

console.log(get({ id: 1, title: "Emma" }, "titel"));
