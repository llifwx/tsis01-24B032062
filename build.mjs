// Renders src/ (the htdocs upload) from content/*.json and assets/. Node built-ins only.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync } from 'node:fs';
export const LANGS = ['kk', 'ru', 'en'];
export const PAGES = ['index', 'education', 'portfolio', 'about', 'plans', 'contact'];
const LINKS = {
  ums: { repo: 'https://github.com/llifwx/University-Management-System' },
  roast: { repo: 'https://github.com/llifwx/roast-my-mr' },
  campus: { repo: 'https://github.com/llifwx/smart-campus-code-vs-lowcode', demo: 'https://smart-campus-room-av-buln.bolt.host' },
  svoyak: { repo: 'https://github.com/llifwx/svoyak' },
};
const GITHUB = 'https://github.com/llifwx';
const LINKEDIN = 'https://www.linkedin.com/in/amina-toktarova-1a774b3aa';
const STACK = ['Python', 'FastAPI', 'Django', 'PostgreSQL', 'Kafka', 'Redis'];
// Decorative terminal line per page, hidden from screen readers.
const CMD = { index: 'cat README.md', education: 'git log education', portfolio: 'ls ~/repos', about: 'cat about.md', plans: 'git branch --list', contact: 'open contact' };
// Markers for the course's automated browser check; portfolio marks its own sections.
const SECTION = { index: 'intro', education: 'education', about: 'activities', plans: 'plans', contact: 'contact' };
const bar = file => `<p class="bar" aria-hidden="true"><i></i><i></i><i></i><span>${file}</span></p>`;
const root = new URL('.', import.meta.url);
const dist = new URL('src/', root); // what is uploaded to htdocs
// A changed file gets a new URL, so a cached page never loads mismatched styles.
const ver = f => `${f}?v=${createHash('sha256').update(readFileSync(new URL(`assets/${f}`, root))).digest('hex').slice(0, 8)}`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ext = (href, text, label) => `<a href="${href}" rel="noopener noreferrer"${label ? ` aria-label="${esc(label)}"` : ''}>${esc(text)}</a>`;
const CSP = "default-src 'none'; style-src 'self'; script-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'";

const head = (lang, title, desc, up, extra = '') => `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" href="${up}icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${up}${ver('style.css')}">
${extra}</head>`;

const words = s => esc(s).split(' ').map(w => `<span class="wd">${w}</span>`).join(' ');
const timeline = items => `<ol class="timeline">${items.map(i => `<li><p class="when">${esc(i.when)}</p><div class="card"><h2>${esc(i.h)}</h2><p>${esc(i.p)}</p></div></li>`).join('')}</ol>`;

const NOTES = [['C', 'w'], ['C♯', 'b'], ['D', 'w'], ['D♯', 'b'], ['E', 'w'], ['F', 'w'], ['F♯', 'b'], ['G', 'w'], ['G♯', 'b'], ['A', 'w'], ['A♯', 'b'], ['B', 'w'], ['C', 'w', 'C²']];
const piano = h => `<canvas id="grid" aria-hidden="true"></canvas><div class="piano" role="group" aria-label="${esc(h.pianoLabel)}">${NOTES.map(([n, k, l], i) => `<button type="button" class="key ${k}" data-semi="${i}" aria-label="${l || n}"></button>`).join('')}</div><p class="hint">${esc(h.pianoHint)}</p>`;

const body = {
  index: c => `<h1>${words(c.home.h1)}</h1><p class="lead">${esc(c.home.intro)}</p><ul class="chips">${STACK.map(s => `<li>${s}</li>`).join('')}</ul>${piano(c.home)}<p><a class="more" href="portfolio.html">${esc(c.home.more)}</a></p>`,
  education: c => `<h1>${words(c.pages.education.title)}</h1>${timeline(c.education.items)}`,
  portfolio: c => { const p = c.portfolio; return `<h1>${words(c.pages.portfolio.title)}</h1>
<section data-section="projects"><h2>${esc(p.projectsH)}</h2><ul class="projects">${p.projects.map(x => `<li class="card"><p class="repo" aria-hidden="true">${new URL(LINKS[x.id].repo).pathname.slice(1)}</p><h3>${esc(x.h)}</h3><p>${esc(x.p)}</p><p class="links">${ext(LINKS[x.id].repo, p.repo, `${x.h}: ${p.repo}`)}${LINKS[x.id].demo ? ' ' + ext(LINKS[x.id].demo, p.demo, `${x.h}: ${p.demo}`) : ''}</p></li>`).join('')}</ul></section>
<section><h2>${esc(p.workH)}</h2><p>${esc(p.work)}</p></section>
<section data-section="subjects"><h2>${esc(p.subjectsH)}</h2><p>${esc(p.subjectsP)}</p><dl class="subjects">${p.subjects.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl></section>
<section><h2>${esc(p.nowH)}</h2><p>${esc(p.now)}</p></section>`; },
  about: c => `<h1>${words(c.pages.about.title)}</h1>${c.about.sections.map(s => `<section class="card"><h2>${esc(s.h)}</h2><p>${esc(s.p)}</p></section>`).join('')}`,
  plans: c => `<h1>${words(c.pages.plans.title)}</h1>${timeline(c.plans.items)}`,
  contact: c => { const k = c.contact; return `<h1>${words(c.pages.contact.title)}</h1><p class="lead">${esc(k.intro)}</p>
<ul class="contacts"><li class="card">${ext(LINKEDIN, k.linkedin)}</li><li class="card">${ext(GITHUB, k.github)}</li></ul>
<section><h2>${esc(k.formH)}</h2><p>${esc(k.formP)}</p><noscript><p>${esc(k.noscript)}</p></noscript>
<form id="helper" novalidate hidden data-greeting="${esc(k.greeting)}" data-err-name="${esc(k.errName)}" data-err-msg="${esc(k.errMsg)}" data-copied="${esc(k.copied)}" data-copy-fail="${esc(k.copyFail)}">
<label for="name">${esc(k.name)}</label><input id="name" autocomplete="name" maxlength="80" aria-describedby="name-err"><p class="err" id="name-err"></p>
<label for="msg">${esc(k.msg)}</label><textarea id="msg" rows="5" maxlength="600" aria-describedby="msg-err"></textarea><p class="err" id="msg-err"></p>
<button type="submit">${esc(k.button)}</button>
<div id="result" hidden><h3><label for="out">${esc(k.resultH)}</label></h3><textarea id="out" rows="5" readonly></textarea><button type="button" id="copy">${esc(k.copy)}</button></div><p id="status" role="status"></p></form></section>
<section id="privacy" data-section="privacy"><h2>${esc(k.privacyH)}</h2><p>${esc(k.privacy)}</p></section>`; },
};

