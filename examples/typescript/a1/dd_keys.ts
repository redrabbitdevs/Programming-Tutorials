type Circle = { kind: "circle"; id: string; radius: number };
type Square = { kind: "square"; id: string; side: number };
type Shape = Circle | Square;

type Shared = keyof Shape;
type AllKeys<T> = T extends unknown ? keyof T : never;

const shared: Shared[] = ["kind", "id"];
const all: AllKeys<Shape>[] = ["kind", "id", "radius", "side"];

console.log(shared, all);
