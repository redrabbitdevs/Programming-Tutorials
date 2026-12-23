type Circle = { kind: "circle"; radius: number };
type Square = { kind: "square"; side: number };
type Shape = Circle | Square;

type Handlers<T extends { kind: string }> = {
  [K in T["kind"]]: (shape: Extract<T, { kind: K }>) => number;
};

const area: Handlers<Shape> = {
  circle: (shape) => Math.round(Math.PI * shape.radius ** 2),
  square: (shape) => shape.side ** 2,
};

console.log(area.circle({ kind: "circle", radius: 2 }));
console.log(area.square({ kind: "square", side: 3 }));
