type Constructor<T = object> = new (...args: any[]) => T;

function Greets<Base extends Constructor<{ name: string }>>(base: Base) {
  return class extends base {
    greet(): string {
      return `hello from ${this.name}`;
    }
  };
}

class Robot {
  name = "R2";
}

class Rock {
  weight = 10;
}

const GreetingRobot = Greets(Robot);
const GreetingRock = Greets(Rock);
