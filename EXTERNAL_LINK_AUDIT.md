# External Link Audit

**Audit date:** 2026-12-06
**Method:** Automated HTTP reachability checks against unique destinations found in the typed profile and project content. Reachability was not used to verify destination ownership or project identity.

## Summary

| Destination type | Unique destinations | Observed result |
|---|---:|---|
| Power BI reports | 11 | HTTP 200; public or sign-in/access behaviour was not inspected beyond the response |
| LinkedIn project posts | 17 | HTTP 200 |
| Vercel live demonstrations | 4 | HTTP 200 |
| GitHub profile | 1 | HTTP 200 |
| LinkedIn profile | 1 | HTTP 999 from automated request |
| DOVET repository | 1 | HTTP 200 |
| DOVET live login | 1 | HTTP 200 |
| Stale DOVET About destination | 1 | HTTP 404 |

## DOVET destinations

| Destination | Association | HTTP result | Final destination | Public accessibility |
|---|---|---|---|---|
| `https://github.com/ebenezeryo/dovet` | DOVET repository | 200 | Repository URL | Public |
| `https://dovetapp.vercel.app/login` | DOVET live application | 200 | Login URL | Public login; demo-role access was inspected |
| `https://dovetapp-snowy.vercel.app` | Stale DOVET About-link candidate | 404 | Not established | Unavailable |

An HTTP 200 result does not prove that a destination contains the correct project or is accessible to every visitor. LinkedIn project-post and profile responses can require login or vary by region.

## Vercel demonstrations

| Destination | Result |
|---|---|
| `https://bghscbtapp.vercel.app/` | HTTP 200 |
| `https://memorial-web-app.vercel.app/` | HTTP 200 |
| `https://spotify-clone-navy-phi-15.vercel.app/` | HTTP 200 |
| `https://walmart-clone2.vercel.app/` | HTTP 200 |

## Professional social destinations

| Destination | Result |
|---|---|
| GitHub: `https://github.com/ebenezeryo` | HTTP 200 |
| LinkedIn profile: `https://www.linkedin.com/in/ebeneezeroluwafemi/` | HTTP 999 in automated request; owner-approved destination, manual/login-dependent verification remains |

## Power BI reports

Eleven unique report URLs returned HTTP 200 from the automated request. The repeated URL associated with project IDs 3, 4, 7 and 10 remains suppressed in public project actions because the repository cannot establish that it belongs to all four titles. No replacement URL was invented.

No credential-verification destination is currently published because the credential inventory contains no approved verification URL.

## LinkedIn project references

Seventeen unique LinkedIn post URLs returned HTTP 200. Their content was not inspected in this audit for title ownership or evidence quality.

## Verification limitations

- Automated checks cannot verify authentication or account-specific access.
- HTTP status does not verify that a page is complete or that its content matches the linked project title.
- Power BI and LinkedIn destinations may require sign-in or organisation access.
- Live demonstrations should receive manual owner verification before being described as completed or current.
- No unsupported project, credential or replacement URL was added.
