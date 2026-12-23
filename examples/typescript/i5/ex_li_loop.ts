function pause(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 5));
}

async function visit(names: string[]): Promise<void> {
  for (const name of names) {
    await pause();
    console.log(name);
  }
  console.log("done");
}

await visit(["a", "b"]);
export {};
