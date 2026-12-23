const colors = ["red", "green", "blue"] as const;

type Color = (typeof colors)[number];

function paint(color: Color): string {
  return `painting ${color}`;
}

for (const color of colors) {
  console.log(paint(color));
}
