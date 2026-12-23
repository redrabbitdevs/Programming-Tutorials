async function send(id: number): Promise<void> {
  await Promise.resolve();
  if (id > 1) throw new Error(`could not send ${id}`);
}

async function sendAll(ids: number[]): Promise<void> {
  const results = await Promise.allSettled(ids.map(send));
  const failed = results.filter((r) => r.status === "rejected").length;
  console.log(`${ids.length - failed} sent, ${failed} failed`);
}

await sendAll([1, 2, 3]);
export {};
