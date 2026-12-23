import "./dm_polyfill.ts";
import type { Rules } from "./dm_rules.ts";

export function validate(target: object): string[] {
  const metadata = target.constructor[Symbol.metadata];
  const rules = (metadata?.rules ?? {}) as Rules;
  const errors: string[] = [];
  for (const [field, checks] of Object.entries(rules)) {
    const value: unknown = Reflect.get(target, field);
    for (const check of checks) {
      const problem = check(value);
      if (problem) errors.push(`${field} ${problem}`);
    }
  }
  return errors;
}
