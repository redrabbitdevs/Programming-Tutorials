type Animal = { name: string };
type Dog = Animal & { bark(): string };

interface Shelf<T> {
  take: () => T;
  put: (value: T) => void;
}

function shelfOf<T>(first: T): Shelf<T> {
  let item = first;
  return { take: () => item, put: (value) => (item = value) };
}

const dogShelf = shelfOf<Dog>({ name: "Rex", bark: () => "woof" });
// @ts-expect-error a Shelf<Animal> would let anyone put a cat in
const animalShelf: Shelf<Animal> = dogShelf;

const reader: { take(): Animal } = dogShelf;
console.log(reader.take().name, animalShelf.take().name);
