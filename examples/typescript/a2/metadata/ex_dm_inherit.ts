import "./dm_polyfill.ts";

function hidden(_value: undefined, context: ClassFieldDecoratorContext) {
  const meta = context.metadata;
  const inherited = (meta.hidden ?? []) as (string | symbol)[];
  const own = Object.hasOwn(meta, "hidden") ? inherited : [...inherited];
  own.push(context.name);
  meta.hidden = own;
}

const hiddenOf = (cls: Function) => cls[Symbol.metadata]?.hidden;

class User {
  @hidden passwordHash = "";
}

class Admin extends User {
  @hidden recoveryCode = "";
}

console.log(hiddenOf(User), hiddenOf(Admin));
