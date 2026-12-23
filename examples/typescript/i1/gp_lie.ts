function parse<T>(json: string): T {
  return JSON.parse(json);
}

const user = parse<{ name: string }>('{"nome":"Ada"}');
try {
  console.log(user.name.toUpperCase());
} catch (error) {
  console.log(String(error));
}
