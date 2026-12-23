class Builder<T extends object> {
  readonly data: T;

  constructor(data: T) {
    this.data = data;
  }

  set<K extends string, V>(key: K, value: V): Builder<T & Record<K, V>> {
    const next = { ...this.data, [key]: value };
    return new Builder(next as T & Record<K, V>);
  }
}

const built = new Builder({})
  .set("host", "localhost")
  .set("port", 8080).data;

console.log(built.host.toUpperCase(), built.port + 1);
