type Shape = { kind: string; area(): number };
type Circle = Shape & { radius: number };

function withUnitSquare(shapes: readonly Shape[]): Shape[] {
  return [...shapes, { kind: "square", area: () => 1 }];
}

const circles: Circle[] = [{ kind: "circle", radius: 2, area: () => 12.57 }];
const all = withUnitSquare(circles);

console.log(circles.length, all.length);
