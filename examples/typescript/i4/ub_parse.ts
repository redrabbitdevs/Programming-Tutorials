export type User = { name: string; age: number };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function parseUser(value: unknown): User {
  if (!isRecord(value)) throw new Error("user: expected an object");
  const { name, age } = value;
  if (typeof name !== "string") throw new Error("name: expected a string");
  if (typeof age !== "number") throw new Error("age: expected a number");
  return { name, age };
}
