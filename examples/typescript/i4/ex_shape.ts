type Shape = { kind: "circle"; r: number } | { kind: "square"; side: number };

function parseShape(value: unknown): Shape | null {
  if (typeof value !== "object" || value === null) return null;
  if (!("kind" in value)) return null;
  if (value.kind === "circle" && "r" in value) {
    return typeof value.r === "number"
      ? { kind: "circle", r: value.r }
      : null;
  }
  if (value.kind === "square" && "side" in value) {
    return typeof value.side === "number"
      ? { kind: "square", side: value.side }
      : null;
  }
  return null;
}

console.log(parseShape({ kind: "circle", r: 2, extra: 1 }));
console.log(parseShape({ kind: "square", side: "2" }));
