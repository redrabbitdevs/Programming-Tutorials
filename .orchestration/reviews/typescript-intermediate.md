# Improver review: TypeScript intermediate level (gap and quality audit)

Reviewed 2026-12-23 at `a901c6c` (`main`), lessons `intermediate/01-33`, against `research/typescript/outline.md`, `facts.md` and the Handbook. I read the text of all 33 lessons (frontmatter lists were skimmed or skipped for most).

**Source limits.** `typescriptlang.org`, `devblogs.microsoft.com` and `typescript-eslint.io` are blocked in this session. Handbook claims were checked against the site's source files in `microsoft/TypeScript-Website` (raw.githubusercontent.com), Node claims against nodejs.org, and behaviour against real compilers and packages. No 7.0 or 7.1 release notes could be read, so every 7.1 statement below was measured with `typescript@7.1.2`.

## What was measured

| Check | Result |
|---|---|
| `validate.sh` | Site build, internal links, `check_lesson_examples`, `check_versions`, frontmatter, style and heading checks pass. The Python, JS, C and TS example steps fail here only or partly because this machine has older runtimes (not re-checked for Python, JS and C). |
| TS example step with Node 26.15.1 | Passes with **both** tsc 7.0.2 and 7.1.2: 41 folders, 147 expected errors, 559 programs run. |
| Single-file `tsc --noEmit` commands in the lessons, replayed with 7.0.2 and 7.1.2 | One output changes under 7.1: lesson 25 `tl_insert.ts` (item 5). Inline files without an example (`app.ts`, `page.ts`) were not replayed. |
| Lessons 01–22 and the JSDoc examples compiled with tsc 5.0 to 7.1 | Items 1 and 7 |
| typescript-eslint 8.77.0 with the lesson 27 setup | Plain install fails, the alias install works, the 7 reported problems match, the three solutions lint clean |
| Exercises | 99, exactly 3 per lesson |
| Prose words | 410 to 635 per lesson, all within budget |

**Claims that hold.** `Awaited` unwraps thenables. `infer`, `Parameters` and `ReturnType` use the last overload. Node's default for unhandled rejections is `throw`. The 5.2 (`toSorted` types), 5.4, 5.5 and 5.7 version claims are correct. `Response.json()` is `any` with `dom` and `unknown` without it. typescript-eslint 8.77 requires `typescript <6.1.0`. Zod and Valibot are named only, and described correctly. No claim about 5.1 appears in this level.

## Verdict

The structure, order and examples are strong, and every checked example passes on 7.0.2 and 7.1.2. Three sentences or examples are wrong, though, and two of them are the main point of their section. The capstone also has a real bug.

---

## P0

### 1. Lesson 05: the headline `NoInfer` example compiles without error on 5.4 to 5.9
**Owner:** writer
**Files:** `05-noinfer.mdx:47-70` (`ni_strict.ts`), `minVersion: "5.4"`, `examples/typescript/i1/ni_strict.ts`
**Why:** `createLight(["red", "green"], "blue")` returns `S`. On tsc 5.4, 5.5 and 5.9 it compiles with no error (`S` widens to `string`). Only 6.0 and later report TS2345. The lesson says `NoInfer` arrived in 5.4 and "Now only `states` decides `S`", so a reader on 5.x sees the fix fail.
**Fix:** make the function not return `S` at top level: `function createLight<S extends string>(states: S[], start: NoInfer<S>): void`, and log `start` in the body. Tested: 5.4, 5.9, 6.0 and 7.1 all reject `"blue"`. Update `ni_loose.ts`, `ni_ok.ts` and the printed error to match.
**Acceptance:** `ni_strict.ts` reports TS2345 on 5.4.5, 5.9.3 and 7.0.2.

### 2. Lesson 16: `as const satisfies Step[]` does compile
**Owner:** writer
**Files:** `16-satisfies-operator.mdx:181` (also the pitfall at 195 and the recap at 287)
**Why:** the lesson says the target must be `readonly Step[]` "because `as const` produces a read-only array, which does not fit `Step[]`". That is true only up to 5.2. Since 5.3 a mutable array target makes TypeScript infer a **mutable** tuple: it compiles on 5.3 to 7.1, and `steps.push(...)` is then allowed. The real danger is silent loss of `readonly`, not an error.
**Fix:** write: "Use `readonly Step[]`. With a mutable `Step[]` target the code still compiles (TypeScript 5.3 and later), but the array is no longer read-only." Adjust the pitfall to say the same.
**Acceptance:** the text matches this probe on 7.0.2: `[...] as const satisfies Step[]` followed by `steps.push(...)` reports nothing.

