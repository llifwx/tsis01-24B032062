# Requirements traceability
Automated tests: `tests/site.test.mjs`, 15 of 15 passed on commit a4f119b. "Manual" means the browser checks in 05-test-record.md, run by the AI agent.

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
