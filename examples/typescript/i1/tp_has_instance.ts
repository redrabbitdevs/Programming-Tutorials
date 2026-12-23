class Sized {
  static [Symbol.hasInstance](value: unknown): value is { size: number } {
    return typeof value === "object" && value !== null && "size" in value;
  }
}

function sizeOf(value: object): number {
  return value instanceof Sized ? value.size : -1;
}

console.log(sizeOf(new Set([1, 2])), sizeOf([1, 2]));
