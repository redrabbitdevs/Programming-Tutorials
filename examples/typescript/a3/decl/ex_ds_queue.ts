import { Queue } from "./queue.js";

const jobs = new Queue<string>();
jobs.push("build");
jobs.push("test");
const next = jobs.shift();
console.log(next?.toUpperCase(), jobs.size);
