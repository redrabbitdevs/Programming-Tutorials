type Paths<T> = {
  [K in keyof T & string]: T[K] extends object
    ? K | `${K}.${Paths<T[K]>}`
    : K;
}[keyof T & string];

const settings = {
  server: { host: "localhost", port: 8080 },
  debug: false,
};

type SettingPath = Paths<typeof settings>;

const watched: SettingPath[] = ["server.port", "debug", "server"];
console.log(watched);
