import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { Stack } from "./stack.ts";

describe("Stack", () => {
  test("pops in reverse order", () => {
    const stack = new Stack<number>();
    stack.push(1);
    stack.push(2);
    assert.equal(stack.pop(), 2);
    assert.equal(stack.size, 1);
  });

  test("is empty at first", () => {
    assert.equal(new Stack<string>().pop(), undefined);
  });
});
