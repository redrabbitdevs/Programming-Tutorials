export {};

declare global {
  let registry: Map<string, number>;
}

globalThis.registry ??= new Map();
registry.set("requests", 3);
console.log(globalThis.registry.get("requests"));
