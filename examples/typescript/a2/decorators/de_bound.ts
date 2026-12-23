function bound<This, Args extends unknown[], Return>(
  method: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<This>,
): void {
  context.addInitializer(function (this: This) {
    const self = this as Record<string | symbol, unknown>;
    self[context.name] = method.bind(this);
  });
}

class Greeter {
  name: string;
  constructor(name: string) {
    this.name = name;
  }

  @bound
  greet(): string {
    return `hi, I am ${this.name}`;
  }
}

const { greet } = new Greeter("Ada");
console.log(greet());
