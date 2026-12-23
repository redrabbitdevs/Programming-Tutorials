type Circle = { kind: "circle"; radius: number };
type Square = { kind: "square"; side: number };
type Ring = { kind: "ring"; radius: number; inner: number };
type Shape = Circle | Square | Ring;

type HasKey<T, K extends PropertyKey> =
  T extends unknown ? (K extends keyof T ? T : never) : never;

type Round = HasKey<Shape, "radius">;

const round: Round[] = [
  { kind: "circle", radius: 1 },
  { kind: "ring", radius: 2, inner: 1 },
];
console.log(round.map((shape) => shape.radius));
