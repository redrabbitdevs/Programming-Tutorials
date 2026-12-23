async function save(item: string): Promise<void> {
  if (item === "") throw new Error("empty item");
}

async function main(): Promise<void> {
  save("").catch((error: Error) => console.log(error.message));
  console.log("saving");
}

await main();
export {};
