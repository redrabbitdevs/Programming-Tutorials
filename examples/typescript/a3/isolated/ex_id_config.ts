export const port = 8080;
export const hosts = ["localhost", "127.0.0.1"] as const;
export const config = { retries: 3, verbose: false };
export const startedAt: number = Date.now();

export function label(host: string) {
  return `${host}:${port}`;
}

console.log(hosts.map(label).join(" "), config.retries, startedAt > 0);
