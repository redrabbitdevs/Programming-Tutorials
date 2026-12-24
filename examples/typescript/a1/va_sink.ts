type Animal = { name: string };
type Dog = Animal & { bark(): string };

interface Sink<in T> {
  send(value: T): void;
}

const dogSink: Sink<Dog> = { send: (dog) => console.log(dog.bark()) };
const sink: Sink<Animal> = dogSink;

const byHand: { send(value: Animal): void } = dogSink;
