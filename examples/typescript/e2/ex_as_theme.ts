type Theme = { color?: string; size?: number };

function describe(theme: Theme): string {
  return `${theme.color ?? "black"} ${theme.size ?? 12}`;
}

const userTheme = { color: "red", size: 14 } satisfies Theme;
console.log(describe(userTheme));
