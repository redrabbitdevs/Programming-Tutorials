abstract class Shape {
  abstract area(): number;
}

function concreteName(cls: new () => object): string {
  return cls.name;
}

console.log(concreteName(Shape));
