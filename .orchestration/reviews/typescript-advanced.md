# Improver review: TypeScript advanced level (gap and quality audit)

Reviewed 2026-12-24 at `faade8d` (`main`), lessons `advanced/01-21`, against `research/typescript/outline.md`, `facts.md` and the Handbook.

**Source limits.** `typescriptlang.org` is blocked. Handbook topics were checked against `microsoft/TypeScript-Website` on raw.githubusercontent.com, other claims against the tc39, Node.js and actions repositories, and behaviour against real compilers and tools. Node 22 was not available: Node claims were tested on 24.21.0 and 26.11.1.

## What was measured

| Check | Result |
|---|---|
| `validate.sh` with Node 26.11.1 and tsc 7.0.2 | TS step passes: 69 folders, 174 expected errors, 674 programs run, 640 compared. Build, links, lesson-example, version, style and heading checks pass. The Python and C example steps fail on this machine (not investigated). |
| TS step with `typescript@7.1.2` | One difference: `a1/rt_nontail.ts` reports TS5114, not TS2589. Lesson 01 already says so. |
| Lesson commands replayed from the page blocks, tsc 7.0.2 | Items 3 to 5 and 9. Lessons 14, 16, 18, 19 and 21 were also run by hand. |
| Build tools | esbuild 0.28.2 (260-byte bundle), tsx 4.23.16, `npm pack` plus a consumer project, `tsc -b` (rebuild rules, TS6305, `--builders`, TS5072 on 6.0) and Vite 8.4.5 (16 modules) behave as written. `lnk` builds, serves and passes 4 tests on 7.0.2 and 7.1.2 (Node 26). |
| Version claims, tsc 5.0 to 7.1 | Items 2, 4, 9 and 12 |
| Exercises | 63, exactly 3 per lesson |

**Claims that hold.**
- Explicit resource management is in tc39 `finished-proposals.md` (2026, publication year 2027). `--lib es2026` from 7.1 still lacks `Disposable`.
- `fsPromises.mkdtempDisposable` was added in Node 24.4.0.
- "Put `types` first" matches Node's packages documentation ("should always be included first").
- `checkout@v7` and `setup-node@v7` are the current majors as given for this review. `actions/cache` is at v6; lesson 20 names it without a version.
- Under 7.1 the default `target` is `es2026`.
- TS1294, TS2729, TS2748, TS9007/TS9013, `--noCheck`, `import defer` on Node 26 and esbuild, and decorator metadata without `Symbol.metadata` all behave as described.
- Variadic tuples and construct signatures, missing at intermediate level, are now taught there.

## Verdict

The explanations are strong and almost every example is exact. Three things are wrong outright: what variance annotations do, what `tsc` exit codes mean, and the capstone's test command on the Node versions it claims to support. Several command sequences also fail when typed in as shown, and `validate.sh` cannot see that class of problem.

---

## P0

### 1. Lesson 03: variance annotations do change assignability
**Owner:** writer
**Files:** `03-variance.mdx` ("Declaring variance with in and out", third pitfall, last summary bullet)
**Why:** the lesson says an annotation "cannot fix a loose method" and "a stricter one does not make method syntax strict". With `interface Sink<in T> { send(value: T): void }`, assigning `Sink<Dog>` to `Sink<Animal>` is TS2322 on 5.0, 5.4, 6.0, 7.0.2 and 7.1.2. Without `in` it is accepted. `in out T` on a method-syntax `Shelf<T>` also rejects the assignment. Annotations are used when two instantiations of the same generic type are compared.
**Fix:** write: "An annotation is used when two instantiations of the same type are compared, so `in T` there rejects what method syntax would accept. It does not change structural comparison, for example against an object type written out by hand." Rewrite the pitfall and summary bullet to match, and say in exercise 3 that `Shelf<in out T>` is a second solution.
**Acceptance:** an example shows the `Sink` case with its real error.

