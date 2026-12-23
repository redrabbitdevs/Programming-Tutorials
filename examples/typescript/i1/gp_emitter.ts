type Events = {
  save: { id: number };
  error: string;
};

class Emitter<E> {
  #listeners: { [K in keyof E]?: ((payload: E[K]) => void)[] } = {};

  on<K extends keyof E>(name: K, listener: (payload: E[K]) => void): void {
    (this.#listeners[name] ??= []).push(listener);
  }

  emit<K extends keyof E>(name: K, payload: E[K]): void {
    this.#listeners[name]?.forEach((listener) => listener(payload));
  }
}

const app = new Emitter<Events>();

app.on("save", (payload) => console.log("saved", payload.id));
app.on("error", (message) => console.log(message.toUpperCase()));

app.emit("save", { id: 7 });
app.emit("error", "disk full");
