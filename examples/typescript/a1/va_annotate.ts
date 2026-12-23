type Animal = { name: string };
type Dog = Animal & { bark(): string };

interface Source<out T> {
  next(): T;
}

interface Sink<in T> {
  send(value: T): void;
}

const rex: Dog = { name: "Rex", bark: () => "woof" };
const dogSource: Source<Dog> = { next: () => rex };
const animalSink: Sink<Animal> = { send: (animal) => console.log(animal.name) };

const source: Source<Animal> = dogSource;
const sink: Sink<Dog> = animalSink;

sink.send(dogSource.next());
console.log(source.next().name);