### 2. Lesson 20: the exit code table is true only for 7.0
**Owner:** writer
**Files:** `20-typescript-in-ci.mdx` ("Failing the build", summary), `minVersion: "5.0"`
**Why:** `tsc --noEmit` with a type error exits **1** on 7.0.2 but **2** on 5.0, 5.6, 5.9, 6.0 and **7.1.2** (npm `latest`). So "1: errors, nothing written (with `--noEmit`)" and "2: errors, but output was written" are wrong for most installs.
**Fix:** say that 0 means success and any other code means failure, and that the number differs between versions (7.0 gives 1 for `--noEmit`; 5.x, 6.0 and 7.1 give 2). Say that whether files are written is decided by `noEmit` and `noEmitOnError`, not readable from the code. Mark the `exit code: 1` transcript as 7.0.
**Acceptance:** no sentence ties exit code 2 to written output.

### 3. Lessons 16 and 21: `node --test <folder>` fails on Node 22 and 24
**Owner:** writer
**Files:** `21-project-typed-fullstack.mdx` (test command, `package.json` script), `16-project-references.mdx:192, 227`, `examples/typescript/a4/lnk/package.json`
**Why:** on Node 24.21.0, `node --test test/` reports "Cannot find module '.../test'" and fails. `node --test dist/tests/` does the same. Both work on 26. `lnk` declares `"node": ">=22.18"`, and Node 24 is an LTS line many readers run.
**Fix:** use quoted globs: `node --test "test/**/*.test.ts"` in `lnk`, and `node --test "dist/tests/**/*.test.js"` and `"src/tests/**/*.test.ts"` in lesson 16. A bare `node --test` in `lnk` would also run the compiled copy in `dist/`.
**Acceptance:** `npm test` in `lnk` reports 4 passes on Node 24 and 26.

## P1

### 4. Commands that fail when followed as written
**Owner:** writer
**Files and fixes:**
- `17-non-erasable-features.mdx` ("Finding what is left"): the folder's config is shown **without** `erasableSyntaxOnly`, so `npx tsc --noEmit` reports nothing instead of four errors. Use `npx tsc --noEmit --ignoreConfig --pretty false --erasableSyntaxOnly --target es2022 ne_legacy.ts` (tested: exactly the four lines shown).
- `15-isolated-declarations.mdx` ("The fixed module" and `--noCheck`): `iso_before.ts` stays in the folder, so `npx tsc && node dist/iso_geometry.js` stops with its three errors, `--noCheck` exits 1 instead of 0, and the last check prints four errors instead of one. Tell the reader to delete `iso_before.ts` (tested: all three then match).
- `19-bundlers-and-frameworks.mdx` exercise 2: run inside `tally`, the command gives TS5112 on 6.0 and 7.0, though the text says it passes there. On 5.9 it also prints an unrelated `csstype` error. Have the reader run it on a copy of the file in an empty folder.

**Acceptance:** each command prints what the page shows when the page's steps are followed in order.

### 5. Lesson 21: the project cannot be assembled from the page
**Owner:** writer
**Files:** `21-project-typed-fullstack.mdx`
**Why:** `tsconfig.json`, `shared/`, `client/` and `test/tsconfig.json`, `server/main.ts` and `public/index.html` are described in prose or delegated to the JavaScript lesson. All exist under `examples/typescript/a4/lnk/`.
**Fix:** add them as titled blocks (each is under 20 lines).
**Acceptance:** `lnk` builds and passes its tests in an empty folder using only the page.

### 6. Lesson 19 uses JSX and React hooks that no lesson teaches
**Owner:** researcher (outline), then writer
**Files:** `19-bundlers-and-frameworks.mdx` ("A typed component", exercise 3)
**Why:** no JavaScript or TypeScript lesson introduces JSX, components, `key` or `useState`. Exercise 3 asks the learner to write a component.
**Fix:** add a short section before the component: what JSX is, a component as a function, `key`, and `useState` returning a value and a setter. Or keep React as a read-only example and make exercise 3 a DOM one.
**Acceptance:** every JSX form in the exercise is explained earlier on the page.

### 7. Lesson 20: the cache advice stops updating after the first run
**Owner:** writer
**Files:** `20-typescript-in-ci.mdx` ("Cache incremental state", and an exercise)
**Why:** an `actions/cache` entry is immutable. With a key made only of the lock file and `tsconfig.json`, an exact hit restores the first `.tsbuildinfo` and never saves a newer one, so it grows stale. No YAML is shown, and no exercise adds a type-check job, which the outline asks for.
**Fix:** show the step with `actions/cache@v6`, a key ending in `${{ github.sha }}` and a `restore-keys` prefix ending at the two hashes. Replace one of the three script exercises with "write the workflow".
**Acceptance:** the YAML follows the "update a cache" pattern in the action's documentation.

