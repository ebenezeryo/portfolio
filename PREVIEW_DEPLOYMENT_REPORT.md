# Preview Deployment Report

**Report date:** 2026-12-07
**Release branch:** `release/portfolio-v2`
**Final branch head:** `264012f`
**Actual implementation release commit:** `44859d3def493e3e4d7cb2bc79fdae395d71d335`

## Outgoing commit verification

Before the report commits, the implementation branch contained three commits relative to `origin/main`:

- `44859d3 fix: temporarily suppress DOVET external actions`
- `3cbac2f docs: reconcile verified Vercel release configuration`
- `bd33ce2 feat: prepare sanitised portfolio release v2`

The preview-report documentation adds `ea9176f` and `264012f` on the local branch. The latest branch head is recorded below as `264012f`.

The complete outgoing diff was inspected for private telephone values, DOVET internal security reports, detailed unresolved vulnerability reports, private professional documents, credentials, secrets, confidential school/BIZAA records and diagnostic artefacts.

No private DOVET report or diagnostic artifact is included. DOVET live-demo and repository actions are suppressed in public project presentation. The DOVET case study remains in development.

## Privacy verification

No actual telephone number was identified in the outgoing diff. Generic phone-like pattern matches remain possible in public historical branches, reports and negative privacy tests, but they are not treated as proof of an actual private number.

Historical public repository exposure could not be conclusively distinguished from generic pattern matches. The outgoing release introduces no actual phone-number value or `tel:` URI.

No private environment file, private key, certificate, private Master CV or API-key pattern was found in the release tree.

## Runtime version

Local validation ran with Node.js 22.23.5 and npm 11.6.2.

The Vercel deployment is configured for Node.js 24.x. Node.js 24 was not available locally. Align Vercel to Node.js 22.x or complete preview validation under Node 24 before production promotion.

## Automated test results

| Check | Result |
|---|---|
| `npm ci` | Pass |
| `npm ls --depth=0` | Pass; no invalid peers |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm test` | Pass; 23 tests, 0 failures |
| `npm run build` | Pass; 24 project detail routes generated |
| `npm audit` | 0 vulnerabilities |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `git diff --check` | Pass |

The working tree was clean at release commit `44859d3`.

## GitHub pull request

Not created. The branch push was attempted only to `origin/release/portfolio-v2`, but GitHub HTTPS credentials were unavailable or rejected.

No branch was pushed to `main`, `master` or the secondary `deploy` remote.

## Vercel preview

No preview URL or deployment ID was available because the release branch could not be pushed.

The configured Vercel behavior is:

- Repository: `ebenezeryo/portfolio`
- Production branch: `main`
- Preview environment: all unassigned branches
- Node: 24.x
- No custom environments or deploy hooks
- Every commit pushed to `main` triggers production deployment
- Existing domain: `https://ebenezeroluwafemiportfolio.vercel.app/`
- Current deployed commit: `90d2d7c`

## Preview validation

Preview validation could not run because no preview deployment was created.

Local production-build validation passed for the representative routes and all 24 project detail routes.

## Screenshots

No new preview screenshots were created or retained.

## Performance and accessibility

No preview Lighthouse or axe measurements are available. No scores are fabricated.

## Remaining blockers

- GitHub HTTPS credentials are rejected or expired.
- GitHub CLI is unavailable.
- No pull request or preview deployment was created.
- Node 24 preview compatibility has not been executed locally.
- Historical public phone-like matches remain in existing remote history but no actual outgoing phone number was identified.

## Final production release recommendation

No-go for preview publication until authenticated GitHub push access is restored.

No merge or production promotion was performed.
