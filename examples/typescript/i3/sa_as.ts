type Settings = { port: number; host: string };

const settings = { port: 80 } as Settings;

try {
  console.log(settings.host.toUpperCase());
} catch (error) {
  console.log((error as Error).name);
}
