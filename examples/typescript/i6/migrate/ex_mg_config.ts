type Config = { currency: string; taxRate: number };

function isConfig(data: unknown): data is Config {
  return typeof data === "object" && data !== null &&
    "currency" in data && typeof data.currency === "string" &&
    "taxRate" in data && typeof data.taxRate === "number";
}

const data: unknown = JSON.parse('{"currency":"EUR","taxRate":0.2}');
if (isConfig(data)) console.log(data.currency, data.taxRate);
export {};
