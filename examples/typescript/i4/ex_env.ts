function readPort(env: Record<string, string | undefined>): number {
  const raw = env["PORT"] ?? "3000";
  const port = Number(raw);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`PORT: invalid value ${JSON.stringify(raw)}`);
  }
  return port;
}

console.log(readPort({}), readPort({ PORT: "8080" }));
try {
  readPort({ PORT: "80a" });
} catch (error) {
  console.log((error as Error).message);
}
