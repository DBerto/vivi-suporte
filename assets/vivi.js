// Carregado no <head> sem defer: o tema guardado aplica-se antes da primeira pintura.
(() => {
  const root = document.documentElement;
  const KEY = 'vivi-tema';
  root.classList.add('js');
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch { /* armazenamento bloqueado: segue o sistema */ }
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;

  document.addEventListener('DOMContentLoaded', () => {
    const system = matchMedia('(prefers-color-scheme: dark)');
    const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : system.matches);
    const button = document.querySelector('.theme');
    const sync = () => {
      button.setAttribute('aria-label', isDark() ? 'Mudar para modo claro' : 'Mudar para modo escuro');
      const color = getComputedStyle(root).getPropertyValue('--bg').trim();
      document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => { meta.content = color; });
    };
    button.addEventListener('click', () => {
      root.dataset.theme = isDark() ? 'light' : 'dark';
      try { localStorage.setItem(KEY, root.dataset.theme); } catch { /* vale só nesta página */ }
      sync();
    });
    system.addEventListener('change', sync);
    sync();

    const toc = document.querySelector('.toc');
    if (toc && matchMedia('(min-width: 960px)').matches) toc.open = true;

    const list = document.querySelector('.tabs');
    if (!list) return;
    list.hidden = false;
    const tabs = [...list.children];
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
    const select = (index) => {
      tabs.forEach((tab, i) => {
        const on = i === index;
        tab.setAttribute('aria-selected', on);
        tab.tabIndex = on ? 0 : -1;
        panels[i].classList.toggle('is-on', on);
      });
    };
    panels.forEach((panel, i) => {
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tabs[i].id);
      panel.tabIndex = 0;
    });
    list.addEventListener('click', (event) => {
      const index = tabs.indexOf(event.target.closest('button'));
      if (index >= 0) select(index);
    });
    list.addEventListener('keydown', (event) => {
      const now = tabs.indexOf(document.activeElement);
      const next = { ArrowRight: now + 1, ArrowLeft: now - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const index = (next + tabs.length) % tabs.length;
      select(index);
      tabs[index].focus();
    });
  });
})();
