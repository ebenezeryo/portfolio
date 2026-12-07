# Phase 3 — Architecture and Content Foundation

**Branch:** `feature/portfolio-v2`
**Review date:** 2026-12-05
**Scope:** Local architecture and structured-content refactor. The approved Phase 2 baseline and existing visual design were preserved. No dependency was added or upgraded; no commit, push, merge, or deployment was performed.

## 1. Executive summary

Phase 3 moves homepage composition into `app/page.tsx`, reduces the root layout to document metadata and shared header/footer shell, and introduces typed, centralized portfolio content. The existing homepage sections, project filtering, section IDs, and responsive Tailwind classes remain in place. Navigation section links now target the home route (`/#section`) so they also work when future routes are added.

All 21 existing project records, their IDs, titles, descriptions, categories, links, featured flags, and local thumbnails were migrated. Empty project URLs are now absent optional fields; project actions are rendered only for valid HTTP(S) destinations. New tests check project integrity and uniqueness, image existence, optional links, layout composition, homepage output, and current/deferred route behavior.

Only `/` (and the existing generated `/icon` route) is public. Planned content routes remain deferred rather than exposing empty pages. The Phase 3 content review records claims, dates, links, and missing evidence requiring owner confirmation.

## 2. Before-and-after architecture

### Before

- The root layout mounted the portfolio sections globally, while the page itself did not own the homepage composition. Future route content would therefore inherit the home page.
- Project data and its type were under `app/components/Data/` and `public/`; experience, skill, and technology records were embedded in presentation components.
- Header, footer, sections, and projects were grouped under the `app/components/` tree.
- Missing project destinations were represented by absent or empty legacy link properties; the project UI could expose actions for those values.

### After

- `app/layout.tsx` provides document-level metadata, shared header, route children, and footer.
- `app/page.tsx` composes the existing homepage sections inside a semantic `<main>`.
- Components are grouped by shared layout, homepage section, project, and UI responsibility.
- Typed content lives in `content/`; shared interfaces live in `types/`; project lookup/action helpers live in `lib/`.
- Only interactive header navigation, project filtering, and the existing contact form remain client components. Static sections render as Server Components.
- Project content is serializable and is passed from the Server Component page to the filter component.

### Updated application structure

```text
app/
  globals.css
  icon.tsx
  layout.tsx
  page.tsx
components/
  layout/
    Footer.tsx
    Header.tsx
  projects/
    ProjectCard.tsx
    Projects.tsx
  sections/
    About.tsx
    Contact.tsx
    Experience.tsx
    Hero.tsx
    Skills.tsx
    Technologies.tsx
  ui/
    button.tsx
content/
  credentials.ts
  education.ts
  experience.ts
  music.ts
  profile.ts
  projects.ts
  technical-skills.ts
lib/
  project-actions.ts
  projects.ts
  utils.ts
types/
  portfolio.ts
test/
  content.test.mjs
  smoke.test.mjs
public/
  Images/ (retained; no public asset deleted)
```

## 3. Architectural decisions and rationale

- **Typed TypeScript content, not MDX:** The current profile, work history, skills, credentials, and project index are structured records with stable fields. MDX is not justified for the existing portfolio; consider it only if the owner approves long-form case studies.
- **Project model:** `Project` has a unique numeric ID, URL-safe slug, title, summary, category/tags, featured flag, media, optional detailed narrative, technology, problem/solution/contribution/architecture, outcomes/evidence, status, and optional GitHub/live-demo/case-study URLs. Status supports `completed`, `in-development`, `prototype`, and `research-concept`; statuses remain unset because current content does not establish them.
- **Data integrity:** A test asserts IDs 1–21, all legacy titles and category counts, unique IDs/slugs, URL-safe slugs, and availability of every referenced project image. No achievement, technology list, evidence, status, or project outcome was inferred.
- **Links:** Missing URLs are omitted. `getProjectActions` rejects malformed or non-HTTP(S) destinations explicitly; the component renders no action group when none are available.
- **Shared profile:** Name, headline, biography, contact values, social links, availability, and footer credit have one source in `content/profile.ts`. Existing values were preserved pending owner review.
- **Server/client boundary:** Server Components are the default. Client boundaries remain for actual interactivity: mobile navigation state, project filtering, and the existing form. No dependencies or UI frameworks were introduced.
- **Existing components/assets:** The existing section visuals, responsive utility classes, local UI button, icon route, global styles, and public images were retained. No visual redesign or asset cleanup was attempted.
- **Placeholder components:** Four confirmed-unreferenced stubs (`Accomplishments`, `Background`, `NavDropDown`, `Timeline`) were removed. The local button primitive remains, although it currently has no application call site.

## 4. Implemented and deferred routes

