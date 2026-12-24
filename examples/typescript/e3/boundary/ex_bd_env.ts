import type { Config } from "./env.ts";

const LEVELS = ["debug", "info", "warn"] as const;

export function loadConfig(env: NodeJS.ProcessEnv): Config {
  const problems: string[] = [];
  const port = Number(env.PORT ?? "3000");
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    problems.push(`PORT: expected a port number, got "${env.PORT}"`);
  }
  const databaseUrl = env.DATABASE_URL ?? "";
  if (databaseUrl === "") problems.push("DATABASE_URL: required");
  const text = env.LOG_LEVEL ?? "info";
  const logLevel = LEVELS.find((level) => level === text);
  if (logLevel === undefined) {
    problems.push(`LOG_LEVEL: expected one of ${LEVELS.join(", ")}`);
  }
  if (problems.length > 0 || logLevel === undefined) {
    throw new Error(`bad environment:\n  ${problems.join("\n  ")}`);
  }
  return { port, databaseUrl, logLevel };
}

try {
  loadConfig({ PORT: "eighty", LOG_LEVEL: "verbose" });
} catch (error) {
  console.log(String(error));
}
console.log(loadConfig({ DATABASE_URL: "file:shop.db", LOG_LEVEL: "warn" }));
