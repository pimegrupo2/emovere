/* Emovere · Página inicial v2
   - Header que muda ao rolar + link ativo
   - Revelação de seções ao rolar
   - Pop-up da isca digital (botões + gatilho de 30 s) com formulário,
     validação, máscara de WhatsApp e download imediato do PDF        */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
    sget(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
    sset(k, v) { try { sessionStorage.setItem(k, v); } catch {} }
  };

  /* ---------- Header ---------- */
  const navLinks = $$('.site-nav a[href^="#"]');
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(a => { const t = $(a.getAttribute('href')); if (t) spy.observe(t); });
  }

  /* ---------- Revelação ao rolar ---------- */
  const revealEls = $$('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  }

  /* ---------- Pop-up da isca digital ---------- */
  const modal = $('#lead-modal');
  const panel = $('.lead-modal__panel', modal);
  const form = $('#lead-form');
  const stepForm = $('[data-step="form"]', modal);
  const stepOk = $('[data-step="success"]', modal);
  const PDF = 'guias/guia-5-passos-organizar-rotina.pdf';
  const PDF_NAME = 'Emovere-Guia-5-Passos-Organizar-Rotina.pdf';
  let lastFocus = null;
  let context = 'guia';

  const copy = {
    guia: {
      eyebrow: 'Guia gratuito · download imediato',
      title: 'Vai ter uma conversa difícil ou travou nos prazos?',
      desc: 'Baixe gratuitamente o <strong>Guia Prático de 5 Passos para Organizar sua Rotina</strong> e escolha por onde começar.',
      cta: 'Quero meu guia grátis'
    },
    ouro: {
      eyebrow: 'Plano Ouro · R$ 19,90/mês',
      title: 'Assine o plano Ouro.',
      desc: 'Deixe seus dados e enviamos o link de assinatura do <strong>Ouro</strong>. De presente, você já recebe o <strong>Guia Prático de 5 Passos para Organizar sua Rotina</strong>.',
      cta: 'Quero assinar e baixar o guia'
    },
    platinum: {
      eyebrow: 'Plano Platinum · R$ 39,90/mês',
      title: 'Assine o plano Platinum.',
      desc: 'Deixe seus dados e enviamos o link de assinatura do <strong>Platinum</strong>, com a Comunidade e as mentorias de RH. De presente, você já recebe o <strong>Guia Prático de 5 Passos para Organizar sua Rotina</strong>.',
      cta: 'Quero assinar e baixar o guia'
    }
  };

  function setContext(key) {
    context = copy[key] ? key : 'guia';
    const c = copy[context];
    $('#lead-eyebrow').textContent = c.eyebrow;
    $('#lead-title').textContent = c.title;
    $('#lead-desc').innerHTML = c.desc;
    $('.btn__label', form).textContent = c.cta;
  }

  function openModal(key = 'guia', auto = false) {
    if (!modal.hidden) return;
    lastFocus = document.activeElement;
    const already = store.get('emovere-lead');
    if (already) {               // quem já se cadastrou vai direto ao download
      showSuccess(JSON.parse(already).nome, false);
    } else {
      stepOk.hidden = true; stepForm.hidden = false;
      setContext(key);
    }
    modal.hidden = false;
    modal.classList.remove('is-closing');
    document.body.classList.add('modal-open');
    store.sset('emovere-popup-shown', '1');
    clearTimeout(autoTimer);
    requestAnimationFrame(() => {
      const first = stepForm.hidden ? $('#lead-read') : $('#lead-name');
      (auto ? panel : first).focus({ preventScroll: true });
    });
  }

  function closeModal() {
    if (modal.hidden) return;
    const done = () => {
      modal.hidden = true;
      modal.classList.remove('is-closing');
      document.body.classList.remove('modal-open');
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    };
    if (reduced) return done();
    modal.classList.add('is-closing');
    setTimeout(done, 240);
  }

  $$('[data-open-lead]').forEach(btn => btn.addEventListener('click', () => openModal(btn.dataset.openLead)));
  $$('[data-close-lead]', modal).forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); }
    if (e.key === 'Tab') {     // mantém o foco dentro do pop-up
      const f = $$('button,a[href],input,[tabindex]:not([tabindex="-1"])', panel).filter(el => !el.closest('[hidden]') && el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Gatilho automático: 30 s na página, uma vez por sessão, nunca para quem já baixou
  let autoTimer;
  if (!store.get('emovere-lead') && !store.sget('emovere-popup-shown')) {
    autoTimer = setTimeout(() => { if ($('#topic-reader').hidden) openModal('guia', true); }, 30000);
  }

  /* ---------- Máscara de WhatsApp: (11) 91234-5678 ---------- */
  const phone = $('#lead-phone');
  phone.addEventListener('input', () => {
    const d = phone.value.replace(/\D/g, '').slice(0, 11);
    let out = d;
    if (d.length > 0) out = '(' + d.slice(0, 2);
    if (d.length >= 3) out += ') ' + (d.length === 11 ? d.slice(2, 7) + (d.length > 7 ? '-' + d.slice(7) : '') : d.slice(2, 6) + (d.length > 6 ? '-' + d.slice(6) : ''));
    phone.value = out;
  });

  /* ---------- Validação ---------- */
  const rules = {
    name: { el: $('#lead-name'), err: $('#err-name'), test: v => v.trim().length >= 2, msg: 'Conta pra gente como podemos te chamar.' },
    email: { el: $('#lead-email'), err: $('#err-email'), test: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), msg: 'Confira o e-mail — parece que falta algo.' },
    phone: { el: phone, err: $('#err-phone'), test: v => { const d = v.replace(/\D/g, ''); return (d.length === 10 || d.length === 11) && +d.slice(0, 2) >= 11; }, msg: 'Informe o WhatsApp com DDD, ex.: (11) 91234-5678.' }
  };
  const consent = $('#lead-consent');
  const consentErr = $('#err-consent');

  function check(key) {
    const r = rules[key];
    const ok = r.test(r.el.value);
    const field = r.el.closest('.field');
    field.classList.toggle('is-invalid', !ok);
    field.classList.toggle('is-valid', ok);
    r.el.setAttribute('aria-invalid', String(!ok));
    r.el.setAttribute('aria-describedby', r.err.id);
    r.err.textContent = ok ? '' : r.msg;
    return ok;
  }
  Object.keys(rules).forEach(k => {
    rules[k].el.addEventListener('blur', () => { if (rules[k].el.value) check(k); });
    rules[k].el.addEventListener('input', () => { if (rules[k].el.closest('.field').classList.contains('is-invalid')) check(k); });
  });
  consent.addEventListener('change', () => { if (consent.checked) consentErr.textContent = ''; });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const results = Object.keys(rules).map(check);
    const consentOk = consent.checked;
    consentErr.textContent = consentOk ? '' : 'Marque a caixa para receber o guia.';
    const firstBad = Object.keys(rules).find((k, i) => !results[i]);
    if (firstBad) { rules[firstBad].el.focus(); return; }
    if (!consentOk) { consent.focus(); return; }

    const btn = $('#lead-submit');
    btn.classList.add('is-loading');
    const lead = {
      nome: rules.name.el.value.trim(),
      email: rules.email.el.value.trim(),
      whatsapp: phone.value.replace(/\D/g, ''),
      origem: context,
      data: new Date().toISOString()
    };
    /* Protótipo: o lead fica salvo no navegador.
       Para produção, troque este trecho por um fetch() para o seu CRM / RD Station / planilha. */
    const leads = JSON.parse(store.get('emovere-leads') || '[]');
    leads.push(lead);
    store.set('emovere-leads', JSON.stringify(leads));
    store.set('emovere-lead', JSON.stringify({ nome: lead.nome }));

    setTimeout(() => {
      btn.classList.remove('is-loading');
      showSuccess(lead.nome, true);
    }, 700);
  });

  function showSuccess(nome, fresh) {
    const first = (nome || 'você').split(' ')[0];
    $('#success-name').textContent = first;
    $('#success-text').textContent = fresh
      ? (context === 'guia'
          ? 'Seu guia está liberado. Leia agora aqui no site ou baixe o PDF.'
          : 'Recebemos seus dados: o link de assinatura chega por e-mail e WhatsApp. Seu guia de presente já está liberado.')
      : 'Seu guia continua disponível. Leia aqui no site ou baixe o PDF.';
    $('#success-title').firstChild.textContent = fresh ? 'Pronto, ' : 'Oi de novo, ';
    stepForm.hidden = true;
    stepOk.hidden = false;
    if (fresh) {
      $('#success-title').focus({ preventScroll: true });
      download();
      toast('Guia liberado.');
    }
  }

  function download() {
    if (window.emovereSave) window.emovereSave(PDF, PDF_NAME);
  }

  /* ---------- Leitor dos 5 roteiros ---------- */
  const E = window.EMOVERE;
  const roteiros = {};
  E.ordem.forEach(k => { const t = E.temas[k]; roteiros[k] = { label: t.label, title: t.guia, desc: t.desc, steps: t.passos, example: t.exemplo, closing: t.fechamento, conversa: !!t.conversa }; });
  const reader = $('#topic-reader');
  let readerReturn = null;
  function openReader(key, play) {
    const r = roteiros[key]; if (!r) return;
    const v = E.temas[key].video, fig = $('#tr-video'), vid = $('#tr-video-el');
    const vl = $('#tr-video-link');
    vl.hidden = !(v && v.link);
    if (v && v.link) { vl.href = v.link; $('#tr-video-link-t').textContent = v.titulo; }
    if (v && v.src) {
      if (vid.getAttribute('src') !== v.src) { vid.src = v.src; vid.poster = v.poster; }
      $('#tr-video-cap').textContent = 'Vídeo: ' + v.titulo + ' · ' + v.duracao + '. Tenha papel e caneta por perto.';
      fig.hidden = false;
      if (play) setTimeout(() => vid.play().catch(() => {}), 350);
    } else { fig.hidden = true; vid.removeAttribute('src'); vid.load(); }
    readerReturn = document.activeElement;
    $('#tr-eyebrow').textContent = 'Roteiro gratuito · ' + r.label;
    $('#tr-title').textContent = r.title;
    $('#tr-desc').textContent = r.desc;
    $('#tr-steps').replaceChildren(...r.steps.map(t => { const li = document.createElement('li'); li.textContent = t; return li; }));
    $('#tr-pdf').href = 'guias/' + key + '.pdf';
    const after = [];
    const para = (t, c) => { const el = document.createElement('p'); el.className = c; el.textContent = t; return el; };
    if (r.example) after.push(para(r.example, 'topic-reader__extra'));
    after.push(para(E.palavrasEmocao, 'topic-reader__extra'));
    if (r.closing) after.push(para(r.closing, 'topic-reader__closing'));
    if (r.conversa) after.push(para(E.avisoConversa, 'topic-reader__care'));
    after.push(para(E.cuidado, 'topic-reader__care'));
    $('#tr-after').replaceChildren(...after);
    reader.hidden = false;
    document.body.classList.add('modal-open');
    clearTimeout(autoTimer);
    requestAnimationFrame(() => $('.lead-modal__close', reader).focus({ preventScroll: true }));
  }
  function closeReader() {
    if (reader.hidden) return;
    $('#tr-video-el').pause();
    reader.hidden = true;
    document.body.classList.remove('modal-open');
    if (readerReturn) readerReturn.focus({ preventScroll: true });
  }
  /* Vídeo curto do tema: botão no card e player na janela do roteiro */
  E.ordem.forEach(k => {
    const v = E.temas[k].video; if (!v) return;
    const link = document.querySelector(`.topic-card [data-topic="${k}"]`); if (!link) return;
    const b = document.createElement(v.link ? 'a' : 'button');
    if (v.link) { b.href = v.link; b.target = '_blank'; b.rel = 'noopener'; } else b.type = 'button';
    b.className = 'topic-card__video';
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span></span>';
    b.querySelector('span').textContent = 'Assistir ao vídeo' + (v.duracao ? ' · ' + v.duracao : '');
    if (!v.link) b.addEventListener('click', () => openReader(k, true));
    link.parentElement.insertBefore(b, link);
  });
  $$('[data-topic]').forEach(b => b.addEventListener('click', () => openReader(b.dataset.topic)));
  $$('[data-close-reader]', reader).forEach(el => el.addEventListener('click', closeReader));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !reader.hidden) closeReader(); });

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-visible'), 4200);
  }
})();
