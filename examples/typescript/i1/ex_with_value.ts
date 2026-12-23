function withValue<T, K extends keyof T>(
  object: T,
  key: K,
  value: T[K],
): T {
  return { ...object, [key]: value };
}

const config = { host: "localhost", port: 80 };
console.log(withValue(config, "port", 8080));
