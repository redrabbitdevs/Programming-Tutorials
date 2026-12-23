export function pad(value, width, fill = " ") {
  return String(value).padStart(width, fill);
}
