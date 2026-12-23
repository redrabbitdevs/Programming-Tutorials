type Command = { run(): string };

const commands = new Map<string, new () => Command>();

function command(name: string) {
  return function (
    value: new () => Command,
    context: ClassDecoratorContext,
  ): void {
    console.log(`registering ${String(context.name)} as ${name}`);
    commands.set(name, value);
  };
}

@command("hello")
class Hello {
  run(): string {
    return "hello, world";
  }
}

const Found = commands.get("hello");
console.log(Found ? new Found().run() : "no command", Hello.name);