| Route | Status | Notes |
|---|---|---|
| `/` | Implemented | Existing homepage sections are composed here. |
| `/icon` | Implemented | Existing generated Next.js icon route; verified by production smoke test. |
| `/about` | Deferred | No separate route until approved content/design exists. |
| `/projects` | Deferred | Existing project section remains on `/`; no empty listing route added. |
| `/projects/[slug]` | Deferred | Project model and lookup helper support future details; no case-study page is published. |
| `/experience` | Deferred | Structured data exists, but no separate route is added. |
| `/credentials` | Deferred | No approved credentials/education content is populated. |
| `/music` | Deferred | Creative experience module is empty. |
| `/resume` | Deferred | No verified resume asset/destination is present. |
| `/contact` | Deferred | Contact section remains on `/`; the existing form is not a functioning delivery channel. |

Header/footer section links use `/#about`, `/#skills`, `/#experience`, `/#projects`, `/#technologies`, and `/#contact`. Tests confirm the deferred page routes return 404 rather than empty public pages.

## 5. Content migration summary

- **Projects:** 21 records retained with original IDs, titles, summaries/descriptions, categories, featured flags, thumbnail paths, and existing URLs. Existing featured records remain IDs 1, 3, 6, and 18. Empty demo/case-study links became omitted optional fields.
- **Profile:** Existing identity, headline, biography, focus areas, stats, contact details, social links, availability list, and footer credit moved to a single typed module unchanged.
- **Employment:** Three existing roles and their dates/descriptions/technologies moved to `content/experience.ts` unchanged.
- **Skills/technologies:** Existing entries and displayed levels moved to `content/technical-skills.ts`.
- **Education, credentials, music:** Typed modules exist but are empty; no empty section or route is published.
- **Review deliverable:** [`CONTENT_REVIEW.md`](./CONTENT_REVIEW.md) identifies source claims needing confirmation, date inconsistencies, repeated/incomplete links, evidence gaps, missing credentials, current contact details, music-content needs, and the full project inventory.

## 6. Files created, modified, moved, or removed

### Phase 3 additions

- `components/layout/{Header,Footer}.tsx`
- `components/sections/{Hero,About,Skills,Experience,Technologies,Contact}.tsx`
- `components/projects/{Projects,ProjectCard}.tsx`
- `components/ui/button.tsx`
- `content/{profile,projects,experience,technical-skills,education,credentials,music}.ts`
- `types/portfolio.ts`
- `lib/{projects,project-actions}.ts`
- `test/content.test.mjs`
- `CONTENT_REVIEW.md`
- `PHASE_3_REPORT.md`

### Phase 3 moves

- `app/components/Headers/Header.tsx` → `components/layout/Header.tsx`
- `app/components/Footer/Footer.tsx` → `components/layout/Footer.tsx`
- Six existing About, Hero, Skills, Experience, Technologies, and Contact sections → `components/sections/`
- `app/components/Projects/Projects.tsx` → `components/projects/Projects.tsx`
- `app/components/ui/button.tsx` → `components/ui/button.tsx`
- `app/components/Data/projectData.tsx` → `content/projects.ts`
- `public/types.ts` → `types/portfolio.ts`

### Phase 3 modifications/removals

- Modified `app/layout.tsx` and `app/page.tsx` for route-bound composition and shared shell.
- Updated the moved header/footer/sections/projects to consume typed content; retained existing section IDs and project filtering.
- Updated `test/smoke.test.mjs` and added content/layout/action tests.
- Removed only four unused placeholder stubs: `Accomplishments.tsx`, `Background.tsx`, `NavDropDown.tsx`, and `Timeline.tsx`.
- Did not delete or alter public images.

### Preserved Phase 2 work

The existing Phase 2 changes and reports remain uncommitted and intact: dependency/tooling baseline, `package.json`/lockfile, flat ESLint configuration, Node/npm metadata, README, `.gitignore`, Next/Tailwind configuration, and `PHASE_2_REPORT.md`. Phase 3 made no dependency-manifest or lockfile change.

## 7. Validation results

Runtime during validation: Node `v22.23.5`, npm `11.6.2`.

| Command | Result |
|---|---|
| `npm ci` | **Pass (exit 0).** Clean install added 435 packages and audited 436; npm reported 3 moderate findings. It took approximately 5 minutes. |
| `npm ls` | **Pass (exit 0).** No invalid peer dependency was reported. npm listed `@emnapi/runtime@1.11.3`, `@img/sharp-wasm32@0.35.6`, and `tslib@2.9.1` as extraneous. |
| `npm run lint` | **Pass (exit 0).** The first run found a test-helper variable name prohibited by the Next ESLint rule; it was renamed, and the final lint run passed with zero warnings. |
| `npm run typecheck` | **Pass (exit 0).** `tsc --noEmit`. |
| `npm test` | **Pass (exit 0).** Production build plus 8 tests; 8 passed, 0 failed. |
| `npm run build` | **Pass (exit 0).** Standalone production build generated `/`, `/_not-found`, and `/icon`. The final `npm test` also rebuilt successfully. |
| Production smoke tests | **Pass.** Loopback production server returned 200 for `/` and `/icon`; homepage markup included shared layout, section navigation, and featured projects; deferred routes returned 404; no empty `href` was present. |
| `npm audit` | **Findings (exit 1).** 3 moderate, 0 high, 0 critical. |
| `npm audit --omit=dev` | **Findings (exit 1).** 3 moderate, 0 high, 0 critical. |
| `git diff --check` | **Pass.** No whitespace errors; Git printed existing LF-to-CRLF working-copy warnings. |

