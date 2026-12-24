export function showLength(input: HTMLTextAreaElement, output: Element): void {
  input.addEventListener("input", () => {
    output.textContent = `${input.value.length} / ${input.maxLength}`;
  });
}

const input = document.querySelector("textarea");
const output = document.querySelector("#count");
if (input && output) showLength(input, output);
