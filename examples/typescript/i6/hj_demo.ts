import { startServer } from "./hj_server.ts";
import { getUser } from "./hj_typed.ts";

const { server, url } = await startServer();
console.log(await getUser(`${url}/users/1`));
console.log(await getUser(`${url}/users/2`));
server.close();
