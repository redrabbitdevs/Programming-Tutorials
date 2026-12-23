const Color = { Red: "red", Green: "green" } as const;
type Color = (typeof Color)[keyof typeof Color];

const a: Color = Color.Red;
const b: Color = "green";
const c: Color = "blue";

console.log(a, b, c);
