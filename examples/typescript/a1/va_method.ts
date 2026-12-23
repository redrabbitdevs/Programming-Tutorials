type Animal = { name: string };
type Dog = Animal & { bark(): string };

interface Listener {
  handle(animal: Animal): void;
}

const dogListener: Listener = {
  handle(dog: Dog) {
    console.log(dog.bark());
  },
};

try {
  dogListener.handle({ name: "Tom" });
} catch (error) {
  console.log(String(error));
}
