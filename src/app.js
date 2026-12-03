'use strict';
// Piano: the audio context is created on the first key press, never on load.
let ctx, ripple = () => {};
function play(key) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx ||= new AC();
  ctx.resume();
  const t = ctx.currentTime, gain = ctx.createGain(), osc = ctx.createOscillator();
  osc.type = 'triangle';
  osc.frequency.value = 261.626 * 2 ** (Number(key.dataset.semi) / 12);
  gain.gain.setValueAtTime(0.25, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 1.2);
  ripple(Number(key.dataset.semi));
  key.classList.add('on');
  setTimeout(() => key.classList.remove('on'), 180);
}
for (const key of document.querySelectorAll('.key')) key.addEventListener('click', () => play(key));

// Note grid above the piano: one ripple on load and one per note, then drawing stops. No motion if reduced.
const motion = window.matchMedia && !matchMedia('(prefers-reduced-motion: reduce)').matches;
const grid = document.getElementById('grid');
if (grid) {
  const COLS = 39, ROWS = 7, LIFE = 1600, still = matchMedia('(prefers-reduced-motion: reduce)');
  const g = grid.getContext('2d');
  let waves = [], running = false, loaded = false;
  const draw = now => {
    const box = grid.getBoundingClientRect(), r = window.devicePixelRatio || 1, css = getComputedStyle(grid);
    grid.width = box.width * r;
    grid.height = box.height * r;
    g.scale(r, r);
    const cw = box.width / COLS, ch = box.height / ROWS, gap = Math.max(1, cw * 0.18);
    waves = waves.filter(w => now - w.t < LIFE);
    for (let x = 0; x < COLS; x++) for (let y = 0; y < ROWS; y++) {
      let v = 0;
      for (const w of waves) {
        const age = (now - w.t) / LIFE, d = Math.hypot(x - w.x, (ROWS - 1 - y) * 1.3) - age * 26;
        v = Math.max(v, (1 - age) * Math.exp(-d * d / 7));
      }
      g.fillStyle = css.getPropertyValue('--g' + Math.min(4, Math.ceil(v * 5 - 0.4)));
      g.fillRect(x * cw, y * ch, cw - gap, ch - gap);
    }
    running = waves.length > 0;
    if (running) requestAnimationFrame(draw);
  };
  ripple = semi => {
    if (still.matches) return;
    const note = document.createElement('span');
    note.className = 'note';
    note.textContent = semi % 2 ? '♪' : '♫';
    note.style.setProperty('--x', `${(semi + 0.5) / 13 * 100}%`);
    if (loaded) grid.nextElementSibling.append(note);
    setTimeout(() => note.remove(), 1200);
    waves.push({ x: (semi + 0.5) * 3, t: performance.now() });
    if (!running) { running = true; requestAnimationFrame(draw); }
  };
  addEventListener('resize', () => { if (!running) requestAnimationFrame(draw); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (!running) requestAnimationFrame(draw); });
  draw(performance.now());
  ripple(6);
  loaded = true;
}
// Cards light up under the pointer.
if (motion) for (const card of document.querySelectorAll('.card')) card.addEventListener('pointermove', e => {
  const b = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - b.left}px`);
  card.style.setProperty('--my', `${e.clientY - b.top}px`);
});

const form = document.getElementById('helper');
if (form) {
  const $ = id => document.getElementById(id);
  const name = $('name'), msg = $('msg'), out = $('out'), status = $('status'), result = $('result');
  form.hidden = false;
  const check = (el, min, max, text) => {
    const n = el.value.trim().length, bad = n < min || n > max;
    el.setAttribute('aria-invalid', String(bad));
    $(el.id + '-err').textContent = bad ? text : '';
    return !bad;
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    status.textContent = '';
    const okName = check(name, 2, 60, form.dataset.errName);
    const okMsg = check(msg, 10, 500, form.dataset.errMsg);
    result.hidden = !(okName && okMsg);
    if (!okName) return name.focus();
    if (!okMsg) return msg.focus();
    out.value = `${form.dataset.greeting} ${name.value.trim()}.\n\n${msg.value.trim()}`;
    out.focus();
  });
  form.addEventListener('input', e => {
    if (e.target === out) return;
    result.hidden = true;
    status.textContent = '';
    e.target.removeAttribute('aria-invalid');
    $(e.target.id + '-err').textContent = '';
  });
  $('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(out.value);
      status.textContent = form.dataset.copied;
    } catch {
      out.select();
      status.textContent = form.dataset.copyFail;
    }
  });
}
