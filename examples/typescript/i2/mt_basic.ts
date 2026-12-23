type User = { name: string; age: number };

type Errors<T> = { [K in keyof T]: string[] };

const errors: Errors<User> = {
  name: [],
  age: ["must be positive"],
};

console.log(errors.age.join(", "));
