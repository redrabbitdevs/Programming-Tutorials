import assert from "node:assert/strict";
import { test } from "node:test";

function total(values: readonly number[]): number {
  return values.reduce((sum, value) => sum + value, 0);
}

test("adds values", () => {
  assert.equal(total([1, 2, 3]), 6);
});

test("types: rejects strings and keeps the input readonly", () => {
  // @ts-expect-error strings are not numbers
  total(["1"]);
  const values: readonly number[] = [1];
  // @ts-expect-error readonly arrays have no push
  values.push(2);
});
