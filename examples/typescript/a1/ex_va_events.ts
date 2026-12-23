type Animal = { name: string };
type Dog = Animal & { bark(): string };

interface Door {
  onEnter: (animal: Animal) => void;
}

const door: Door = {
  // @ts-expect-error a Dog handler cannot take every Animal
  onEnter: (dog: Dog) => console.log(dog.bark()),
};

door.onEnter = (animal) => console.log(`${animal.name} arrived`);
door.onEnter({ name: "Tom" });
