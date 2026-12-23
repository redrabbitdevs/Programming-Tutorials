type Animal = { name: string };
type Dog = Animal & { bark(): string };

const dogs: Dog[] = [{ name: "Rex", bark: () => "woof" }];
const animals: Animal[] = dogs;

animals.push({ name: "Tom" });

for (const dog of dogs) {
  console.log(dog.name, typeof dog.bark);
}
