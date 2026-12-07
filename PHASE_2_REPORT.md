# Phase 2 — Security and Engineering Baseline Report

**Branch:** `feature/portfolio-v2`
**Date:** 2026-12-05
**Scope:** Dependency security, engineering tooling, repository hygiene, and validation. No commit, push, merge, deployment, architecture refactor, content change, or visual redesign was performed.

## 1. Executive summary

Phase 2 established a newer secure framework/toolchain baseline and replaced the obsolete lint command. The repository now has:

- Next.js upgraded from `16.1.1` to `16.5.0`.
- React and React DOM retained on `18.3.1`; React 19 was not introduced because no application change requires it and Next.js 16.5 still supports React 18.
- ESLint changed from `8.57.0` to `9.39.5`, paired with `eslint-config-next@16.5.0`.
- PostCSS upgraded to `8.5.34`.
- Tailwind CSS upgraded within the v3 line from `3.4.4` to `3.4.19`.
- Legacy `shadcn-ui` and confirmed-unused `lucide-react`/`swr` dependencies removed.
- A flat ESLint configuration, strict typecheck script, runtime metadata, Turbopack project-root configuration, and production smoke test.

The original npm audit was 29 vulnerable package entries, including 2 critical and 16 high. The final full and production npm audits both report 3 moderate vulnerabilities and no critical or high vulnerabilities. The remaining findings are transitive moderate advisories in `glob`, `minimatch`, and `sucrase`, currently traced through Tailwind's build tooling.

Validation status:

- `npm ci`: pass.
- `npm ls`: completes, with no invalid peers; npm reports two platform optional packages and one package as extraneous. These are being recorded rather than manually removed.
- `npm audit`: 3 moderate, 0 high, 0 critical.
- `npm audit --omit=dev`: 3 moderate, 0 high, 0 critical.
- `npm run lint`: pass.
- `npm run typecheck`: pass.
- `npm test`: pass; production build plus one homepage smoke test.
- `npm run build`: pass.
- Local production smoke test: pass.

## 2. Before-and-after dependency versions

| Package | Before | After | Rationale |
|---|---:|---:|---|
| `next` | `16.1.1` | `16.5.0` | Patch within Next 16; npm range moved outside the vulnerable `<=16.4.4` range and metadata pins patched PostCSS/Sharp. |
| `react` | `18.3.1` | `18.3.1` | Retained; Next 16.5 peer range supports React 18.2+, and no React 19 feature requires migration. |
| `react-dom` | `18.3.1` | `18.3.1` | Retained in lockstep with React. |
| `@types/react` | `18.3.3` | `18.3.32` | Latest patched React 18 definition line. |
| `@types/react-dom` | `18.3.0` | `18.3.7` | Latest aligned React DOM 18 definition line. |
| `eslint` | `8.57.0` | `9.39.5` | Compatible with `eslint-config-next@16.5.0`; avoids ESLint 10 peer conflicts in the Next plugin ecosystem. |
| `eslint-config-next` | `14.2.3` | `16.5.0` | Aligned to the framework major and supported flat-config exports. |
| `postcss` | `8.4.38` | `8.5.34` | Patch-level upgrade removes direct PostCSS advisory exposure. |
| `tailwindcss` | `3.4.4` | `3.4.19` | Latest patch in the existing Tailwind 3 line; no Tailwind major migration. |
| `shadcn-ui` | `0.2.3` | Removed | Legacy package was unused and included vulnerable transitive dependencies. |
| `lucide-react` | `0.383.0` | Removed | No application import or usage was found. |
| `swr` | `2.2.5` | Removed | No application import or usage was found. |

Retained dependencies include `@radix-ui/react-slot`, `class-variance-authority`, `clsx`, `tailwind-merge`, `tailwindcss-animate`, and `react-icons` because source usage or Tailwind integration justified them. React 19 was not adopted: Next 16.5 still declares React 18 support, and the source has no React 19-specific requirement. React 18 deprecation is a framework-forward warning, not a current peer incompatibility.

## 3. Before-and-after security audit results

Fresh baseline before remediation:

```text
info=0 low=1 moderate=10 high=16 critical=2 total=29
```

Fresh production baseline before remediation:

```text
info=0 low=1 moderate=5 high=11 critical=2 total=19
```

Final full audit:

```text
info=0 low=0 moderate=3 high=0 critical=0 total=3
```

Final production audit:

```text
info=0 low=0 moderate=3 high=0 critical=0 total=3
```

No `npm audit fix --force` was used. Ordinary `npm audit fix` was used once and reduced the graph; subsequent available fixes did not remove the remaining package chain.

### Remaining advisory chain

| Package/advisory | Affected range | Dependency path |
|---|---|---|
| `glob` — GHSA-3g3m-2fjr-6pw4, GHSA-c6wh-w8c3-cv3g | `<=14.0.5` | `tailwindcss@3.4.19 -> sucrase@3.35.0 -> glob@10.5.0` |
| `minimatch` — GHSA-g3hv-75wg-m249, GHSA-c859-jr93-m5j4 | `7.0.0 - 11.0.7` | `tailwindcss@3.4.19 -> sucrase@3.35.0 -> glob@10.5.0 -> minimatch` |
| `sucrase@3.35.0` | `3.35.0` | Effect of the vulnerable `glob` dependency chain |

Risk: moderate build-tool advisories. The reachable runtime exposure depends on use of the relevant Tailwind/Sucrase/Glob code paths. No critical or high production finding remains.

## 4. Removed dependencies and justification

