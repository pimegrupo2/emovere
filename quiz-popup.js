(() => {
  const dialog = document.createElement('dialog');
  dialog.className = 'quiz-popup';
  dialog.setAttribute('aria-label', 'Seu ponto de partida');
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'quiz-popup-close';
  close.setAttribute('aria-label', 'Fechar quiz');
  close.textContent = '×';
  close.onclick = () => dialog.close();
  dialog.append(close);
  document.body.append(dialog);
  dialog.addEventListener('close', () => dialog.querySelector('iframe')?.remove());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  document.querySelectorAll('a[href^="quiz.html"]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const frame = document.createElement('iframe');
      frame.title = 'Perguntas e resultado do quiz Emovere';
      frame.src = 'quiz.html?popup=1&v=resultado' + link.hash;
      dialog.append(frame);
      dialog.showModal();
    });
  });
})();
