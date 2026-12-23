async function save(name: string): Promise<void> {
  if (name === "") throw new Error("empty name");
  await Promise.resolve();
}

export function parseName(text: string): string {
  const data: any = JSON.parse(text);
  return data.name;
}

export function addTea(): void {
  save("tea");
}
