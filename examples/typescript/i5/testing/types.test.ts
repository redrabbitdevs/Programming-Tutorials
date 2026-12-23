import { test } from "node:test";
import { Stack } from "./stack.ts";

test("types: a number stack rejects strings", () => {
  const stack = new Stack<number>();
  // @ts-expect-error a string is not a number
  stack.push("one");
});
