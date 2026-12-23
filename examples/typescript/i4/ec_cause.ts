class ConfigError extends Error {
  override name = "ConfigError";
}

function load(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new ConfigError("bad config file", { cause: error });
  }
}

try {
  load("{");
} catch (error) {
  if (error instanceof ConfigError && error.cause instanceof Error) {
    console.log(error.message, "<-", error.cause.name);
  }
}
