'use strict';
// Piano: the audio context is created on the first key press, never on load.
let ctx;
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
  key.classList.add('on');
  setTimeout(() => key.classList.remove('on'), 180);
}
for (const key of document.querySelectorAll('.key')) key.addEventListener('click', () => play(key));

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
