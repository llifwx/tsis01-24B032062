# Agent instructions
**Scope:** personal three-language static site. Requirements: docs/01_requirements.md and docs/requirements.csv. Design: docs/03_design.md.
**Commands:** `node build.mjs` builds `src/` (the htdocs upload); `node --test` builds and tests.
**Map:** content/ text · assets/ CSS, JS, icon, server config · build.mjs templates · src/ generated site, do not edit by hand · tests/ checks · docs/ evidence · ai/ exchange records.
**Conventions:** all visible text in content/*.json with identical keys in kk, ru, en; semantic HTML; no inline scripts or styles; no dependencies without the owner's approval. Keep the course check markers: data-testid="lang-kk|ru|en" on language links, data-section blocks (intro, education, subjects, activities, projects, plans, contact, privacy).
**Never:** publish grades, phone, e-mail, birth date, address or employer internals on the site; invent facts, test results or AI exchanges; weaken tests; deploy or push without the owner's approval.
**Accept when:** every AC in docs/requirements.csv appears in docs/tests.csv and `node --test` passes.
