{
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  const list = document.getElementById('pub-list');
  if (list) {
    const q = document.getElementById('q');
    const theme = document.getElementById('theme');
    const chips = Array.from(document.querySelectorAll('.chips button'));
    const count = document.getElementById('count');
    const empty = document.getElementById('empty');
    const items = Array.from(list.querySelectorAll('.pub'));
    const years = Array.from(list.querySelectorAll('.year'));
    const themes = Array.from(theme.options).map(o => o.value);
    let type = 'all';

    const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    items.forEach(li => { li.dataset.text = norm(li.textContent); });

    const apply = () => {
      const words = norm(q.value).split(/\s+/).filter(Boolean);
      const th = theme.value;
      let n = 0;
      items.forEach(li => {
        const ok = (type === 'all' || li.dataset.type === type)
          && (th === 'all' || li.dataset.themes.split(' ').includes(th))
          && words.every(w => li.dataset.text.includes(w));
        li.hidden = !ok;
        if (ok) n++;
      });
      years.forEach(y => { y.hidden = !y.querySelector('.pub:not([hidden])'); });
      count.textContent = n === items.length
        ? `Showing all ${n} publications`
        : `Showing ${n} of ${items.length} publications`;
      empty.hidden = n !== 0;
    };

    chips.forEach(b => b.addEventListener('click', () => {
      type = b.dataset.type;
      chips.forEach(c => c.setAttribute('aria-pressed', c === b ? 'true' : 'false'));
      apply();
    }));
    q.addEventListener('input', apply);
    theme.addEventListener('change', () => {
      try {
        if (theme.value === 'all') history.replaceState(null, '', location.pathname + location.search);
        else history.replaceState(null, '', '#' + theme.value);
      } catch (e) {}
      apply();
    });
    document.getElementById('reset').addEventListener('click', () => {
      q.value = ''; theme.value = 'all'; type = 'all';
      chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.type === 'all' ? 'true' : 'false'));
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
      apply();
    });

    const fromHash = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (themes.includes(h)) theme.value = h;
      apply();
    };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }
}
