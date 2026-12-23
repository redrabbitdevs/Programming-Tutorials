const defaults = { host: "localhost", port: 8080, secure: false };

type Settings = typeof defaults;

const staging: Settings = {
  host: "staging.example",
  port: 443,
  secure: true,
};

console.log(typeof defaults);
console.log(staging.port);
