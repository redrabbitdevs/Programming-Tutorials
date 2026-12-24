function depth(value: unknown) {
  return Array.isArray(value) ? 1 + Math.max(0, ...value.map(depth)) : 0;
}

console.log(depth([1, [2, [3]]]));
