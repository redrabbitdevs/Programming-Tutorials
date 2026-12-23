type User = { id: number; name: string; password: string };

type PublicUser = Omit<User, "pasword">;

const shown: PublicUser = { id: 1, name: "Ada", password: "secret" };
console.log(Object.keys(shown));
