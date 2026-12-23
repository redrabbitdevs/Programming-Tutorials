type User = { id: number; name: string };

async function findUser(id: number): Promise<User | undefined> {
  return id === 1 ? { id, name: "Ada" } : undefined;
}

const user = await findUser(1);
console.log(user?.name);
export {};
