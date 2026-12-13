(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let manualTheme = false;
  try { manualTheme = ['light', 'dark'].includes(localStorage.getItem('anruihe-theme')); } catch (_) {}

  function syncTheme() {
    const dark = root.dataset.theme === 'dark';
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
  }
  toggle.hidden = false;
  syncTheme();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    manualTheme = true;
    try { localStorage.setItem('anruihe-theme', root.dataset.theme); } catch (_) {}
    syncTheme();
  });
  systemTheme.addEventListener('change', event => {
    if (!manualTheme) {
      root.dataset.theme = event.matches ? 'dark' : 'light';
      syncTheme();
    }
  });

  const nav = document.querySelector('.glass-nav');
  const links = [...nav.querySelectorAll('a')];
  const indicator = nav.querySelector('.glass-nav-indicator');
  const sections = links.filter(link => link.getAttribute('href').startsWith('#'))
    .map(link => ({ link, section: document.querySelector(link.getAttribute('href')) }))
    .filter(item => item.section)
    .sort((a, b) => a.section.offsetTop - b.section.offsetTop);
  const progress = document.querySelector('.reading-progress');
  const backToTop = document.querySelector('.back-to-top');

  function moveIndicator(link) {
    if (!link) return;
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
    indicator.classList.add('ready');
  }
  function updateReading() {
    const length = root.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${length > 0 ? Math.min(1, Math.max(0, window.scrollY / length)) : 0})`;
    backToTop.classList.toggle('visible', window.scrollY > 500);
    let current = sections[0];
    for (const item of sections) {
      if (item.section.getBoundingClientRect().top <= 150) current = item;
    }
    if (current) {
      links.forEach(link => {
        if (link === current.link) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      moveIndicator(current.link);
    }
  }
  let scheduled = false;
  window.addEventListener('scroll', () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { updateReading(); scheduled = false; });
  }, { passive: true });
  window.addEventListener('resize', updateReading);
  if ('ResizeObserver' in window) new ResizeObserver(updateReading).observe(document.querySelector('main'));
  document.fonts.ready.then(updateReading);
  updateReading();

  const filter = document.querySelector('.paper-filter');
  if (filter) {
    const buttons = [...filter.querySelectorAll('button')];
    const papers = [...document.querySelectorAll('.publication')];
    const status = document.querySelector('.filter-status');
    filter.hidden = false;
    buttons.forEach(button => button.addEventListener('click', () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      let visible = 0;
      papers.forEach(paper => {
        const matches = button.dataset.filter === 'all' || paper.dataset.topics.split(' ').includes(button.dataset.filter);
        paper.hidden = !matches;
        if (matches) visible++;
      });
      status.textContent = `Showing ${visible} ${visible === 1 ? 'publication' : 'publications'}.`;
      updateReading();
    }));
  }
})();
