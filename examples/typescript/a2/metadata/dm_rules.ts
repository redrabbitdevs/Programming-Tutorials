import "./dm_polyfill.ts";

export type Rule = (value: unknown) => string | null;
export type Rules = Record<string | symbol, Rule[]>;

function rule(check: Rule) {
  return function (_value: undefined, context: ClassFieldDecoratorContext) {
    const rules = (context.metadata.rules ??= {}) as Rules;
    (rules[context.name] ??= []).push(check);
  };
}

export const required = rule((v) => (v === "" ? "is required" : null));

export function minLength(n: number) {
  return rule((v) =>
    typeof v === "string" && v.length < n ? `needs ${n} characters` : null,
  );
}
