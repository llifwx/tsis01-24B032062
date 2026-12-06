---
id: 3
date: 2026-12-03
tool: Claude Code (Claude desktop app)
model: claude-opus-5-5
stage: review
---
## Prompt summary
A separate read-only agent reviewed commit 0780fa4. This prompt was written by the assistant, not typed by the student.

## Exact prompt
````text
You are a read-only code reviewer. Do not change files. Review the static site in C:\Users\amina\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\scratch-workspaces\1144fb4d-6252-4017-99ec-316e594ff297\eaf54fd4-9044-47d5-874d-c57d919df2ad\scratch-2026-11-19-383f9b\tsis01 .
Context: personal three-language (kk, ru, en) website, plain Node generator, hosted as static files on InfinityFree (Apache). Read AGENTS.md, docs/01-requirements.md, docs/02-content-privacy.md, docs/03-design.md, then build.mjs, src/app.js, src/style.css, src/.htaccess, content/*.json, tests/site.test.mjs.
Review against the requirements (FR/NFR/AC IDs), security, accessibility, maintainability, translation consistency between the three languages (especially Kazakh wording), and test quality (tests that pass without proving the criterion).
Return 8 to 12 findings. For each: ID, requirement ID, file:line, the problem, how to reproduce or verify, suggested fix, severity, confidence. Say clearly when something is speculation.
````

## Complete response
The assistant's text messages of this turn, in order. Tool calls and their output are not included.

````text
Read-only review of tsis01. I read all the listed files. I did not run the build, the tests or a browser, so every result below comes from reading the code or from hand calculation. Paths are relative to C:\Users\amina\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\scratch-workspaces\1144fb4d-6252-4017-99ec-316e594ff297\eaf54fd4-9044-47d5-874d-c57d919df2ad\scratch-2026-11-19-383f9b\tsis01\ .

**R-01 | NFR-05 | src/.htaccess:1-7, tests/site.test.mjs:63**
- Problem: NFR-05 requires HTTPS, but there is no HTTP-to-HTTPS redirect and no HSTS. T10 cites NFR-05 and checks neither.
- Verify: after deployment, request the http:// URL and see whether it redirects (a 200 confirms the problem). The missing rule is visible in the file. Whether the host's panel redirects on its own is unknown.
- Fix: add `RewriteEngine On`, `RewriteCond %{HTTPS} !=on`, `RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]` once a certificate is active, and assert it in T10. Test on the host first. Speculation: behind a TLS-terminating proxy this rule can loop.
- Severity: high. Confidence: high that the rule is missing, medium on live impact.

**R-02 | NFR-03 (visible focus) | src/style.css:1-2, 14, 32**
- Problem: piano focus rings use `--felt`, and `outline-offset:-5px` draws them inside the key. Calculated contrast is about 2.2:1 for #9c1235 on a black key #14171c (light theme), and about 2.0:1 for #ff7d97 on a white key #e9ecea (dark theme). WCAG 1.4.11 asks for 3:1. NFR-03 itself only says "visible focus".
- Verify: Tab through the piano in both colour schemes and measure the ring against the key.
- Fix: use a two-tone ring, for example a light outline plus a dark inset box-shadow on `.key:focus-visible`.
- Severity: medium. Confidence: high.

**R-03 | AC-08, AC-09, FR-08 | tests/site.test.mjs:57-59**
- Problem: T08 is labelled AC-08 but only checks for label tags. Nothing tests validation, error text, focus movement or the prepared text. AC-09 has no test.
- Reproduce: in src/app.js, delete lines 36-41 or make `check()` always return true. `node --test` should still pass.
- Fix: extract the pure validation/formatting logic and test boundaries (names of 1/2/60/61, messages of 9/10/500/501 characters), or record browser evidence. Retitle T08 to what it proves.
- Severity: high. Confidence: high.

**R-04 | AC-13, FR-10 | tests/site.test.mjs:78-81**
- Problem: T13 says "no audio on load" but only matches the source string `ctx ||= new AC()`. It also never proves that a press plays a note.
- Reproduce: append `play(document.querySelector('.key'))` at top level of src/app.js. T13 should still pass although it attempts audio on load.
- Fix: run app.js in `node:vm` with a stubbed AudioContext and fake keys. Assert zero oscillators after load and one after a click.
- Severity: medium. Confidence: high.

**R-05 | AC-03 to AC-07, FR-03 to FR-07 | tests/site.test.mjs:29-36, 60-62**
- Problem:
  - T04 checks each page in only one language (education en, about ru, plans kk).
  - T05 counts `<dd>` and `<h3>` but never checks project links, although its title says "four linked projects". T06 skips https URLs.
  - T09 is the only test labelled AC-07. It checks absence only, not that the LinkedIn/GitHub links and privacy text are present.
- Reproduce: remove the `p.links` paragraph at build.mjs:41, or the contacts list at build.mjs:48. The suite should still pass.
- Fix: loop over LANGS. Assert four expected repo hrefs plus the demo, and the LinkedIn, GitHub and `id="privacy"` on each contact page. Check external links by hand at release; offline tests cannot show they work.
- Severity: medium. Confidence: high.

**R-06 | NFR-04, AC-07, docs/02 risk control | tests/site.test.mjs:60-62**
- Problem:
  - The scan covers only three e-mail domain prefixes (mail., gmail., kbtu.) and +7 7… phones. It misses outlook/yandex/icloud, `8 7xx` phones, dotted dates such as 01.02.2006, "ГПА" and patronymics.
  - It omits icon.svg, which is released.
  - The regex itself contains a student-ID prefix and what appears to be a birth year. Speculation: this is an exposure if the repository is published.
- Reproduce: add `someone@yandex.kz` to content/en.json text. T09 should still pass.
- Fix: use a generic e-mail regex, `(?:\+7|8)[\s(-]*7\d\d`, and generic date formats; scan every dist file. Use generic patterns such as `\d{2}B\d{6}` (adjust to the real ID format) instead of a personal prefix.
- Severity: medium. Confidence: high on gaps, low on the exposure point.

**R-07 | NFR-05, NFR-04 | tests/site.test.mjs:63-70**
- Problem: T10 rejects only a literal `<script>`, so inline `<script type="module">...</script>` and `<style>` pass. It only checks that the words Content-Security-Policy occur, so `unsafe-inline` passes. The JS denylist omits sessionStorage, indexedDB, XMLHttpRequest and sendBeacon. The current code is clean; this is a regression gap.
- Reproduce: add `'unsafe-inline'` to the CSP constant (build.mjs:17). T10 should still pass.
- Fix: assert the exact CSP directives, reject any `<script` without `src`, reject `<style`, and extend the denylist.
- Severity: medium. Confidence: high.

**R-08 | NFR-04, truthful content | content/en.json:3 vs :49, same lines in ru and kk**
- Problem: the footer says the site "collects no data", while the privacy text says the host may keep technical logs. The footer's absolute claim contradicts the fuller statement in all three languages. The host check's possible cookie is not named in the fuller text. Speculation: InfinityFree's challenge usually sets a cookie; confirm in dev tools on the live site.
- Verify: compare lines 3 and 49.
- Fix: for example "The site's own code sets no cookies and collects no data; the host may keep logs." Say explicitly that the host check may set a cookie if confirmed. Update all three files.
- Severity: medium. Confidence: high on the contradiction, medium on the cookie.

**R-09 | Translation quality, FR-04/FR-05 | content/kk.json**
Problem (a native speaker, the owner, must confirm):
- (a) :12 "фортепиано, гитара және укулеле ойнаймын" lacks the locative. Line 38 uses it ("Үш аспапта ойнаймын"). Suggest "фортепианода, гитарада және укулеледе ойнаймын". Confidence medium-high.
- (b) :25 "АТ-инфрақұрылым" likely needs the possessive: "АТ-инфрақұрылымы". Medium.
- (c) :8, :29, :40 "волонтёрлық": the common form is "волонтерлік" / "волонтерлік қызмет". Medium-high.
- (d) :40 "...жобасы болды" drops the owner: English and Russian say "I had a project", Kazakh says only that there was one. Suggest adding "менің ... жобам болды". Medium-high.
- (e) :5, :12, :15, :39, :43 front suffixes "ҚБТУ-дің / -ге / -де" may need back vowels: "ҚБТУ-дың / -ға / -да". Low-medium; check KBTU's own Kazakh pages.
- (f) :12 "кешке пернелерге отырамын" reads as a calque from Russian. Low, stylistic.
- Verify: owner reads these lines aloud, and checks KBTU's Kazakh pages for (e).
- Fix: apply the confirmed wordings.
- Severity: medium. Confidence: medium overall.

**R-10 | NFR-03, NFR-07 and the AGENTS.md convention "all visible text in content/*.json" | build.mjs:34-35, 81, 85**
- Problem: piano labels (C, C♯, C²) are hard-coded and identical in all languages. "C²" may be announced as "C squared" (speculation, reader-dependent) and the first key is just "C". The chooser nav label and "404" are also hard-coded, and T03 cannot see them.
- Verify: open kk/index.html and inspect the `.key` aria-labels.
- Fix: move note names to the content files, with unambiguous names such as "C, upper octave". Letter names may be acceptable if the owner chooses to keep them, recorded as a decision.
- Severity: low. Confidence: high on hard-coding, low on the spoken result.

**R-11 | AC-10, AC-11, NFR-01, NFR-03, AGENTS.md "Accept when" | tests/site.test.mjs:46-56, 75-77**
- Problem: AC-10 and NFR-01 (no overflow) and contrast have no check at all. AC-11 is claimed by T07, which checks markup, not reachability. T07's title says unique description, but it only checks presence, and its title key appends the language so only within-language duplicates are caught. T07 and T12 skip the chooser and 404 pages. The "all ACs traced" claim is therefore not supported by tests alone; I found no manual-evidence file in docs/.
- Reproduce: set two pages' `desc` to the same text; T07 should still pass. Or add `body{min-width:900px}` to the CSS; the suite should still pass.
- Fix: add a set of descriptions to T07, iterate `html` in T12, and record dated manual or browser results at 320/375/768/1280 px and for keyboard use. Map each AC to a test or manual record.
- Severity: medium. Confidence: high.

**R-12 | FR-08, AC-09 | src/app.js:33-47**
- Problem: after a valid "Prepare", editing name or message leaves the old result visible, so "Copy" copies stale text. `aria-invalid` and the error also remain until the next submit.
- Reproduce: prepare, edit the message, press Copy, paste.
- Fix: on form `input`, hide the result and clear the status (and the edited field's error).
- Severity: low. Confidence: high.

**Suggested order:** R-01, R-03, R-08, R-02, R-09 (owner), R-04 to R-07 and R-11, then R-12 and R-10.

**Checked, no defect found by reading:** escaping of content into HTML and attributes, `rel="noopener noreferrer"`, same-page language links and `lang`, form hidden without JS plus noscript, AudioContext creation only inside a click handler, reduced-motion rule, skip link and single h1, and root-absolute URLs on 404. .htaccess behaviour on InfinityFree (`Options`, `ErrorDocument`, mod_headers) still needs a live check; because headers are inside IfModule, they vanish silently if the module is off.
````

## Output used
12 findings; decisions in docs/05_ai_review.md.

## Problems found
R-01 carried a redirect-loop risk; R-09 contained linguistic guesses.

## Changes made
Commit 25e70b1; R-01 corrected later (c9b4fbe); R-10 rejected.

## Verification sources
15 of 15 tests; T15 fails on the 0780fa4 app.js.
