import { addTodo, complete, type Todo } from "../core/todo.ts";

function show(list: readonly Todo[]): void {
  for (const todo of list) {
    console.log(`${todo.done ? "[x]" : "[ ]"} ${todo.id} ${todo.title}`);
  }
}

let list = addTodo([], "write lesson");
list = addTodo(list, "run tests");
list = complete(list, 1);
show(list);
