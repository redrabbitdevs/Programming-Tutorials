class Queue<T> {
  #items: T[] = [];

  add(item: T): void {
    this.#items.push(item);
  }

  next(): T | undefined {
    return this.#items.shift();
  }
}

const queue = new Queue<string>();
queue.add("a");
queue.add("b");
console.log(queue.next());
console.log(queue.next());
console.log(queue.next());
