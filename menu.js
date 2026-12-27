// общее меню игр, выезжает слева по кнопке #navbtn
(() => {
  const games = [['./', '', 'Все игры'], ['gryadki.html', 'gryadki', 'Грядки'], ['mahjong.html', 'mahjong', 'Овощной маджонг'], ['zahvat.html', 'zahvat', 'Захват огорода'], ['raskraska.html', 'raskraska', 'Раскраска'], ['pupyrka.html', 'pupyrka', 'Пупырка'], ['kompot.html', 'kompot', 'Компот'], ['sortirovka.html', 'sortirovka', 'Разложи урожай'], ['salat.html', 'salat', 'Салатный шеф'], ['storozh.html', 'storozh', 'Огородный сторож'], ['gusenica.html', 'gusenica', 'Гусеница'], ['rostok.html', 'rostok', 'Росток'], ['prygun.html', 'prygun', 'Прыгучий редис'], ['povtori.html', 'povtori', 'Повтори за огородом'], ['nora.html', 'nora', 'Крот-обжора'], ['spiral.html', 'spiral', 'Помидор на спирали'], ['goroh.html', 'goroh', 'Горох против ящиков'], ['pushka.html', 'pushka', 'Семенная пушка'], ['konveyer.html', 'konveyer', 'Урожайный конвейер']];
  const here = location.pathname.split('/').pop().replace('index.html', '');
  const style = document.createElement('style');
  style.textContent = '#navbtn{position:relative;z-index:900}#drawer img{border-radius:7px}#shade{position:fixed;inset:0;background:#0008;z-index:1000;display:none}.nav-open #shade{display:block}' +
    '#drawer{position:fixed;left:0;top:0;bottom:0;width:min(78vw,280px);background:var(--bg,#f3ead7);color:var(--fg,#3d2b1c);z-index:1001;transform:translateX(-105%);visibility:hidden;transition:transform .2s,visibility .2s;padding:calc(env(safe-area-inset-top) + 16px) 12px 12px;display:flex;flex-direction:column;gap:6px;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;text-align:left}' +
    '.themebtn{font:inherit;font-weight:800;border:0;border-radius:12px;padding:11px 12px;background:var(--btn,#e6d8bb);color:inherit;flex-shrink:0}.nav-open #drawer{transform:none;visibility:visible}#drawer a{display:flex;gap:10px;align-items:center;padding:11px 12px;flex-shrink:0;border-radius:12px;text-decoration:none;color:inherit;font-weight:800;background:var(--btn,#e6d8bb)}#drawer a.cur{background:#4c7a34;color:#fff}';
  document.head.appendChild(style);
  const shade = document.createElement('div'), drawer = document.createElement('nav');
  shade.id = 'shade'; drawer.id = 'drawer';
  drawer.innerHTML = '<h2>Во что играем?</h2><button class="themebtn" onclick="toggleTheme()">' + (window.DARK ? '☀️ Светлая тема' : '🌙 Чёрная тема') + '</button>' + games.map(([url, icon, name]) =>
    `<a href="${url}" class="${here === url.replace('./', '') ? 'cur' : ''}">${icon ? `<img src="icon-${icon}.svg" alt="" width="28" height="28">` : '🏠'}${name}</a>`).join('');
  document.body.append(shade, drawer);
  const toggle = open => {
    document.body.classList.toggle('nav-open', open);
    dispatchEvent(new Event(open ? 'menuopen' : 'menuclose'));
  };
  document.getElementById('navbtn').onclick = () => toggle(true);
  shade.onclick = () => toggle(false);
  addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false) });
})();
