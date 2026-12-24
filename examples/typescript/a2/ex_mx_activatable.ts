type Constructor<T = object> = new (...args: any[]) => T;

function Activatable<Base extends Constructor<{ id: string }>>(base: Base) {
  return class extends base {
    active = false;

    activate(): this {
      this.active = true;
      return this;
    }

    status(): string {
      return `${this.id} ${this.active ? "active" : "inactive"}`;
    }
  };
}

class Account {
  id = "acc-7";
}

const account = new (Activatable(Account))();
console.log(account.status());
console.log(account.activate().status());
