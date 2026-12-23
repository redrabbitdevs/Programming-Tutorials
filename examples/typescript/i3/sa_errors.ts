type Settings = { port: number; host: string };

const a = { port: "80", host: "x" } satisfies Settings;
const b = { port: 80, host: "x", tls: true } satisfies Settings;
const c = { port: 80 } satisfies Settings;

console.log(a.port, b.tls, c.port);
