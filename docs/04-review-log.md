# Agentic review log
Reviewer: read-only Claude subagent, on commit 0780fa4. It ran nothing. Fixes: Claude, commit 25e70b1.
**Owner decision** stays "pending" until the owner confirms it. The owner confirmed the proposed classification of R-01, R-02, R-04, R-08, R-10 and R-12; this does not mean the owner reproduced each finding.

| ID | Finding | Handling | Evidence | Owner decision |
|---|---|---|---|---|
| R-01 | No HTTPS redirect | Deferred, then fixed on the host: 302 rule in .htaccess, no HSTS | 05-test-record, hosted checks | corrected, confirmed 2026-12-03 |
| R-02 | Weak piano focus ring | Fixed: white ring with black inset | Keyboard check, 05-test-record | accepted, confirmed 2026-12-03 |
| R-03, R-04 | T08 and T13 did not prove behaviour | Fixed: T13–T15 run the real app.js | 15/15; T15 fails on the 0780fa4 app.js | R-04 accepted, confirmed 2026-12-03; R-03 pending |
| R-05–R-07 | Weak content, privacy and CSP tests | Fixed in T04, T05, T09, T10 | 15/15 | pending |
| R-08 | Footer contradicted the privacy text | Fixed in three languages | content/*.json | accepted, confirmed 2026-12-03 |
| R-09 a–d | Kazakh wording | Fixed, with one correction during fixing: the first replacement form was wrong (see below) | content/kk.json | pending |
| R-09 e–f | ҚБТУ suffix and a calque | Not changed; needs a Kazakh speaker | - | pending |
| R-10 | Piano labels are hard-coded note names | Rejected: international note names | build.mjs | rejected, confirmed 2026-12-03 |
| R-11 | Descriptions not checked; layout unproven | Test added; layout measured | T07, 05-test-record | pending |
| R-12 | Prepared message stays after an edit | Fixed | T15 | accepted, confirmed 2026-12-03 |

Correction: a scripted replacement expected "волонтерлігы", but the text contained "волонтерліғы" (ғ). The script stopped on an assertion twice and changed no content file. The pair was corrected and rerun.
