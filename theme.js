(() => {
  const root = document.documentElement;
  let saved;
  try { saved = localStorage.getItem('emovere-theme'); } catch {}
  root.dataset.theme = saved === 'dark' ? 'dark' : 'light';
  function sync() {
    const dark = root.dataset.theme === 'dark';
    document.querySelectorAll('.theme-toggle').forEach(button => {
      const label = dark ? 'Ativar modo claro' : 'Ativar modo escuro';
      button.setAttribute('aria-label', label);
      button.title = label;
    });
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#172637' : '#FFFFFF');
  }
  document.addEventListener('DOMContentLoaded', () => {
    sync();
    document.querySelectorAll('.theme-toggle').forEach(button => button.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('emovere-theme', root.dataset.theme); } catch {}
      sync();
    }));
  });
  addEventListener('storage', event => {
    if (event.key === 'emovere-theme') { root.dataset.theme = event.newValue === 'dark' ? 'dark' : 'light'; sync(); }
  });
})();
