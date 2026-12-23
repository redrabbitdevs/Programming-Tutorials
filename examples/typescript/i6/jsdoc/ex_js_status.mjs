// @ts-check

/** @typedef {"todo" | "done"} Status */

/**
 * @param {Status} status
 * @returns {string}
 */
function mark(status) {
  return status === "done" ? "[x]" : "[ ]";
}

console.log(mark("done"), mark("todo"));
