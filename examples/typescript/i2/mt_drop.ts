type StringsOnly<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K];
};

type User = { name: string; email: string; age: number };

const contact: StringsOnly<User> = { name: "Ada", email: "a@x.org" };

console.log(Object.keys(contact));
