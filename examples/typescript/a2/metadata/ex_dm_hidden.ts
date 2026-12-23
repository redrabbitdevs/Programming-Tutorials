import "./dm_polyfill.ts";

function hidden(_value: undefined, context: ClassFieldDecoratorContext) {
  const names = (context.metadata.hidden ??= []) as (string | symbol)[];
  names.push(context.name);
}

function toPublicJson(target: object): string {
  const metadata = target.constructor[Symbol.metadata];
  const names = (metadata?.hidden ?? []) as (string | symbol)[];
  const entries = Object.entries(target).filter(([k]) => !names.includes(k));
  return JSON.stringify(Object.fromEntries(entries));
}

class Account {
  user = "ada";
  @hidden passwordHash = "x9f2";
  @hidden apiKey = "k-123";
  plan = "pro";
}

console.log(toPublicJson(new Account()));
