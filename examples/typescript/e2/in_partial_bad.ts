type User = { name: string; age: number };

function getter<T, K extends keyof T>(key: K): (row: T) => T[K] {
  return (row) => row[key];
}

const age = getter<User>("age");
console.log(age({ name: "Ada", age: 36 }));