The 8 automated tests cover retention of all project IDs/titles and category counts, unique IDs/slugs, image existence, optional and invalid project actions, validity of every populated destination's URL format, root-layout/page composition, homepage output, deferred routes, and the icon route. External URL reachability was not tested.

## 8. Security audit comparison

| Audit | Phase 2 baseline | Latest Phase 3 validation |
|---|---|---|
| `npm audit` | 3 moderate, 0 high, 0 critical (final Phase 2 audit after remediation) | 3 moderate, 0 high, 0 critical |
| `npm audit --omit=dev` | 3 moderate, 0 high, 0 critical (final Phase 2 production audit after remediation) | 3 moderate, 0 high, 0 critical |

The remaining moderate advisories are `glob` (GHSA-3g3m-2fjr-6pw4 and GHSA-c6wh-w8c3-cv3g) and `minimatch` (GHSA-g3hv-75wg-m249 and GHSA-c859-jr93-m5j4), through the existing `tailwindcss@3.4.19 → sucrase@3.35.0 → glob@10.5.0 → minimatch` tooling chain. npm reports an available audit fix, but Phase 3 intentionally made no dependency changes under the approved Phase 2 baseline. No critical or high production vulnerability remains.

The original Phase 1 audit counts are historical pre-remediation findings and are not the Phase 2 baseline.

Next.js 16.5.0 emits a warning that React 18 support is deprecated in Next.js 16 and will be removed in Next.js 17. React 18.3.1 remains in place per Phase 2 approval; this is a future compatibility decision, not a Phase 3 dependency change.

## 9. Git diff summary and checkpoint proposal

- Current branch confirmed as `feature/portfolio-v2`.
- No staged changes; all Phase 2 and Phase 3 work remains unstaged/uncommitted.
- The tracked-only `git diff --stat` reports **25 files changed, 3,103 insertions, and 3,839 deletions**. This does not include the new untracked files, including the two Phase 3 reports.
- No commit, push, merge, or deployment was performed.

**Proposed local checkpoint commit:** `refactor: establish portfolio architecture and content foundation`

**Proposed exact commit scope:** all current approved Phase 2 and Phase 3 work in this worktree, and nothing else:

- Phase 2 baseline/report files: `.gitignore`, `README.md`, `.nvmrc`, `eslint.config.mjs`, deletion of `.eslintrc.json`, `next.config.mjs`, `package.json`, `package-lock.json`, `tailwind.config.ts`, `PHASE_2_REPORT.md`, and the retained `PORTFOLIO_AUDIT.md`.
- Phase 3 app routing: `app/layout.tsx`, `app/page.tsx`.
- Phase 3 component moves and updates: all files under `components/layout/`, `components/sections/`, `components/projects/`, `components/ui/`; removals under `app/components/`; removal of `public/types.ts`.
- Phase 3 data and helpers: all seven `content/*.ts` modules, `types/portfolio.ts`, `lib/projects.ts`, and `lib/project-actions.ts`.
- Phase 3 validation and reports: `test/content.test.mjs`, updated `test/smoke.test.mjs`, `CONTENT_REVIEW.md`, and `PHASE_3_REPORT.md`.

This is a proposal only. No files have been staged and no commit will be made without explicit approval.

## 10. Remaining risks and recommendation for Phase 4

- Confirm professional claims, employment dates, quantitative achievements, contact/social destinations, project links, and featured choices in `CONTENT_REVIEW.md`.
- Three moderate transitive advisories remain in the Tailwind build-tooling dependency chain; no high/critical findings remain. Keep the approved baseline and plan any remediation separately.
- React 18 support is deprecated by Next.js 16; plan a tested React 19 migration before adopting Next.js 17.
- Existing accessibility observations (including the mobile-menu toggle's missing accessible state/name) and actual mobile viewport behavior have not been retested in a browser. No Lighthouse, contrast, keyboard, or external-link availability audit was run in Phase 3.
- The contact form still only logs data and resets fields; no delivery backend or success behavior was introduced.
- Education, credentials, music, resume, and separate case-study content remain unprovided; associated routes are intentionally deferred.

**Recommendation:** Review and confirm `CONTENT_REVIEW.md` before finalizing public content. Proceed to Phase 4 visual redesign only after approving this architecture and content foundation; keep unsupported claims and deferred routes unpublished.
