type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

const user: Getters<{ name: string; age: number }> = {
  getName: () => "Ada",
  getAge: () => 36,
};

console.log(user.getName(), user.getAge());
