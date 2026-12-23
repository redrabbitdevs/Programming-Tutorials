export default function slug(text) {
  return text.trim().toLowerCase().replaceAll(/[^a-z0-9]+/g, "-");
}
