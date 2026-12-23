function greeter(name?: string): () => string {
  name ??= "friend";
  const greet = () => name.toUpperCase();
  name = undefined;
  return greet;
}

console.log(typeof greeter());
