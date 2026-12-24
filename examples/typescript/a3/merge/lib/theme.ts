export interface ThemeColors {
  primary: string;
}

export function defineTheme(colors: ThemeColors): Readonly<ThemeColors> {
  return Object.freeze({ ...colors });
}
