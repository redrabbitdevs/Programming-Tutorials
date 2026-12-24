type Settings = { theme: string; fontSize: number };
type Changes = { theme?: string; fontSize?: number };

const defaults: Settings = { theme: "light", fontSize: 14 };
const changes: Changes = { theme: "dark", fontSize: undefined };

const settings: Settings = { ...defaults, ...changes };

try {
  console.log(settings.theme, settings.fontSize.toFixed(1));
} catch (error) {
  console.log(String(error));
}
