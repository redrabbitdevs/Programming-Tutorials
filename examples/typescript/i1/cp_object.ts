function defineConfig<const T>(config: T): T {
  return config;
}

const config = defineConfig({ env: "dev", ports: [80, 443] });
const env: "dev" = config.env;
const firstPort: 80 = config.ports[0];

console.log(env, firstPort);
