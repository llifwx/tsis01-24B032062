import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, LANGS, PAGES } from '../build.mjs';
build();
const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const get = f => readFileSync(join(dist, f), 'utf8');
const all = LANGS.flatMap(l => PAGES.map(p => `${l}/${p}.html`));
const html = [...all, 'index.html', '404.html'];
const json = l => JSON.parse(readFileSync(new URL(`../content/${l}.json`, import.meta.url), 'utf8'));
const shape = v => Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;

test('T01 all pages exist and the chooser links to three homes (AC-01)', () => {
  for (const f of all) assert.ok(existsSync(join(dist, f)), f);
  for (const l of LANGS) assert.match(get('index.html'), new RegExp(`href="${l}/index.html"`));
});
test('T02 lang, UTF-8 and same-page language links (AC-02)', () => {
  for (const l of LANGS) for (const p of PAGES) {
    const h = get(`${l}/${p}.html`);
    assert.match(h, new RegExp(`<html lang="${l}">`)); assert.match(h, /<meta charset="utf-8">/);
    for (const x of LANGS) assert.ok(h.includes(`href="../${x}/${p}.html" lang="${x}"`), `${l}/${p}->${x}`);
  }
});
test('T03 content has the same shape in all languages, no empty text', () => {
  for (const l of LANGS) { assert.deepEqual(shape(json(l)), shape(json('en')), l); assert.ok(!/""/.test(JSON.stringify(json(l)))); }
});
test('T04 education, about and plans content (AC-03, AC-05, AC-06)', () => {
  assert.match(get('en/education.html'), /KBTU[\s\S]*Information Systems[\s\S]*157/);
  assert.match(get('ru/about.html'), /укулеле[\s\S]*Достижения[\s\S]*книжного клуба/);
  assert.match(get('kk/plans.html'), /2027[\s\S]*2028/);
});
test('T05 portfolio has ten described subjects and four linked projects (AC-04)', () => {
  for (const l of LANGS) { const h = get(`${l}/portfolio.html`); assert.equal(h.match(/<dd>/g).length, 10); assert.equal(h.match(/<h3>/g).length, 4); }
});
test('T06 every internal link and asset resolves', () => {
  for (const f of html) for (const [, u] of get(f).matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^https:/.test(u) || u.startsWith('#')) continue;
    const [path, hash] = u.split('#');
    const t = path.startsWith('/') ? join(dist, path) : resolve(dirname(join(dist, f)), path);
    assert.ok(existsSync(t), `${f} -> ${u}`);
    if (hash) assert.ok(readFileSync(t, 'utf8').includes(`id="${hash}"`), u);
  }
});
test('T07 accessibility structure: one h1, main, unique title and description, unique ids (AC-11)', () => {
  const titles = new Set();
  for (const f of all) {
    const h = get(f);
    assert.equal(h.match(/<h1/g).length, 1); assert.equal(h.match(/<main/g).length, 1);
    assert.match(h, /<a class="skip" href="#main">/); assert.match(h, /<meta name="description" content=".+">/);
    titles.add(h.match(/<title>(.+)<\/title>/)[1] + f.slice(0, 2));
    const ids = [...h.matchAll(/ id="([^"]+)"/g)].map(m => m[1]); assert.equal(new Set(ids).size, ids.length);
  }
  assert.equal(titles.size, 18);
});
test('T08 every form field has a label (AC-08)', () => {
  for (const l of LANGS) { const h = get(`${l}/contact.html`); for (const id of ['name', 'msg', 'out']) assert.ok(h.includes(`<label for="${id}">`)); }
});
test('T09 release has no forbidden personal data (AC-07)', () => {
  for (const f of [...html, 'app.js', 'style.css', '.htaccess']) assert.doesNotMatch(get(f), /24B0\d+|@(?:mail|gmail|kbtu)\.|\+7[\s(]?7|2006-|GPA|mailto:|tel:/i, f);
});
test('T10 no inline code, third-party resources or storage; CSP present (NFR-04, NFR-05)', () => {
  for (const f of html) {
    const h = get(f);
    assert.match(h, /Content-Security-Policy/); assert.doesNotMatch(h, / on\w+="| style="|<script>/); assert.doesNotMatch(h, /(?:src|<link[^>]+href)="https?:/);
    for (const [a] of h.matchAll(/<a [^>]*href="https:[^>]*>/g)) assert.match(a, /noopener/);
  }
  assert.doesNotMatch(get('app.js'), /localStorage|cookie|fetch\(|innerHTML|eval\(/);
});
test('T11 404 page leads home in three languages from any depth (AC-12)', () => {
  for (const l of LANGS) assert.match(get('404.html'), new RegExp(`href="/${l}/index.html"`));
  assert.match(get('.htaccess'), /ErrorDocument 404 \/404.html/);
});
test('T12 page weight under 100 kB (NFR-06)', () => {
  for (const f of all) assert.ok([f, 'style.css', 'app.js'].reduce((s, x) => s + statSync(join(dist, x)).size, 0) < 100_000, f);
});
test('T13 piano has 13 labelled keys and no audio on load (AC-13)', () => {
  for (const l of LANGS) assert.equal(get(`${l}/index.html`).match(/data-semi/g).length, 13);
  assert.match(get('app.js'), /ctx \|\|= new AC\(\)/);
});
