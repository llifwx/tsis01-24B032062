# Amina Toktarova: personal website (TSIS #01)
Static personal site in Kazakh, Russian and English for TSIS #01, Software Engineering, KBTU.
Live: https://aminatoktarova.free.je · Vibe-coding platform: Claude Code (Claude desktop app, model Claude Opus 5.5).

**Scope:** six pages (home, education, portfolio, about, plans, contact) in three languages, a language chooser and a 404 page. No login, database, server-side form or analytics. Full requirements: `docs/01_requirements.md`.

**Commands** (Node 20+, no dependencies)
- `node build.mjs` renders `src/` from `content/*.json` and `assets/`.
- `node --test` builds and runs the 16 automated tests in `tests/site.test.mjs`.
- Deploy: upload everything in `src/`, including `.htaccess`, to `htdocs` on InfinityFree.

**Layout:** `content/` page text per language · `assets/` CSS, JavaScript, icon, server config · `build.mjs` templates · `src/` built site, exactly as uploaded · `tests/` · `docs/` requirements, design, testing, review, deployment · `ai/` AI exchanges · `submission/` the five submitted files.

**Conventions:** all visible text in `content/*.json` with identical keys in kk, ru and en; semantic HTML; no inline scripts or styles; no runtime dependencies; meaningful commits.

**Acceptance criteria:** AC-01 to AC-13 in `docs/01_requirements.md`, traced to tests in `docs/tests.csv`; `node --test` passes; the hosted site is checked after each upload (`docs/06_deployment.md`).

Text and code © 2026 Amina Toktarova. Reused components: none (see `LICENSES.md`).
