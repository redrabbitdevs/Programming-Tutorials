function pick<T, K extends keyof T>(object: T, keys: K[]): Pick<T, K> {
  const result = {} as Pick<T, K>;
  for (const key of keys) {
    result[key] = object[key];
  }
  return result;
}

const user = { id: 1, name: "Ada", password: "x" };
console.log(pick(user, ["id", "name"]));
