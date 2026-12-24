export {};

declare global {
  var registry: Map<string, number>;
}

globalThis.registry ??= new Map();
registry.set("requests", 3);
console.log(globalThis.registry.get("requests"));
