function pause(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 5));
}

export async function visit(names: string[]): Promise<void> {
  names.forEach(async (name) => {
    await pause();
    console.log(name);
  });
  console.log("done");
}

await visit(["a", "b"]);
