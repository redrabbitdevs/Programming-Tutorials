type Prettify<T> = { [K in keyof T]: T[K] } & {};

type Named = { name: string };
type Aged = { age: number };

type Person = Prettify<Named & Aged>;

const person: Person = { name: "Ada", age: 36 };
console.log(person);
