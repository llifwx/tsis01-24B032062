# Requirements baseline (TSIS #01)

Baseline written 2026-12-03, before any site code. Later changes are marked with their iteration. The same items are in `requirements.csv`.

**Audience:** the course teacher, classmates, and engineers or recruiters who want a short, truthful profile.
**User goals:** learn who Amina is, what she studies and builds, and how to reach her, in Kazakh, Russian or English.
**Scope:** public static site, six pages in three languages, plus a language chooser and a 404 page.
**Constraints:** free InfinityFree hosting and subdomain; no purchases; truthful content only; deadline 2026-12-06 23:59:59.
**Exclusions:** login, database, server-side form, blog, analytics, photographs, grades, phone, home address, personal e-mail, employer-internal details.

| Risk | Response |
|---|---|
| Translation errors (Kazakh especially) | Owner reviews every page; structure check in tests |
| Oversharing | Content classification in 02_content_privacy.md; automated scan for forbidden data |
| Hosting outage, or first-visit browser check by the host | Source kept in Git; limitation recorded in 04_Demo.txt |
| Site similar to another student's | Original piano concept based on the owner's hobby; no template used |

## Functional requirements
| ID | Requirement |
|---|---|
| FR-01 | The home page introduces the owner and shows a language selector. |
| FR-02 | Every main page links to the same page in the other two languages. |
| FR-03 | Education page: KBTU, major, previous school. |
| FR-04 | Portfolio page: completed subjects and projects with accurate descriptions. |
| FR-05 | About page: hobbies, achievements, extracurricular activities. |
| FR-06 | Plans page: study and career plans. |
| FR-07 | Contact page: professional links, message helper, privacy statement. |
| FR-08 | The message helper validates input and shows localized errors; it sends nothing to a server. |
| FR-09 | A 404 page offers a way back in all three languages. |
| FR-10 | The home-page piano plays notes by mouse, touch or keyboard, only after a user action. |

## Non-functional requirements
| ID | Quality | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | No horizontal page scrolling at 320, 375, 768 and 1280 px. |
| NFR-02 | Usability | Every main page is one click from any other. |
| NFR-03 | Accessibility | Skip link, landmarks, one h1, visible focus, labels, text contrast at least 4.5:1, reduced-motion support. |
| NFR-04 | Privacy | No cookies, analytics or third-party requests from site code; no forbidden personal data. |
| NFR-05 | Security | HTTPS; CSP without inline scripts; external links use rel="noopener". |
| NFR-06 | Performance | Each page with CSS and JS is under 100 kB uncompressed. |
| NFR-07 | Maintainability | Text lives in content/*.json, separate from templates; no runtime dependencies. |
| NFR-08 | Look and motion | Developer-style look; animations stay decorative and stop under reduced motion. Added in iteration 3 at the owner's request (2026-12-03). |

## User stories and acceptance criteria
| Story | Criterion (Given / When / Then) | Requirements |
|---|---|---|
| US-01 As a visitor I want to choose a language | **AC-01** Given the root page, when I choose Kazakh, Russian or English, then the home page opens in it. **AC-02** Given any main page, when I switch language, then the same page opens in that language with the right `lang`. | FR-01, FR-02 |
| US-02 As a teacher I want to see the education | **AC-03** Given the education page, when it opens, then KBTU, the major and the school are shown. | FR-03 |
| US-03 As a recruiter I want to see work | **AC-04** Given the portfolio page, when it opens, then subjects have descriptions and project links work. | FR-04 |
| US-04 As a classmate I want to know the person | **AC-05** Given the about page, when it opens, then hobbies, achievements and activities are shown. **AC-06** Given the plans page, when it opens, then plans are shown. | FR-05, FR-06 |
| US-05 As a visitor I want to make contact safely | **AC-07** Given the contact page, when it opens, then professional links and the privacy statement appear, without phone or e-mail. **AC-08** Given invalid input, when I press the button, then a localized error appears and focus moves to the field. **AC-09** Given valid input, when I press the button, then the message is ready to copy and nothing is sent. | FR-07, FR-08 |
| US-06 As a mobile or keyboard user I want full access | **AC-10** Given a 320 px screen, when I open any page, then nothing overflows. **AC-11** Given only a keyboard, when I tab, then the skip link and all controls are reachable. | NFR-01, NFR-03 |
| US-07 As a lost visitor I want a way back | **AC-12** Given an unknown URL, when it opens, then links to all three home pages appear. | FR-09 |
| US-08 As a curious visitor I want to play | **AC-13** Given the home page, when I press a key, then a note plays; no sound plays before that. | FR-10 |

## Backlog
Iterations: 1 baseline and first usable version; 2 review, corrections and launch; 3 redesign after launch; 4 submission layout (2026-12-06).

| Priority | Item | Iteration |
|---|---|---|
| Must | Content, generator, six pages in three languages | 1 |
| Must | Language switching, responsive layout, accessibility | 1 |
| Must | Automated tests, agentic review, corrections | 2 |
| Must | Deployment and hosted checks, HTTPS redirect (NFR-05) | 2 |
| Should | Terminal-style redesign and animations (NFR-08) | 3 |
| Must | Course submission layout and automated-check markers | 4 |
| Should | Message helper | 1 |
| Could | Playable piano | 1 |
| Won't now | Login, additional languages | - |
