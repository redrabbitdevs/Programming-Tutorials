type Color = string | [number, number, number];
type Theme = Record<string, Color>;

const theme: Theme = {
  text: "black",
  accent: [255, 136, 0],
};

console.log(theme.text.toUpperCase());
