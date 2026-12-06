# First usable output
Commit 0780fa4, 2026-12-03: the first version that built and ran, produced by Claude Code after the facts in `ai/exchange-02.md`. The screenshots were taken on 2026-12-06 by rebuilding that commit unchanged and opening it in Microsoft Edge (headless, dark system theme): `first-output-ru-home.png`, `first-output-en-portfolio.png`.

Known problems in this version were later found by the agentic review (`docs/05_ai_review.md`).

```text
0780fa4 2026-12-03 11:09 First usable version: generator, three-language content, styles, script and tests

 README.md           |  8 +++++
 build.mjs           | 89 +++++++++++++++++++++++++++++++++++++++++++++++++++++
 content/en.json     | 51 ++++++++++++++++++++++++++++++
 content/kk.json     | 51 ++++++++++++++++++++++++++++++
 content/ru.json     | 51 ++++++++++++++++++++++++++++++
 src/.htaccess       |  7 +++++
 src/app.js          | 53 +++++++++++++++++++++++++++++++
 src/icon.svg        |  1 +
 src/style.css       | 55 +++++++++++++++++++++++++++++++++
 tests/site.test.mjs | 81 ++++++++++++++++++++++++++++++++++++++++++++++++
 10 files changed, 447 insertions(+)
```
