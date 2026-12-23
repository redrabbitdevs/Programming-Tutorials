abstract class Shape {
  abstract area(): number;
}

class Square extends Shape {
  area(): number {
    return 4;
  }
}

function concreteName(cls: new () => object): string {
  return cls.name;
}

function anyName(cls: abstract new () => object): string {
  return cls.name;
}

console.log(anyName(Shape), anyName(Square), concreteName(Square));
