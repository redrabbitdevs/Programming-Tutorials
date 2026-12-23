type Animal = { name: string };
type Dog = Animal & { bark(): string };

const dogs: Dog[] = [{ name: "Rex", bark: () => "woof" }];
const animals: readonly Animal[] = dogs;

animals.push({ name: "Tom" });
console.log(animals.length);
