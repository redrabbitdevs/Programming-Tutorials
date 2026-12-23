abstract class Shape {
  abstract area(): number;
  describe(): string {
    return "a shape";
  }
}

class Square extends Shape {
  override area(): number {
    return 9;
  }
  override describe(): string {
    return `a square of area ${this.area()}`;
  }
}

console.log(new Square().describe());
export {};
