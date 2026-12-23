import { startServer } from "./hj_server.ts";

interface User {
  id: number;
  name: string;
}

const { server, url } = await startServer();
const response = await fetch(`${url}/users/2`);
const user = (await response.json()) as User;

console.log(response.status, user.name);
server.close();
