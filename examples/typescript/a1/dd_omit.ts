type Circle = { kind: "circle"; id: string; radius: number };
type Square = { kind: "square"; id: string; side: number };
type Shape = Circle | Square;

type NewShape = Omit<Shape, "id">;

const draft: NewShape = { kind: "circle", radius: 2 };
console.log(draft);
