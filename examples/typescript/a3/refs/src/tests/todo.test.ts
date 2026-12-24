import assert from "node:assert/strict";
import { test } from "node:test";
import { addTodo, complete } from "../core/todo.ts";

test("numbers new todos after the highest id", () => {
  const list = addTodo([{ id: 7, title: "old", done: true }], "new");
  assert.equal(list[1]?.id, 8);
});

test("completes only the matching todo", () => {
  const list = complete(addTodo(addTodo([], "a"), "b"), 2);
  assert.deepEqual(list.map((t) => t.done), [false, true]);
});
