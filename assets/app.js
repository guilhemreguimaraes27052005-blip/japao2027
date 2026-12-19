/* Japão 2027 — site (uma página só)
   Animações: GSAP + ScrollTrigger + SplitText, rolagem suave com Lenis, pétalas 3D com three.js. */
(function () {
  'use strict';

  /* ---------------- CONFIG ---------------- */
  const INSCRICAO = {
    whatsapp: '5511962063344', // número que recebe as inscrições (DDI + DDD, só dígitos)
    endpoint: ''               // opcional: Google Apps Script que também salva numa planilha (backend/COMO-CONFIGURAR.md)
  };
  const PRECO = { lote1: 28000, lote2: 33000, prazo: new Date('2026-12-22T23:59:59-03:00') };
  // preletores e Instagram ficam em roteiro.js (window.PRELETORES)
  const NAMES = (window.PRELETORES || []).map((p) => p[0]);

  /* ---------------- HELPERS ---------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const pad2 = (n) => String(n).padStart(2, '0');
  const brl = (v) => 'R$ ' + v.toLocaleString('pt-BR');
  const R = window.ROTEIRO || [], P = window.PLACES || {}, N = R.length;
  // divide a inicialização em tarefas curtas: o navegador pinta e responde entre uma e outra
  const steps = (...fns) => new Promise((done) => { const next = () => { const f = fns.shift(); if (!f) return done(); f(); setTimeout(next, 0); }; setTimeout(next, 0); });
  const { gsap, ScrollTrigger, SplitText, Lenis } = window;
  const G = !!(gsap && ScrollTrigger);
  if (G) gsap.registerPlugin(ScrollTrigger, ...(SplitText ? [SplitText] : []));

  /* ================= CONTEÚDO DINÂMICO ================= */
  // marquees
  const cities = ['Doha', 'Tóquio', 'Yokohama', 'Nagoya', 'Minokamo', 'Kyoto', 'Osaka', 'Monte Fuji', '19/04 a 01/05 · 2027'];
  const fill = (el, arr) => { const s = arr.map((t) => `<span>${t}</span>`).join(''); el.innerHTML = s + s; };
  fill($('#mq1'), NAMES); fill($('#mq2'), cities);

  // preletores: o HTML já vem pronto no index.html (pré-renderizado por scripts/prerender.mjs,
  // para buscadores e IAs lerem sem JavaScript). Só monta aqui se estiver vazio.
  const crewList = $('#crewList');
  if (!crewList.children.length) crewList.innerHTML = window.crewHTML ? window.crewHTML() : '';
  // um retrato por preletor (fotos dos perfis), na mesma ordem da lista
  const srcs = Array.from({ length: 24 }, (_, i) => `assets/p/${pad2(i + 1)}.jpg`);
  const pics = srcs.map((src) => `<div class="pic"><img src="${src}" alt="" loading="lazy" decoding="async"></div>`).join('');
  $('#strip').innerHTML = pics + pics;

  // cards do roteiro
  const days = $('#days');
  if (!days.children.length) days.innerHTML = window.daysHTML ? window.daysHTML() : '';

  /* ================= ROLAGEM SUAVE + NAV ================= */
  let lenis = null;
  // enquanto a entrada do topo roda, a rolagem fica travada; esta função termina a entrada na hora
  let introLock = null;
  if (G && Lenis && !reduce) {
    lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  function scrollToEl(el, offset = 0) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset, duration: 1.5 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  // âncoras
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (a.dataset.day) setDay(+a.dataset.day, true);
    const el = id === '#top' ? document.body : $(id);
    if (!el) return;
    e.preventDefault();
    closeMenu();
    introLock && introLock();
    scrollToEl(el === document.body ? 0 : el);
  });

  const nav = $('#nav');
  let lastY = 0;
  function onScrollNav() {
    const y = scrollY;
    const hide = y > 300 && y > lastY && !menu.classList.contains('is-open');
    nav.classList.toggle('is-scrolled', y > 40);
    nav.classList.toggle('is-hidden', hide);
    document.body.classList.toggle('nav-shown', !hide);
    lastY = y;
  }
  addEventListener('scroll', onScrollNav, { passive: true });

  /* ================= SETA DE ROLAGEM (para quem não percebe que a página continua) =================
     Fica fixa no canto, mostra para onde ir e, ao tocar, desce a página um pouco.
     No roteiro do computador, a rolagem faz os dias passarem para o lado: a seta e o texto mudam. */
  const help = $('#scrollHelp'), helpTxt = $('#scrollHelpTxt');
  let helpMode = '', typing = false;
  function updateHelp() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const st = window.__tourST;
    const inTour = !!(st && st.isActive && st.progress < 0.97);
    const end = scrollY > max - innerHeight * 0.5;               // perto do fim: some
    const busy = typing || document.documentElement.classList.contains('lenis-stopped') || !!$('#loader');
    help.classList.toggle('is-off', end || busy);
    help.classList.toggle('is-compact', scrollY > innerHeight * 0.5); // no celular, depois do topo, só o círculo com a seta
    const mode = inTour ? 'tour' : 'down';
    if (mode !== helpMode) {
      helpMode = mode;
      help.classList.toggle('is-side', inTour);
      helpTxt.textContent = inTour ? 'Continue rolando: os dias passam para o lado' : 'Role para baixo';
    }
  }
  addEventListener('scroll', updateHelp, { passive: true });
  addEventListener('resize', updateHelp);
  setInterval(updateHelp, 700); // cobre o fim da abertura e a trava do menu
  help.addEventListener('click', () => {
    const to = scrollY + innerHeight * 0.8;
    if (lenis) lenis.scrollTo(to, { duration: 1.2 }); else scrollTo({ top: to, behavior: reduce ? 'auto' : 'smooth' });
  });
  // com o teclado do celular aberto, a seta não atrapalha o formulário
  document.addEventListener('focusin', (e) => { if (e.target.matches('input,select,textarea')) { typing = true; updateHelp(); } });
  document.addEventListener('focusout', () => { typing = false; updateHelp(); });

  const burger = $('#burger'), menu = $('#menu');
  function closeMenu() {
    if (!menu.classList.contains('is-open')) return;
    menu.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-hidden', 'true');
    lenis && !introLock && lenis.start();
  }
  burger.addEventListener('click', () => {
    const open = !menu.classList.contains('is-open');
    if (!open) return closeMenu();
    menu.classList.add('is-open'); burger.setAttribute('aria-expanded', 'true'); menu.setAttribute('aria-hidden', 'false');
    lenis && lenis.stop();
    if (G) gsap.fromTo($$('li', menu), { yPercent: 80, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.06, duration: 0.9, ease: 'expo.out', delay: 0.2, overwrite: true });
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  /* ================= CRONOGRAMA ================= */
  const tabs = $('#tabs'), ink = $('#ink'), panel = $('#panel'), tl = $('#tl'), gal = $('#gallery'), dotsEl = $('#dots');
  R.forEach((d, i) => tabs.insertAdjacentHTML('beforeend',
    `<button class="tab" role="tab" id="tab-${i}" aria-controls="panel" aria-selected="false" tabindex="-1"><span class="mono">${pad2(i + 1)} · ${d.date}</span><b>${d.stop}</b></button>`));
  const tabEls = $$('.tab', tabs);
  tabEls.forEach((t, i) => t.addEventListener('click', () => setDay(i)));
  tabs.addEventListener('keydown', (e) => {
    const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (k) { e.preventDefault(); setDay((cur + k + N) % N, false, true); }
  });

  // mapa esquemático
  const proj = ([lon, lat]) => [22 + (lon - 135.3) / (140.55 - 135.3) * 376, 20 + (35.92 - lat) / (35.92 - 34.62) * 170];
  const LBL = { haneda: [9, 4, 'start'], narita: [0, -10, 'middle'], tokyo: [-8, -8, 'end'], yokohama: [8, 12, 'start'], fuji: [0, -12, 'middle'], minokamo: [9, -4, 'start'], inuyama: [-9, -4, 'end'], nagoya: [-9, 12, 'end'], kyoto: [9, 4, 'start'], osaka: [9, 10, 'start'] };
  const allPts = []; R.forEach((d) => d.route.forEach((k) => { if (allPts[allPts.length - 1] !== k) allPts.push(k); }));
  const svg = $('#map');
  svg.innerHTML = `<polyline class="all" points="${allPts.map((k) => proj(P[k].c).join(',')).join(' ')}"/><polyline class="seg" id="seg"/>` +
    Object.entries(P).map(([k, p]) => { const [x, y] = proj(p.c), [dx, dy, a] = LBL[k]; return `<g class="pt" data-k="${k}"><circle class="pulse" cx="${x}" cy="${y}" r="4.5"/><circle cx="${x}" cy="${y}" r="4.5"/><text x="${x + dx}" y="${y + dy}" text-anchor="${a}">${p.n}</text></g>`; }).join('');
  const seg = $('#seg');

  // galeria
  let imgs = [], gi = 0, slideTween = null;
  function showImg(i, first) {
    gi = i; const d = R[cur].imgs[i];
    imgs.forEach((im, k) => {
      if (k === i) {
        im.classList.add('on');
        if (G && !reduce) gsap.fromTo(im, { clipPath: first ? 'inset(0 0 100% 0)' : 'inset(0 0 0 100%)', scale: 1.18 }, { clipPath: 'inset(0 0 0% 0%)', scale: 1, duration: 1.1, ease: 'expo.out', zIndex: 1 });
      } else { im.classList.remove('on'); }
    });
    $('#cap').textContent = d.cap; $('#ilu').hidden = !d.ilu;
    const dots = $$('button', dotsEl);
    dots.forEach((b, k) => { const bar = b.firstChild; if (G) gsap.set(bar, { scaleX: k < i ? 1 : 0 }); });
    slideTween && slideTween.kill();
    if (R[cur].imgs.length > 1 && !reduce && G) {
      slideTween = gsap.to(dots[i].firstChild, { scaleX: 1, duration: 4.5, ease: 'none', onComplete: () => showImg((gi + 1) % R[cur].imgs.length) });
    }
  }
  function buildGallery(d) {
    imgs.forEach((im) => im.remove());
    imgs = d.imgs.map((m) => { const im = new Image(); im.decoding = 'async'; im.sizes = '(max-width:960px) 100vw, 52vw'; im.srcset = `assets/img/${m.src}-m.webp 800w, assets/img/${m.src}-l.webp 1600w`; im.src = `assets/img/${m.src}-l.webp`; im.alt = m.cap; gal.insertBefore(im, dotsEl); return im; });
    dotsEl.innerHTML = d.imgs.length > 1 ? d.imgs.map((m, k) => `<button type="button" aria-label="Foto ${k + 1}: ${m.cap}"><i></i></button>`).join('') : '';
    $$('button', dotsEl).forEach((b, k) => b.addEventListener('click', () => showImg(k)));
    showImg(0, true);
  }

  let cur = -1, tlm = null;
  function render(i) {
    const d = R[i];
    $('#dn').textContent = pad2(i + 1);
    $('#dd').textContent = `${d.wd} · ${d.date}`;
    $('#dt').textContent = d.city; $('#ds').textContent = d.sub;
    tl.innerHTML = d.items.map(([t, x]) => `<li><span class="t">${t}</span><span class="x">${x}</span></li>`).join('');
    $('#hl').textContent = d.hl; $('#note').textContent = d.note; $('#note').hidden = !d.note;
    buildGallery(d);
    // rota
    const pts = d.route.map((k) => proj(P[k].c));
    seg.setAttribute('points', pts.map((p) => p.join(',')).join(' '));
    let len = 0; for (let k = 1; k < pts.length; k++) len += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
    len = len || 1; seg.style.strokeDasharray = len;
    if (G && !reduce) gsap.fromTo(seg, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.4, ease: 'power3.inOut', delay: 0.2 });
    else seg.style.strokeDashoffset = 0;
    $$('.pt', svg).forEach((g) => g.classList.toggle('on', d.route.includes(g.dataset.k)));
    $('#maplbl').textContent = [...new Set(d.route)].map((k) => P[k].n).join(' → ');
    // pager
    $('#prev').disabled = i === 0; $('#next').disabled = i === N - 1;
    $('#prev b').textContent = i > 0 ? R[i - 1].city : '—';
    $('#next b').textContent = i < N - 1 ? R[i + 1].city : '—';
    // entrada
    if (G && !reduce) {
      // termina a animação anterior antes de começar outra (evita blocos presos meio apagados)
      if (tlm) tlm.progress(1).kill();
      tlm = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tlm.from('#dn', { yPercent: 100, duration: 0.9 })
        .from(['#dt', '#ds'], { y: 30, opacity: 0, duration: 0.9, stagger: 0.06 }, 0.05)
        .from('.tl-line', { scaleY: 0, duration: 1.2, ease: 'power3.inOut' }, 0.1)
        .from($$('li', tl), { x: -18, opacity: 0, duration: 0.7, stagger: 0.06 }, 0.15)
        .from('.hl', { y: 24, opacity: 0, duration: 0.8 }, 0.3);
    }
  }
  function setDay(i, silent, focusTab) {
    if (i === cur) return;
    const first = cur < 0; cur = i;
    tabEls.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
    panel.setAttribute('aria-labelledby', 'tab-' + i);
    const t = tabEls[i];
    if (G) {
      gsap.to(ink, { x: t.offsetLeft, width: t.offsetWidth, duration: first ? 0 : 0.6, ease: 'expo.out' });
      gsap.to('#prog', { scaleX: (i + 1) / N, duration: first ? 0 : 0.7, ease: 'expo.out' });
    } else { ink.style.transform = `translateX(${t.offsetLeft}px)`; ink.style.width = t.offsetWidth + 'px'; $('#prog').style.transform = `scaleX(${(i + 1) / N})`; }
    tabs.scrollTo({ left: t.offsetLeft - (tabs.clientWidth - t.offsetWidth) / 2, behavior: first || reduce ? 'auto' : 'smooth' });
    if (focusTab) t.focus({ preventScroll: true });
    if (first || !G || reduce) { render(i); return; }
    // cliques rápidos: cancela a troca anterior e desenha só o dia escolhido por último
    gsap.killTweensOf(panel);
    gsap.to(panel, { opacity: 0, y: 16, duration: 0.22, ease: 'power2.in', onComplete: () => { render(cur); gsap.to(panel, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }); } });
    if (!silent && panel.getBoundingClientRect().top < 0) scrollToEl(panel, -140);
  }
  const placeInk = () => { if (cur < 0) return; const t = tabEls[cur]; if (G) gsap.set(ink, { x: t.offsetLeft, width: t.offsetWidth }); };
  addEventListener('resize', placeInk);
  document.fonts && document.fonts.ready.then(placeInk);
  $('#prev').addEventListener('click', () => setDay(Math.max(0, cur - 1)));
  $('#next').addEventListener('click', () => setDay(Math.min(N - 1, cur + 1)));
  let tx = 0, ty = 0;
  panel.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  panel.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) setDay(Math.min(N - 1, Math.max(0, cur + (dx < 0 ? 1 : -1))));
  }, { passive: true });
  const hashDay = location.hash.match(/dia-(\d)/);
  setTimeout(() => setDay(hashDay ? Math.min(N, Math.max(1, +hashDay[1])) - 1 : 0), 0);

  /* ================= INSCRIÇÃO ================= */
  (function () {
    const preco = () => (new Date() <= PRECO.prazo ? PRECO.lote1 : PRECO.lote2);
    let qtd = 1; const out = $('#qtd'), tot = $('#total');
    function updateTotal() { out.textContent = qtd; tot.textContent = brl(qtd * preco()); tot.classList.remove('bump'); void tot.offsetWidth; tot.classList.add('bump'); }
    $$('[data-step]').forEach((b) => b.addEventListener('click', () => { qtd = Math.min(30, Math.max(1, qtd + +b.dataset.step)); updateTotal(); }));
    updateTotal();

    const cd = $('#countdown');
    function tick() {
      const ms = PRECO.prazo - new Date();
      if (ms <= 0) {
        $('#lote').textContent = 'Valor atual'; $('#price').textContent = brl(PRECO.lote2);
        const hm = $('#heroLote'); if (hm) { hm.previousElementSibling.textContent = 'Valor'; hm.textContent = brl(PRECO.lote2) + ' por pessoa'; }
        cd.hidden = true; $('#nextprice').hidden = true; updateTotal(); return false;
      }
      const s = Math.floor(ms / 1000), u = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
      for (const k in u) { const el = cd.querySelector(`[data-u="${k}"]`), v = pad2(u[k]); if (el.textContent !== v) { el.textContent = v; el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip'); } }
      return true;
    }
    if (tick()) { const t = setInterval(() => { if (!tick()) clearInterval(t); }, 1000); }

    const UF = ['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'];
    $('#f-uf').insertAdjacentHTML('beforeend', UF.map((u) => `<option>${u}</option>`).join(''));

    const tel = $('#f-tel');
    tel.addEventListener('input', () => {
      const d = tel.value.replace(/\D/g, '').slice(0, 11); let o = d;
      if (d.length > 2) o = `(${d.slice(0, 2)}) ${d.slice(2)}`;
      if (d.length > 6) o = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
      tel.value = o;
    });

    const form = $('#form');
    const rules = {
      nome: (v) => v.trim().split(/\s+/).length >= 2 || 'Informe nome e sobrenome.',
      telefone: (v) => v.replace(/\D/g, '').length >= 10 || 'Informe o telefone com DDD.',
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'E-mail inválido.',
      cidade: (v) => v.trim().length > 1 || 'Informe a cidade.',
      estado: (v) => !!v || 'Selecione o estado.',
      aceite: (v, el) => el.checked || 'Para continuar, aceite a Política de Privacidade.'
    };
    function check(el) {
      const r = rules[el.name]; if (!r) return true;
      const ok = r(el.value, el), msg = ok === true ? '' : ok;
      el.setAttribute('aria-invalid', !!msg); el.closest('.field').querySelector('small').textContent = msg;
      return !msg;
    }
    $$('input,select', form).forEach((el) => {
      el.addEventListener('blur', () => el.type !== 'checkbox' && el.value && check(el));
      el.addEventListener('input', () => el.getAttribute('aria-invalid') === 'true' && check(el));
      el.addEventListener('change', () => el.getAttribute('aria-invalid') === 'true' && check(el));
    });
    if (!INSCRICAO.whatsapp) $('#cfgwarn').hidden = false;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const els = $$('input,select', form);
      const bad = els.filter((el) => el.name !== 'empresa' && !check(el));
      if (bad.length) { bad[0].focus(); form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); return; }
      // campo-isca: robôs preenchem, pessoas não veem. Finge sucesso e não gera nada.
      if ($('#f-empresa').value.trim()) { form.hidden = true; $('#done').hidden = false; return; }
      const data = Object.fromEntries(els.filter((el) => el.type !== 'checkbox' && el.name !== 'empresa').map((el) => [el.name, el.value.trim()]));
      Object.assign(data, { pessoas: qtd, valor_por_pessoa: preco(), total: qtd * preco(), enviado_em: new Date().toISOString() });
      const btn = form.querySelector('.submit'); btn.disabled = true;
      try {
        if (INSCRICAO.endpoint) {
          try { await fetch(INSCRICAO.endpoint, { method: 'POST', body: JSON.stringify(data) }); } catch (err) { console.warn('Planilha indisponível', err); }
        }
        const t = `*Inscrição · Japão 2027*\nNome: ${data.nome}\nTelefone: ${data.telefone}\nE-mail: ${data.email}\nCidade: ${data.cidade} / ${data.estado}\nPessoas: ${data.pessoas}\nValor por pessoa: ${brl(data.valor_por_pessoa)}\nTotal estimado: ${brl(data.total)}`;
        const url = `https://wa.me/${INSCRICAO.whatsapp}?text=${encodeURIComponent(t)}`;
        const first = data.nome.split(' ')[0].replace(/[<>&"]/g, '');
        $('#done-msg').textContent = `Obrigado, ${first}. Sua ficha está pronta. Toque no botão abaixo para enviá-la pelo WhatsApp e garantir a vaga.`;
        const wa = $('#waLink'); wa.href = url;
        form.hidden = true; const d = $('#done'); d.hidden = false; d.focus();
        if (G) gsap.from(d, { y: 30, opacity: 0, duration: 0.8, ease: 'expo.out' });
      } catch (err) {
        $('#cfgwarn').textContent = 'Não foi possível preparar a inscrição agora. Tente novamente em instantes.'; $('#cfgwarn').hidden = false;
      } finally { btn.disabled = false; }
    });
    $('#again').addEventListener('click', () => {
      form.reset(); $$('[aria-invalid]', form).forEach((el) => el.removeAttribute('aria-invalid'));
      qtd = 1; updateTotal(); $('#done').hidden = true; form.hidden = false; form.querySelector('input').focus();
    });
  })();

  /* timecode do cartão REC */
  const tc = $('#tc'); let fr = 0, tcOn = false;
  new IntersectionObserver(([e]) => { tcOn = e.isIntersecting; }).observe(tc);
  setInterval(() => { fr++; if (!tcOn) return; const s = Math.floor(fr / 24); tc.textContent = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60, fr % 24].map(pad2).join(':'); }, 1000 / 24);
  // colunas de retratos param quando saem da tela
  new IntersectionObserver(([e]) => { $('.crew-strip').classList.toggle('is-off', !e.isIntersecting); }, { rootMargin: '100px' }).observe($('.crew-strip'));

  /* ================= SEM GSAP: versão estática ================= */
  const tour = $('#roteiro');
  if (!G) {
    tour.classList.add('is-native');
    $('#loader').remove();
    window.__appReady = true;
    return;
  }

  /* ================= CURSOR + MAGNÉTICO + TILT ================= */
  // posição, velocidade e "energia" do mouse: quanto mais rápido, mais forte o efeito
  const mouse = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0, vx: 0, vy: 0, speed: 0, energy: 0 };
  window.__mouse = mouse;
  let lmx = mouse.x, lmy = mouse.y;
  addEventListener('pointermove', (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    mouse.nx = (e.clientX / innerWidth) * 2 - 1; mouse.ny = -(e.clientY / innerHeight) * 2 + 1;
  }, { passive: true });
  gsap.ticker.add(() => {
    const dx = mouse.x - lmx, dy = mouse.y - lmy; lmx = mouse.x; lmy = mouse.y;
    mouse.vx += (dx - mouse.vx) * 0.35; mouse.vy += (dy - mouse.vy) * 0.35;
    mouse.speed = Math.hypot(mouse.vx, mouse.vy);
    mouse.energy = Math.min(1, mouse.energy * 0.93 + mouse.speed * 0.006);
  });

  if (fine) {
    document.body.classList.add('has-cursor');
    const cursor = $('.cursor'), dot = $('.cursor-dot'), ring = $('.cursor-ring'), label = $('.cursor-label');
    const rp = { x: mouse.x, y: mouse.y };
    gsap.ticker.add(() => {
      rp.x += (mouse.x - rp.x) * 0.18; rp.y += (mouse.y - rp.y) * 0.18;
      dot.style.transform = `translate(${mouse.x}px,${mouse.y}px) translate(-50%,-50%)`;
      const st = Math.min(mouse.speed * 0.035, 1.1), ang = Math.atan2(mouse.vy, mouse.vx);
      ring.style.transform = `translate(${rp.x}px,${rp.y}px) translate(-50%,-50%) rotate(${ang}rad) scale(${1 + st},${1 - st * 0.45})`;
    });
    document.addEventListener('pointerover', (e) => {
      const lab = e.target.closest('[data-cursor]');
      const hov = e.target.closest('a,button,.face,input,select');
      label.textContent = lab ? lab.dataset.cursor : '';
      cursor.classList.toggle('has-label', !!lab);
      cursor.classList.toggle('is-hover', !!hov && !lab);
    });
    document.addEventListener('pointerleave', () => cursor.classList.remove('has-label', 'is-hover'));

    if (!reduce) {
      $$('[data-magnetic]').forEach((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' }), yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
        el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.3); yTo((e.clientY - r.top - r.height / 2) * 0.3); });
        el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
      });
      $$('[data-tilt]').forEach((el) => {
        const rx = gsap.quickTo(el, 'rotationX', { duration: 0.8, ease: 'power3' }), ry = gsap.quickTo(el, 'rotationY', { duration: 0.8, ease: 'power3' });
        el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 10); rx(-((e.clientY - r.top) / r.height - 0.5) * 10); });
        el.addEventListener('pointerleave', () => { rx(0); ry(0); });
      });
    }
  }

  /* ================= MARQUEE (reage à rolagem) ================= */
  $$('.mq-row').forEach((row) => {
    const track = $('.mq-track', row), dir = +row.dataset.dir;
    let x = 0, half = track.scrollWidth / 2, boost = 0, sk = 0, on = true;
    new ResizeObserver(() => { half = track.scrollWidth / 2; }).observe(track);
    new IntersectionObserver(([e]) => { on = e.isIntersecting; }, { rootMargin: '80px' }).observe(row);
    gsap.ticker.add((t, dt) => {
      if (!on) return;
      const v = lenis ? lenis.velocity : 0;
      boost += (Math.min(Math.abs(v), 60) * 1.4 - boost) * 0.08;
      const s = reduce ? 0 : (50 + boost * 12) * (dt / 1000) * (v < -0.5 ? -1 : 1);
      x -= s * dir;
      if (half) x = ((x % half) - half) % half;
      sk += ((reduce ? 0 : Math.max(-8, Math.min(8, v * 0.25))) - sk) * 0.1;
      track.style.transform = `translate3d(${x}px,0,0) skewX(${sk * dir}deg)`;
    });
  });

  /* ================= REVEALS ================= */
  function setupReveals() {
    return steps(() => {
    // títulos linha a linha
    if (SplitText) {
      // cada título só é dividido quando chega perto da tela (dividir todos de uma vez travava a abertura)
      const near = (el, fn) => ScrollTrigger.create({ trigger: el, start: 'top bottom+=300', once: true, onEnter: fn });
      $$('[data-split]').forEach((el) => near(el, () => SplitText.create(el, {
        type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
      })));
      // frase da visão geral: palavras acendem com a rolagem
      // aria 'none': o texto continua sendo lido normalmente (um <p> não pode ter aria-label).
      // O efeito só é montado quando a frase se aproxima da tela, então ela nunca fica apagada para quem chega pelo topo.
      // (o efeito da frase de abertura é montado em statementFx, depois que o topo é fixado)
      // título final letra a letra
      near('#finalTitle', () => SplitText.create('#finalTitle', {
        type: 'chars', autoSplit: true,
        onSplit: (self) => gsap.from(self.chars, { yPercent: 100, opacity: 0, rotate: 8, duration: 1, ease: 'expo.out', stagger: 0.025, scrollTrigger: { trigger: '#finalTitle', start: 'top 85%', once: true } })
      }));
    }
    }, () => {
    // blocos
    gsap.set('[data-reveal]', { opacity: 0 });
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 88%', once: true,
      onEnter: (els) => gsap.fromTo(els, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.12, overwrite: true })
    });
    // números
    $$('[data-count]').forEach((el) => {
      const to = +el.dataset.count, p = +(el.dataset.pad || 1), o = { v: 0 };
      gsap.to(o, { v: to, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true }, onUpdate: () => { el.textContent = String(Math.round(o.v)).padStart(p, '0'); } });
    });
    $$('.stat .num').forEach((el) => gsap.from(el, { yPercent: 60, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
    }, () => {
    // preletores: cartões entram em leque, faixa de retratos desliza
    ScrollTrigger.batch('#crewList li', {
      start: 'top 94%', once: true,
      onEnter: (els) => gsap.from(els, { y: 26, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.04, clearProps: 'transform' })
    });
    gsap.from('.crew-strip', { xPercent: 12, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.crew-strip', start: 'top 90%', once: true } });
    }, () => {
    // 一 二 三: uma animação diferente para cada traço
    kanjiStrokes();
    // cronograma: cabeçalho e painel
    gsap.from('.daybar', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.daybar', start: 'top 95%', once: true } });
    gsap.from('.panel .p-col', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: '.panel', start: 'top 85%', once: true } });
    // sol do final sobe com a rolagem
    gsap.fromTo('#ring', { yPercent: 40, scale: 0.6 }, { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom bottom', scrub: true } });
    // linhas da programação entram de lado
    $$('.row').forEach((r) => gsap.from($('h3', r), { xPercent: -8, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: r, start: 'top 85%', once: true } }));
    // link ativo no menu
    $$('.nav-links a').forEach((a) => {
      const sec = $(a.getAttribute('href'));
      sec && ScrollTrigger.create({ trigger: sec, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => a.classList.toggle('is-active', s.isActive) });
    });
    });
  }

  // frase da visão geral: palavras acendem com a rolagem. Só é montada depois que o topo está fixado
  // (antes disso, no celular, a frase fica logo abaixo da dobra e apareceria apagada ao carregar).
  function statementFx() {
    if (!SplitText) return;
    ScrollTrigger.create({ trigger: '#statement', start: 'top bottom+=300', once: true, onEnter: () => SplitText.create('#statement', {
      type: 'words', autoSplit: true, aria: 'none',
      onSplit: (self) => gsap.fromTo(self.words, { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '#statement', start: 'top 80%', end: 'bottom 45%', scrub: true } })
    }) });
  }

  /* ================= TRAÇOS 一 二 三 =================
     一: pincelada que se desenha da esquerda para a direita
     二: os dois traços entram cruzados, um de cada lado
     三: os três traços caem em cascata e quicam */
  function kanjiStrokes() {
    const s1 = $$('.n1 span'), s2 = $$('.n2 span'), s3 = $$('.n3 span');
    const st = (el) => ({ trigger: el, start: 'top 85%', once: true });
    gsap.fromTo(s1, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.3, ease: 'power3.inOut', scrollTrigger: st('.n1') });
    gsap.from(s2[0], { x: -70, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: st('.n2') });
    gsap.from(s2[1], { x: 70, opacity: 0, duration: 1.1, ease: 'expo.out', delay: 0.15, scrollTrigger: st('.n2') });
    gsap.from(s3, { y: -60, opacity: 0, duration: 0.9, ease: 'back.out(2.2)', stagger: 0.14, scrollTrigger: st('.n3') });
    if (!fine) return;
    // ao passar o mouse, cada um reage do seu jeito
    const a1 = $('.n1').closest('article'), a2 = $('.n2').closest('article'), a3 = $('.n3').closest('article');
    a1.addEventListener('pointerenter', () => gsap.fromTo(s1, { scaleX: 1, transformOrigin: '0% 50%' }, { keyframes: [{ scaleX: 1.35, duration: 0.25, ease: 'power2.out' }, { scaleX: 1, duration: 0.7, ease: 'elastic.out(1, 0.35)' }] }));
    a2.addEventListener('pointerenter', () => { gsap.to(s2[0], { x: 14, duration: 0.3, ease: 'power2.out', yoyo: true, repeat: 1 }); gsap.to(s2[1], { x: -14, duration: 0.3, ease: 'power2.out', yoyo: true, repeat: 1 }); });
    a3.addEventListener('pointerenter', () => gsap.fromTo(s3, { y: 0 }, { keyframes: [{ y: -10, duration: 0.18, ease: 'power2.out' }, { y: 0, duration: 0.45, ease: 'bounce.out' }], stagger: 0.08 }));
  }

  /* ================= ROTEIRO HORIZONTAL ================= */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 981px) and (prefers-reduced-motion: no-preference)', () => {
    const dist = () => Math.max(0, days.scrollWidth - innerWidth);
    const tw = gsap.to(days, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '#tourPin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => gsap.set('#tourProg', { scaleX: s.progress }) }
    });
    $$('.day').forEach((d) => {
      gsap.fromTo($('.day-img', d), { xPercent: -7 }, { xPercent: 7, ease: 'none', scrollTrigger: { trigger: d, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } });
      gsap.from($('.day-in', d), { y: 40, opacity: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: d, containerAnimation: tw, start: 'left 85%', once: true } });
    });
    gsap.from('.day', { yPercent: 25, rotate: 4, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '#days', start: 'top 85%', once: true } });
    window.__tourST = tw.scrollTrigger;
    $('#tourHintTxt').textContent = 'Role para baixo para ver os 8 dias';
  });
  mm.add('(max-width: 980px), (prefers-reduced-motion: reduce)', () => {
    tour.classList.add('is-native');
    window.__tourST = null;
    $('#tourHintTxt').textContent = 'Arraste os cartões para o lado';
    const onS = () => gsap.set('#tourProg', { scaleX: days.scrollLeft / Math.max(1, days.scrollWidth - days.clientWidth) });
    days.addEventListener('scroll', onS, { passive: true });
    gsap.from('.day', { x: 80, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '#days', start: 'top 90%', once: true } });
    return () => { tour.classList.remove('is-native'); days.removeEventListener('scroll', onS); };
  });

  /* ================= HERO ================= */
  const h1w = $('#heroTitle .w');
  h1w.innerHTML = [...h1w.textContent].map((c) => `<span class="ch" aria-hidden="true">${c}</span>`).join('') + '<span class="sr-only">Japão</span>';

  // ponto do pagode (fração da imagem) onde o sol vermelho pousa, como na referência
  const PAGODA = { desk: { x: 0.342, y: 0.16, pos: [0.5, 0] }, mob: { x: 0.5, y: 0.16, pos: [0.5, 0] } };
  function sunTarget() {
    const hero = $('#top'), img = $('#reveal img'), sun = $('#sun');
    const W = hero.clientWidth, H = hero.clientHeight;
    const iw = img.naturalWidth || 3, ih = img.naturalHeight || 2;
    const a = innerWidth <= 700 ? PAGODA.mob : PAGODA.desk;
    const sc = Math.max(W / iw, H / ih), dw = iw * sc, dh = ih * sc;
    const ox = (W - dw) * a.pos[0], oy = (H - dh) * a.pos[1];
    const tx = ox + a.x * dw, ty = oy + a.y * dh;
    const hr = hero.getBoundingClientRect(), r = sun.getBoundingClientRect();
    const cx = r.left - hr.left + r.width / 2, cy = r.top - hr.top + r.height / 2;
    const size = Math.min(W, H) * (innerWidth <= 700 ? 0.4 : 0.26);
    return { x: tx - cx, y: ty - cy, s: size / r.width, px: (tx / W) * 100, py: (ty / H) * 100 };
  }
  function heroScroll() {
    let T = sunTarget();
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: '#top', start: 'top top', end: '+=150%', pin: true, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: 1,
        onRefreshInit: () => { gsap.set('#sun', { x: 0, y: 0, scale: 1 }); },
        onRefresh: () => { T = sunTarget(); },
        onUpdate: (s) => { window.__heroProgress = s.progress; } }
    });
    // 1) título sai de cena, limpo: letras sobem e o 日本 se abre
    tl.to('#heroTitle .ch', { yPercent: -120, opacity: 0, stagger: 0.02, duration: 0.3, ease: 'power2.in' }, 0)
      .to('.kanji span:first-child', { xPercent: -60, opacity: 0, duration: 0.35, ease: 'power2.in' }, 0.02)
      .to('.kanji span:last-child', { xPercent: 60, opacity: 0, duration: 0.35, ease: 'power2.in' }, 0.02)
      .to(['#pill', '#heroMeta', '.scroll-cue'], { y: -40, opacity: 0, duration: 0.25 }, 0)
      .to('.kana', { yPercent: -40, opacity: 0, duration: 0.3 }, 0)
    // 2) o sol perde a foto e vira o disco vermelho puro, indo para o topo do pagode
      .to('#sun img', { opacity: 0, duration: 0.3 }, 0.1)
      .set('.stage', { mixBlendMode: 'multiply' }, 0.72)
      .to('#sun', { x: () => T.x, y: () => T.y, scale: () => T.s, duration: 0.6, ease: 'power2.inOut' }, 0.12)
    // 3) a rua de Kyoto se revela em círculo a partir do sol
      .fromTo('#reveal', { clipPath: () => `circle(0% at ${T.px}% ${T.py}%)` }, { clipPath: () => `circle(150% at ${T.px}% ${T.py}%)`, duration: 0.6, ease: 'power2.in' }, 0.2)
      .fromTo('#reveal img', { scale: 1.25 }, { scale: 1, duration: 0.8 }, 0.2)
      .to('.reveal-cap', { opacity: 1, y: 0, duration: 0.25 }, 0.72)
      .from('.reveal-cap p', { yPercent: 40, duration: 0.25 }, 0.72);
    const rimg = $('#reveal img');
    if (!rimg.complete) rimg.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    if (fine && !reduce) heroMouse();
  }
  // mouse no topo: quanto mais rápido o movimento, mais o 日本 se abre, as letras tremem e o sol pulsa
  function heroMouse() {
    const hero = $('#top');
    const sx = gsap.quickTo('.sun img', 'x', { duration: 0.9, ease: 'power3' }), sy = gsap.quickTo('.sun img', 'y', { duration: 0.9, ease: 'power3' });
    const k1 = gsap.quickTo('.kanji span:first-child', 'x', { duration: 0.6, ease: 'power3' });
    const k2 = gsap.quickTo('.kanji span:last-child', 'x', { duration: 0.6, ease: 'power3' });
    const ky = gsap.quickTo('.kanji', 'y', { duration: 0.8, ease: 'power3' });
    const chs = $$('#heroTitle .ch').map((c) => ({ sk: gsap.quickTo(c, 'skewX', { duration: 0.5, ease: 'power3' }), y: gsap.quickTo(c, 'y', { duration: 0.5, ease: 'power3' }) }));
    const kana = gsap.quickTo('.kana', 'x', { duration: 1.2, ease: 'power3' });
    let inHero = true;
    ScrollTrigger.create({ trigger: hero, start: 'top top', end: 'bottom top', onToggle: (s) => { inHero = s.isActive; } });
    let rested = false;
    gsap.ticker.add(() => {
      if (!inHero || (window.__heroProgress || 0) > 0.05) {
        if (!rested) { rested = true; chs.forEach((c) => { c.sk(0); c.y(0); }); k1(0); k2(0); ky(0); }
        return;
      }
      rested = false;
      const e = mouse.energy, vx = mouse.vx;
      sx(mouse.nx * -18 - vx * 1.2); sy(mouse.ny * 12);
      k1(-e * 70 + mouse.nx * 14); k2(e * 70 + mouse.nx * 14); ky(-e * 18);
      chs.forEach((c, i) => { const w = Math.sin(performance.now() / 120 + i * 0.9) * e; c.sk(Math.max(-28, Math.min(28, -vx * 0.9))); c.y(w * 26); });
      kana(mouse.nx * -40 - vx * 2);
    });
  }

  function heroIntro(skipSun) {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.kana', { yPercent: -60, opacity: 0, duration: 1.6 }, 0);
    if (!skipSun) tl.from('#sun', { scale: 0.3, yPercent: 40, opacity: 0, duration: 1.8 }, 0.05);
    tl.from('.kanji span', { yPercent: 70, opacity: 0, filter: 'blur(18px)', duration: 1.5, stagger: 0.12 }, 0.25)
      .from('#heroTitle .ch', { yPercent: 120, opacity: 0, filter: 'blur(10px)', rotate: 6, duration: 1.3, stagger: 0.06 }, 0.45)
      .from('#pill', { y: 24, opacity: 0, scale: 0.9, duration: 1 }, 0.9)
      .from('#heroMeta > div', { y: 30, opacity: 0, duration: 1, stagger: 0.08 }, 1)
      .from('.scroll-cue', { opacity: 0, duration: 1 }, 1.2)
      .from('#nav', { yPercent: -100, duration: 1, clearProps: 'transform' }, 0.8);
    return tl;
  }

  /* ================= ABERTURA → INÍCIO =================
     1) anel vermelho se desenha com o contador  2) 日本 é traçado e preenchido
     3) "ようこそ、日本へ" sobe  4) o sol se enche  5) portas shoji se abrem e o sol
     voa até o sol da página, que assume a cena */
  function start() {
    const revealsReady = setupReveals();
    window.__appReady = true;
    const loader = $('#loader');
    if (reduce) {
      loader.remove();
      if (hashDay) setTimeout(() => scrollToEl($('#cronograma')), 300);
      return;
    }
    // a abertura sempre começa no topo, para o sol pousar no lugar certo
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    scrollTo(0, 0);
    // a entrada do topo já nasce pausada (esconde os elementos por trás das portas)
    const intro = heroIntro(true).pause();
    // a rolagem só é liberada quando o efeito do topo já existe (antes dava um salto se a pessoa rolasse durante a entrada)
    const KEYS = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'End', 'Home']);
    const EVTS = ['wheel', 'touchmove', 'keydown'];
    const hurry = (e) => { if (e.type === 'keydown' && !KEYS.has(e.key)) return; intro.timeScale(6); };
    const finish = () => {
      if (!introLock) return;
      introLock = null;
      EVTS.forEach((t) => removeEventListener(t, hurry));
      revealsReady.then(() => {
        heroScroll(); ScrollTrigger.refresh(); statementFx();
        lenis && !menu.classList.contains('is-open') && lenis.start();
        if (hashDay) scrollToEl($('#cronograma'));
      });
    };
    introLock = () => intro.progress(1);
    const go = () => {
      EVTS.forEach((t) => addEventListener(t, hurry, { passive: true }));
      intro.play().eventCallback('onComplete', finish);
      ScrollTrigger.refresh();
    };
    lenis && lenis.stop();
    const stage = $('#loaderStage'), ring = $('.l-ring'), disc = $('.l-disc'), kanji = $('.l-kanji');
    const RL = 2 * Math.PI * 150;
    gsap.set(ring, { strokeDasharray: RL, strokeDashoffset: RL, rotation: -90, svgOrigin: '200 200' });
    gsap.set(disc, { scale: 0, svgOrigin: '200 200' });
    gsap.set(kanji, { strokeDasharray: 900, strokeDashoffset: 900 });
    gsap.set('.loader-jp span', { yPercent: 110, opacity: 0 });
    gsap.set('.loader-pt', { opacity: 0, y: 10 });

    let F = { x: 0, y: 0, s: 1 };
    const flip = () => {
      const sr = $('#sun').getBoundingClientRect(), dr = disc.getBoundingClientRect(), st = stage.getBoundingClientRect();
      const dcx = dr.left + dr.width / 2, dcy = dr.top + dr.height / 2;
      gsap.set(stage, { transformOrigin: `${dcx - st.left}px ${dcy - st.top}px` });
      F = { x: sr.left + sr.width / 2 - dcx, y: sr.top + sr.height / 2 - dcy, s: sr.width / dr.width };
    };
    const run = () => {
      const o = { v: 0 };
      window.__loaderTL = gsap.timeline({ defaults: { ease: 'expo.out' } })
        .to(o, { v: 100, duration: 2, ease: 'power2.inOut', onUpdate: () => { $('#loaderNum').textContent = String(Math.round(o.v)).padStart(3, '0'); gsap.set('#loaderBar', { scaleX: o.v / 100 }); } }, 0)
        .to(ring, { strokeDashoffset: 0, duration: 1.6, ease: 'power3.inOut' }, 0)
        .to(kanji, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' }, 0.2)
        .to(kanji, { fillOpacity: 1, strokeOpacity: 0, duration: 0.6, ease: 'power2.out' }, 1.3)
        .to('.loader-jp span', { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.06 }, 0.55)
        .to('.loader-pt', { opacity: 1, y: 0, duration: 0.8 }, 1.05)
        .to(disc, { scale: 1, duration: 0.75, ease: 'expo.inOut' }, 1.7)
        .add(flip, 2.4)
        .to(kanji, { opacity: 0, scale: 0.92, svgOrigin: '200 200', duration: 0.35, ease: 'power2.in' }, 2.4)
        .to(['.loader-jp', '.loader-pt', '.loader-bar', '.loader-meta'], { opacity: 0, y: -14, duration: 0.35, ease: 'power2.in', stagger: 0.04 }, 2.4)
        .to(ring, { opacity: 0, duration: 0.3 }, 2.4)
        .to('.shoji-l', { xPercent: -101, duration: 1.15, ease: 'expo.inOut' }, 2.55)
        .to('.shoji-r', { xPercent: 101, duration: 1.15, ease: 'expo.inOut' }, 2.55)
        .to(stage, { x: () => F.x, y: () => F.y, scale: () => F.s, duration: 1.15, ease: 'expo.inOut' }, 2.55)
        .add(go, 3.1)
        .to(stage, { opacity: 0, duration: 0.45, ease: 'power1.out' }, 3.55)
        .add(() => loader.remove());
    };
    // espera a fonte japonesa (no máximo 1,2 s) para o traço do 日本 sair na letra certa
    const fontOk = document.fonts && document.fonts.load ? document.fonts.load('900 100px "Noto Serif JP"', '日本ようこそ') : Promise.resolve();
    Promise.race([fontOk, new Promise((r) => setTimeout(r, 1200))]).then(run, run);
  }
  start();

  /* ================= PÉTALAS 3D ================= */
  if (!reduce) {
    const weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
    const count = innerWidth < 700 ? (weak ? 18 : 28) : (weak ? 40 : 64);
    const load = () => import('./petals.js').then((m) => m.initPetals($('#petals'), { count, mouse, progress: () => window.__heroProgress || 0 }))
      .catch((err) => console.warn('Pétalas 3D indisponíveis', err));
    // three.js (~200 KB) só carrega quando a pessoa interage: a página abre leve e as pétalas surgem no primeiro gesto
    const EV = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'scroll', 'keydown'];
    const kick = () => { EV.forEach((t) => removeEventListener(t, kick)); ('requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 600 }) : setTimeout(load, 50)); };
    EV.forEach((t) => addEventListener(t, kick, { passive: true, once: true }));
  }
})();
