class Stack<T> {
  #items: T[] = [];

  push(item: T): void {
    this.#items.push(item);
  }

  pop(): T | undefined {
    return this.#items.pop();
  }

  get size(): number {
    return this.#items.length;
  }
}

const undo = new Stack<string>();
undo.push("type a");
undo.push("type b");

console.log(undo.pop());
console.log(undo.size);
