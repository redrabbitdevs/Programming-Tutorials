export function toRoman(n) {
  const table = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  let out = "";
  for (const [value, glyph] of table) {
    for (; n >= value; n -= value) out += glyph;
  }
  return out;
}