export function build() {
  const C = Object.fromEntries(LANGS.map(l => [l, JSON.parse(readFileSync(new URL(`content/${l}.json`, root), 'utf8'))]));
  rmSync(dist, { recursive: true, force: true });
  for (const l of LANGS) {
    const c = C[l];
    mkdirSync(new URL(`${l}/`, dist), { recursive: true });
    for (const p of PAGES) {
      const m = c.pages[p], title = p === 'index' ? m.title : `${m.title} | ${c.name}`;
      const alt = LANGS.map(x => `<link rel="alternate" hreflang="${x}" href="../${x}/${p}.html">\n`).join('');
      writeFileSync(new URL(`${l}/${p}.html`, dist), `${head(l, title, m.desc, '../', alt + `<script src="../${ver('app.js')}" defer></script>\n`)}
<body>
<a class="skip" href="#main">${esc(c.skip)}</a>
<header><a class="brand" href="index.html">${esc(c.name)}</a>
<nav class="langs" aria-label="${esc(c.langLabel)}">${LANGS.map(x => `<a href="../${x}/${p}.html" data-testid="lang-${x}" lang="${x}" hreflang="${x}"${x === l ? ' aria-current="true"' : ''}>${esc(C[x].label)}</a>`).join('')}</nav>
<nav class="main" aria-label="${esc(c.navLabel)}">${PAGES.map(x => `<a href="${x}.html"${x === p ? ' aria-current="page"' : ''}>${esc(c.pages[x].nav)}</a>`).join('')}</nav></header>
<main id="main" tabindex="-1">${bar(`~/amina/${l}/${p}`)}<p class="cmd" aria-hidden="true"><span>${CMD[p]}</span></p><div class="page ${p}"${SECTION[p] ? ` data-section="${SECTION[p]}"` : ''}>${body[p](c)}</div></main>
<footer><p>${esc(c.privacyFooter)} <a href="contact.html#privacy">${esc(c.contact.privacyH)}</a></p></footer>
</body></html>
`);
    }
  }
  const choose = (cls, f) => `<div class="${cls}">${LANGS.map(l => f(l, C[l])).join('')}</div>`;
  writeFileSync(new URL('index.html', dist), `${head('en', LANGS.map(l => C[l].name).filter((n, i, a) => a.indexOf(n) === i).join(' / '), C.en.pages.index.desc, '')}
<body><main class="chooser">${bar('~/amina')}<p class="cmd" aria-hidden="true"><span>ls languages/</span></p><h1 lang="en">${esc(C.en.name)}</h1><nav aria-label="Тіл / Язык / Language">${LANGS.map(l => `<a href="${l}/index.html" data-testid="lang-${l}" lang="${l}" hreflang="${l}">${esc(C[l].label)}</a>`).join('')}</nav></main></body></html>
`);
  // Root-absolute URLs: the server shows this page at any depth.
  writeFileSync(new URL('404.html', dist), `${head('en', `404 | ${C.en.name}`, C.en.nf.h, '/')}
<body><main class="chooser">${bar('~/amina')}<p class="cmd" aria-hidden="true"><span>cd: no such file or directory</span></p><h1>404</h1>${choose('nf', (l, c) => `<section lang="${l}"><h2>${esc(c.nf.h)}</h2><p>${esc(c.nf.p)}</p><a href="/${l}/index.html">${esc(c.label)}: ${esc(c.nf.link)}</a></section>`)}</main></body></html>
`);
  for (const f of ['style.css', 'app.js', 'icon.svg', '.htaccess']) copyFileSync(new URL(`assets/${f}`, root), new URL(f, dist));
}
if (process.argv[1]?.endsWith('build.mjs')) { build(); console.log('src/ built'); }
