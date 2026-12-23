class Channel<T> {
  #listeners = new Set<(value: T) => void>();

  on(listener: (value: T) => void): () => void {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }

  emit(value: T): void {
    this.#listeners.forEach((listener) => listener(value));
  }
}

const ping = new Channel<number>();
const off = ping.on((n) => console.log("got", n));
ping.emit(1);
off();
ping.emit(2);
