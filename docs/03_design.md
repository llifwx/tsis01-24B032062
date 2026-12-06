# Software design

## Sitemap
```mermaid
flowchart TD
  R["/ language chooser"] --> H["/kk|ru|en/ home"]
  H --- E[education.html]
  H --- P[portfolio.html]
  H --- A[about.html]
  H --- L[plans.html]
  H --- C[contact.html]
  X[404.html] --> H
```

## Wireframes
```
DESKTOP                                  MOBILE
+--------------------------------------+ +------------------+
| Name        nav links      KK RU EN  | | Name    KK RU EN |
+--------------------------------------+ | nav links (wrap) |
| Headline, intro                      | +------------------+
| [== playable piano, full width ====] | | Headline, intro  |
| links to sections                    | | [piano]          |
+--------------------------------------+ | section links    |
| footer: privacy                      | +------------------+
+--------------------------------------+ | footer           |
                                         +------------------+
```

## Use-case diagram
```mermaid
flowchart LR
  V((Visitor)) --> U1([Choose language])
  V --> U2([Read profile])
  V --> U3([Open project])
  V --> U4([Prepare message])
  V --> U5([Play piano])
  O((Owner)) --> U6([Edit content])
  O --> U7([Build and deploy])
```

## Component diagram
```mermaid
flowchart LR
  J[content/kk, ru, en .json] --> B[build.mjs]
  S[src/style.css, app.js, .htaccess] --> B
  B --> D[dist: static HTML]
  T[tests/site.test.mjs] -. checks .-> D
  D --> I[InfinityFree htdocs]
  I --> W[Browser]
```

**Structure:** `build.mjs` renders each page from one template and one content file per language.
**Navigation:** one shared navigation on all pages; the current page has `aria-current`.
**Language switching:** ordinary links between `/kk/x.html`, `/ru/x.html` and `/en/x.html`; works without JavaScript.
**Storage:** none. The language is part of the URL; messages never leave the page.

## Decisions
| ID | Decision | Benefit | Trade-off |
|---|---|---|---|
| D1 | Pre-generated pages per language, not client-side text replacement | Correct `lang`, titles and links without JavaScript | Build step and 18 generated files |
| D2 | Message helper instead of a server form | No stored personal data, spam or server code; free hosting restricts mail | Visitor must paste the message into LinkedIn |
| D3 | System fonts, no CSS framework | No third-party requests; Kazakh letters available on common systems | Slightly different look per system |
| D4 | Terminal and GitHub-inspired look (owner's request, 2026-12-03); note grid driven by the piano instead of a fake contribution calendar | Fits a developer; shows no invented activity | No code or logo copied from GitHub; CSS page transitions and scroll animation appear only in browsers that support them |

**Reuse:** none at run time. Node.js built-in modules are used only to build and test.
