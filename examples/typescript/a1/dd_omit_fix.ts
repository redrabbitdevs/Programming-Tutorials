type Circle = { kind: "circle"; id: string; radius: number };
type Square = { kind: "square"; id: string; side: number };
type Shape = Circle | Square;

type DistributiveOmit<T, K extends PropertyKey> =
  T extends unknown ? Omit<T, K> : never;

type NewShape = DistributiveOmit<Shape, "id">;

function area(shape: NewShape): number {
  return shape.kind === "circle"
    ? Math.round(Math.PI * shape.radius ** 2)
    : shape.side ** 2;
}

const draft: NewShape = { kind: "circle", radius: 2 };
console.log(area(draft), area({ kind: "square", side: 3 }));
