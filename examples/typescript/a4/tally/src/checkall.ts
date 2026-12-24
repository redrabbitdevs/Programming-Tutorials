export function checkAll(form: HTMLFormElement): number {
  const boxes = form.querySelectorAll<HTMLInputElement>("[type=checkbox]");
  for (const box of boxes) box.checked = true;
  return boxes.length;
}
