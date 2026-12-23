type Constructor<T = object> = new (...args: any[]) => T;

function Activatable<Base extends Constructor<{ id: string }>>(base: Base) {
  return class extends base {
    active = false;

    activate(): string {
      this.active = true;
      return `${this.id} is active`;
    }
  };
}

class Account {
  id = "acc-7";
}

const account = new (Activatable(Account))();
console.log(account.active, account.activate(), account.active);
