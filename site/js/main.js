(function () {
  var C = window.SITE_CONFIG, $ = function (s, r) { return (r || document).querySelector(s); },
      $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function track(event, data) { window.dataLayer.push(Object.assign({ event: event }, data)); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function toast(t) { var b = $('.toast'); b.textContent = t; b.classList.add('show'); clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove('show'); }, 3200); }

  /* WhatsApp + dataLayer */
  var phone = /^55\d{10,11}$/.test(C.whatsapp);
  $$('.js-whatsapp').forEach(function (a) {
    a.href = phone ? 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(C.mensagemWhatsapp) : C.instagramDirect;
    a.target = '_blank'; a.rel = 'noopener';
    a.addEventListener('click', function () {
      track(phone ? 'whatsapp_click' : 'instagram_click', { button_location: a.dataset.location, button_text: a.textContent.trim() || a.getAttribute('aria-label'), whatsapp_configured: phone });
    });
  });
  $$('.js-instagram').forEach(function (a) { a.addEventListener('click', function () { track('instagram_click', { button_location: a.dataset.location }); }); });

  /* Ampliar imagens */
  var dlg = $('.lightbox');
  function ampliar(img) { $('img', dlg).src = img.src; $('img', dlg).alt = img.alt; dlg.showModal(); }
  $$('.zoom').forEach(function (b) { b.addEventListener('click', function () { ampliar($('img', b)); }); });
  $('button', dlg).addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  /* Feedbacks */
  var box = $('#lista-feedbacks');
  if (!C.feedbacks.length) $('#alunos').hidden = true;
  C.feedbacks.forEach(function (f, i) {
    var b = el('button', 'fb'), img = el('img');
    img.src = f.imagem; img.alt = f.descricao; img.loading = 'lazy'; b.appendChild(img);
    b.addEventListener('click', function () { ampliar(img); track('feedback_open', { feedback_index: i + 1 }); });
    box.appendChild(b);
  });

  /* Atividades interativas */
  C.atividades.filter(function (a) { return a.ativo; }).forEach(function (a) {
    var l = el('a', 'act', a.titulo + ' →'); l.href = a.url; l.target = '_blank'; l.rel = 'noopener';
    l.addEventListener('click', function () { track('activity_click', { activity_title: a.titulo }); });
    $('#lista-atividades').appendChild(l);
  });

  /* Vídeos: o player só carrega depois do clique */
  var vids = $('#lista-videos');
  if (!C.videos.length) $('#videos').hidden = true;
  C.videos.forEach(function (v) {
    var card = el('div', 'video'), frame = el('div', 'frame'), btn = el('button', 'play', '▶ Assistir ao vídeo');
    btn.setAttribute('aria-label', 'Assistir: ' + v.titulo);
    btn.addEventListener('click', function () {
      var f = el('iframe');
      f.src = v.tipo === 'vimeo' ? 'https://player.vimeo.com/video/' + encodeURIComponent(v.id) + '?autoplay=1' : 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '?autoplay=1&rel=0';
      f.title = v.titulo; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true;
      frame.replaceChild(f, btn); track('video_open', { video_title: v.titulo });
    });
    frame.appendChild(btn); card.appendChild(frame); card.appendChild(el('p', '', v.titulo)); vids.appendChild(card);
  });

  /* Menu */
  var top = $('.top'), mb = $('.menu-btn');
  function menu(o) { top.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Fechar' : 'Menu'; }
  mb.addEventListener('click', function () { menu(!top.classList.contains('open')); });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });

  /* Cookies */
  var cb = $('.consent'), has = null; try { has = localStorage.getItem('consent'); } catch (e) {}
  if (!has) cb.hidden = false;
  $$('[data-consent]').forEach(function (b) { b.addEventListener('click', function () { window.setConsent(b.dataset.consent); cb.hidden = true; }); });
  $('#rever-cookies').addEventListener('click', function () { cb.hidden = false; });

  /* Revelar ao rolar */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
  }, { threshold: 0.12 }) : null;
  $$('.reveal,.hero').forEach(function (n) { io ? io.observe(n) : n.classList.add('in'); });

  /* Movimento: rolagem + mouse/toque */
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bar = $('.progress'), sticky = $('.sticky'), hero = $('.hero'), marq = $('[data-marquee]'),
      mx = 0, my = 0, cx = 0, cy = 0, run = false;
  function onScroll() {
    var y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (h ? y / h : 0) + ')';
    top.classList.toggle('solid', y > 20);
    sticky.classList.toggle('show', y > hero.offsetHeight * 0.85);
    if (!calm) frame();
  }
  function frame() { if (!run) { run = true; requestAnimationFrame(tick); } }
  function tick() {
    run = false; cx += (mx - cx) * 0.08; cy += (my - cy) * 0.08;
    var y = scrollY;
    $$('[data-depth]').forEach(function (n) { var d = +n.dataset.depth; n.style.translate = (cx * d) + 'px ' + (cy * d + Math.min(y, 300) * d * 0.0012) + 'px'; });
    $$('[data-par]').forEach(function (n) { var r = n.parentElement.getBoundingClientRect(); n.style.translate = '0 ' + Math.max(-40, Math.min(40, (r.top + r.height / 2 - innerHeight / 2) * +n.dataset.par)) + 'px'; });
    $$('[data-ghost]').forEach(function (n) { n.style.translate = (n.parentElement.getBoundingClientRect().top * 0.18 - 40) + 'px 0'; });
    marq.style.transform = 'translateX(' + (-(y * 0.35) % 600) + 'px)';
    if (Math.abs(mx - cx) > 0.002 || Math.abs(my - cy) > 0.002) frame();
  }
  addEventListener('scroll', onScroll, { passive: true });
  if (!calm) {
    addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; frame(); }, { passive: true });
    if (matchMedia('(hover: hover)').matches) {
      $$('[data-tilt]').forEach(function (n) {
        n.addEventListener('pointermove', function (e) { var r = n.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; n.style.transform = 'perspective(800px) rotateX(' + (-y * 5) + 'deg) rotateY(' + (x * 5) + 'deg)'; });
        n.addEventListener('pointerleave', function () { n.style.transform = ''; });
      });
      $$('.btn').forEach(function (n) {
        n.addEventListener('pointermove', function (e) { var r = n.getBoundingClientRect(); n.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * 0.06 + 'px,' + (e.clientY - r.top - r.height / 2) * 0.15 + 'px)'; });
        n.addEventListener('pointerleave', function () { n.style.transform = ''; });
      });
    }
  }
  onScroll();
})();
