import type { components } from "./api-v2.js";

export type User = components["schemas"]["User"];

function fail(message: string): never {
  throw new TypeError(message);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function parseUser(value: unknown): User {
  if (!isRecord(value)) fail("expected an object");
  const { id, email, nickname } = value;
  if (typeof id !== "number") fail("id: not a number");
  if (!Number.isInteger(id)) fail("id: not an integer");
  if (typeof email !== "string") fail("email: not a string");
  if (nickname === undefined) return { id, email };
  if (typeof nickname !== "string") fail("nickname: not a string");
  return { id, email, nickname };
}
