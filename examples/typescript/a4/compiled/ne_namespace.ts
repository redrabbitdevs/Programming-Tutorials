namespace Geometry {
  export const unit = "cm";
  export function area(width: number, height: number): string {
    return `${width * height} ${unit}²`;
  }
}

console.log(Geometry.area(3, 4));
