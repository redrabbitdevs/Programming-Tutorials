async function save(name: string): Promise<void> {
  if (name === "") throw new Error("empty name");
  await Promise.resolve();
}

export function parseName(text: string): string {
  const data: unknown = JSON.parse(text);
  if (typeof data === "object" && data !== null && "name" in data) {
    if (typeof data.name === "string") return data.name;
  }
  throw new Error("no name");
}

export async function addTea(): Promise<void> {
  await save("tea");
}
