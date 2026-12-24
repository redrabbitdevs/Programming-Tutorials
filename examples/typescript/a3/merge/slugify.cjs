function slugify(text, options = {}) {
  const separator = options.separator ?? slugify.separator;
  const words = text.toLowerCase().split(/\W+/).filter(Boolean);
  return words.join(separator);
}

slugify.separator = "-";
module.exports = slugify;
