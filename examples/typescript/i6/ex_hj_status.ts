import { startServer } from "./hj_server.ts";

const { server, url } = await startServer();
const response = await fetch(`${url}/missing`);
const type = response.headers.get("content-type") ?? "none";
console.log(response.status, type);
server.close();
export {};
