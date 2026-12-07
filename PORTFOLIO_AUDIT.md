# Portfolio Technical Audit

**Audit date:** 2026-12-05
**Repository:** `ebenezeryo/portfolio`
**Scope:** Read-only technical, content, and UI review. No application source, dependency manifests, lockfiles, or deployment settings were changed. This report is the only intended addition.

## Executive summary

The repository is a small Next.js App Router portfolio with a single page assembled from sections in the root layout. The visual sections and project data provide a useful starting point, and the production build and strict TypeScript check both pass.

The project is not ready for a redesign implementation without first addressing the dependency audit and toolchain. `npm audit` reports **29 vulnerable packages** (2 critical, 16 high, 10 moderate, 1 low). The installed Next.js version is one of the critical findings. The configured lint command does not work with Next.js 16, and a direct ESLint invocation also fails because an expected file is missing from the installed ESLint package. There are no test scripts.

The clearest user-facing defect is that the header's “Contact Me” buttons do nothing and the contact form only logs entered data to the browser console before clearing it. Portfolio content also contains claims and dates that require owner confirmation, empty/reused destinations, unfinished component stubs, and no education or certification records. The current responsive classes are promising, but mobile behavior, accessibility, contrast, and performance have not been verified in a browser or with automated audits.

**Recommendation:** Address the security/tooling baseline first, then establish a single route/content structure, verify portfolio facts and links with the owner, and redesign against explicit accessibility and responsive acceptance criteria. No changes were made pending approval.

## Evidence and confidence

- **Verified** means directly read from tracked files or observed in a command run during this audit.
- **Assessment** means a code-based judgment that has not been validated in a browser or with a dedicated tool.
- **Needs owner confirmation** means the repository alone cannot establish whether a personal or professional claim is current and accurate.
- External destinations were inspected as strings only; their live availability was **not** tested.

## Existing architecture

- **Verified:** The worktree was clean at the start; branch is `main`, tracking `origin/main`.
- **Verified:** There are 58 tracked files. The repository is a single Next.js App Router application with root-level `app/`, `lib/`, and `public/` directories; no `src/` directory, API route, or test directory is present.
- **Verified:** `app/layout.tsx` imports and renders Header, Hero, About, Skills, Experience, Projects, Technologies, Contact, and Footer. It also renders `children` after the footer. The current `app/page.tsx` only returns an empty wrapper and imports `next/image` without using it.
- **Assessment:** The visible home page exists because the sections are mounted in the root layout, not because the page route composes them. This makes the route boundary unclear and would cause future route content to appear after the portfolio footer.
- **Verified:** `app/components/Data/projectData.tsx` is a single typed array containing 21 active project records. Experience data is embedded in the Experience component; skills and technologies are also embedded in their respective components.
- **Verified:** `public/types.ts` defines Project, Technology, Experience, and Education types. Project is imported by the project data and Projects component; no education or certification content records were found.
- **Verified:** Global styling and Tailwind utility classes are used throughout. `lib/utils.ts` provides `cn`, used by the local button component.
- **Verified:** The root layout provides `lang="en"`, a viewport export, an Inter font, and basic title/description/keywords/author metadata. `app/icon.tsx` provides a generated icon.
- **Verified:** The installed `node_modules/` and generated `.next/` directory are present locally but are not part of the tracked-file inventory.

### Repository structure (tracked application files)

```text
app/
  components/
    About/ About.tsx
    Accomplishments/ Accomplishments.tsx
    Background/ Background.tsx
    Contact/ Contact.tsx
    Data/ projectData.tsx
    Experience/ Experience.tsx
    Footer/ Footer.tsx
    Headers/ Header.tsx
    Hero/ Hero.tsx
    NavdropDown/ NavDropDown.tsx
    Projects/ Projects.tsx
    Skills/ Skills.tsx
    Technologies/ Technologies.tsx
    Timeline/ Timeline.tsx
    ui/ button.tsx
  globals.css
  icon.tsx
  layout.tsx
  page.tsx
lib/utils.ts
public/Images/ (portfolio screenshots and placeholders)
public/types.ts
package.json
package-lock.json
Tailwind, PostCSS, Next.js, TypeScript, ESLint, and shadcn configuration
```

## Technology stack

| Area | Verified version / configuration |
|---|---|
| Node.js | `v22.23.5` |
| npm | `11.6.2` |
| Next.js | `16.1.1` (resolved in lockfile) |
| React / React DOM | `18.3.1` / `18.3.1` |
| TypeScript | `5.4.5`; `strict: true` |
| Tailwind CSS | `3.4.4` (resolved); v3 configuration |
| ESLint | `8.57.0` |
| `eslint-config-next` | `14.2.3` |
| `shadcn-ui` | `0.2.3` |
| Lockfile | npm lockfile version 3 |

