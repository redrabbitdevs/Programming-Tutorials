type Shape = { kind: string; area(): number };
type Circle = Shape & { radius: number };

function addUnitSquare(shapes: Shape[]): void {
  shapes.push({ kind: "square", area: () => 1 });
}

const circles: Circle[] = [{ kind: "circle", radius: 2, area: () => 12.57 }];
addUnitSquare(circles);

try {
  for (const circle of circles) {
    console.log(circle.kind, circle.radius.toFixed(1));
  }
} catch (error) {
  console.log(String(error));
}
