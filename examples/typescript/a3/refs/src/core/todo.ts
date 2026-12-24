export type Todo = { id: number; title: string; done: boolean };

export function addTodo(list: readonly Todo[], title: string): Todo[] {
  const id = list.length === 0 ? 1 : Math.max(...list.map((t) => t.id)) + 1;
  return [...list, { id, title, done: false }];
}

export function complete(list: readonly Todo[], id: number): Todo[] {
  return list.map((t) => (t.id === id ? { ...t, done: true } : t));
}
