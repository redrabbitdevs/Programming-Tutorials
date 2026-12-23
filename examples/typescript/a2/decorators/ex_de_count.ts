const calls = new Map<string, number>();

function counted<This, Args extends unknown[], Return>(
  method: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<This>,
) {
  const name = String(context.name);
  return function (this: This, ...args: Args): Return {
    calls.set(name, (calls.get(name) ?? 0) + 1);
    return method.call(this, ...args);
  };
}

class Search {
  @counted
  find(term: string): string {
    return `results for ${term}`;
  }
}

const search = new Search();
search.find("ts");
search.find("node");
console.log(calls);
