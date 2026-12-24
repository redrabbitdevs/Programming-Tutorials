console.log("start");

async function tableSize(): Promise<number> {
  const heavy = await import("./heavy.ts");
  return heavy.table.length;
}

console.log(await tableSize());
