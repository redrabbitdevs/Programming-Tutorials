async function isAllowed(user: string): Promise<boolean> {
  return user === "ada";
}

async function open(user: string): Promise<string> {
  if (isAllowed(user)) return "opened";
  return "denied";
}

console.log(await open("eve"));
export {};
