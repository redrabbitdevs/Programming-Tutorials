# Improver review: TypeScript expert level (gap and quality audit)

Reviewed 2026-12-24 at `a51e163` (`main`), lessons `expert/01-15`, against `research/typescript/outline.md`, the TypeScript, typescript-go, vscode and typescript-eslint sources, and real compilers.

**Source limits.** `typescriptlang.org`, `code.visualstudio.com`, `openapi-ts.dev` and `typescript-eslint.io` are blocked. Their claims were checked against the source repositories on raw.githubusercontent.com and against the packages themselves. The VS Code editor was not run: item 3 rests on its source.

## What was measured

| Check | Result |
|---|---|
| `validate.sh`, Node 26.11.1, tsc 7.0.2 | TS step passes: 104 folders, 203 expected errors, 729 programs run, 688 compared. Build, links, lesson-example, version, style and heading checks pass. The Python and C example steps fail on this machine (not investigated). |
| `examples/typescript/e2`, tsc 5.0 to 7.1.2 | Same error codes everywhere, except `as_excess.ts` on 5.0 and `li_reverse.ts` on 7.1 (item 12) |
| Runtime outputs, `e3/boundary` | Match on Node 22.24, 24.21 and 26.11.1; only Node 22 prints the `node:sqlite` warning |
| Lesson 04 scripts, typed from the page | All five print what the page shows on 6.0.3. With the alias install, `tsc` is 7.0.2 and `tsserver` is 6.0.3. TS 7's `API` does start `tsc --api` as a child process. |
| Lesson 05 scripts, tsc 7.0.2 | Hover and diagnostic outputs match |
| `shop` with real `npm install`; `lnk` | `shop` builds with 5.9, 6.0, 7.0 and 7.1; `shop_tax` with 7.0; `lnk` passes 6 tests and builds with 5.8 to 7.1 |
| Exercises | 45, exactly 3 per lesson |

**Claims that hold.**
- Lesson 02: type counts are exact. Timings reproduce in shape and are framed as one 4-core machine's.
- Lessons 03 and 09: the figures reproduce (2.5 s to 0.4 s; 9 seats 2.4 s and 420 MB; 10 seats 39 s and 7 GB with TS2589 and TS2590). The limits match `checker.go`. Their framing is item 10.
- Lesson 04: 7.0.2 exports `typescript/unstable/*`; 7.1.2 exports `typescript/sync` and `typescript/async`. typescript-eslint's peer range is still `<6.1.0`.
- Lesson 05: `plugins` load only in the language service and are written against tsserver's API.
- Lesson 14: `openapi-typescript` 7.13.0 output, the contract-drift errors and the four errors from the `Partial<Config>` annotation are exact. `ban-ts-comment` can require a description (it does by default for `ts-expect-error`).
- Lesson 15: the two flag errors on the advanced `lnk` and the type-test failure in exercise 3 are exact.
- minVersion: lesson 08 at 5.0 and lesson 15 at 5.8 hold (5.7 rejects `erasableSyntaxOnly`). Lessons 11 (6.0) and 12 (7.0) are safe.

## Verdict

Coverage of the outline is complete and the printed outputs are very accurate. Three statements a learner will act on are wrong: exit codes, how literal candidates are inferred, and how to make VS Code use TypeScript 7. Several pieces of advice in the scale module do not do what they promise.

---

## P0

### 1. Lesson 01: the exit code table is true only for 7.0
**Owner:** writer
**Files:** `01-compiler-pipeline.mdx` ("Errors, exit codes and output", pitfall, last summary bullet), `minVersion: "5.0"`
**Why:** `tsc --noEmit` with a type error exits **1** on 7.0.2 but **2** on 5.0, 5.9, 6.0 and 7.1.2 (npm `latest`). So "1: errors, and no output written (with `--noEmit` ...)" and "2: errors, but output was written" are wrong for most installs. This is the error fixed in advanced lesson 20.
**Fix:** say 0 is success and anything else is failure; `noEmit` and `noEmitOnError` decide what is written. If the table stays, label it 7.0. `--noEmitOnError` gave 1 on every version tested, so exercise 3 holds.
**Acceptance:** no sentence ties exit code 2 to written output.

### 2. Lesson 08: unconstrained literal candidates are not widened to `string` here
**Owner:** writer
**Files:** `08-inference-in-depth.mdx` ("Candidates", "When candidates disagree", pitfall "Expecting a union", first two summary bullets), `e2/in_widen.ts`
**Why:** for `choose<T>(a: T, b: T): T`, `choose("px", "em")` infers `T = "em" | "px"` with or without the constraint (tsc 5.0 and 7.0: `const unit` has that type). `unit = "rem"` compiles only because `let` widens a literal type that came from an unconstrained call. The compiler also does form a union, for literals of one primitive type, against "it does not invent a union".
**Fix:** say `T` is the union in both cases; `const unit` keeps it, `let unit` widens it, and `extends string` stops that widening. To show `T` itself widening, return `T[]`. Say no union is formed from **different** base types.
**Acceptance:** an example shows `const unit` rejecting `"rem"`, and no sentence says `T` became `string`.

