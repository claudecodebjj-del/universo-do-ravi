/* Universo do Ravi — interações, animações e captação de leads */
(function () {
  var R = window.RAVI || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var params = new URLSearchParams(location.search);

  /* ---------- utm: guarda a origem para a venda ---------- */
  try {
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'src'].forEach(function (k) {
      if (params.get(k)) sessionStorage.setItem('ravi_' + k, params.get(k));
    });
  } catch (e) {}
  function utms() {
    var o = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'src'].forEach(function (k) {
      try { var v = sessionStorage.getItem('ravi_' + k); if (v) o[k] = v; } catch (e) {}
    });
    return o;
  }

  /* ---------- WhatsApp ---------- */
  function linkZap(msg) {
    var n = (R.whatsapp || '').replace(/\D/g, '');
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(msg || 'Oi Victor! Quero saber mais sobre o Universo do Ravi.');
  }
  window.RAVI_zap = linkZap;

  /* ---------- links configuráveis ---------- */
  $$('[data-link]').forEach(function (el) {
    var k = el.getAttribute('data-link'), v = R[k];
    if (k === 'emailSuporte' && v) { el.href = 'mailto:' + v; if (!el.textContent.trim()) el.textContent = v; return; }
    if (k === 'whatsapp') { el.href = linkZap(el.getAttribute('data-msg')); el.target = '_blank'; el.rel = 'noopener'; return; }
    if (!v || /SEU-/.test(v)) { if (k !== 'checkoutCurso' && k !== 'checkoutUpsell' && k !== 'checkoutDownsell') el.style.display = 'none'; return; }
    el.href = v;
  });

  /* ---------- nav sólida + CTA fixo ---------- */
  var nav = $('.nav'), cta = $('.cta-fixo'), hero = $('.hero');
  function onScroll() {
    var y = window.scrollY;
    if (nav) nav.classList.toggle('solida', y > 30);
    if (cta && hero) cta.classList.toggle('on', y > hero.offsetHeight * .8);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- revelação no scroll ---------- */
  if ('IntersectionObserver' in window && !reduz) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } });
    }, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
    $$('[data-rv],[data-visto]').forEach(function (el) { io.observe(el); });
  } else { $$('[data-rv],[data-visto]').forEach(function (el) { el.classList.add('visto'); }); }

  /* ---------- contadores ---------- */
  $$('[data-conta]').forEach(function (el) {
    var alvo = +el.getAttribute('data-conta'), suf = el.getAttribute('data-suf') || '';
    if (reduz || !('IntersectionObserver' in window)) { el.textContent = alvo + suf; return; }
    el.textContent = '0' + suf;
    var o = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; o.disconnect();
      var t0 = performance.now(), d = 1400;
      (function passo(t) { var p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(alvo * e) + suf; if (p < 1) requestAnimationFrame(passo); })(t0);
    }, { threshold: .6 });
    o.observe(el);
  });

  /* ---------- FAQ com altura animada ---------- */
  $$('.faq details').forEach(function (d) {
    var s = $('summary', d), r = $('.resp', d);
    if (!r) return;
    s.addEventListener('click', function (ev) {
      ev.preventDefault();
      if (d.open) { r.style.height = r.scrollHeight + 'px'; requestAnimationFrame(function () { r.style.height = '0px'; }); setTimeout(function () { d.open = false; }, 380); }
      else { d.open = true; r.style.height = '0px'; requestAnimationFrame(function () { r.style.height = r.scrollHeight + 'px'; }); setTimeout(function () { r.style.height = 'auto'; }, 420); }
    });
  });

  /* ---------- player com capa ---------- */
  $$('.player .capa').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = $('video', b.parentNode); b.remove(); v.controls = true; v.play().catch(function () {});
    });
  });

  /* ---------- lightbox ---------- */
  var lb = $('.lightbox');
  function abreLb(src) {
    if (!lb) return; var v = $('video', lb); v.src = src; lb.classList.add('aberto'); v.play().catch(function () {});
  }
  function fechaLb() { if (!lb) return; var v = $('video', lb); v.pause(); v.removeAttribute('src'); v.load(); lb.classList.remove('aberto'); }
  $$('[data-video]').forEach(function (b) { b.addEventListener('click', function () { abreLb(b.getAttribute('data-video')); }); });
  if (lb) { $('.fechar', lb).addEventListener('click', fechaLb); lb.addEventListener('click', function (e) { if (e.target === lb) fechaLb(); }); }

  /* ---------- resultados reais (vindos do config) ---------- */
  var prov = $('#provas');
  if (prov && R.resultados && R.resultados.length) {
    prov.innerHTML = R.resultados.map(function (r) { return '<figure class="prova" data-rv><img src="' + r.img + '" alt="" loading="lazy"><p>' + (r.texto || '') + '</p></figure>'; }).join('');
    $('#provas-bloco').hidden = false;
  }

  /* ---------- copiar prompts ---------- */
  $$('.prompt').forEach(function (bl) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Copiar';
    b.addEventListener('click', function () { navigator.clipboard.writeText(bl.innerText.replace(/^Copia(r|do)\s*/, '')).then(function () { b.textContent = 'Copiado'; setTimeout(function () { b.textContent = 'Copiar'; }, 1600); }); });
    bl.prepend(b);
  });

  /* =========================================================
     LEADS: clique em comprar → modal → salva → checkout
     ========================================================= */
  function salvarLead(dados) {
    dados.data = new Date().toISOString();
    dados.pagina = location.pathname.split('/').pop() || 'index.html';
    Object.assign(dados, utms());
    try { var l = JSON.parse(localStorage.getItem('ravi_leads') || '[]'); l.push(dados); localStorage.setItem('ravi_leads', JSON.stringify(l)); localStorage.setItem('ravi_lead', JSON.stringify(dados)); } catch (e) {}
    if (!R.endpointLeads) return Promise.resolve();
    // text/plain evita bloqueio de CORS no Google Apps Script
    return fetch(R.endpointLeads, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(dados) })
      .catch(function () {});
  }
  window.RAVI_salvarLead = salvarLead;

  function checkoutUrl(d) {
    var u = R.checkoutCurso || '#';
    var tel = (d.whatsapp || '').replace(/\D/g, '').replace(/^55/, '');
    var q = { name: d.nome, email: d.email };
    if (tel.length >= 10) { q.phoneac = tel.slice(0, 2); q.phonenumber = tel.slice(2); }
    var extra = utms(); if (extra.utm_source) q.src = extra.utm_source;
    var qs = Object.keys(q).filter(function (k) { return q[k]; }).map(function (k) { return k + '=' + encodeURIComponent(q[k]); }).join('&');
    return u + (u.indexOf('?') > -1 ? '&' : '?') + qs;
  }

  /* ---------- desbloqueio da aula 2 (capta nome + WhatsApp) ---------- */
  var db = $('#desbloqueio');
  if (db) {
    var fT = $('.db-trancado', db), fA = $('.db-aberto', db), fd = $('#form-desb');
    var abrirAula2 = function (tocar) { fT.hidden = true; fA.hidden = false; if (tocar) { var v = $('video', fA); v.play().catch(function () {}); } };
    try { if (localStorage.getItem('ravi_aula2')) abrirAula2(false); } catch (e) {}
    fd.whatsapp.addEventListener('input', function () {
      var v = this.value.replace(/\D/g, '').slice(0, 11);
      this.value = v.length > 6 ? '(' + v.slice(0, 2) + ') ' + v.slice(2, v.length - 4) + '-' + v.slice(-4) : v.length > 2 ? '(' + v.slice(0, 2) + ') ' + v.slice(2) : v;
    });
    fd.addEventListener('submit', function (e) {
      e.preventDefault();
      var er = $('.erro', fd), d = { nome: fd.nome.value.trim(), whatsapp: fd.whatsapp.value.replace(/\D/g, ''), etapa: 'aula_gratis', origem: 'desbloqueio_aula2' };
      if (d.nome.length < 2) { er.textContent = 'Digite seu nome.'; fd.nome.focus(); return; }
      if (d.whatsapp.length < 10) { er.textContent = 'Digite o WhatsApp com DDD.'; fd.whatsapp.focus(); return; }
      er.textContent = '';
      salvarLead(d);
      try { localStorage.setItem('ravi_aula2', '1'); } catch (x) {}
      abrirAula2(true);
    });
  }

  var modal = $('#modal-lead');
  if (modal) {
    var form = $('form', modal), erro = $('.erro', modal), etapa1 = $('.etapa1', modal), etapa2 = $('.etapa2', modal);
    var ultimoFoco = null;
    function abrir(origem) {
      ultimoFoco = document.activeElement;
      etapa1.hidden = false; etapa2.hidden = true; erro.textContent = '';
      modal.dataset.origem = origem || '';
      try { var l = JSON.parse(localStorage.getItem('ravi_lead') || 'null'); if (l) { form.nome.value = l.nome || ''; form.email.value = l.email || ''; form.whatsapp.value = l.whatsapp || ''; } } catch (e) {}
      modal.classList.add('aberto'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
      setTimeout(function () { (form.nome.value ? $('button[type=submit]', form) : form.nome).focus(); }, 250);
    }
    function fechar() { modal.classList.remove('aberto'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; if (ultimoFoco) ultimoFoco.focus(); }
    $$('[data-comprar]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); abrir(b.getAttribute('data-comprar')); }); });
    $$('[data-fechar]', modal).forEach(function (b) { b.addEventListener('click', fechar); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (modal.classList.contains('aberto')) fechar(); fechaLb(); } });
    // máscara simples de WhatsApp
    form.whatsapp.addEventListener('input', function () {
      var v = this.value.replace(/\D/g, '').slice(0, 11);
      this.value = v.length > 6 ? '(' + v.slice(0, 2) + ') ' + v.slice(2, v.length - 4) + '-' + v.slice(-4) : v.length > 2 ? '(' + v.slice(0, 2) + ') ' + v.slice(2) : v;
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = { nome: form.nome.value.trim(), email: form.email.value.trim(), whatsapp: form.whatsapp.value.replace(/\D/g, ''), etapa: 'clicou_comprar', origem: modal.dataset.origem };
      if (d.nome.length < 2) { erro.textContent = 'Digite seu nome.'; form.nome.focus(); return; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) { erro.textContent = 'Digite um e-mail válido. É nele que chega o acesso.'; form.email.focus(); return; }
      if (d.whatsapp.length < 10) { erro.textContent = 'Digite o WhatsApp com DDD.'; form.whatsapp.focus(); return; }
      erro.textContent = '';
      etapa1.hidden = true; etapa2.hidden = false;
      $('.nome-lead', modal).textContent = d.nome.split(' ')[0];
      var barra = $('.barra-c i', modal); barra.style.width = '0'; requestAnimationFrame(function () { barra.style.width = '100%'; });
      var url = checkoutUrl(d);
      var segue = function () { location.href = url; };
      Promise.race([salvarLead(d), new Promise(function (r) { setTimeout(r, 1500); })]).then(function () { setTimeout(segue, 400); });
    });
    var alt = $('.alt-zap', modal);
    if (alt) alt.addEventListener('click', function () {
      var d = { nome: form.nome.value.trim(), email: form.email.value.trim(), whatsapp: form.whatsapp.value.replace(/\D/g, ''), etapa: 'chamou_whatsapp' };
      if (d.nome || d.whatsapp) salvarLead(d);
      alt.href = linkZap('Oi Victor! ' + (d.nome ? 'Sou ' + d.nome.split(' ')[0] + '. ' : '') + 'Tenho uma dúvida antes de entrar no Universo do Ravi.');
    });
  }
})();
