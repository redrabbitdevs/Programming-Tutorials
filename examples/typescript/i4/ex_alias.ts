type Shape = { kind: "circle"; r: number } | { kind: "square"; side: number };

function area(shape: Shape): number {
  const { kind } = shape;
  if (kind === "circle") {
    return Math.round(3.14 * shape.r ** 2);
  }
  return shape.side ** 2;
}

console.log(area({ kind: "circle", r: 1 }), area({ kind: "square", side: 3 }));