`npm ls --depth=0` completed successfully and reported these installed direct versions. Its success establishes that npm can resolve the current top-level installation; it does not negate the security findings or the ESLint runtime failure described below.

## Dependency compatibility

### Verified compatibility and mismatch observations

- Next.js 16.1.1 declares React peer support for `^18.2.0` or React 19; installed React and React DOM 18.3.1 therefore satisfy the declared peer range. The production build also completed with this combination.
- TypeScript 5.4.5, React type packages 18.x, Tailwind CSS 3.4.4, and the current application source pass the standalone TypeScript check and production build.
- `eslint-config-next@14.2.3` is behind the installed Next.js 16.1.1 major line. Although its declared ESLint/TypeScript peer ranges accept the installed versions, the pair is not version-aligned and should be reviewed together.
- The `lint` script runs `next lint`, which is not a working command in the installed Next.js 16 CLI. Direct ESLint execution also failed due to the missing installed file `node_modules/eslint/lib/shared/ast-utils.js`.
- The package manifest has no `test`, `typecheck`, or unit/e2e test script. TypeScript was checked manually with `npx tsc --noEmit`.

### Installed dependencies with no source usage found

These are candidates for removal **only after confirming they are not needed by future approved work**:

- `swr` — no import or usage found.
- `lucide-react` — no import or usage found.
- `shadcn-ui` — no import or usage found; it is also reported as a high-severity direct dependency in the audit.

`@radix-ui/react-slot`, `class-variance-authority`, `clsx`, and `tailwind-merge` are used by the local `app/components/ui/button.tsx` and/or `lib/utils.ts`, although the Button component itself currently has no call sites. `react-icons` is used across the page. A component/dependency cleanup should account for these relationships rather than remove packages solely by package name.

## Security findings

**Command run:** `npm audit --json` (no `npm audit fix` or other automatic remediation was run).
**Result:** exit code 1; npm audit metadata reported:

```text
info:        0
low:         1
moderate:   10
high:       16
critical:    2
total:      29
dependencies: prod 232, dev 208, optional 38, peer 9, total 483
```

The counts are npm's vulnerable-package summary for the full dependency graph, including development dependencies; they are not a count of unique CVEs. Key direct findings include:

| Package | Severity | Audit observation |
|---|---:|---|
| `next@16.1.1` | Critical | Multiple advisories are reported for the installed framework release, including server-side denial-of-service, request handling, cache, image optimization, and other Next.js issues. npm reports a fix as available. Review the current advisory ranges and upgrade to a supported patched Next.js release after approval. |
| `shadcn-ui@0.2.3` | High | Direct dependency with no source usage found. Prefer removal if it is not needed over upgrading an unused legacy package. |
| `eslint-config-next@14.2.3` | High | Direct development dependency; the audit recommends a newer config line. Align it with the chosen Next.js version. |
| `postcss@8.4.38` | High | Direct development dependency; multiple PostCSS advisories are reported. |
| `eslint@8.57.0` | Moderate | Direct development dependency; npm reports a fix path that also changes the ESLint major version. Evaluate as part of restoring a working lint toolchain. |
| `cross-spawn` | Critical | Transitive dependency; advisories include ReDoS and Windows command-injection scenarios. Confirm the dependency path and patched transitive resolution during remediation. |
| `sharp` | High | Transitive dependency in the Next.js/image toolchain; audit reports inherited image-library advisories. |

The audit also lists high/moderate advisories for transitive packages including `brace-expansion`, `flatted`, `glob`, `js-yaml`, `minimatch`, `nanoid`, `picomatch`, and others. The full npm output included advisory links and remediation metadata; consult a fresh audit at implementation time because registry advisories and patched versions change.

**Risk interpretation:** This is a material dependency-maintenance issue, particularly because Next.js is a production dependency and the audit classifies it as critical. The audit alone does not establish that a specific vulnerable code path is reachable in this portfolio deployment. No exploitability test was performed.

## Build and testing results

