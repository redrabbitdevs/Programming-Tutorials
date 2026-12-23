type Animal = { name: string };
type Dog = Animal & { bark(): string };
type Handler<T> = (value: T) => void;

const onAnimal: Handler<Animal> = (animal) => console.log(animal.name);
const onDog: Handler<Dog> = onAnimal;

const onEveryAnimal: Handler<Animal> = (dog: Dog) => console.log(dog.bark());

onDog({ name: "Rex", bark: () => "woof" });
onEveryAnimal({ name: "Tom" });
