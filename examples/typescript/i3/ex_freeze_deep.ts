function deepFreeze<T extends object>(value: T): T {
  for (const child of Object.values(value)) {
    if (typeof child === "object" && child !== null) {
      deepFreeze(child);
    }
  }
  return Object.freeze(value);
}

const settings = deepFreeze({ net: { port: 80 } });

try {
  settings.net.port = 81;
} catch (error) {
  console.log((error as Error).name);
}
console.log(settings.net.port);
