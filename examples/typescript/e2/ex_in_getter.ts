type User = { name: string; age: number };

function getterFor<T>() {
  return <K extends keyof T>(key: K) => (row: T): T[K] => row[key];
}

const age = getterFor<User>()("age");
const ada: User = { name: "Ada", age: 36 };

console.log(age(ada) + 1);