### 3. Lesson 05: "Select TypeScript Version" cannot pick a TypeScript 7 workspace
**Owner:** writer
**Files:** `05-language-service.mdx` ("A different TypeScript", exercise 3 solution)
**Why:** VS Code's built-in command lists only installs that contain `lib/tsserver.js` (`versionProvider.electron.ts`). TypeScript 7 has none, so the course's own setup never appears there. TS 7 in VS Code is served by the separate "TypeScript 7" extension (`typescript-go/_extension`), enabled with "TypeScript: Enable TypeScript 7" or `js/ts.experimental.useTsgo`, which has its own version selector and `js/ts.tsdk.path`.
**Fix:** describe both cases: up to 6.0, the built-in command; 7.0 and later, the extension. For the alias setup of lesson 04, note that the built-in service can use `node_modules/typescript6/lib`.
**Acceptance:** following the text in a `typescript@7` project gives an editor on TS 7. Test once in a real VS Code.

## P1

### 4. Lesson 15: `consistent-type-assertions` does not find the casts
**Owner:** writer
**Files:** `15-typescript-review-project.mdx` ("Escape hatches", last paragraph)
**Why:** with its defaults the rule only enforces the `as` style. On `{} as { a: number }` and `x as string` it reported nothing. So it does not "replace these searches and keep them from regressing".
**Fix:** name `@typescript-eslint/no-unsafe-type-assertion` (needs type information; it reported both), or `consistent-type-assertions` with `assertionStyle: "never"` and justified disable comments on the brand constructors.
**Acceptance:** a new unchecked `as` in `lnk` fails lint with the named configuration.

### 5. Lesson 10: returning less can break callers
**Owner:** writer
**Files:** `10-api-design-with-types.mdx` ("Changing published types": table and rule of thumb)
**Why:** "Return less: a narrower return type, fewer union members | Keeps compiling" is false. After `"open" | "closed"` becomes `"open"`, a caller's `case "closed":` is TS2678, `=== "closed"` is TS2367, and assigning `"closed"` to a variable inferred from the call is TS2322.
**Fix:** "Usually keeps compiling; code that compares with or assigns a removed member breaks."
**Acceptance:** the table row and the rule say so.

### 6. Lesson 13: the budget gate passes when `tsc` fails to run
**Owner:** writer
**Files:** `13-strictness-at-scale.mdx` (`ratchet.ts`), `examples/typescript/e3/strict/ratchet.ts`, `ex_sa_write.ts`
**Why:** `countByFile` counts only `file(line,col)` lines. `echo 'error TS5023: Unknown compiler option.' | node ratchet.ts` prints "within budget" and exits 0, and the pipe discards `tsc`'s status. A broken config turns CI green, and `--write` would save an empty budget.
**Fix:** fail on any `error TS` line without a file position (and on an empty input when the budget is not empty).
**Acceptance:** that command exits 1.

### 7. Lesson 13: flag guidance and the cost of suppression
**Owner:** writer
**Files:** `13-strictness-at-scale.mdx` ("Suppress now, fix later", "Choosing", pitfalls)
**Why:**
- `noImplicitOverride` is listed as a flag to suppress. Its fix is adding the word `override`, which changes no behaviour and cannot move errors to callers, so it should be fixed in one change.
- The page never says that `@ts-expect-error` suppresses **every** error on the next line, including a new, unrelated one.
- The budget's "exactOptionalPropertyTypes changes types others rely on" reason is not shown.

**Fix:** move `noImplicitOverride` to "fix in one change" (editor quick fix or codemod); add the pitfall; give one line showing errors moving under `exactOptionalPropertyTypes`. `noUncheckedIndexedAccess` and `noImplicitReturns` can stay under suppression.
**Acceptance:** each flag named has the approach its fix cost supports.

### 8. Lesson 12, exercise 3: 7.0 does not report TS2307 at that point
**Owner:** writer
**Files:** `12-upgrading-to-ts7.mdx` ("baseUrl as a lookup root")
**Why:** replayed: the codemod removes `baseUrl` and warns as described, but 7.0.2 then reports TS5108 (`moduleResolution=node10`) and TS5011, not TS2307. Option errors come first.
**Fix:** expect TS5108 and TS5011, then TS2307 once `module` is `nodenext` and `rootDir` is set.
**Acceptance:** the expected result matches each step of the replay.