| Command | Result |
|---|---|
| `git status --short --branch` (before audit) | `## main...origin/main` (no changes) |
| `git branch --show-current` | `main` |
| `node --version` | `v22.23.5` |
| `npm --version` | `11.6.2` |
| `npm ls --depth=0` | Exit 0; installed top-level dependencies matched the lockfile versions reported above. |
| `npm audit --json` | Exit 1; 29 vulnerable-package entries summarized above. No automatic fixes applied. |
| `npm run lint` | Exit 1: `Invalid project directory provided, no such directory: ...\portfolio\lint`. The script resolves to `next lint`, which is not usable with this Next.js CLI. |
| `npx eslint app lib` | Exit 2: `Cannot find module '../shared/ast-utils'`; expected file is absent from the installed ESLint tree. Lint status is therefore **not verified**. |
| `npx tsc --noEmit` | Exit 0; no diagnostics. |
| `npm run build` | Exit 0; optimized production build compiled, TypeScript completed, and `/`, `/_not-found`, and `/icon` were statically generated. |

The build emitted an environment-specific warning: Next.js inferred `C:\Users\User\package-lock.json` as the workspace root and detected the repository's own `package-lock.json` as an additional lockfile. The build still succeeded. This parent lockfile is outside the repository; do not delete it as a portfolio cleanup. Confirm behavior in the intended CI/deployment environment and configure the project root explicitly if the warning persists there.

No unit, integration, browser, accessibility, or performance tests could be run from project scripts because none are configured.

## UI/UX findings

### Responsive behavior

- **Assessment:** Tailwind breakpoints exist for project cards, skill grids, experience layout, footer columns, and desktop/mobile navigation. The header switches navigation at `lg`; this indicates intentional responsive behavior.
- **Not verified:** No browser/device viewport was used. Overflow, tap-target sizing, menu behavior, image crops, and typography at mobile widths remain unconfirmed.
- **Observed behavior to test:** The mobile menu opens and closes for menu links, but it does not expose `aria-expanded`/`aria-controls`, does not have an accessible name on the icon-only toggle, and has no documented focus/escape handling.

### Accessibility

- `app/components/Headers/Header.tsx` has an icon-only menu toggle without an accessible label or expanded state. Header social icons, Hero social icons, Footer social icons, and the icon-only back-to-top control also lack accessible names.
- Keyboard, focus visibility, focus return after mobile-menu closure, skip navigation, and reduced-motion behavior are not established. Global smooth scrolling and animated/pulsing elements do not account for `prefers-reduced-motion`.
- Skill levels are presented as visual percentage bars and numeric text, but are not exposed as progress indicators. The percentages may also imply objective measurement without a stated methodology.
- Contact form fields have associated labels and required flags, which is positive. However, submission has no real delivery mechanism, pending/success/error feedback, or accessible status message.
- Several decorative icons and visual treatments are present. Contrast ratios have not been measured; do not treat the dark theme or Tailwind color choices as proof of WCAG conformance.

### Navigation and interactions

- Header desktop and mobile “Contact Me” controls are plain buttons without actions or links.
- The Contact form prevents submission, logs form data to the console, and resets the fields. It does not send an email or persist a message.
- The Contact location uses `href="#"`, which is not a meaningful destination.
- In Projects, “View Details” calls `window.open()` with the LinkedIn destination. Multiple records have an empty LinkedIn destination, so those buttons can open a blank tab. Several data-analysis records have an empty demo URL and consequently no Live Demo link.
- A `placeholder.svg` project-image reference exists only in commented-out project data and does not resolve under `public/Images`. No active data record uses it. `public/Images/project-placeholder.png` is a zero-byte file.

### SEO and performance

- **Positive, verified:** There is a page title, description, keywords, author, document language, viewport metadata, a single Hero `h1`, and section headings. Portfolio thumbnails use `next/image` with dimensions.
- **Gaps:** No Open Graph/Twitter metadata, canonical/site URL, sitemap, robots configuration, or structured person/project data was found. The current page description is broad and should be revised to match the verified portfolio content.
- **Assessment:** About, Skills, and Experience are marked `"use client"` despite showing static content. Keeping static sections as Server Components where possible should reduce client JavaScript. Header, project filtering, and contact interaction are reasonable client-component candidates.
- **Verified asset observation:** The largest tracked image is `public/Images/memorial.png` at 1,198,056 bytes; `walmart.png` is 497,717 bytes. `next/image` is used in Projects, but no Lighthouse, bundle analysis, image-transfer, or Core Web Vitals measurement was performed.
- **Potential cleanup:** `app/components/Projects/Projects.tsx` contains unused `hoveredButton` state and unused button-style constants. Remove or use them during a focused refactor.

## Content gaps and link integrity

