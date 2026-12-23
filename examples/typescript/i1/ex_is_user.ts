function isUser(value: unknown): value is { name: string } {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof value.name === "string"
  );
}

for (const data of [{ name: "Ada" }, { name: 5 }]) {
  console.log(isUser(data) ? data.name : "invalid");
}
