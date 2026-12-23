type AbstractConstructor<T = object> = abstract new (...args: any[]) => T;

function Described<Base extends AbstractConstructor>(base: Base) {
  abstract class WithDescription extends base {
    abstract label(): string;
    describe(): string {
      return `This is ${this.label()}.`;
    }
  }
  return WithDescription;
}

abstract class Animal {
  legs = 4;
}

class Dog extends Described(Animal) {
  label(): string {
    return `a dog with ${this.legs} legs`;
  }
}

console.log(new Dog().describe());
