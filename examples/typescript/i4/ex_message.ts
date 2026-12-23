function messageOf(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return "unknown error";
}

console.log([new Error("a"), "b", 3].map(messageOf));
