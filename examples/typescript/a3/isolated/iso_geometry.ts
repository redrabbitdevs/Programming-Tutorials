export const sides = 4;
export const shapes: string[] = ["circle", "square"];

export function area(radius: number): number {
  return Math.PI * radius * radius;
}

function double(value: number): number {
  return value * 2;
}

export const big: number = double(10);

console.log(sides, shapes.length, area(1).toFixed(2), big);
