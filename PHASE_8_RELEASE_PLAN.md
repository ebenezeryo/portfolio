# Portfolio 2.0 — Phase 8: Production Release Preparation

**Development branch:** `feature/portfolio-v2`
**Release branch:** `release/portfolio-v2`
**Report date:** 2026-12-06
**Final local implementation commit:** `bd33ce2`
**Release status:** PREPARED — awaiting privacy/security review and release authorization

## 1. Final repository state

- Working tree: clean.
- Current branch: `feature/portfolio-v2`.
- Existing local feature checkpoints are preserved on `feature/portfolio-v2`; the release branch starts at `origin/main`.
- Origin repository: `https://github.com/ebenezeryo/portfolio.git`.
- Secondary remote `deploy`: `https://github.com/ebenco7/my_portfolio.git`.
- Origin `master` is the repository default branch.
- The feature branch has no remote tracking branch.
- Relative to `origin/master`: 20 commits ahead, 0 behind.
- Relative to `origin/main`: 6 commits ahead, 0 behind.

All 21 original project records remain present, with BIZAA, DOVET and Academic Assessment Automation making 24 total records. Featured order prioritizes DOVET, BIZAA, Academic Assessment Automation and the existing CBT application.

The latest Jimeto responsibilities are present: accounting-template collaboration, monthly BIZAA staff workflow report reviews, constructive operational feedback, and salary disbursement for BIZAA and Jimeto Bakery staff.

No final push, merge or production deployment was performed.

## 2. Final commit and Git scope

The latest committed portfolio scope includes:

- 24 typed project records and 24 static detail slugs.
- Featured-project ordering and DOVET/BIZAA/assessment case studies.
- Latest employment and competency content.
- Public route and SEO implementation.
- Security headers and privacy controls.
- Sanitised reconciled content and release documentation.
- Automated content and production smoke tests.

The working tree is clean. No intentionally excluded local files remain.

## 3. Actual validation results

| Command | Actual result |
|---|---|
| `npm ci` | Pass; 405 packages installed; 0 npm vulnerabilities |
| `npm ls --depth=0` | Pass; no invalid peers; extraneous optional packages remain recorded |
| `npm run lint` | Pass with `--max-warnings=0` |
| `npm run typecheck` | Pass |
| `npm test` | Pass; 23 tests, 0 failures |
| `npm run build` | Pass; 37 static-generation outputs including 24 project paths |
| `npm audit` | 0 vulnerabilities |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `git diff --check` | Pass |

### Routes and output

Validated public routes:

- `/`
- `/about`
- `/experience`
- `/projects`
- `/projects/[slug]`
- `/credentials`
- `/music`
- `/resume`
- `/contact`
- `/sitemap.xml`
- `/robots.txt`
- `/icon`

Loopback production smoke tests returned HTTP 200 for representative home, catalogue, flagship detail, CV, contact, sitemap and robots destinations. The final standalone build generated all 24 project detail pages.

## 4. Privacy and security findings

### Telephone privacy gate

No telephone value is reproduced here.

The public `origin/master` remote history contains phone-like patterns in 2 commits and 6 file occurrences. `origin/main` contains phone-like patterns in 16 commits and 48 file occurrences. The repository is public, so this exposure is already publicly accessible through remote history.

The current tracked application source and public generated output contain no telephone field or `tel:` link. The privacy gate is therefore blocked for a clean public push by historical remote exposure, even though current source is clean.

Remediation options:

- Keep the owner telephone private and document that it remains in historical remote commits.
- Obtain explicit owner approval for an authorized secret-removal history rewrite.
- If approved, rewrite only the relevant remote branch history and rotate or invalidate any account/channel affected.
- Delete and recreate affected tags or forks where necessary.
- Avoid force-push without explicit authorization; it is not used in this phase.

No private-document, `.env`, key, certificate-ID or API-key file was found in the current tracked source. No private Master CV or public private certificate identifier was found.

### DOVET security

The outgoing portfolio branch contains no DOVET internal security report or diagnostic artifacts. DOVET case-study content remains evidence-limited.

## 5. GitHub configuration

- Public repository: `ebenezeryo/portfolio`.
- Default branch: `master`.
- Secondary tracked branch: `main`.
- CI workflow: `.github/workflows/ci.yml`.
- CI trigger: pushes to `feature/portfolio-v2` and all pull requests.
- CI runs Node.js 22, `npm ci`, lint, typecheck, `npm test`, and `npm audit --omit=dev`.
- The feature branch is not present on origin.
- No branch protection, Vercel-link or required-review information could be authenticated through public repository pages.

## 6. Vercel configuration

The public domain `https://ebenezeroluwafemiportfolio.vercel.app/` returns HTTP 200 from Vercel and currently serves older portfolio content.

