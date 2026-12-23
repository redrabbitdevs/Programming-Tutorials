type Connection = AsyncDisposable & {
  query(sql: string): Promise<string>;
};

async function connect(url: string): Promise<Connection> {
  console.log(`connect ${url}`);
  return {
    query: async (sql) => `rows for ${sql}`,
    async [Symbol.asyncDispose]() {
      console.log(`disconnect ${url}`);
    },
  };
}

async function countUsers(): Promise<string> {
  await using db = await connect("db://local");
  return await db.query("select count(*) from users");
}

console.log(await countUsers());
