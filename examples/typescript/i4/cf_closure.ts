function greeter(name?: string): () => string {
  name ??= "friend";
  return () => name.toUpperCase();
}

console.log(greeter()());
