// @ts-check
/** @import { Task } from "./types.js" */

/** @typedef {Pick<Task, "title">} Draft */

/** @type {Draft} */
const draft = { title: "write docs" };

/** @type {Task} */
const task = { ...draft, done: false };

console.log(task);
