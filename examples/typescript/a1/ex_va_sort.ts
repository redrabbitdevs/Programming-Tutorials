type Animal = { name: string };
type Dog = Animal & { bark(): string };
type Compare<T> = (a: T, b: T) => number;

const byName: Compare<Animal> = (a, b) => a.name.localeCompare(b.name);

const dogs: Dog[] = [
  { name: "Rex", bark: () => "woof" },
  { name: "Ace", bark: () => "yap" },
];

dogs.sort(byName);
console.log(dogs.map((dog) => dog.name));
