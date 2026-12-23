const commands = {
  hello: () => "hi",
  bye: () => "later",
};

function run(name: keyof typeof commands): string {
  return commands[name]();
}

console.log(run("hello"));
console.log(run("bye"));
