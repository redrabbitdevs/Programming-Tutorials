function chain(error: unknown): string[] {
  if (!(error instanceof Error)) return [];
  return [error.message, ...chain(error.cause)];
}

const root = new Error("disk full");
const middle = new Error("write failed", { cause: root });
const top = new Error("save failed", { cause: middle });

console.log(chain(top).join(" <- "));