### 9. Lesson 14: `openapi-typescript` cannot be installed beside TypeScript 7
**Owner:** writer
**Files:** `14-runtime-type-safety.mdx` ("Types from the contract")
**Why:** 7.13.0 declares `typescript: ^5.x`. The printed `npx` command works when nothing is installed, but the advised `"gen:api"` script needs a dev dependency, and `npm i -D openapi-typescript` in a `typescript@7.0.2` project stops with ERESOLVE.
**Fix:** say so, and give a script that runs it outside the project's tree, such as `npx --yes openapi-typescript@7.13.0 ...`. Do not advise `--legacy-peer-deps`.
**Acceptance:** the script runs after `npm ci` in a TS 7 project.

### 10. Lessons 03 and 09: timings are not framed as one machine's results
**Owner:** writer
**Files:** `03-type-check-performance.mdx` (step 1, step 4, exercise results), `09-type-system-limits.mdx` (seats table, "43 seconds is spent in every editor")
**Why:** neither page names the machine or says numbers will differ (lesson 02 does both). Lesson 03's `Files` and `Types` also differ from a learner's at step 1, because they include `slowest.ts`, which is written later. The page calls such counts stable.
**Fix:** one sentence per page naming the machine and compiler; remeasure step 1 without `slowest.ts`. Warn that the 10-seat case needs about 7 GB.
**Acceptance:** every seconds or memory figure is introduced as measured on one machine.

### 11. `shop` and `shop_tax`: committed links, and no `tsc -b`
**Owner:** tooling
**Files:** `examples/typescript/e3/shop/node_modules/@shop/*`, `shop_tax/node_modules/@shop/*`, `scripts/validate.sh` step 2d
**Why:** the seven relative links are correct on Linux but not sound as repository content:
- They are force-added under an ignored `node_modules/`, so a new package's link is silently left out of a commit.
- A checkout without symlink support gets text files.
- Running the lesson's `npm install` there rewrites the tree next to tracked files.
- Neither folder has a `.build` marker. They are checked file by file with the **shared** tsconfig, so `tsconfig.base.json`, `${configDir}`, `composite` and the references (the lesson's subject) are never read.

A marker alone will not work: the build step deletes `node_modules` in its copy.

**Fix:** remove the links from git. In the `.build` step, after copying, make a real `node_modules` holding links to the `tools/ts` packages and one `@shop/<name>` link per `packages/*/package.json` (offline, so no `npm install`). Add `.build` to both folders, and skip their `packages/` in the per-folder type-check.
**Acceptance:** `git ls-files -s` shows no mode 120000; removing `"composite"` from `shop/tsconfig.base.json` fails the run.

## P2

### 12. Outputs and versions
**Owner:** writer
**Files and fixes:**
- `09`: on 7.1.2 `li_reverse.ts` reports TS5114 ("appear infinitely circular"), not TS2589. Say so, as advanced lesson 01 does.
- `07` (`minVersion` 5.0): `as_excess.ts` is TS2322 on 5.0, with TS2353's text as the second line. Say the output is from 7.0.
- `13`, `14` (`minVersion` 5.0): current `@types/node` needs TS 5.6 or later, and with `@types/node@22` TS 5.0 still reports two TS2502 errors in lesson 14. State the `@types/node` needed, or raise 14 to 5.5.
- `08`: tag the 6.0 `this`-less sentence with `<Since>`.
- `outline.md`: its expert `minVersion` column differs from the lessons (08, 13, 14, 15). Update it.
- `12`: the `--fixRootDir` run also prints "1 project have issues with change to rootDir", which the shown summary omits. Say what it means.

**Acceptance:** each note matches the compiler.

### 13. Scripts that CI never runs
**Owner:** tooling
**Files:** `examples/typescript/e1/api`, `e1/lsp`
**Why:** lesson 04's five scripts are not in `examples/` at all (only their inputs are). Lesson 05's three are type-checked but not run.
**Fix:** commit the scripts with `.out` files, add `typescript6` (alias to 6.0.3) to `tools/ts`, and give `hover.ts` and `check.ts` `.out` files.
**Acceptance:** a changed output fails the run.

### 14. Lesson 14 uses SQL that no lesson introduces
**Owner:** writer
**Files:** `14-runtime-type-safety.mdx` ("Database rows")
**Fix:** one short paragraph on `CREATE TABLE`, `INSERT ... RETURNING`, `SELECT ... WHERE` and `?` placeholders.
**Acceptance:** every statement in `users_db.ts` is explained on the page.

## Catalog

`.orchestration/languages.json` has 644 entries. A spot check of about 70 names found **Odin, Move, Cairo, Verilog and VHDL** missing. Add them (tier 3, or the researcher's choice). The rest of the catalog was not audited.
