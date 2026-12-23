type Animal = { name: string };
type Dog = Animal & { bark(): string };

interface Listener {
  handle: (animal: Animal) => void;
}

const dogListener: Listener = {
  handle(dog: Dog) {
    console.log(dog.bark());
  },
};

dogListener.handle({ name: "Tom" });