- **Verified:** Project entries include project titles, descriptions, categories, image paths, and varying external destinations. Source-level checks found the active image paths resolve to files; the sole missing `/Images/placeholder.svg` match is in commented-out data.
- **Verified:** Several Power BI projects reuse the same report URL despite having different titles (including Cholera Outbreak, Bitcoin Historical, and Airline Flight Delays records). This may be intentional, but it needs a project-owner check.
- **Verified:** Three Excel/SQL entries have empty demo URLs, and the four Frontend entries have empty LinkedIn URLs. Their details action is still rendered even when the LinkedIn URL is blank.
- **Not verified:** External GitHub, LinkedIn, Instagram, Power BI, and Vercel URLs were not requested from the network and have not been confirmed live. Treat them as review items, not confirmed dead links.
- **Needs owner confirmation:** The About section claims `3+` years of experience, while Experience lists a Junior Data Analyst role from 2014–2024 and other roles in 2024 and 2025–Present. These statements appear inconsistent or at least need reconciliation. The `2025 - Present` role should be confirmed as current as of this audit date.
- **Needs owner confirmation:** Experience bullet points include quantified outcomes (25% improvement and 60% reduction) and About lists `17+` projects / `50+` clients. Confirm evidence, definitions, and whether those figures remain current before publishing.
- **Verified gap:** No populated education, certification, or accomplishment section is present. `Education` is only an unused interface; `Accomplishments`, `Background`, `NavDropDown`, and `Timeline` are placeholder components.
- **Verified gap:** The About “Download Resume” button has no destination or download behavior. The README remains the generic create-next-app README rather than project setup/content documentation.
- **Assessment:** Contact details are repeated in Contact and Footer. Keep a single source of truth after the owner confirms the current public contact information.

## Recommended architecture

1. **Keep the App Router and make the page the composition point.** Keep root layout responsibilities to document metadata, shared header/footer, and `{children}`. Compose the home-page sections in `app/page.tsx` in semantic order; avoid mounting the entire portfolio on every route.
2. **Use Server Components by default.** Remove client directives from static sections. Keep client boundaries only around genuinely interactive features such as navigation state, project filtering, and an approved contact flow.
3. **Move profile and portfolio content out of presentation components.** Use typed TypeScript content modules such as `content/projects.ts`, `content/experience.ts`, `content/education.ts`, and `content/certifications.ts`, with shared content types in a project-owned `types/` location. Represent unavailable links as optional/null fields rather than empty strings and render a link control only when a valid destination exists.
4. **Prefer structured TypeScript content for this portfolio.** Projects, experience, certifications, and education are mostly structured records with fixed fields and are naturally modeled as typed data. MDX is not justified for the current one-page listing. Add MDX only if the owner wants long-form project case studies with rich narrative, media, and code, and keep project listing metadata in typed data.
5. **Establish shared presentation primitives selectively.** Retain the current Tailwind approach and reusable button/utilities if used. Avoid installing another UI framework; first decide whether the existing button component will be adopted or removed with its now-unneeded dependencies.
6. **Make outbound actions real and explicit.** Wire Contact actions to an owner-approved delivery target (for example a mailto fallback or a vetted form endpoint); do not show success or clear form fields when no message was sent.
7. **Add metadata and quality gates.** Keep metadata in the root layout, add social metadata and crawlability configuration, and introduce repeatable lint/typecheck/test commands. Validate accessibility and responsive behavior before release.

## Files to retain, refactor, or remove

| Action | Paths / group | Rationale |
|---|---|---|
| Retain (with focused adjustments) | `app/components/Hero/Hero.tsx`, `About/About.tsx`, `Skills/Skills.tsx`, `Experience/Experience.tsx`, `Projects/Projects.tsx`, `Technologies/Technologies.tsx`, `Contact/Contact.tsx`, `Headers/Header.tsx`, `Footer/Footer.tsx` | These provide the portfolio’s core sections and reusable visual starting points. Fix functional and accessible behavior; do not discard without a content/design decision. |
| Retain / selectively simplify | `app/globals.css`, `tailwind.config.ts`, `postcss.config.mjs`, `app/icon.tsx`, `next.config.mjs` | Existing styling, Tailwind setup, generated favicon, and framework configuration are valid foundations. Remove unused styles/config only after usage checks. |
| Retain if the component remains in use | `app/components/ui/button.tsx`, `lib/utils.ts` | The button and class utility form a small reusable pattern, but currently have no application call sites. |
| Refactor | `app/page.tsx`, `app/layout.tsx` | Establish route composition and shared-layout boundaries; remove the empty page wrapper/import. |
| Refactor | `app/components/Data/projectData.tsx`, `public/types.ts`, embedded experience/skill/technology arrays | Separate structured content from rendering and represent missing links explicitly. Move shared types out of `public/`, which is intended for served assets. |
| Refactor | Contact, Header, Projects, Footer and all icon-only controls | Add real destinations/behavior, accessible labels/state, and consistent shared profile data. |
| Replace or remove after content approval | `app/components/Accomplishments/Accomplishments.tsx`, `Background/Background.tsx`, `NavdropDown/NavDropDown.tsx`, `Timeline/Timeline.tsx` | They are unused placeholder components. Replace only if the approved design/content needs these sections; otherwise remove in a later implementation. |
| Remove only after confirmed unused | `swr`, `lucide-react`, `shadcn-ui` | No source imports/usages were found. `shadcn-ui` also appears in the audit. |
| Review assets before removal/optimization | `public/Images/project-placeholder.png`, `fullstack-placeholder.svg`, `sharks.png`, other unused images | Zero-byte placeholder and assets with no active references were found. Confirm whether any are future portfolio material; do not remove blindly. |
| Rewrite | `README.md` | Replace boilerplate with project-specific setup, scripts, content editing, and deployment instructions after implementation decisions are approved. |

