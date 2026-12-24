import { summary } from "../core/stats.ts";
import { addTodo, complete } from "../core/todo.ts";

const list = complete(addTodo(addTodo([], "plan"), "build"), 1);
console.log(summary(list));
