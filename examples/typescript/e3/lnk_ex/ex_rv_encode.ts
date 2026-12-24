import { encodeId } from "../lnk/shared/links.ts";

for (const n of [1000, 0, -1, 1.5]) {
  try {
    console.log(n, encodeId(n));
  } catch (error) {
    console.log(n, String(error));
  }
}
