const hasTemporal = typeof Temporal !== "undefined";
const map = new Map<string, number>();
const hasGetOrInsert = typeof map.getOrInsert === "function";

console.log({ hasTemporal, hasGetOrInsert });
export {};
