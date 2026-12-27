// тёмная тема: по умолчанию как на телефоне, переключается в меню и на главной
(() => {
  const root = document.documentElement, media = matchMedia('(prefers-color-scheme: dark)');
  let choice; try { choice = localStorage.getItem('gryadki_theme') } catch (e) {}
  const apply = () => {
    window.DARK = choice ? choice === 'dark' : media.matches;
    root.dataset.theme = DARK ? 'dark' : 'light';
    const label = DARK ? '☀️ Светлая тема' : '🌙 Чёрная тема';
    document.querySelectorAll('.themebtn').forEach(b => b.textContent = label);
  };
  const style = document.createElement('style');
  style.textContent = 'html[data-theme=dark]{color-scheme:dark;--bg:#0d0d0f;--fg:#ece8df;--btn:#232327;--card:#1a1a1d;--head:#9fd17a;--well:#ffffff12;--sky:linear-gradient(#10172b,#141a17);--menu:#0d0d0ff2}';
  document.head.appendChild(style);
  window.toggleTheme = () => {
    choice = DARK ? 'light' : 'dark';
    try { localStorage.setItem('gryadki_theme', choice) } catch (e) {}
    apply();
  };
  media.addEventListener?.('change', apply);
  addEventListener('DOMContentLoaded', apply);
  apply();
})();
