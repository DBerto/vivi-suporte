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

    const cats = document.querySelector('.cats');
    if (!cats) return;

    const header = document.querySelector('.top');
    const strip = cats.querySelector('ul');
    const links = [...strip.querySelectorAll('a')];
    const sections = links.map(link => document.getElementById(link.hash.slice(1)));
    // Atualiza a folha local sem criar atributos style nem blocos de CSS inline.
    const sheet = document.querySelector('link[rel="stylesheet"]').sheet;
    const sizes = sheet.cssRules[sheet.insertRule(':root {}', sheet.cssRules.length)].style;
    let active;
    const showCategory = (resized = false) => {
      const limit = cats.getBoundingClientRect().bottom + 32;
      let index = 0;
      while (index + 1 < sections.length && sections[index + 1].getBoundingClientRect().top <= limit) index++;
      const link = links[index];
      if (link !== active) {
        active?.removeAttribute('aria-current');
        active = link;
        link.setAttribute('aria-current', 'location');
      } else if (!resized) return;
      const box = link.getBoundingClientRect();
      const viewport = strip.getBoundingClientRect();
      if (box.left < viewport.left || box.right > viewport.right) {
        strip.scrollLeft += box.left - viewport.left - Math.max(6, (strip.clientWidth - box.width) / 2);
      }
    };
    const measure = () => {
      const style = getComputedStyle(header);
      const inset = Math.max(parseFloat(style.top), parseFloat(style.marginTop));
      sizes.setProperty('--header-bottom', Math.ceil(inset + header.getBoundingClientRect().height) + 'px');
      sizes.setProperty('--cats-height', Math.ceil(cats.getBoundingClientRect().height) + 'px');
      showCategory(true);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    observer.observe(cats);
    window.addEventListener('scroll', () => showCategory(), { passive: true });
  });
})();
