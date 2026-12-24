const LEVELS = ["debug", "info", "warn"] as const;
type Level = (typeof LEVELS)[number];

export type Config = { port: number; databaseUrl: string; logLevel: Level };

const defaults = { port: 3000, logLevel: "info" } satisfies Partial<Config>;

function isLevel(text: string): text is Level {
  return LEVELS.some((level) => level === text);
}

export function loadConfig(env: NodeJS.ProcessEnv): Config {
  const port = env.PORT === undefined ? defaults.port : Number(env.PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new Error(`PORT: expected a port number, got "${env.PORT}"`);
  }
  const databaseUrl = env.DATABASE_URL;
  if (!databaseUrl) throw new Error("DATABASE_URL: required");
  const logLevel = env.LOG_LEVEL ?? defaults.logLevel;
  if (!isLevel(logLevel)) {
    throw new Error(`LOG_LEVEL: expected one of ${LEVELS.join(", ")}`);
  }
  return { port, databaseUrl, logLevel };
}
