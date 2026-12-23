function shout(words: Record<string, unknown>, key: string): string {
  if (typeof words[key] === "string") {
    return words[key].toUpperCase();
  }
  return "?";
}

console.log(shout({ a: "hi" }, "a"), shout({ a: 1 }, "a"));
