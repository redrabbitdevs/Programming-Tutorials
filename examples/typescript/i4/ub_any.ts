const user = JSON.parse('{"nmae": "Ada"}');

try {
  console.log(user.name.toUpperCase());
} catch (error) {
  console.log((error as Error).name);
}
