type Constructor<T = object> = new (...args: any[]) => T;

function Timestamped<Base extends Constructor>(base: Base) {
  return class extends base {
    createdAt = new Date(Date.UTC(2026, 0, 1));
  };
}

function Serializable<Base extends Constructor>(base: Base) {
  return class extends base {
    serialize(): string {
      return JSON.stringify(this);
    }
  };
}

class Task {
  title = "write tests";
}

const SavedTask = Serializable(Timestamped(Task));
console.log(new SavedTask().serialize());
