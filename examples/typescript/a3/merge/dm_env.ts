export {};

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      APP_MODE?: "development" | "production";
    }
  }
}

const mode = process.env.APP_MODE ?? "development";
const label: "development" | "production" = mode;
console.log(`mode: ${label}`);
