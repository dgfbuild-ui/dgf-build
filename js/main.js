/* ==========================================================================
   DGF Build — interactions
   ========================================================================== */
(function () {
  'use strict';

  var PROJECTS = window.DGF_PROJECTS || [];
  var CATS = { apps: 'Apps', websites: 'Websites', brand: 'Brand & marketing' };
  var SHORT = { apps: 'Apps', websites: 'Websites', brand: 'Brand' };
  var catLabel = function (p) { return [p.cat].concat(p.also || []).map(function (c) { return SHORT[c]; }).join(' + '); };
  var inCat = function (p, c) { return c === 'all' || p.cat === c || (p.also || []).indexOf(c) > -1; };
  var FILTERS = [['all', 'All'], ['apps', 'Apps'], ['websites', 'Websites'], ['brand', 'Brand & marketing']];

  var w = window, doc = document;
  var app = doc.getElementById('app');
  var mm = function (q) { return !!(w.matchMedia && w.matchMedia(q).matches); };
  var reduced = mm('(prefers-reduced-motion: reduce)');
  var fine = mm('(hover: hover) and (pointer: fine)');
  var $ = function (id) { return doc.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var OUT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';

  /* ---------- Intro (about 1.2s, once per session, ends on any scroll/key/tap) ---------- */
  var intro = $('intro'), introT = [], introDone = false;
  function endIntro() {
    if (introDone) return; introDone = true;
    introT.forEach(clearTimeout);
    if (intro) intro.remove();
    doc.documentElement.classList.remove('introing');
    app.classList.add('ready');
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (ev) { w.removeEventListener(ev, endIntro); });
  }
  if (doc.documentElement.classList.contains('no-intro') || !intro) { endIntro(); }
  else {
    try { sessionStorage.setItem('dgf-intro-seen', '1'); } catch (e) {}
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (ev) { w.addEventListener(ev, endIntro, { passive: true }); });
    introT.push(setTimeout(function () { app.classList.add('ready'); }, 450));   /* hero text starts as the logo moves */
    introT.push(setTimeout(function () {
      var iw = intro.querySelector('.intro-word'), nw = doc.querySelector('.brand img.w');
      intro.classList.add('lift');
      if (iw && nw && iw.animate) {
        var a = iw.getBoundingClientRect(), n = nw.getBoundingClientRect();
        iw.animate([{ transform: 'none', filter: 'drop-shadow(0 0 30px rgba(182,242,58,.25))' },
          { transform: 'translate(' + (n.left + n.width / 2 - a.left - a.width / 2) + 'px,' + (n.top + n.height / 2 - a.top - a.height / 2) + 'px) scale(' + (n.width / a.width) + ')', filter: 'drop-shadow(0 0 0 rgba(182,242,58,0))' }],
          { duration: 650, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
      }
    }, 500));
    introT.push(setTimeout(endIntro, 1200));
  }

  /* ---------- Hero particles ---------- */
  var pHost = $('particles');
  if (pHost && !reduced) {
    var html = '';
    for (var i = 0; i < (fine ? 22 : 8); i++) {
      html += '<span class="pt' + (i % 4 === 0 ? ' o' : '') + '" style="left:' + ((i * 37 + 11) % 100) + '%;top:' + ((i * 53 + 23) % 100) + '%;animation-delay:' + ((i * 0.7) % 9).toFixed(1) + 's;animation-duration:' + (7 + (i % 5) * 1.5) + 's"></span>';
    }
    pHost.innerHTML = html;
  }

  /* ---------- Projects: filters, cards, case study ---------- */
  var current = 'all';
  var counts = { all: PROJECTS.length, apps: 0, websites: 0, brand: 0 };
  PROJECTS.forEach(function (p) { counts[p.cat] = (counts[p.cat] || 0) + 1; });
  // Filter-chip counts include a project's extra categories; the counters above use primary categories only
  var fcounts = { all: PROJECTS.length, apps: 0, websites: 0, brand: 0 };
  PROJECTS.forEach(function (p) { ['apps', 'websites', 'brand'].forEach(function (c) { if (inCat(p, c)) fcounts[c]++; }); });

  function frame(p) {
    var inner = p.image
      ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + ' screenshot" loading="lazy" decoding="async">'
      : p.logo
        ? '<img class="fs-logo" src="' + esc(p.logo) + '" alt="' + esc(p.name) + ' logo" loading="lazy">'
        : '<b>' + esc(p.initial) + '</b><span>' + esc(catLabel(p)) + '</span>';
    return '<span class="mock-bigtxt" aria-hidden="true">' + esc(p.initial) + '</span><div class="frame frame-' + esc(p.device) + '"><div class="fs' + (p.image ? ' has-img' : '') + '">' + inner + '</div></div>';
  }


  /* ---------- Featured work (projects marked featured: true) ---------- */
  function statBlock(p) {
    var n = p.numbers && p.numbers[0];
    if (n) return '<div class="feat-stat"><b>' + esc(n.value) + '</b><span>' + esc(n.label) + '</span></div>';
    if (p.result) return '<div class="feat-stat"><span>' + esc(p.result) + '</span></div>';
    return '';
  }
  function renderFeatured() {
    var list = PROJECTS.filter(function (p) { return p.featured; }).slice(0, 3);
    var host = $('feat');
    if (!list.length) { host.parentNode.removeChild(host.previousElementSibling); host.remove(); return; }
    host.innerHTML = list.map(function (p) {
      var visit = p.links && p.links[0];
      return '<article class="card feat-card" data-card>' +
        '<div class="mock tone-' + esc(p.tone) + '">' + frame(p) + '</div>' +
        '<div class="card-body"><span class="card-tag">' + esc(catLabel(p)) + '</span><h3 class="hd">' + esc(p.name) + '</h3><p>' + esc(p.line) + '</p>' + statBlock(p) +
        '<div class="card-act"><span class="card-cta">Case study ' + ARROW + '</span>' +
        (visit ? '<a class="lk" href="' + esc(visit.url) + '" target="_blank" rel="noopener">Visit ' + OUT + '</a>' : '') +
        '</div></div><button class="card-open" type="button" data-open="' + esc(p.id) + '" aria-label="Open the ' + esc(p.name) + ' case study"></button></article>';
    }).join('');
  }

  function renderFilters() {
    $('filters').innerHTML = FILTERS.map(function (f) {
      var on = f[0] === current;
      return '<button type="button" class="chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-filter="' + f[0] + '">' + esc(f[1]) + ' <small>' + (fcounts[f[0]] || 0) + '</small></button>';
    }).join('');
  }

  function renderGrid() {
    var list = PROJECTS.filter(function (p) { return inCat(p, current); });
    $('grid').innerHTML = list.map(function (p, i) {
      var visit = p.links && p.links[0];
      return '<article class="card" data-card style="animation-delay:' + (i * 0.05).toFixed(2) + 's">' +
        '<div class="mock tone-' + esc(p.tone) + '">' + frame(p) + '</div>' +
        '<div class="card-body"><span class="card-tag">' + esc(catLabel(p)) + '</span><h3 class="hd">' + esc(p.name) + '</h3><p>' + esc(p.line) + '</p>' +
        '<div class="card-act"><span class="card-cta">Case study ' + ARROW + '</span>' +
        (visit ? '<a class="lk" href="' + esc(visit.url) + '" target="_blank" rel="noopener">Visit ' + OUT + '</a>' : '') +
        '</div></div>' +
        '<button class="card-open" type="button" data-open="' + esc(p.id) + '" aria-label="Open the ' + esc(p.name) + ' case study"></button>' +
        '</article>';
    }).join('');
  }

  $('filters').addEventListener('click', function (e) {
    var b = e.target.closest('[data-filter]');
    if (!b) return;
    current = b.getAttribute('data-filter');
    renderFilters(); renderGrid();
  });

  // 3D tilt (desktop only)
  var grid = $('grid'), featEl = $('feat');
  if (fine && !reduced) {
    [grid, featEl].forEach(function (box) {
      if (!box) return;
      box.addEventListener('mousemove', function (e) {
        var el = e.target.closest('.card'); if (!el) return;
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(1000px) rotateY(' + (x * 12) + 'deg) rotateX(' + (-y * 10) + 'deg)';
        el.style.setProperty('--gx', ((x + 0.5) * 100) + '%');
        el.style.setProperty('--gy', ((y + 0.5) * 100) + '%');
      });
      box.addEventListener('mouseout', function (e) {
        var el = e.target.closest('.card');
        if (el && !el.contains(e.relatedTarget)) el.style.transform = '';
      });
    });
  }

  // Case study
  var caseEl = $('case'), panel = $('casePanel'), lastFocus = null;
  // Challenge / result / numbers: each block only renders when the project has it.
  function caseBlocks(p) {
    var out = '';
    out += p.challenge ? '<div class="case-block"><h4>The challenge</h4><p>' + esc(p.challenge) + '</p></div>' : '';
    out += p.result ? '<div class="case-block"><h4>The result</h4><p>' + esc(p.result) + '</p></div>' : '';
    out += p.numbers && p.numbers.length
      ? '<div class="case-nums">' + p.numbers.map(function (n) { return '<div class="feat-stat"><b>' + esc(n.value) + '</b><span>' + esc(n.label) + '</span></div>'; }).join('') + '</div>'
      : '';
    return out;
  }
  /* Logo tile + extra app screens inside the case study (only when a project has them) */
  function shotsBlock(p) {
    var shots = (p.shots || []).slice();
    if (p.image && shots.length) shots.unshift(p.image);
    if (!shots.length && !(p.logo && p.image)) return '';
    var h = '<div class="case-shots">';
    if (p.logo) h += '<div class="shot-logo"><img src="' + esc(p.logo) + '" alt="' + esc(p.name) + ' logo" loading="lazy"></div>';
    shots.forEach(function (u, i) { h += '<img class="shot' + (p.device === 'browser' ? ' wide' : '') + '" src="' + esc(u) + '" alt="' + esc(p.name) + ' app screen ' + (i + 1) + '" loading="lazy">'; });
    return h + '</div>';
  }
  function openCase(id) {
    var p = PROJECTS.find(function (x) { return x.id === id; });
    if (!p) return;
    lastFocus = doc.activeElement;
    var stack = p.stack && p.stack.length ? '<div><h4>Built with</h4><div class="stack">' + p.stack.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div></div>' : '';
    var links = p.links && p.links.length ? '<div><h4>See it live</h4><div class="links">' + p.links.map(function (l) { return '<a class="lk" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ' + OUT + '</a>'; }).join('') + '</div></div>' : '';
    panel.innerHTML =
      '<button class="case-x" type="button" aria-label="Close case study" data-close><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<div class="mock case-hero tone-' + esc(p.tone) + '">' + frame(p) + '</div>' +
      '<div class="case-body"><div><p class="kicker">' + esc(catLabel(p)) + '</p><h2 class="hd" id="case-title">' + esc(p.name) + '</h2><p class="case-sum">' + esc(p.summary) + '</p>' + shotsBlock(p) + caseBlocks(p) + '</div>' +
      '<div class="case-side"><div><h4>What we did</h4><ul>' + (p.points || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' + stack + links +
      '<a class="btn orange sm" href="#contact" data-close>Build something like this</a></div></div>';
    caseEl.hidden = false;
    doc.body.style.overflow = 'hidden';
    panel.scrollTop = 0;
    panel.focus();
  }
  function closeCase() {
    if (caseEl.hidden) return;
    caseEl.hidden = true;
    doc.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  [grid, featEl].forEach(function (box) {
    if (!box) return;
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-open]');
      if (b) openCase(b.getAttribute('data-open'));
    });
  });
  caseEl.addEventListener('click', function (e) {
    if (e.target === caseEl || e.target.closest('[data-close]')) closeCase();
  });
  caseEl.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeCase();
    if (e.key === 'Tab') { // keep focus inside the dialog
      var f = panel.querySelectorAll('a[href],button');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (doc.activeElement === first || doc.activeElement === panel)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  renderFilters(); renderGrid(); renderFeatured();

  /* ---------- Scroll: reveals, parallax, progress line, text mask ---------- */
  var steps = $('steps'), why = $('why-title'), stepNodes = steps ? steps.querySelectorAll('.step') : [];

  var scrolled = false, passed = false, sraf = 0, sySet = false;
  function tick() {
    sraf = 0;
    var y = w.scrollY || 0, vh = w.innerHeight || 800;
    /* parallax only on desktop: updating this variable every frame is costly on phones */
    if (fine || !sySet) { app.style.setProperty('--sy', fine ? String(y) : '0'); sySet = true; }
    if ((y > 40) !== scrolled) { scrolled = y > 40; app.classList.toggle('scrolled', scrolled); }
    if ((y > vh * 0.9) !== passed) { passed = y > vh * 0.9; app.classList.toggle('past', passed); } /* floating CTA appears after the hero */
    if (steps) {
      var r = steps.getBoundingClientRect();
      var p = reduced ? 1 : clamp((vh * 0.72 - r.top) / Math.max(1, r.height));
      steps.style.setProperty('--p', p.toFixed(3));
      for (var i = 0; i < stepNodes.length; i++) stepNodes[i].classList.toggle('lit', p > i / stepNodes.length + 0.01);
    }
    if (why) {
      var q = why.getBoundingClientRect();
      var m = reduced ? 1 : clamp((vh * 0.8 - q.top) / Math.max(1, q.height + vh * 0.25));
      why.style.setProperty('--m', (m * 100).toFixed(1) + '%');
    }
  }
  function onScroll() { if (!sraf) sraf = requestAnimationFrame(tick); }
  w.addEventListener('scroll', onScroll, { passive: true });
  w.addEventListener('resize', onScroll);
  tick();

  if ('IntersectionObserver' in w && !reduced) {
    app.classList.add('io');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    app.querySelectorAll('.rv').forEach(function (n) { io.observe(n); });
  }

  /* ---------- Counters ---------- */
  var nums = Array.prototype.map.call(doc.querySelectorAll('[data-count]'), function (el) {
    var k = el.getAttribute('data-count');
    var target = k === 'projects' ? PROJECTS.length : k === 'apps' ? counts.apps : parseInt(el.getAttribute('data-value'), 10) || 0;
    return { el: el, target: target };
  });
  function setCounts(t) { nums.forEach(function (n) { n.el.textContent = Math.round(n.target * t); }); }
  var stats = $('stats');
  if (stats && 'IntersectionObserver' in w && !reduced) {
    var cio = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      cio.disconnect();
      var start = performance.now();
      (function step(now) {
        var t = Math.min(1, (now - start) / 1500);
        setCounts(1 - Math.pow(1 - t, 3));
        if (t < 1) requestAnimationFrame(step);
      })(start);
    }, { threshold: 0.4 });
    cio.observe(stats);
  } else setCounts(1);

  /* ---------- Custom cursor + gorilla head follow (desktop only) ---------- */
  var cur = $('cursor'), head = $('head');
  if (fine) {
    app.classList.add('has-cursor');
    var tx = w.innerWidth / 2, ty = w.innerHeight / 2, cx = tx, cy = ty, mraf = 0;
    var loop = function () {
      mraf = 0;
      cx += (tx - cx) * 0.28; cy += (ty - cy) * 0.28;
      cur.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
      if (head && !reduced) {
        var r = head.getBoundingClientRect();
        if (r.bottom > 0 && r.top < w.innerHeight) {
          var dx = Math.max(-1, Math.min(1, (tx - (r.left + r.width / 2)) / (w.innerWidth / 2)));
          var dy = Math.max(-1, Math.min(1, (ty - (r.top + r.height / 2)) / (w.innerHeight / 2)));
          head.style.transform = 'perspective(900px) rotateY(' + (dx * 16) + 'deg) rotateX(' + (-dy * 12) + 'deg) translate3d(' + (dx * 14) + 'px,' + (dy * 10) + 'px,0)';
        }
      }
      if (Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3) mraf = requestAnimationFrame(loop);
    };
    w.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; if (!mraf) mraf = requestAnimationFrame(loop); }, { passive: true });
    doc.addEventListener('mouseover', function (e) {
      if (!e.target.closest) return;
      var card = e.target.closest('[data-card]');
      var hot = e.target.closest('a,button,select,label,input,textarea,summary');
      cur.classList.toggle('grow', !!hot && !card);
      cur.classList.toggle('card', !!card);
      cur.classList.toggle('on-lime', !!e.target.closest('.contact'));
    }, { passive: true });
    doc.addEventListener('mouseleave', function () { cur.style.opacity = '0'; });
    doc.addEventListener('mouseenter', function () { cur.style.opacity = '1'; });
  }

  /* ---------- Easter egg: the headphones play a beat ---------- */
  var actx = null, noise = null, beating = false, pulse = $('pulse'), toast = $('beatToast');
  function kickPulse() { pulse.classList.remove('kick'); void pulse.offsetWidth; pulse.classList.add('kick'); }
  function playBeat() {
    if (beating) return;
    var AC = w.AudioContext || w.webkitAudioContext;
    if (!AC) return;
    actx = actx || new AC();
    if (actx.resume) actx.resume();
    if (!noise) {
      noise = actx.createBuffer(1, actx.sampleRate * 0.5, actx.sampleRate);
      var d = noise.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    var bpm = 96, s16 = 60 / bpm / 4, t0 = actx.currentTime + 0.06, bars = 2;
    var out = actx.createGain(); out.gain.value = 0.7; out.connect(actx.destination);
    function kick(t) {
      var o = actx.createOscillator(), g = actx.createGain();
      o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
      g.gain.setValueAtTime(1, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.42);
    }
    function hit(t, f, len, vol) {
      var s = actx.createBufferSource(), fl = actx.createBiquadFilter(), g = actx.createGain();
      s.buffer = noise; fl.type = 'highpass'; fl.frequency.value = f;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
      s.connect(fl); fl.connect(g); g.connect(out); s.start(t); s.stop(t + len + 0.02);
    }
    function bass(t, f) {
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.32);
    }
    var kicks = [0, 7, 10], snares = [4, 12], notes = { 0: 55, 7: 55, 10: 65.4, 14: 49 };
    for (var b = 0; b < bars; b++) {
      for (var n = 0; n < 16; n++) {
        var t = t0 + (b * 16 + n) * s16;
        if (kicks.indexOf(n) > -1) { kick(t); if (!reduced) setTimeout(kickPulse, (t - actx.currentTime) * 1000); }
        if (snares.indexOf(n) > -1) hit(t, 1200, 0.18, 0.55);
        if (n % 2 === 0) hit(t, 7000, 0.05, 0.18);
        if (notes[n]) bass(t, notes[n]);
      }
    }
    beating = true; app.classList.add('beat'); toast.hidden = false;
    setTimeout(function () { beating = false; app.classList.remove('beat'); toast.hidden = true; }, bars * 16 * s16 * 1000 + 300);
  }
  doc.querySelectorAll('[data-beat]').forEach(function (b) { b.addEventListener('click', playBeat); });


  /* ---------- Service buttons preselect the "What do you need?" card ---------- */
  function pick(name, val) {
    var r = form.querySelector('input[name="' + name + '"][value="' + val + '"]');
    if (r) { r.checked = true; mark(name); }
  }
  doc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-need]');
    if (a) pick('need', a.getAttribute('data-need'));
    var c = e.target.closest && e.target.closest('a[href="#contact"]');
    if (c) setTimeout(function () { var f = form.querySelector('input[name="need"]:checked') || form.querySelector('input[name="need"]'); if (f && !form.hidden) f.focus({ preventScroll: true }); }, 600);
  });

  /* ---------- Project brief form ---------- */
  var form = $('form'), sent = $('sent'), err = $('formErr'), sendBtn = $('send');
  var RULES = [
    { id: 'f-name', e: 'e-name', ok: function (f) { return f.value.trim().length > 1; } },
    { id: 'f-email', e: 'e-email', ok: function (f) { return f.checkValidity() && f.value.trim() !== ''; } },
    { id: 'f-msg', e: 'e-msg', ok: function (f) { return f.value.trim().length >= 20; } }
  ];
  var GROUPS = [{ g: 'g-need', e: 'e-need', n: 'need' }, { g: 'g-time', e: 'e-time', n: 'timeline' }];
  function checkField(r, show) {
    var f = $(r.id), ok = r.ok(f), m = $(r.e);
    if (show) { f.setAttribute('aria-invalid', ok ? 'false' : 'true'); m.hidden = ok; }
    return ok;
  }
  function checkGroup(g, show) {
    var ok = !!form.querySelector('input[name="' + g.n + '"]:checked'), box = $(g.g);
    if (show) { box.setAttribute('data-bad', ok ? 'false' : 'true'); $(g.e).hidden = ok; }
    return ok;
  }
  function mark(name) { GROUPS.forEach(function (g) { if (g.n === name) checkGroup(g, true); }); }
  RULES.forEach(function (r) {
    var f = $(r.id);
    f.addEventListener('blur', function () { if (f.value) checkField(r, true); });
    f.addEventListener('input', function () { if (f.getAttribute('aria-invalid') === 'true') checkField(r, true); });
  });
  form.addEventListener('change', function (e) { if (e.target.type === 'radio') mark(e.target.name); });

  /* ---------- Bot check (Cloudflare Turnstile). Loads only when the visitor reaches the form, and
     stays off entirely until data-turnstile-sitekey is set on the form. ---------- */
  var tsKey = form.getAttribute('data-turnstile-sitekey'), tsBox = $('ts'), tsId = null, tsLoading = false;
  function tsRender() {
    if (tsId !== null || !w.turnstile || !tsBox) return;
    tsId = w.turnstile.render(tsBox, { sitekey: tsKey, theme: 'dark', appearance: 'interaction-only' });
  }
  function tsLoad() {
    if (!tsKey || tsLoading) return;
    tsLoading = true;
    w.dgfTsReady = tsRender;
    var s = doc.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=dgfTsReady';
    s.async = true; s.defer = true;
    doc.head.appendChild(s);
  }
  if (tsKey) {
    if ('IntersectionObserver' in w) {
      var tso = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { tsLoad(); tso.disconnect(); } }, { rootMargin: '400px' });
      tso.observe(form);
    } else tsLoad();
    form.addEventListener('focusin', tsLoad);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.elements.company_site && form.elements.company_site.value) return; /* spam trap */
    var first = null, count = 0;
    GROUPS.forEach(function (g) { if (!checkGroup(g, true)) { count++; if (!first) first = form.querySelector('input[name="' + g.n + '"]'); } });
    RULES.forEach(function (r) { if (!checkField(r, true)) { count++; if (!first) first = $(r.id); } });
    if (count) {
      err.textContent = count === 1 ? 'One thing to fix before we can send this.' : count + ' things to fix before we can send this.';
      err.hidden = false;
      first.focus();
      return;
    }
    err.hidden = true;
    var endpoint = form.getAttribute('data-endpoint');
    var done = function () { form.hidden = true; sent.hidden = false; var h = sent.querySelector('h3'); h.focus(); form.reset(); };
    if (!endpoint) { done(); return; }
    if (tsKey) { /* the bot check must have produced a token */
      var tok = form.elements['cf-turnstile-response'];
      if (!tok || !tok.value) {
        tsLoad();
        err.textContent = 'One moment, we are checking you are human. Try again in a few seconds.';
        err.hidden = false;
        return;
      }
    }
    var lbl = sendBtn.querySelector('.lbl'); sendBtn.disabled = true; lbl.textContent = 'Sending…';
    fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error(); done(); })
      .catch(function () {
        err.innerHTML = 'That didn’t send. Your answers are still here, so try again, or email <a href="mailto:inquiry@dgfbuild.ca">inquiry@dgfbuild.ca</a>.';
        err.hidden = false;
      })
      .then(function () {
        sendBtn.disabled = false; lbl.textContent = 'Send my brief';
        if (tsId !== null && w.turnstile) w.turnstile.reset(tsId); /* tokens are single-use */
      });
  });
  $('again').addEventListener('click', function () { sent.hidden = true; form.hidden = false; form.querySelector('input[name="need"]').focus(); });

  /* ---------- Hide the floating button while the form is on screen ---------- */
  var stick = doc.querySelector('.sticky'), cs = $('contact');
  if (stick && cs && 'IntersectionObserver' in window) {
    var seen = { c: false, f: false }, foot = doc.querySelector('.foot');
    var sio = new IntersectionObserver(function (en) {
      en.forEach(function (e) { seen[e.target === cs ? 'c' : 'f'] = e.isIntersecting; });
      stick.classList.toggle('away', seen.c || seen.f); /* hide while the form or the footer is on screen */
    }, { threshold: 0.15 });
    sio.observe(cs); if (foot) sio.observe(foot);
  }

  /* ---------- Pause background animation (WCAG 2.2.2) ---------- */
  var calm = $('calm');
  if (calm) {
    var setCalm = function (on) { doc.documentElement.classList.toggle('calm', on); calm.setAttribute('aria-pressed', on ? 'true' : 'false'); calm.textContent = on ? 'Resume background animation' : 'Pause background animation'; };
    calm.addEventListener('click', function () { var on = !doc.documentElement.classList.contains('calm'); setCalm(on); try { sessionStorage.setItem('dgf-calm', on ? '1' : ''); } catch (e) {} });
    try { if (sessionStorage.getItem('dgf-calm')) setCalm(true); } catch (e) {}
  }

  var yr = $('year'); if (yr) yr.textContent = new Date().getFullYear();
})();
