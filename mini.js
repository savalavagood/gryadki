// общее для маленьких игр: шапка, окно, звук, сохранение
const $ = id => document.getElementById(id);
const rnd = n => Math.random() * n | 0;
const load = (k, d) => { try { return { ...d, ...JSON.parse(localStorage.getItem(k)) } } catch (e) { return d } };
const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} };
let audio, paused = false;
function beep(f, len = .1, type = 'triangle') {
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)(); audio.resume();
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + len);
  } catch (e) {}
}
function ask(title, text, button, action) {
  paused = true; $('ot').textContent = title; $('op').textContent = text; $('ok').textContent = button; $('over').style.display = 'grid';
  $('ok').onclick = () => { $('over').style.display = 'none'; paused = false; action() };
}
addEventListener('menuopen', () => paused = true);
addEventListener('menuclose', () => { if ($('over').style.display !== 'grid') paused = false });
document.addEventListener('touchmove', e => { if (!e.target.closest('#drawer')) e.preventDefault() }, { passive: false });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
