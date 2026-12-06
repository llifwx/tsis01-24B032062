# Testing (T6)
Working source for `tests.csv` (one row per test and criterion). Automated tests: `tests/site.test.mjs`, 16 of 16 passed on 2026-12-06 (T16 added for the course check markers). Who ran each check is stated in each heading.

## Manual test with another person
Reported by the owner on 2026-12-06. The tester's own words were not recorded; this is the owner's summary.

| Item | Value |
|---|---|
| Tester | N. L. (initials only) |
| Device | iPhone 17 Pro |
| Tasks done | switched the language, played the piano, opened every page |
| Comments | liked everything; no problems reported |
| Changes made | none needed |

All other browser checks below were run by the AI agent.

## Traceability

| Criterion | Requirements | Code | Test | Result |
|---|---|---|---|---|
| AC-01 | FR-01 | build.mjs chooser | T01; hosted load | Pass |
| AC-02 | FR-02 | build.mjs header | T02, T03 | Pass |
| AC-03 | FR-03 | education | T04 | Pass |
| AC-04 | FR-04 | portfolio | T05; links requested 2026-12-03 | Pass (5 project links: HTTP 200) |
| AC-05 | FR-05 | about | T04 | Pass |
| AC-06 | FR-06 | plans | T04 | Pass |
| AC-07 | FR-07, NFR-04 | contact | T09 | Pass; LinkedIn answers automated requests with 999, not opened by hand |
| AC-08 | FR-08 | app.js | T14; hosted forms in ru, kk, en | Pass |
| AC-09 | FR-08 | app.js | T15; hosted forms | Pass |
| AC-10 | NFR-01 | style.css | Manual: 80 layout checks | Pass locally; hosted at 375 px on two kk pages |
| AC-11 | NFR-03 | build.mjs, style.css | T07; manual Tab on kk home | Partial: not every page tabbed |
| AC-12 | FR-09 | 404.html, .htaccess | T11; hosted unknown URL | Pass |
| AC-13 | FR-10 | app.js | T13 | Pass; not judged by ear |
| NFR-02 | - | navigation | T06 | Pass |
| NFR-05 | - | CSP, .htaccess | T10; hosted HTTP to HTTPS | Pass |
| NFR-06 | - | all | T12 | Pass |
| NFR-07 | - | content/*.json | T03 | Pass |
| NFR-08 | - | style.css, app.js | Screenshots with reduced motion forced (Edge) | Partial: motion itself not judged on a real device |
| Course markers | - | build.mjs | T16 | Pass |

## Security checks
| Topic | State |
|---|---|
| HTTPS | Used; HTTP redirected with 302. No HSTS |
| Input validation | Length limits; text is set as plain text, never as HTML; nothing is sent |
| Headers | CSP meta tag, nosniff, X-Frame-Options DENY |
| Secrets | None in the repository; the owner typed the hosting password |
| Authentication | Not used |
| Graceful failure | 404 page in three languages; links work without JavaScript; a notice replaces the form |

## Proofreading
`proofreading.md` lists all 113 text keys side by side in the three languages. A full line-by-line review by the owner was not recorded; the Kazakh findings of the review are handled in 05_ai_review.md (R-09).

## Check log
The first table was run locally by the AI agent on 2026-12-03, Windows 11, before the launch. Hosted checks follow below. No human tester yet.

| Check | Result |
|---|---|
| `node --test` T01–T15 (at that time) | 15 passed, 0 failed |
| T15 against app.js of 0780fa4 | failed, as intended |
| Horizontal overflow, 20 pages x 320/375/768/1280 px, same-origin iframes in the built-in Chromium browser | 80 checks, 0 overflow |
| Keyboard: Tab on kk home | reaches links, then piano keys; focus ring visible |
| Second browser, hosted site, screen reader, human user | not run |

## Hosted checks, https://aminatoktarova.free.je, 2026-12-03
Run by the AI agent in the built-in Chromium browser. The owner uploaded the archive; the agent added the redirect through File Manager.

| Check | Result |
|---|---|
| HTTPS page load, secure context | passed |
| 20 pages, style.css, app.js, icon.svg: status 200, SHA-256 prefix (32 bits) equal to the local build | 23 of 23 |
| http://…/ru/contact.html before the redirect rule | stayed on HTTP (R-01 confirmed) |
| http://…/en/about.html after the rule (302) | ended on HTTPS, no loop |
| Unknown address | status 404, three-language page |
| Headers: UTF-8, nosniff, X-Frame-Options DENY | present |
| ru contact form (over HTTP, before the rule): empty, valid, edited | errors and focus; text prepared, `<b>` plain; stale result hidden |
| kk home at 375 px, en portfolio at 1280 px | no horizontal overflow |
| Piano sound, other widths, other browsers, phones, human tester | not run on the host |

Host limitations: first visit runs the host's JavaScript check (aes.js, cookie `__test`, `?i=1` in the address), so clients without JavaScript, such as curl, get no page; the host may take up to 72 hours to be reachable everywhere; `index2.html`, the host's default page, remains.

## Redesign, local, 2026-12-03 (AI agent, built-in Chromium browser)
| Check | Result |
|---|---|
| `node --test` T01–T15 | 15 passed |
| Overflow, 20 pages x 4 widths | 80 checks, 0 overflow |
| Computed text contrast of 549 text elements per theme, at 1280 px | none below 4.5:1 in light or dark |
| Piano key lights the note grid, then the grid returns to idle | passed |
| Reduced motion, other browsers, sound by ear, hosted redesign | not run |

## Hosted redesign, 2026-12-03 (AI agent, built-in Chromium browser)
| Check | Result |
|---|---|
| SHA-256 prefix of 23 public files equal to commit 2fc6092's build | 23 of 23 |
| Defect found: host sent max-age of 30 days, the browser showed the old page | Fixed: Cache-Control no-cache in .htaccess; 22 of 22 responses now carry no-cache (404.html not fetched) |
| HTTP to HTTPS, kk contact form errors and prepared text | passed (the form page may have come from cache) |
| kk portfolio at 375 px | no overflow, four repository cards |
| Phone, other browsers, human tester | not run |

## Spacing and animation update, local, 2026-12-03 (AI agent, built-in Chromium browser)
Owner's report: missing padding on the live pages. Cause, inferred from the screenshots: HTML cached under the host's earlier 30-day rule, combined with new CSS. Fix: padding on `main`, CSS and JS URLs carry a content hash, T06 accepts the query.

| Check | Result |
|---|---|
| `node --test` T01–T15 | 15 passed |
| Overflow, 20 pages x 4 widths | 80 checks, 0 overflow (before three later small CSS edits) |
| Floating notes: two presses, then cleanup | 2 shown, 0 left |
| Reduced motion, other browsers, hosted update | not run |

## Hosted spacing and animation update, 2026-12-03 (AI agent, built-in Chromium browser)
| Check | Result |
|---|---|
| SHA-256 prefix of 23 public files equal to commit a4f119b's build; all sent with no-cache | 23 of 23 |
| HTTP to HTTPS (ru about) | passed |
| en contact form: errors, focus, prepared text | passed |
| kk about at 375 px: padding, no overflow | passed |
| Piano press adds a note, later removed | passed; smooth motion not judged, the tab was hidden |
| Phone, other browsers, reduced motion, human tester | not run |

## Microsoft Edge, hosted site, 2026-12-03 (AI agent, headless, prefers-reduced-motion forced)
| Check | Result |
|---|---|
| Six hosted pages rendered at 1280 px or 500 px wide | all content visible in screenshots; no interaction tested |
| Public links: GitHub profile, four repositories, Bolt demo | HTTP 200 |
| LinkedIn | 999 to an automated request; not confirmed |
| Firefox, Safari, real phone, screen reader, human tester | not run |

## Refactoring regression check, local, 2026-12-06 (AI agent, built-in Chromium browser)
| Check | Result |
|---|---|
| `node --test` T01–T16 after the app.js refactoring (bc38527) | 16 passed |
| Two piano presses on ru home: note grid, floating notes | grid lit; 2 notes shown, 0 left after 1.5 s; no script errors |
| Pointer over a portfolio card | glow coordinates set |
