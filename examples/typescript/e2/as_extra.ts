type Point = { x: number; y: number };

const point3d = { x: 1, y: 2, z: 3 };
const flat: Point = point3d;

function show(p: Point): string {
  return `(${p.x}, ${p.y})`;
}

console.log(show(flat), show(point3d));
