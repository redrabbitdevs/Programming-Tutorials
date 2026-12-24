import type { Todo } from "./todo.ts";

export function summary(list: readonly Todo[]): string {
  const done = list.filter((todo) => todo.done).length;
  return `${done} of ${list.length} done`;
}
