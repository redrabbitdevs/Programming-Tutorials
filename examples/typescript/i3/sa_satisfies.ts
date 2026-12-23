type Color = string | [number, number, number];
type Theme = Record<string, Color>;

const theme = {
  text: "black",
  accent: [255, 136, 0],
} satisfies Theme;

console.log(theme.text.toUpperCase());
console.log(theme.accent.join(","));
