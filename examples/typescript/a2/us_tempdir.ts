import { mkdtemp, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

type TempDir = AsyncDisposable & { path: string };

async function tempDir(prefix: string): Promise<TempDir> {
  const path = await mkdtemp(join(tmpdir(), prefix));
  return {
    path,
    async [Symbol.asyncDispose]() {
      await rm(path, { recursive: true, force: true });
      console.log("temp dir removed");
    },
  };
}

async function report(): Promise<string[]> {
  await using dir = await tempDir("report-");
  await writeFile(join(dir.path, "a.txt"), "first");
  await writeFile(join(dir.path, "b.txt"), "second");
  return (await readdir(dir.path)).sort();
}

console.log(await report());