- `shadcn-ui@0.2.3`: legacy CLI package; no application code/workflow references it; high-severity direct audit finding.
- `lucide-react@0.383.0`: no application import or call site found.
- `swr@2.2.5`: no application import or call site found.

No portfolio assets or application source sections were deleted.

## 5. Configuration changes

- Replaced `next lint` with `eslint . --max-warnings=0`.
- Replaced legacy `.eslintrc.json` with `eslint.config.mjs` using `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`.
- Added `npm run typecheck` with `tsc --noEmit`.
- Added `npm test` that performs `npm run build` and runs `node --test`.
- Added `.nvmrc` with Node `22.23.5`.
- Added `packageManager: npm@11.6.2` and `engines.node >=20.9.0`.
- Added an explicit Turbopack `root` in `next.config.mjs`, eliminating reliance on the empty parent lockfile for root inference.
- Expanded `.gitignore` to exclude all environment files except example templates.
- Changed Tailwind's plugin declaration from `require()` to an ES module import.
- Removed unused imports/state/constants from a few components for lint cleanliness.
- Added a production-server smoke test in `test/smoke.test.mjs`.
- Updated the README runtime and validation section.

No `.env.example` was created because the repository contains no current environment-variable contract. The ignore rules reserve both `.env.example` and `.env.*.example` for future use.

## 6. Files modified

Modified:

- `.gitignore`
- `README.md`
- `app/components/Experience/Experience.tsx`
- `app/components/Projects/Projects.tsx`
- `app/components/Skills/Skills.tsx`
- `app/page.tsx`
- `next.config.mjs`
- `package.json`
- `package-lock.json`
- `tailwind.config.ts`

Deleted:

- `.eslintrc.json`

Added:

- `.nvmrc`
- `eslint.config.mjs`
- `test/smoke.test.mjs`
- `PHASE_2_REPORT.md`

The existing untracked `PORTFOLIO_AUDIT.md` was preserved.

## 7. Actual validation command results

### `npm ci`

Exit 0. Final clean install added 436 packages and completed with 3 moderate audit findings. No peer-resolution failure prevented installation.

### `npm ls`

Exit 0 and no invalid peer dependencies were reported. npm also listed:

```text
@emnapi/runtime@1.11.3 extraneous
@img/sharp-wasm32@0.35.6 extraneous
tslib@2.9.1 extraneous
```

These are platform/optional package entries not declared by the direct manifest. `npm prune` did not remove them. They do not constitute invalid peer dependency findings.

### `npm audit`

Exit 1 because npm audit reports findings. Metadata:

```text
info=0 low=0 moderate=3 high=0 critical=0 total=3
```

### `npm audit --omit=dev`

Exit 1 for the 3 moderate findings. Metadata:

```text
info=0 low=0 moderate=3 high=0 critical=0 total=3
```

### `npm run lint`

Exit 0.

### `npm run typecheck`

Exit 0.

### `npm test`

Exit 0.

```text
> npm run build && node --test
TAP version 13
# Subtest: homepage responds with portfolio navigation and featured projects
ok 1 - homepage responds with portfolio navigation and featured projects
1..1
# tests 1
# pass 1
# fail 0
```

The test builds the application and starts `next start` on a loopback-only dynamic port. It checks HTTP 200 and confirms the homepage includes project navigation, the Projects section, “Featured Projects,” and “RMS Titanic Analysis.”

### `npm run build`

Exit 0.

```text
Compiled successfully
Finished TypeScript
Generated static route /
Generated static route /_not-found
Generated static route /icon
```

Next emitted a React 18 deprecation notice, but build and runtime behavior passed.

### Local production smoke test

Pass. The same production-server test passed in `npm test`.

## 8. Remaining risks and blockers

- Three moderate transitive findings remain in `glob`/`minimatch` through `tailwindcss -> sucrase`. Ordinary `npm audit fix` and Tailwind 3.4.19 did not remove them. This is a documented development-toolchain risk, not a critical/high production vulnerability.
- React 18 remains supported by Next 16.5 but is explicitly deprecated for Next 16 and will require React 19 migration in a future framework major. No React 19 migration was made in this phase.
- `npm ls` reports extraneous optional Sharp WASM and tslib packages after `npm ci`. The dependency tree has no invalid peer dependency, and `npm prune` did not clear them.
- Next.js continues to infer the project root explicitly via the new configuration. The unrelated empty parent `C:\Users\User\package-lock.json` was read-only and not modified.
- No environment-variable contract or environment example exists. No secrets were found in tracked text or MCP configuration field names.
- Public images were visually reviewed and contain no obvious sensitive values; no OCR or document-level metadata audit was performed.
- The Phase 2 smoke test verifies the existing homepage shell, not navigation behavior, accessibility, external link health, or visual responsiveness.

## 9. Git diff summary

The branch is `feature/portfolio-v2`.

```text
11 tracked files changed
3076 insertions, 2471 deletions
```

The large lockfile diff reflects dependency resolution changes and lockfile synchronization. New files include the `.nvmrc`, flat ESLint configuration, smoke test, and this report.

No tracked application source or dependency change was committed. No push or deployment occurred.

## 10. Recommendation for Phase 3

Proceed to architecture/content refactoring only after the user approves this Phase 2 report. Recommended Phase 3 first actions:

1. Preserve React 18 and Next 16 for this stable cycle, or schedule a separate React 19 migration with its own compatibility tests.
2. Move page composition to `app/page.tsx` rather than mounting it from the root layout.
3. Move project, experience, education, and certification data into typed content modules.
4. Remove or replace placeholder components only with approved content/design requirements.
5. Address real contact, navigation, accessibility, SEO, and external-link behavior, without broadening dependency scope in the redesign phase.
