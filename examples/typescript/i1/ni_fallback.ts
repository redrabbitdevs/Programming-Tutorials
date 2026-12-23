function pickColor<C extends string>(
  allowed: C[],
  wanted: string,
  fallback: NoInfer<C>,
): C {
  return allowed.find((color) => color === wanted) ?? fallback;
}

const first = pickColor(["red", "blue"], "blue", "red");
const second = pickColor(["red", "blue"], "teal", "red");

console.log(first);
console.log(second);
