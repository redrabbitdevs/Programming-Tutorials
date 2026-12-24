type User = { name: string; email: string };

const draft = { name: "Ada" } as User;

try {
  console.log(draft.email.toLowerCase());
} catch (error) {
  console.log(String(error));
}
