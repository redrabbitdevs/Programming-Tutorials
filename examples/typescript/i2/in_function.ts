type Returns<F> = F extends (...args: never[]) => infer R ? R : never;
type Params<F> = F extends (...args: infer P) => unknown ? P : never;

function makeUser(name: string, age: number) {
  return { name, age };
}

type User = Returns<typeof makeUser>;
const args: Params<typeof makeUser> = ["Ada", 36];
const user: User = makeUser(...args);

console.log(user);
