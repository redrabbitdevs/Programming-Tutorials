function parse(json: string): unknown {
  return JSON.parse(json);
}

const data = parse('{"nome":"Ada"}');
if (typeof data === "object" && data !== null && "name" in data) {
  console.log(data.name);
} else {
  console.log("no name field");
}