## Prioritised implementation plan and acceptance criteria

### Phase 1 — Secure and restore the engineering baseline (P0)

**Scope:** Review and patch vulnerable dependencies without blanket upgrades; decide the supported Next.js/React versions; remove unused vulnerable packages where approved; align `eslint-config-next` with Next.js; repair the ESLint installation through a clean, reproducible dependency install; replace `next lint` with a supported lint command; add explicit lint/typecheck/test scripts.

**Acceptance criteria**

- `npm audit` has no critical or high findings in the production dependency graph; remaining findings are documented with owners and rationale.
- `npm ls` resolves without invalid peers or missing packages on a clean install.
- `npm run lint` and `npm run typecheck` complete successfully in local and CI environments.
- `npm run build` succeeds from a clean install without relying on an unrelated parent lockfile.
- No dependencies are changed until the user approves the implementation phase.

### Phase 2 — Correct route boundaries and model content (P1)

**Scope:** Make `app/page.tsx` compose the page, keep shared shell in the root layout, move project/experience/education/certification data to typed content modules, and remove/replace placeholder sections based on approved scope.

**Acceptance criteria**

- The home route renders all approved sections in the page component; shared layout contains only shared shell and route children.
- Structured content is typed and rendered from a single source of truth.
- Empty, invalid, or absent destinations are not rendered as clickable actions.
- All professional dates, achievements, links, resume, education, and certifications are confirmed by the owner before publication.
- No placeholder component appears in the rendered page.

### Phase 3 — Responsive redesign and accessibility (P1)

**Scope:** Refresh visual hierarchy and responsive behavior while preserving approved portfolio content; improve keyboard navigation, accessible labels, focus handling, reduced motion, and contrast.

**Acceptance criteria**

- Review at widths 320, 375, 768, 1024, and 1440 CSS pixels; no unintended horizontal scrolling, clipped content, or inaccessible controls.
- Every interactive control is keyboard operable, has a visible focus state and accessible name, and exposes state where appropriate.
- Mobile navigation supports expected open/close, escape, and focus behavior.
- Motion respects `prefers-reduced-motion`; text and control contrast are checked against WCAG 2.2 AA targets.
- Automated accessibility checks and manual keyboard review report no unresolved critical/serious issues.

### Phase 4 — Content quality, SEO, and performance (P2)

**Scope:** Complete project/career content, verify external links, optimize imagery and client boundaries, and add metadata/crawlability details.

**Acceptance criteria**

- Every project has an owner-confirmed title, description, category, image, and valid destination/action; repeated links are either confirmed intentional or corrected.
- Resume download and contact flows have explicit, tested outcomes and accessible feedback.
- Title/description and social metadata are specific to the portfolio; canonical URL, sitemap, and robots behavior are correct for the approved deployment host.
- Static sections are server-rendered where feasible; images are appropriately sized and optimized.
- Lighthouse/Core Web Vitals are measured on a production build and meet targets agreed before implementation.

### Phase 5 — Regression and release readiness (P2)

**Scope:** Add regression coverage for navigation, project filtering/links, content rendering, and approved contact behavior; document local setup and release checks.

**Acceptance criteria**

- Automated tests cover the critical user flows and run from a documented command in CI.
- Production build, lint, typecheck, tests, and dependency audit checks pass in CI.
- Project-specific README and release checklist match the actual scripts and deployment configuration.
- No deployment or publishing occurs without the user’s explicit approval.

## Audit boundaries

This report is based on the tracked repository files, the locally installed dependency tree, npm audit results, and build/type/lint commands described above. No source changes, dependency upgrades, deletions, commits, pushes, deployments, external-link reachability tests, browser viewport checks, Lighthouse runs, or exploitability tests were performed. Personal/professional facts and external destinations require owner confirmation.
