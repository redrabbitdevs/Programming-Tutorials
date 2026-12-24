export function addTodo(list, title) {
    const id = list.length === 0 ? 1 : Math.max(...list.map((t) => t.id)) + 1;
    return [...list, { id, title: title.trim(), done: false }];
}
export function complete(list, id) {
    return list.map((t) => (t.id === id ? { ...t, done: true } : t));
}
export const VERSION = "1.0";
