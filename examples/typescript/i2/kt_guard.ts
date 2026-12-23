const sizes = { small: 250, large: 450 };
type Size = keyof typeof sizes;

function isSize(text: string): text is Size {
  return Object.hasOwn(sizes, text);
}

for (const word of ["small", "huge", "toString"]) {
  console.log(word, isSize(word) ? sizes[word] : "unknown");
}
