/* Emovere · download dos PDFs
   - Site hospedado como artifact: usa o recurso "downloads" do visualizador
     (o navegador pede confirmação antes de salvar).
   - Site aberto localmente ou num servidor comum: download normal do navegador.
   Qualquer <a download href="guias/....pdf"> da página passa por aqui. */
(() => {
  let ns; // namespace do recurso de downloads (null quando não existe)
  function hosted() {
    if (ns !== undefined) return Promise.resolve(ns);
    if (!(window.claude && typeof window.claude.use === 'function')) return Promise.resolve(ns = null);
    return window.claude.use('downloads').then(d => (ns = d || null)).catch(() => (ns = null));
  }

  function nativeSave(url, filename) {
    if (location.protocol === 'file:') { window.open(url, '_blank', 'noopener'); return; }
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.rel = 'noopener'; a.dataset.native = '1';
    document.body.append(a); a.click(); a.remove();
  }

  async function save(url, filename) {
    filename = filename || url.split('/').pop();
    const dl = await hosted();
    if (!dl) { nativeSave(url, filename); return 'native'; }
    try {
      const blob = await (await fetch(url)).blob();
      await dl.save({ filename, data: blob });
      return 'saved';
    } catch (err) {
      return (err && err.code) || 'error';
    }
  }

  window.emovereSave = save;

  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[download][href$=".pdf"]');
    if (!a || a.dataset.native) return;
    e.preventDefault();
    const name = a.getAttribute('download') || a.getAttribute('href').split('/').pop();
    save(a.getAttribute('href'), name);
  });

  hosted(); // prepara o recurso cedo, sem bloquear a página
})();
