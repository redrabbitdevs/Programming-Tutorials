function countKeys(text: string): number {
  const data: unknown = JSON.parse(text);
  if (typeof data !== "object" || data === null) return 0;
  return Object.keys(data).length;
}

console.log(countKeys('{"a":1,"b":2}'), countKeys("7"));
export {};
