import { defineTheme } from "./lib/theme.ts";

declare module "./lib/theme.ts" {
  interface ThemeColors {
    accent: string;
  }
}

const theme = defineTheme({ primary: "#1d4ed8", accent: "#f59e0b" });
console.log(Object.keys(theme).join(", "));
