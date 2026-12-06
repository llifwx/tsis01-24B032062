# Agentic review (T7)
**Reviewer:** a separate read-only Claude Code subagent (model Claude Opus 5.5), on commit 0780fa4, 2026-12-03. It read the code and ran nothing. Its exact prompt and complete report are in `ai/exchange-03.md`.
**Fixes:** Claude Code in the main session, commit 25e70b1, and later commits named below.
**Decisions:** proposed by the assistant. The owner confirmed R-01, R-02, R-04, R-08, R-10 and R-12 on 2026-12-03, and on 2026-12-06 accepted the assistant's proposals for the remaining rows and left R-09 e–f to the assistant (`ai/exchange-10.md`). A confirmation means the owner agreed with the classification, not that the owner reproduced each finding.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|---|---|---|---|---|
| R-01 | Redirect HTTP to HTTPS with a 301 rule using %{HTTP_HOST} | corrected | The reviewer warned the rule could loop behind the host's proxy. Applied as 302 first, with a fixed host name and an X-Forwarded-Proto check; no HSTS | c9b4fbe, assets/.htaccess; tests.csv: HTTP stayed on HTTP before, HTTPS without a loop after |
| R-02 | Two-tone focus ring on piano keys (contrast about 2:1) | accepted | Visible focus is NFR-03 | 25e70b1, assets/style.css; keyboard check in 04_testing.md |
| R-03 | T08 did not test validation; AC-09 had no test | accepted | Tests must prove what their titles say | 25e70b1, tests/site.test.mjs T14, T15 |
| R-04 | T13 matched source text instead of running the piano | accepted | Same reason; app.js now runs in node:vm with a fake DOM | 25e70b1, T13; T15 fails on the 0780fa4 app.js |
| R-05 | Check content in all languages, project links and contact links | accepted | One language per page was not enough | 25e70b1, T04, T05, T09 |
| R-06 | Wider personal-data scan with generic patterns | accepted | The old pattern missed common e-mail and phone forms | 25e70b1, T09 |
| R-07 | Exact CSP and no inline code or styles in T10 | accepted | Regression gap; the code itself was clean | 25e70b1, T10 |
| R-08 | Footer claimed no data collection, privacy text named host logs | accepted | The two texts contradicted each other | 25e70b1, content/*.json |
| R-09 a–d | Kazakh wording: locative, possessive, "волонтерлік", owner in "менің ... жобам" | accepted | Grammar and meaning; one scripted replacement first expected the wrong letter (ғ), stopped on an assertion and was rerun | 25e70b1, content/kk.json |
| R-09 e–f | ҚБТУ suffixes; a calque in the headline | rejected | The reviewer rated them low or low-medium confidence, and no Kazakh speaker checked them, so the text was not changed on a guess. Decision left to the assistant by the owner | content/kk.json unchanged |
| R-10 | Move piano note names into the content files | rejected | Letter note names are international; translating them adds nothing | build.mjs |
| R-11 | Add tests or records for overflow, keyboard and unique descriptions | accepted | AC-10 and AC-11 had no evidence | 25e70b1, T07; 80 layout checks in 04_testing.md |
| R-12 | Hide the prepared message after an edit | accepted | Copy could copy stale text | 25e70b1, assets/app.js, T15 |

Summary: 9 accepted, 1 corrected, 2 rejected.