### Repository-side configuration

- Project: `portfolio`.
- Connected GitHub repository: `ebenezeryo/portfolio`.
- Production branch: `main`.
- Preview environment: all unassigned Git branches.
- Framework: Next.js App Router.
- Node runtime: Vercel dashboard uses Node.js 24.x; local verification used Node.js 22.23.5 because Node 24 is unavailable locally.
- Release recommendation: align Vercel to Node.js 22.x or validate a preview on dashboard Node 24 before production promotion.
- Package manager: npm 11.6.2.
- Build command: `npm run build`.
- Install command: repository lockfile uses `npm ci`.
- Production server command: `npm run start`.
- Environment variables: no custom environments are required.
- Deploy hooks: none configured.
- Automatic production domain assignment: enabled.
- Existing production domain: `https://ebenezeroluwafemiportfolio.vercel.app/`.
- Current deployed commit: `90d2d7c`.
- Security headers: configured in `next.config.mjs`.
- `vercel.json`: absent.

All Vercel dashboard settings used in this plan are owner-confirmed.

### Automatic deployment risk

Every commit pushed to `main` triggers a production deployment. Preview deployments cover all unassigned Git branches, including a pushed `release/portfolio-v2` branch. Do not push that branch until explicit owner approval.

The existing production deployment is commit `90d2d7c`.

## 7. Preview deployment procedure

No preview deployment was created.

1. Obtain explicit owner approval to publish a remote branch.
2. Confirm Vercel dashboard settings and the intended Git branch.
3. Push only a reviewed release branch, never direct `master` or `main` until approved.
4. Confirm Vercel creates a preview deployment and note the preview URL/deployment ID.
5. Run the full post-deployment checklist against the preview URL.
6. Verify all 24 project routes, flagship pages, sitemap, robots, metadata and security headers.
7. Review desktop/mobile themes and browser console output.
8. Run Lighthouse and PageSpeed against the preview URL.
9. If clean, stop before promotion and await final production release authorization.

## 8. Production deployment procedure

1. Complete the historical telephone-remediation decision.
2. Explicitly authorize push and production deployment.
3. Create or confirm a known-good preview.
4. Confirm Vercel's connected repository and production branch.
5. Merge/push only the approved release commit to the configured production branch.
6. Monitor the Vercel deployment until deployment and first request succeed.
7. Confirm the existing domain points to the new deployment.
8. Run post-deployment validation.
9. Keep the prior deployment ready for rollback.

Do not deploy if the dashboard shows production automatic deployments for an unreviewed branch or if an unexpected project is selected.

## 9. Post-deployment validation checklist

- Homepage HTTP 200 and correct 2026 portfolio identity.
- `/about`, `/experience`, `/projects`, `/credentials`, `/music`, `/resume`, `/contact`.
- All 24 project detail pages.
- DOVET, BIZAA and Academic Assessment case studies.
- Light/dark themes at mobile and desktop sizes.
- Mobile menu, focus indicators and theme persistence.
- `/resume` print rendering and print control.
- Email contact links and no `tel:` link.
- Sitemap contains 8 base routes plus 24 project routes.
- Robots and favicon routes.
- Security headers on representative routes.
- No console or hydration errors.
- No private telephone value in HTML or source maps.
- Disputed Power BI destinations remain suppressed.
- External project destinations respond or remain marked for verification.
- Lighthouse and PageSpeed desktop/mobile measurements.

No WCAG conformance or Lighthouse score is claimed until measured results are available.

## 10. Rollback procedure

The currently deployed public domain is the known-good rollback candidate observed during inspection. Its implementation content is older than the feature branch and may not include the 24-project redesign.

1. Open the existing Vercel project.
2. Select Deployments.
3. Identify the last deployment verified before the new release.
4. Promote that deployment through Vercel's Instant Rollback or Promote controls.
5. Verify the preserved production domain serves the known-good deployment.
6. Recheck homepage, sitemap and security headers.

Rollback does not require resetting or rewriting Git history.

## 11. Remaining release blockers

- Explicit final production release authorization is absent.
- Historical private telephone patterns exist on public remote branches.
- No remote feature branch or release branch exists.
- Authenticated Vercel project settings could not be verified.
- The public domain currently serves older content.
- Automatic deployment behavior after push is unverified.
- DOVET live RLS and credential remediation remains external and unpublished.
- Lighthouse and PageSpeed production measurements remain unavailable.
- Remote history exposure may require a separately approved history-remediation decision.

## 12. Final go/no-go recommendation

**NO-GO.**

The implementation is technically release-ready: build, lint, typecheck, tests and audits pass. Production promotion is blocked by the historical telephone exposure on public remote branches, the lack of explicit release authorization, and unverified Vercel production settings.
