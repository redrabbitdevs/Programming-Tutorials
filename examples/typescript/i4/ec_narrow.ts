function describe(error: unknown): string {
  if (error instanceof Error) {
    return `${error.name}: ${error.message}`;
  }
  return `thrown value: ${String(error)}`;
}

for (const thrown of [new RangeError("too big"), "oops"]) {
  try {
    throw thrown;
  } catch (error) {
    console.log(describe(error));
  }
}
