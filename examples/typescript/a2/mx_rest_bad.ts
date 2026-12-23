type Constructor<T = object> = new (...args: unknown[]) => T;

function Timestamped<Base extends Constructor>(base: Base) {
  return class extends base {
    createdAt = new Date(0);
  };
}

console.log(Timestamped(class {}).name);
