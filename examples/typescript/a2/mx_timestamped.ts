type Constructor<T = object> = new (...args: any[]) => T;

function Timestamped<Base extends Constructor>(base: Base) {
  return class extends base {
    createdAt = new Date(Date.UTC(2026, 0, 1));
  };
}

class User {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
}

const StampedUser = Timestamped(User);
const ada = new StampedUser("Ada");
console.log(ada.name, ada.createdAt.toISOString());
