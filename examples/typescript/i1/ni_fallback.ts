function pickColor<C extends string>(
  allowed: C[],
  wanted: string,
  fallback: NoInfer<C>,
): C {
  return allowed.find((color) => color === wanted) ?? fallback;
}

console.log(pickColor(["red", "blue"], "blue", "red"));
console.log(pickColor(["red", "blue"], "teal", "red"));
