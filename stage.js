// холст фиксированного размера, который вписывается в экран, управление пальцем и игровой цикл
function stage(W, H, step, draw) {
  const c = $('c'), g = c.getContext('2d'), s = { c, g, W, H, down: false, x: W / 2, y: H / 2, dx: 0, dy: 0, key: 0 };
  const fit = () => {
    const r = $('area').getBoundingClientRect(), k = Math.min(r.width / W, r.height / H), d = Math.min(2, devicePixelRatio || 1);
    if (!(k > 0)) return;
    c.style.width = W * k + 'px'; c.style.height = H * k + 'px'; c.width = W * k * d; c.height = H * k * d; g.setTransform(k * d, 0, 0, k * d, 0, 0);
  };
  new ResizeObserver(fit).observe($('area')); fit();
  const at = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height] };
  c.addEventListener('pointerdown', e => { [s.x, s.y] = at(e); s.down = true; s.dx = s.dy = 0; s.tap?.(s.x, s.y); try { c.setPointerCapture(e.pointerId) } catch (e) {} });
  c.addEventListener('pointermove', e => { if (!s.down) return; const [x, y] = at(e); s.dx += x - s.x; s.dy += y - s.y; s.x = x; s.y = y });
  const up = () => s.down = false;
  c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
  addEventListener('keydown', e => { if (e.key === 'ArrowLeft') s.key = -1; if (e.key === 'ArrowRight') s.key = 1 });
  addEventListener('keyup', () => s.key = 0);
  let last = 0;
  requestAnimationFrame(function frame(t) {
    const dt = Math.min(.03, (t - last) / 1000 || 0); last = t;
    if (!paused) step(dt);
    s.dx = s.dy = 0;
    draw(g); requestAnimationFrame(frame);
  });
  return s;
}
function disc(g, x, y, r, color) { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill() }
function emoji(g, e, x, y, size) { g.font = size + 'px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText(e, x, y) }
