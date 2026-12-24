class Point {
  constructor(
    public x: number,
    private readonly y: number,
  ) {}

  toString(): string {
    return `(${this.x}, ${this.y})`;
  }
}

console.log(String(new Point(1, 2)));
