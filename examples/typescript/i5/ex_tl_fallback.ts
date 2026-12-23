function getOr<K, V>(map: Map<K, V>, key: K, value: V): V {
  if (typeof map.getOrInsert === "function") {
    return map.getOrInsert(key, value);
  }
  if (!map.has(key)) map.set(key, value);
  return map.get(key) as V;
}

const seen = new Map<string, number>();
console.log(getOr(seen, "a", 1), getOr(seen, "a", 2));
export {};
