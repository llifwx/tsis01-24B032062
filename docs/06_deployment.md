# Deployment and launch (T8)

| Item | Value |
|---|---|
| Public URL | https://aminatoktarova.free.je |
| Hosting | InfinityFree, free subdomain; no purchase |
| First launch | 2026-12-03 |
| Released site files | `src/`, uploaded to `htdocs` by the owner through the InfinityFree File Manager (Upload, Zip and Extract) |
| Graded release | tag `v1.0` |
| Login | none; no test credentials needed |

## Release steps
1. `node --test` must pass; it also rebuilds `src/`.
2. Zip the contents of `src/`, including `.htaccess`, and upload them to `htdocs` (owner; the owner types the hosting password).
3. Compare the hosted files with the local build (SHA-256 prefixes) and repeat the hosted checks below.
4. Open the site in the owner's own browser; after an update a hard reload (Ctrl+F5) clears copies cached before 2026-12-03.

## Server configuration (`src/.htaccess`)
UTF-8 by default; `404.html` for unknown addresses; no directory listing; `nosniff`, `X-Frame-Options: DENY` and `Cache-Control: no-cache`; HTTP is redirected to HTTPS with a 302 rule that also checks `X-Forwarded-Proto` so it cannot loop behind the host's proxy (review finding R-01, corrected).

## Launch evidence
| Release | Date | Check | Result |
|---|---|---|---|
| first release | 2026-12-03 | HTTPS load, 20 pages and assets status 200, SHA-256 prefix equal to the build | 23 of 23 |
| same | 2026-12-03 | HTTP before the redirect rule | stayed on HTTP (defect, R-01) |
| c9b4fbe | 2026-12-03 | HTTP after the rule | HTTPS, no loop |
| same | 2026-12-03 | Unknown address | 404 page in three languages |
| 2fc6092 | 2026-12-03 | Redesign hosted, hashes | 23 of 23; host cached pages for 30 days (defect) |
| efa687f, a4f119b | 2026-12-03 | no-cache on every response, versioned CSS and JS, hashes | 23 of 23 |
| a4f119b | 2026-12-03 | Six pages in Microsoft Edge (headless), screenshots below | rendered |
| bc38527 | 2026-12-06 | Owner uploaded the new src/; SHA-256 prefix of 23 public files, no-cache header, unknown address | 23 of 23 equal; 404 |
| same | 2026-12-06 | Course markers and 375 px width on 13 hosted pages (ru, kk, en); click on lang-kk from ru home | markers present, no overflow; lang changed to kk |

Screenshots (Microsoft Edge, hosted, 2026-12-03): `evidence/home-ru.png`, `evidence/port-en.png`, `evidence/edu-kk.png`, `evidence/contact-en.png`, `evidence/about-ru.png`, `evidence/mob-kk.png` (500 px).

## Limitations
- The host runs a JavaScript browser check on the first visit (cookie `__test`, `?i=1` in the address), so clients without JavaScript, such as curl, get no page.
- The host's default `index2.html` remains in `htdocs`.
- One phone session only (iPhone, by another person, reported by the owner). Not tested: Firefox, a screen reader, keyboard use on every page.
- LinkedIn answers automated requests with status 999, so the link was not confirmed automatically.
