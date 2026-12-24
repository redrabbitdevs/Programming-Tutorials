export declare class Queue<T> {
  #private;
  push(item: T): void;
  shift(): T | undefined;
  get size(): number;
}
