// Apply the saved theme before the stylesheet paints.
(() => {
  let theme;
  try { theme = localStorage.getItem('anruihe-theme'); } catch (_) { /* Storage can be disabled. */ }
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.dataset.theme = theme;
})();
