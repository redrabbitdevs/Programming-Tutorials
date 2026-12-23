function parseScores(text: string): number[] {
  const value: unknown = JSON.parse(text);
  if (!Array.isArray(value)) throw new Error("expected an array");
  return value.map((item: unknown, i) => {
    if (typeof item !== "number") throw new Error(`[${i}]: not a number`);
    return item;
  });
}

console.log(parseScores("[3, 4]"));
try {
  parseScores('[3, "4"]');
} catch (error) {
  console.log((error as Error).message);
}
