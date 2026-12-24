import path = require("node:path");

function extension(file: string): string {
  return path.extname(file);
}

export = extension;
