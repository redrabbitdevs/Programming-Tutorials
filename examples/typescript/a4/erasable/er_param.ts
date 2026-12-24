class Point {
  x: number;
  readonly #y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.#y = y;
  }

  toString(): string {
    return `(${this.x}, ${this.#y})`;
  }
}

console.log(String(new Point(1, 2)));