### 3. Lesson 24: the TS2877 claim is false
**Owner:** writer
**Files:** `24-module-resolution.mdx:75-76`
**Why:** with the lesson's own map (`"#lib/*": "./src/lib/*.ts"`), importing `#lib/area.ts` reports **TS2307 Cannot find module** (6.0.3, 7.0.2, 7.1.2), and Node throws `ERR_MODULE_NOT_FOUND` for `area.ts.ts`. TS2877 appears only when the map target has no extension (`"./src/lib/*"`).
**Fix:** "Writing `#lib/area.ts` here fails: the map adds a second `.ts`, so `tsc` reports TS2307 and Node looks for `area.ts.ts`."
**Acceptance:** the named error code matches what tsc 7.0.2 prints in `examples/typescript/i5/resolve`.

## P1

### 4. Lesson 33: a non-JSON reply is reported as a network error and retried
**Owner:** writer
**Files:** `33-project-typed-api-client.mdx:130-136`, `examples/typescript/i6/client/src/send.ts`, `test/client.test.ts`
**Why:** `JSON.parse(text)` sits inside the `try` that handles `fetch` failures. A 200 reply with an HTML body gives `{ kind: "network", message: "SyntaxError: ..." }` after **3 requests** (tested on Node 26). This contradicts "Only server errors, timeouts and network failures are worth repeating". For `post`, a 201 with an empty body looks undelivered, which invites a duplicate send.
**Fix:** parse in its own `try` after the `response.ok` check and return `fail({ kind: "shape" })`. Add a test for an HTML reply.
**Acceptance:** the HTML reply gives `kind: "shape"` after 1 request, and `npm test` reports 4 passes.

### 5. TypeScript 7.1 changes what lessons 21, 23, 25 and 27 say
**Owner:** researcher (facts and pin), then writer
**Files:** `25-target-and-lib.mdx:21, 56-70`, `23-tsconfig-in-depth.mdx:21`, `21-errors-and-catch.mdx:120`, `27-linting-typescript.mdx:21`, `facts.md`
**Why:** npm `latest` is 7.1.2, and `npm install -D typescript` or `typescript@7` (lesson 33) now installs it. Measured differences from 7.0.2:
- The default `target` is **`es2026`**, not `es2025`.
- So `tl_insert.ts` compiles with no flags, and lesson 25's two TS2550 errors do not appear. `Error.isError` also type-checks by default.
- With `--lib es2025` the TS2550 message suggests `'es2026'`, not `'esnext'`.
- 7.1 ships a new API (`typescript/sync`, `typescript/async`). typescript-eslint 8.77 still requires `<6.1.0`, so the lesson 27 workaround is still needed.

`tsc --init`, `--showConfig` and all example error codes are unchanged.
**Fix:** decide the pin first. To stay on 7.0.2, say so where the install commands appear and add one "7.1 and later default to `es2026`" sentence in 23 and 25. To move to 7.1, run lesson 25's command with `--lib es2025` and paste the new output, and update the default in 23, 25 and `facts.md`.
**Acceptance:** every command in 21–27 prints what the lesson shows with the compiler the lesson tells the reader to install.

### 6. Lessons 24, 27 and 31 omit files the reader needs
**Owner:** writer
**Files:** `24-module-resolution.mdx` (no `src/index.ts`, which exports `unit` and prints `16 cm`), `31-untyped-packages.mdx:72, 123, 152` (no `package.json` `imports` map, no `vendor/roman.js`, no `vendor/pad.js`), `27-linting-typescript.mdx:78` (no `tsconfig.json` or `"type": "module"`, although `projectService` needs the former)
**Why:** the files exist under `examples/`, but a learner cannot type them in. Lesson 31 exercises 1 and 2 and lesson 24 exercise 3 cannot be run from the page.
**Fix:** add each missing file as a short titled block (the `index.ts` is two lines).
**Acceptance:** each lesson's examples and solutions run in an empty folder using only blocks shown on the page.

### 7. Lesson 21: `Error.isError` needs TypeScript 5.9, which is not stated
**Owner:** writer
**Files:** `21-errors-and-catch.mdx:8, 107-120`
**Why:** the lesson has `minVersion: "5.0"` and tags only Node 24. `ec_is_error.ts` fails to type-check on 5.0 to 5.8 and passes from 5.9.
**Fix:** add `<Since v="5.9" />` next to the types sentence.
**Acceptance:** `check_versions.py` passes and the tag is present.