### 8. `validate.sh` does not check what lessons 16, 19 and 21 claim
**Owner:** tooling
**Files:** `scripts/validate.sh` step 2d
**Why:** three deliberate breakages passed silently: a type error appended to `tally/src/Poll.tsx`, `dom` removed from `lnk/client/tsconfig.json`, and `compiled/ne_enum.out` deleted.
- Only `*.ts` is collected, so `.tsx`, `.mts` and `.cts` are never type-checked.
- `lnk` and `refs` are checked folder by folder with the shared config, never with `tsc -b`, so references and platform boundaries are untested.
- In a `.compile` folder a missing `.out` drops the run without a message. `tiny-units/.compile` builds `src` but runs nothing from the build, and no consumer is tested.

**Fix:** add a `.build` marker that runs `tsc -b` (or `npm run check` for `tally`) with the folder's own configs, and make a `.compile` folder list the outputs it expects, so that a missing `.out` fails.
**Acceptance:** the three breakages above each fail the run.

### 9. Coverage: class `this` types and three declaration topics are missing
**Owner:** researcher (outline), then writer
**Files:** `outline.md` A2 and A3; `11-class-patterns.mdx`, `12-declaration-files.mdx`
**Why:** the Handbook teaches `this` as a return type (fluent builders) and `this is T` guards on classes. No TS lesson uses either form. It also covers wildcard modules (`declare module "*.svg"`), `/// <reference types="..." />`, which learners meet in every `vite-env.d.ts`, and declaration-file do's and don'ts (`String` against `string`, `any` callbacks, overload order). None is taught.
**Fix:** add a `this` types section to lesson 11, and a short section to lesson 12 for the other three.
**Acceptance:** each form has an example; `this` return types have an exercise.

## P2

### 10. Outputs that depend on the version or on other files
**Owner:** writer
**Files and fixes:**
- Lessons 02, 05 and 10 (`minVersion` 5.x): `sp_build_bad.ts` is TS2345 on 5.0 to 6.0, not TS2741; `us_bad.ts` is TS2850 on 5.9 and 6.0, not TS2741; `dd_omit.ts` is TS2322 on 5.0, not TS2353. Say the output shown is from 7.0.
- Lesson 13: with `dm_events.ts` in the same folder, the second error names `'keyof EventMap'`, not `'"login"'`, and `dm_conflict.ts` errors appear too. Lesson 12 has the same effect with `ds_wrong.ts`. Say which files to remove.

**Acceptance:** each note matches the replay.

### 11. Files and paths the reader has to guess
**Owner:** writer
**Files and fixes:**
- `19`: title the blocks `src/tally.ts`, `src/tally_demo.ts`, `src/vite-env.d.ts`. With `tally.ts` at the root the build fails with TS2307. Exercise 3 quotes errors from `src/use-results.tsx`, which is not shown.
- `20`: the `npm run check` transcript needs a `tsconfig.json` and `src/b.ts`, neither shown.
- `17`: the `.cts` source for `dist/ne_paths.cjs` is not shown and not in `examples/`, so that output is unverified.
- `18`: title the two sources `src/...` and show the `tsconfig.json` instead of "minus declarations".

**Acceptance:** each output can be reproduced from blocks on the page.

### 12. Small precision fixes
**Owner:** writer
**Files and fixes:**
- `14-publishing-typed-packages.mdx`: `import "tiny-units/dist/convert.js"` is TS2882 (side-effect import), not TS2307. TS2307 is what `import { convert } from ...` gives.
- `04-branded-types.mdx` exercise 2: `2000 as Cents` contradicts the pitfall "keep the cast in one function". Add a `cents()` constructor.

**Acceptance:** each sentence matches the behaviour above.

## Catalog

`.orchestration/languages.json` has 644 entries. A spot check of mainstream languages found none missing; it was not audited further.
