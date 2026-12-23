type ValueOf<T> = T[keyof T];

const ports = { http: 80, https: 443 } as const;
type Port = ValueOf<typeof ports>;

const port: Port = 443;
console.log(port);
