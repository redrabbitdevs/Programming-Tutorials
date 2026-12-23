type Paths<T> = {
  [K in keyof T & string]: T[K] extends object
    ? K | `${K}.${Paths<T[K]>}`
    : K;
}[keyof T & string];

const settings = {
  server: { host: "localhost", port: 8080 },
  debug: false,
};

const watched: Paths<typeof settings> = "server.prot";
console.log(watched);
