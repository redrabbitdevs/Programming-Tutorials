import assert from "node:assert/strict";
import { test } from "node:test";

class Queue<T> {
  #items: T[] = [];
  enqueue(item: T): void {
    this.#items.push(item);
  }
  dequeue(): T | undefined {
    return this.#items.shift();
  }
}

test("first in, first out", () => {
  const queue = new Queue<string>();
  queue.enqueue("a");
  queue.enqueue("b");
  assert.equal(queue.dequeue(), "a");
  assert.equal(queue.dequeue(), "b");
  assert.equal(queue.dequeue(), undefined);
});
