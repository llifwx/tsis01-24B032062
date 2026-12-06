import test from 'node:test';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, LANGS, PAGES } from '../build.mjs';
build();
const dist = fileURLToPath(new URL('../src/', import.meta.url));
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
    for (const x of LANGS) assert.ok(h.includes(`href="../${x}/${p}.html" data-testid="lang-${x}" lang="${x}"`), `${l}/${p}->${x}`);
  }
});
test('T16 course check markers: language test ids on every page, all eight data-section blocks', () => {
  for (const f of [...all, 'index.html']) for (const l of LANGS) assert.equal(get(f).split(`data-testid="lang-${l}"`).length - 1, 1, `${f} lang-${l}`);
  for (const l of LANGS) {
    const found = PAGES.flatMap(p => [...get(`${l}/${p}.html`).matchAll(/data-section="([a-z]+)"/g)].map(m => m[1]));
    assert.deepEqual(found.sort(), ['activities', 'contact', 'education', 'intro', 'plans', 'privacy', 'projects', 'subjects'], l);
  }
});
test('T03 content has the same shape in all languages, no empty text', () => {
  for (const l of LANGS) { assert.deepEqual(shape(json(l)), shape(json('en')), l); assert.ok(!/""/.test(JSON.stringify(json(l)))); }
});
test('T04 education, about and plans content in every language (AC-03, AC-05, AC-06)', () => {
  for (const l of LANGS) {
    const c = json(l), has = (p, xs) => { for (const x of xs) assert.ok(get(`${l}/${p}.html`).includes(x), `${l}/${p}: ${x}`); };
    has('education', c.education.items.flatMap(i => [i.h, i.p])); has('education', ['157']);
    has('about', c.about.sections.flatMap(s => [s.h, s.p]));
    has('plans', c.plans.items.map(i => i.h));
  }
});
test('T05 portfolio has ten described subjects and four linked projects (AC-04)', () => {
  for (const l of LANGS) {
    const h = get(`${l}/portfolio.html`);
    assert.equal(h.match(/<dd>/g).length, 10); assert.equal(h.match(/<h3>/g).length, 4);
    for (const r of ['University-Management-System', 'roast-my-mr', 'smart-campus-code-vs-lowcode', 'svoyak']) assert.ok(h.includes(`href="https://github.com/llifwx/${r}"`), r);
    assert.ok(h.includes('href="https://smart-campus-room-av-buln.bolt.host"'));
  }
});
test('T06 every internal link and asset resolves', () => {
  for (const f of html) for (const [, u] of get(f).matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^https:/.test(u) || u.startsWith('#')) continue;
    const hash = u.split('#')[1], path = u.split(/[?#]/)[0];
    const t = path.startsWith('/') ? join(dist, path) : resolve(dirname(join(dist, f)), path);
    assert.ok(existsSync(t), `${f} -> ${u}`);
    if (hash) assert.ok(readFileSync(t, 'utf8').includes(`id="${hash}"`), u);
  }
});
test('T07 accessibility structure: one h1, main, skip link, unique title, description and ids (part of AC-11)', () => {
  const titles = new Set(), descs = new Set();
  for (const f of all) {
    const h = get(f);
    assert.equal(h.match(/<h1/g).length, 1); assert.equal(h.match(/<main/g).length, 1);
    assert.match(h, /<a class="skip" href="#main">/); assert.match(h, /<meta name="description" content=".+">/);
    descs.add(f.slice(0, 2) + h.match(/name="description" content="([^"]+)/)[1]); titles.add(h.match(/<title>(.+)<\/title>/)[1] + f.slice(0, 2));
    const ids = [...h.matchAll(/ id="([^"]+)"/g)].map(m => m[1]); assert.equal(new Set(ids).size, ids.length);
  }
  assert.equal(titles.size, 18); assert.equal(descs.size, 18);
});
test('T08 every form field has a label (NFR-03)', () => {
  for (const l of LANGS) { const h = get(`${l}/contact.html`); for (const id of ['name', 'msg', 'out']) assert.ok(h.includes(`<label for="${id}">`)); }
});
test('T09 contact links and privacy exist; no forbidden personal data (AC-07)', () => {
  for (const l of LANGS) { const h = get(`${l}/contact.html`); for (const x of ['https://github.com/llifwx"', 'linkedin.com/in/', 'id="privacy"']) assert.ok(h.includes(x)); }
  for (const f of [...html, 'app.js', 'style.css', 'icon.svg', '.htaccess']) assert.doesNotMatch(get(f), /\d{2}B\d{6}|[\w.]+@[\w-]+\.\w+|(?:\+7|\b8)[\s(-]*7\d\d|\b(?:19|20)\d\d-\d\d-\d\d|\b\d\d\.\d\d\.(?:19|20)\d\d|GPA|ГПА|mailto:|tel:/i, f);
});
test('T10 strict CSP; no inline code, third-party resources or storage (NFR-04, part of NFR-05)', () => {
  const csp = `content="default-src 'none'; style-src 'self'; script-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'"`;
  for (const f of html) {
    const h = get(f);
    assert.ok(h.includes(csp), f); assert.doesNotMatch(h, / on\w+="| style="|<style|<script(?![^>]* src=)/); assert.doesNotMatch(h, /(?:src|<link[^>]+href)="https?:/);
    for (const [a] of h.matchAll(/<a [^>]*href="https:[^>]*>/g)) assert.match(a, /noopener/);
  }
  assert.doesNotMatch(get('app.js'), /localStorage|sessionStorage|indexedDB|cookie|fetch\(|XMLHttpRequest|sendBeacon|innerHTML|eval\(/);
});
test('T11 404 page leads home in three languages from any depth (AC-12)', () => {
  for (const l of LANGS) assert.match(get('404.html'), new RegExp(`href="/${l}/index.html"`));
  assert.match(get('.htaccess'), /ErrorDocument 404 \/404.html/);
});
test('T12 page weight under 100 kB (NFR-06)', () => {
  for (const f of html) assert.ok([f, 'style.css', 'app.js'].reduce((s, x) => s + statSync(join(dist, x)).size, 0) < 100_000, f);
});
// Minimal fake DOM: runs the real app.js.
function run() {
  const el = id => ({ id, value: '', textContent: '', hidden: true, attrs: {}, on: {}, dataset: {}, focused: 0, classList: { add() {}, remove() {} },
    addEventListener(n, f) { this.on[n] = f; }, setAttribute(k, v) { this.attrs[k] = v; }, removeAttribute(k) { delete this.attrs[k]; }, focus() { this.focused++; }, select() {} });
  const els = Object.fromEntries(['helper', 'name', 'msg', 'out', 'status', 'result', 'copy', 'name-err', 'msg-err'].map(i => [i, el(i)]));
  els.helper.dataset = { greeting: 'Hi', errName: 'NAME', errMsg: 'MSG', copied: 'OK', copyFail: 'NO' };
  const key = el('key'); key.dataset = { semi: '9' };
  const freqs = [];
  class AC { currentTime = 0; resume() {} createGain() { return { gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }; }
    createOscillator() { const o = { frequency: {}, connect: g => g, start() { freqs.push(o.frequency.value); }, stop() {} }; return o; } }
  vm.runInNewContext(get('app.js'), { window: { AudioContext: AC }, document: { querySelectorAll: () => [key], getElementById: i => els[i] }, setTimeout() {}, navigator: {} });
  const submit = (n, m) => { els.name.value = n; els.msg.value = m; els.helper.on.submit({ preventDefault() {} }); };
  return { els, key, freqs, submit };
}
test('T13 piano is silent on load and plays the right note on a press (AC-13)', () => {
  for (const l of LANGS) assert.equal(get(`${l}/index.html`).match(/data-semi/g).length, 13);
  const a = run(); assert.equal(a.freqs.length, 0);
  a.key.on.click(); assert.equal(a.freqs.length, 1); assert.ok(Math.abs(a.freqs[0] - 440) < 0.1);
});
test('T14 message helper rejects bad input, boundaries included, and moves focus (AC-08)', () => {
  for (const [n, m, ok] of [['a', 'x'.repeat(10), 0], ['ab', 'x'.repeat(10), 1], ['a'.repeat(60), 'x'.repeat(500), 1], ['a'.repeat(61), 'x'.repeat(10), 0], ['ab', 'x'.repeat(9), 0], ['ab', 'x'.repeat(501), 0], ['   ', ' '.repeat(20), 0]]) {
    const a = run(); a.submit(n, m); assert.equal(!a.els.result.hidden, !!ok, `${n.length}/${m.length}`);
  }
  const a = run(); a.submit('', ''); assert.equal(a.els['name-err'].textContent, 'NAME'); assert.equal(a.els.name.focused, 1);
  const b = run(); b.submit('Ann', ''); assert.equal(b.els['msg-err'].textContent, 'MSG'); assert.equal(b.els.msg.focused, 1);
});
test('T15 valid message is prepared; editing hides the stale result (AC-09)', () => {
  const a = run(); a.submit(' Ann ', 'Hello there!!'); assert.equal(a.els.out.value, 'Hi Ann.\n\nHello there!!');
  a.els.helper.on.input({ target: a.els.msg }); assert.equal(a.els.result.hidden, true);
});
