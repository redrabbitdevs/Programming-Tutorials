const defaults = { host: "localhost", port: 8080, retries: 3 };
type Settings = typeof defaults;

const staging: Settings = { host: "staging.example", port: 443 };
console.log(staging.host);