### 8. Coverage: variadic tuples and construct signatures are never taught
**Owner:** researcher (outline), then writer
**Files:** `outline.md` I1 and I2
**Why:** the Handbook teaches `[...A, ...B]` (tuple types) and `new () => T` with "using class types in generics". Neither appears in any TS lesson so far, nor in an advanced outline row (only `abstract new` and `InstanceType` in A2 `class-patterns`). Learners meet both in middleware, factory and dependency-injection code.
**Fix:** add a variadic-tuple section to `generic-patterns` or `infer-keyword`, and a construct-signature section (with `InstanceType`) to `generic-types-and-classes`.
**Acceptance:** both forms have an example and an exercise.

## P2

### 9. Lesson 17: the `const enum` caveat is too broad
**Owner:** writer
**Files:** `17-enum-alternatives.mdx:68`
**Why:** under `isolatedModules`, importing an ordinary `export const enum` from a `.ts` file is accepted (7.0.2). The error (TS2748) is for **ambient** const enums, those declared in `.d.ts` files, and the linked pitfalls section says the same.
**Fix:** "causes trouble when it is published in a `.d.ts` file: a compiler that works one file at a time cannot inline its values."
**Acceptance:** the sentence names the `.d.ts` case.

### 10. Lesson 31: the shim pitfall does not say what happens
**Owner:** writer
**Files:** `31-untyped-packages.mdx:117`
**Why:** with a top-level `import` or `export` in the shim, augmenting an untyped package is an error, TS2665 "resolves to an untyped module ... which cannot be augmented", and the import still reports TS7016. "Augments instead of declaring" does not help the reader recognise it.
**Fix:** name TS2665, and say `export` has the same effect.
**Acceptance:** the pitfall names the error.

### 11. Small precision fixes
**Owner:** writer
**Files and fixes:**
- `13-template-literal-types.mdx:59`: the limit triggers **at** 100,000 members (TS2590; 90,000 passes), not "past".
- `04-const-type-parameters.mdx:100`: the plain `string[]` inference applies to 5.0 to 5.2, not only 5.0.
- `24-module-resolution.mdx:27`: `node20` is "unlikely to have new behaviors" rather than guaranteed frozen, and it implies `target: es2023`.
- `27-linting-typescript.mdx:181`: rules fail only if **neither** `projectService` nor `project` is set (the `project` form gave the same 5 findings).
- `03-generic-types-and-classes.mdx:113`: `toSorted` types need TypeScript 5.2. The lesson has `minVersion: "5.0"` and no tag.

**Acceptance:** each sentence matches the behaviour above.

### 12. Lesson 30: the exercises do not practise migration
**Owner:** writer
**Files:** `30-migrating-js-to-ts.mdx:126-135` and the three exercises
**Why:** the outline asks the learner to migrate a project and end strict. The exercises add a function, write a guard and handle a missing value, and none renames a `.js` file. Also, the step 3 error block shows 2 errors where tsc prints 4 (`sum` and `line` are missing), with no note that it is trimmed.
**Fix:** make exercise 1 "convert `stock.js` to TypeScript under `strict`", with the `.js` source shown. Show all 4 errors or say the output is shortened.
**Acceptance:** one exercise starts from a `.js` file and ends with a clean strict check.

### 13. Two forms used before they are taught
**Owner:** writer
**Files:** `31-untyped-packages.mdx` exercise 3 (`string & { readonly __slug: true }`, a branded type taught in advanced A1), `24-module-resolution.mdx` exercise 3 (`typeof import("...")`)
**Fix:** replace the brand with a plain `type Slug = string`, or explain it in one sentence and link forward. Add one sentence before lesson 24 exercise 3 showing what `typeof import("x")` means.
**Acceptance:** each form is explained where it first appears.

### 14. The outline states no intermediate prerequisite
**Owner:** researcher
**Files:** `outline.md`, Intermediate heading; `01-generic-functions.mdx`
**Why:** lessons 21, 22, 24–27, 29, 32 and 33 build on JavaScript **intermediate** lessons (async, npm, `node:test`, lint, Temporal, HTTP, the REST client).
**Fix:** state "JavaScript intermediate" in the outline section and in lesson 01.
**Acceptance:** both say it.

### 15. Page conventions (carried over from the beginner review, items 10 and 14)
**Owner:** writer and uiux
**Files:** all 33 lessons
**Why:** about 40 code blocks follow another with no text between, mostly a `ts` file then its `bash` command (for example `23:30`, `23:45`, `24:35`). No lesson has an `## Exercises` heading, and all close with `## Recap`, not the `## Summary` used by other tracks.
**Fix:** add a lead-in sentence to each pair, and apply the site convention for both headings.
**Acceptance:** a scan finds no back-to-back source blocks, and each page outline lists Exercises.
