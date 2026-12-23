const palette = {
  primary: ["#336699", 1],
  accent: ["#ff8800", 0.5],
} as const;

type Name = keyof typeof palette;

const names: Name[] = ["primary", "accent"];
for (const name of names) {
  const [hex, alpha] = palette[name];
  console.log(name, hex, alpha);
}
