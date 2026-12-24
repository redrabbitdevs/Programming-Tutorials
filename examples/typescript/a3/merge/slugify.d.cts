declare function slugify(text: string, options?: slugify.Options): string;

declare namespace slugify {
  type Options = { separator?: string };
  const separator: string;
}

export = slugify;
