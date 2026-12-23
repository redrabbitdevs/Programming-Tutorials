import "./dm_polyfill.ts";

function label(text: string) {
  return function (_value: undefined, context: ClassFieldDecoratorContext) {
    context.metadata[context.name] = text;
  };
}

function describe(target: object): string[] {
  const labels = target.constructor[Symbol.metadata] ?? {};
  return Object.entries(labels).map(
    ([field, text]) => `${String(text)}: ${String(Reflect.get(target, field))}`,
  );
}

class Book {
  @label("Title") title = "Dune";
  @label("Pages") pages = 412;
}

console.log(describe(new Book()).join("\n"));
