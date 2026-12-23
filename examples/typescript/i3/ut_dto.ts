type User = { id: number; name: string; email: string };

type CreateUser = Omit<User, "id">;
type UpdateUser = Partial<CreateUser>;

const draft: CreateUser = { name: "Ada", email: "ada@example.org" };
const patch: UpdateUser = { email: "ada@example.com" };

const saved: User = { id: 1, ...draft, ...patch };
console.log(saved.name, saved.email);
