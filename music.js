// Бесконечная музыка: мелодия сочиняется на ходу, без аудиофайлов
(() => {
  const KEY = 'gryadki_music';
  let on = true, ac, out, timer, next = 0, step = 0, note = 4;
  try { on = localStorage.getItem(KEY) !== '0' } catch (e) {}
  const scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
  const chords = [[0, 4, 7], [-3, 0, 4], [-7, -3, 0], [-5, -1, 2]];
  const hz = n => 261.63 * 2 ** (n / 12);
  function tone(n, t, len, vol, type) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = hz(n);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + .03);
    g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + len + .05);
  }
  function schedule() {
    while (next < ac.currentTime + .4) {
      const chord = chords[(step / 8 | 0) % chords.length];
      if (step % 8 === 0) chord.forEach(n => tone(n, next, 2.4, .12, 'sine'));
      if (step % 4 === 0) tone(chord[0] - 12, next, .9, .25, 'triangle');
      if (step % 2 === 0 || Math.random() < .3) {
        note = Math.max(0, Math.min(scale.length - 1, note + (Math.random() * 5 | 0) - 2));
        if (Math.random() < .85) tone(scale[note], next, .55, .16, 'triangle');
      }
      next += .3; step++;
    }
  }
  function play() {
    if (!on || document.hidden) return;
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        out = ac.createGain(); out.gain.value = .35; out.connect(ac.destination);
      }
      if (ac.state !== 'running') ac.resume().catch(() => {});
      if (!timer) { next = ac.currentTime + .1; timer = setInterval(schedule, 100) }
    } catch (e) {}
  }
  function pause() { clearInterval(timer); timer = null; if (ac) ac.suspend().catch(() => {}) }
  // браузер разрешает звук только после касания
  ['pointerup', 'touchend', 'keydown'].forEach(n => addEventListener(n, e => { if (!e.target.closest?.('#music')) play() }, true));
  document.addEventListener('visibilitychange', () => document.hidden ? pause() : play());
  const btn = document.getElementById('music');
  const label = () => { btn.textContent = on ? '🎵' : '🔕' };
  btn.onclick = () => {
    on = !on; label();
    try { localStorage.setItem(KEY, on ? '1' : '0') } catch (e) {}
    on ? play() : pause();
  };
  label();
})();
