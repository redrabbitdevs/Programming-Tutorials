type Unwrap<T> = T extends Promise<infer V> ? Unwrap<V> : T;

async function load() {
  return { id: 1 };
}

type Loaded = Unwrap<ReturnType<typeof load>>;

const value: Loaded = await load();
console.log(value.id);
export {};
