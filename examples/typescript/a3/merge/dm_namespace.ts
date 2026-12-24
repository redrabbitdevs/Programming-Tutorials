function wrap(text: string, options: wrap.Options = {}): string[] {
  const width = options.width ?? 20;
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    if (line && (line + " " + word).length > width) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  return [...lines, line];
}

namespace wrap {
  export type Options = { width?: number };
}

const options: wrap.Options = { width: 12 };
console.log(wrap("types describe the code they sit next to", options));
