# Ebenezer Oluwafemi — Professional Portfolio

A Next.js portfolio presenting technology and digital-transformation work, professional experience, projects, competencies, credentials, music education and a print-friendly online CV.

## Portfolio features

- Responsive homepage with light and dark themes.
- Typed central content for professional profile, experience, competencies, projects, education and music.
- A complete project catalogue with 24 records: the 21 original projects, BIZAA, DOVET and Academic Assessment and Moderation Automation.
- Explicit featured-project ordering that prioritizes DOVET, BIZAA, assessment automation and the CBT school application.
- Static project detail pages with optional evidence notes and external references.
- Public routes for `/about`, `/experience`, `/projects`, `/projects/[slug]`, `/credentials`, `/music`, `/resume` and `/contact`.
- Print-friendly online CV generated from approved central content; no private Master CV download is exposed.
- Email-based contact links; no non-functional contact form is presented.
- Metadata, structured data, sitemap, robots rules, security headers and a GitHub Actions validation workflow.

Professional claims and project descriptions are kept to owner-confirmed information or source evidence. Confidential school, financial, staff and payroll records are not published. DOVET repository observations are distinguished from its broader intended scope.

## Technology

- Next.js 16 App Router
- React 18
- TypeScript 5 with strict type checking
- Tailwind CSS 3
- ESLint 9 with `eslint-config-next`
- Node.js 22.23.5 (`.nvmrc`) and npm 11.6.2 (`packageManager`)

## Getting started

Use Node.js 22.23.5 and npm 11.6.2, then install the lockfile-defined dependencies:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation scripts

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm audit
npm audit --omit=dev
```

`npm test` builds the production application and runs Node.js content-integrity and production smoke tests. The GitHub Actions workflow runs install, lint, type-check, tests/build and a production-dependency audit.

## Project content and review records

`content/` is the source of truth for public professional and project content. `CONTENT_REVIEW.md` records claims that remain unverified and keeps contested link associations visible for review without exposing them as verified actions. In particular, duplicate Power BI destinations for project IDs 3, 4, 7 and 10 remain suppressed.

## Reports

- `PHASE_7_1_REPORT.md` — current final-consolidation findings and validation.
- `RELEASE_READINESS.md` — current local release status and remaining conditions.
- `EXTERNAL_LINK_AUDIT.md` — destination-by-destination reachability and verification limitations.

Historical phase reports document their own implementation snapshots; the Phase 7.1 report records the reconciled current state.
