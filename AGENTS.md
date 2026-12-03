# Agent instructions
**Scope:** personal three-language static site. Requirements: docs/01-requirements.md. Design: docs/03-design.md.
**Commands:** `node build.mjs` builds `dist/`; `node --test` builds and tests.
**Map:** content/ text · src/ CSS, JS, server config · build.mjs templates · tests/ checks · docs/ evidence.
**Conventions:** all visible text in content/*.json with identical keys in kk, ru, en; semantic HTML; no inline scripts or styles; no dependencies without the owner's approval.
**Never:** publish grades, student ID, phone, e-mail, birth date, address or employer internals; invent facts or test results; weaken tests; deploy or push without the owner's approval.
**Accept when:** all AC-01..AC-13 are traced and `node --test` passes.
