export function readPort(env: NodeJS.ProcessEnv): number {
  const text = env["PORT"] ?? "3000";
  const port = Number(text);
  if (!/^\d+$/.test(text) || port < 1 || port > 65_535) {
    throw new Error(`PORT must be a number from 1 to 65535, got "${text}"`);
  }
  return port;
}
