/* Behaviour. Everything is plain DOM code, no libraries. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem('rtv-' + k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem('rtv-' + k, v); } catch (e) { /* private mode */ } }
  };
  var root = document.documentElement;

  /* ---------- Cyrillic / Latin ---------- */
  var LAT = { 'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'ђ': 'đ', 'е': 'e', 'ж': 'ž', 'з': 'z', 'и': 'i', 'ј': 'j', 'к': 'k', 'л': 'l', 'љ': 'lj', 'м': 'm', 'н': 'n', 'њ': 'nj', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'ћ': 'ć', 'у': 'u', 'ф': 'f', 'х': 'h', 'ц': 'c', 'ч': 'č', 'џ': 'dž', 'ш': 'š', 'я': 'ja', 'є': 'je' };
  var originals = new Map();
  function latin(s) {
    return s.replace(/[\u0400-\u04FF]/g, function (c, i) {
      var low = c.toLowerCase(), out = LAT[low];
      if (!out) return c;
      if (c === low) return out;
      var next = s[i + 1] || '', prev = s[i - 1] || '';
      var caps = function (x) { return /[\u0400-\u04FF]/.test(x) && x !== x.toLowerCase(); };
      return caps(next) || (caps(prev) && !/[\u0400-\u04FF]/.test(next)) ? out.toUpperCase() : out[0].toUpperCase() + out.slice(1);
    });
  }
  // Applies the chosen script to newly added markup too, so call it after every render.
  function applyScript(scope) {
    var toLatin = root.dataset.script === 'latin';
    var walk = document.createTreeWalker(scope || document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = walk.nextNode())) {
      if (n.parentElement.closest('script, style, [data-keep]')) continue;
      if (toLatin && !originals.has(n) && /[\u0400-\u04FF]/.test(n.data)) { originals.set(n, n.data); n.data = latin(n.data); }
      if (!toLatin && originals.has(n)) { n.data = originals.get(n); originals.delete(n); }
    }
  }
  function setScript(lang) {
    root.dataset.script = lang === 'Lat' ? 'latin' : 'cyrillic';
    root.lang = lang === 'Lat' ? 'sr-Latn' : 'sr-Cyrl';
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang); });
    applyScript();
    store.set('lang', lang);
  }
  function render(el, html) { el.innerHTML = html; rtvIcons(el); applyScript(el); }

  /* ---------- Toast ---------- */
  var toast = document.createElement('div'), timer;
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  function say(text, info) {
    render(toast, '<span></span><button type="button" aria-label="Затвори"><i data-icon="x"></i></button>');
    toast.firstChild.textContent = text;
    applyScript(toast);
    toast.className = 'toast on' + (info ? ' info' : '');
    clearTimeout(timer);
    timer = setTimeout(hush, 4000);
  }
  function hush() { toast.classList.remove('on'); }

  /* ---------- Theme ---------- */
  function setTheme(t) {
    root.dataset.theme = t;
    $$('[data-theme-set]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.themeSet === t); });
    store.set('theme', t);
  }

  /* ---------- Mega menu ---------- */
  var nav = $('.nav'), megaBox = $('.mega'), scrim = $('.scrim'), openKey = null;
  function openMega(key) {
    openKey = key;
    $$('button', nav).forEach(function (b) { b.setAttribute('aria-expanded', b.dataset.menu === key); });
    nav.classList.toggle('open', !!key);
    megaBox.hidden = scrim.hidden = !key;
    if (key) render(megaBox, RTV.mega(key));
  }
  function closeMega(focus) {
    if (!openKey) return;
    var b = $('[data-menu="' + openKey + '"]', nav);
    openMega(null);
    if (focus) b.focus();
  }
  scrim.addEventListener('click', function () { closeMega(); });

  /* ---------- Dropdowns (weather, share) ---------- */
  function closeDrops(except) {
    $$('.drop').forEach(function (d) {
      if (d === except || d.hidden) return;
      d.hidden = true;
      d.parentElement.querySelector('[aria-expanded]').setAttribute('aria-expanded', 'false');
    });
  }
  function toggleDrop(btn) {
    var d = btn.parentElement.querySelector('.drop');
    closeDrops(d);
    d.hidden = !d.hidden;
    btn.setAttribute('aria-expanded', !d.hidden);
  }

  /* ---------- Audio player (simulated, there is no recording in the prototype) ---------- */
  var player = $('#player'), LENGTH = 178, SPEEDS = [1, 1.25, 1.5, 2];
  var audio = { at: 0, on: false, speed: 0, volume: 80, last: 0 };
  function clock(s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function drawPlayer() {
    var bars = $$('.wave s', player), done = audio.at / LENGTH * bars.length;
    bars.forEach(function (b, i) { b.classList.toggle('done', i < done); });
    $('.clock', player).textContent = clock(audio.at) + ' / ' + clock(LENGTH);
  }
  function playing(on) {
    audio.on = on;
    audio.last = performance.now();
    var go = $('.go', player);
    go.innerHTML = rtvIcon(on ? 'pause' : 'play').replace('<svg', '<svg width="24" height="24"');
    go.setAttribute('aria-label', on ? 'Паузирај' : 'Пусти');
    dock();
    if (on) requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!audio.on) return;
    audio.at += Math.max(0, now - audio.last) / 1000 * SPEEDS[audio.speed];
    audio.last = now;
    if (audio.at >= LENGTH) { audio.at = 0; playing(false); }
    drawPlayer();
    if (audio.on) requestAnimationFrame(tick);
  }
  function readAloud() {
    audio.at = 0;
    playing(true);
    drawPlayer();
  }
  // The player floats only while audio plays and its own place is out of view.
  var slot = player && player.parentElement, away = false;
  function dock() {
    if (!slot) return;
    var float = audio.on && away;
    // Keep the empty place the same height, so the page does not jump.
    if (float && !player.classList.contains('float')) slot.style.height = slot.offsetHeight + 'px';
    if (!float) slot.style.height = '';
    player.classList.toggle('float', float);
  }
  function watch() {
    if (!slot) return;
    var r = slot.getBoundingClientRect();
    var out = r.bottom <= 0 || r.top >= innerHeight;
    if (out !== away) { away = out; dock(); }
  }
  addEventListener('scroll', watch, { passive: true });
  addEventListener('resize', function () {
    if (player) { player.classList.remove('float'); slot.style.height = ''; away = false; watch(); dock(); }
  });
  if (player) $('.wave', player).addEventListener('click', function (e) {
    var r = this.getBoundingClientRect();
    audio.at = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * LENGTH;
    drawPlayer();
  });

  /* ---------- Gallery ---------- */
  var gallery = $('.gallery'), shot = 0;
  function show(i) {
    var thumbs = $$('.thumbs button', gallery);
    shot = (i + thumbs.length) % thumbs.length;
    var src = $('img', thumbs[shot]), big = $('.pic img', gallery);
    big.src = src.src;
    big.alt = src.alt;
    $('.count', gallery).textContent = (shot + 1) + ' / ' + thumbs.length;
    thumbs.forEach(function (t, n) { t.setAttribute('aria-current', n === shot); });
  }
  if (gallery) gallery.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(shot - 1);
    if (e.key === 'ArrowRight') show(shot + 1);
  });

  /* ---------- Copy link ---------- */
  function copyLink() {
    var done = function () { say('Линк је копиран'); };
    var old = function () {
      var t = document.createElement('textarea');
      t.value = location.href;
      document.body.appendChild(t);
      t.select();
      var ok = document.execCommand('copy');
      t.remove();
      if (ok) done(); else say('Копирање није успело', true);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, old); else old();
  }

  /* ---------- Comments (nothing is sent in the prototype) ---------- */
  var comments = $('#comments'), form = comments && $('form', comments);
  var ERRORS = { name: 'Унеси своје име.', email: 'Унеси исправну e-mail адресу.', text: 'Унеси коментар.' };
  function valid(field) {
    var v = field.value.trim();
    return field.name === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : v !== '';
  }
  function mark(field, bad) {
    var err = $('#' + field.id + '-err');
    err.hidden = !bad;
    err.textContent = bad ? ERRORS[field.name] : '';
    if (bad) { field.setAttribute('aria-invalid', 'true'); field.setAttribute('aria-describedby', err.id); }
    else { field.removeAttribute('aria-invalid'); field.removeAttribute('aria-describedby'); }
    applyScript(err);
  }
  function count() {
    var left = $('.left', form);
    left.textContent = 'Преостали број словних места: ' + (1000 - form.elements.text.value.length);
    applyScript(left);
  }
  function showComments(btn) {
    comments.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    comments.scrollIntoView({ block: 'start' });
    form.elements.name.focus({ preventScroll: true });
  }
  if (form) {
    form.addEventListener('input', function (e) {
      var f = e.target;
      if (f.name === 'text') count();
      if (f.getAttribute('aria-invalid') && valid(f)) mark(f, false);
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null;
      ['name', 'email', 'text'].forEach(function (n) {
        var f = form.elements[n], bad = !valid(f);
        mark(f, bad);
        if (bad && !first) first = f;
      });
      if (first) return first.focus();
      form.reset();
      count();
      say('Коментар је послат. Биће објављен након одобрења.');
    });
  }

  /* ---------- Clicks ---------- */
  function setCity(i) {
    var w = RTV.weather[i];
    $$('.weather').forEach(function (box) {
      render($('.now', box), '<small>' + w[1] + '</small><span>' + w[2] + '°C</span>');
      $('.pill i', box).innerHTML = rtvIcon(w[3]);
      $$('[data-city]', box).forEach(function (b, n) { b.toggleAttribute('aria-current', n === i); if (n === i) b.setAttribute('aria-current', 'true'); });
    });
    closeDrops();
  }

  var SOON = 'Ова страница још није део прототипа';
  // Schedule page: only the third day (Thursday) has content in the design.
  var TODAY = 2, days = $('[data-panel=days]'), schedule = days ? days.innerHTML : '';
  document.addEventListener('click', function (e) {
    var hit = function (s) { return e.target.closest(s); }, b;
    if (!hit('.weather, .share')) closeDrops();

    if (hit('.toast button')) return hush();
    if ((b = hit('[data-theme-set]'))) return setTheme(b.dataset.themeSet);
    if ((b = hit('[data-lang]'))) return /Ћир|Lat/.test(b.dataset.lang) ? setScript(b.dataset.lang) : say('Овај језик још није део прототипа', true);
    if ((b = hit('[data-menu]'))) return b.dataset.menu === openKey ? closeMega() : openMega(b.dataset.menu);
    if (hit('.mega .close')) return closeMega(true);
    if ((b = hit('[data-city]'))) return setCity(+b.dataset.city);
    if ((b = hit('.weather > button, [data-share]'))) return toggleDrop(b);
    if ((b = hit('.menu-btn'))) {
      var open = $('.mobile').classList.toggle('open');
      document.body.classList.toggle('menu-open', open);
      b.setAttribute('aria-expanded', open);
      b.setAttribute('aria-label', open ? 'Затвори мени' : 'Мени');
      b.innerHTML = '<i data-icon="' + (open ? 'x' : 'list') + '"></i>';
      return rtvIcons(b);
    }
    if ((b = hit('.acc button'))) return b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true');
    if ((b = hit('.foot-cols h3 button'))) return b.closest('div').classList.toggle('open');
    if (hit('.side-social .hide, .side-social .show')) {
      var closed = $('.side-social').classList.toggle('closed');
      $('.side-social ' + (closed ? '.show' : '.hide')).focus({ preventScroll: true });
      return store.set('social', closed ? 'closed' : 'open');
    }
    if ((b = hit('[data-tabs] button'))) {
      var box = b.parentElement, all = $$('button', box), i = all.indexOf(b), key = box.dataset.tabs;
      all.forEach(function (t) { t.setAttribute('aria-selected', t === b); });
      var html = key === 'guide' ? RTV.guideRows(i) : key === 'latest' ? RTV.rankRows(i)
        : i === TODAY ? schedule : '<p class="empty">Сатница за овај дан још није унета у прототип.</p>';
      return render($('[data-panel=' + key + ']', box.parentElement), html);
    }
    if ((b = hit('[data-comment]'))) return showComments(b);
    if (hit('[data-read]')) return readAloud();
    if (hit('.player .go')) return playing(!audio.on);
    if ((b = hit('.player .speed'))) { audio.speed = (audio.speed + 1) % SPEEDS.length; b.textContent = SPEEDS[audio.speed] + '×'; return; }
    if ((b = hit('[data-vol]'))) { audio.volume = Math.max(0, Math.min(100, audio.volume + +b.dataset.vol)); return say('Јачина звука: ' + audio.volume + '%', true); }
    if ((b = hit('.gallery .thumbs button'))) return show($$('.thumbs button', gallery).indexOf(b));
    if (hit('.gallery .prev')) return show(shot - 1);
    if (hit('.gallery .next')) return show(shot + 1);
    if (hit('[data-copy]')) { closeDrops(); return copyLink(); }
    if (hit('[data-print]')) return print();
    if ((b = hit('[data-soon]'))) { closeDrops(); return say(b.dataset.soon || SOON, true); }
    if (hit('a[href="#"]')) { e.preventDefault(); say(SOON, true); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeMega(true); closeDrops(); hush(); $$('.side-social button:hover, .side-social button:focus').forEach(function (b) { b.classList.add('tip-off'); }); }
    var t = e.target.closest && e.target.closest('[role=tab]');
    if (t && /^Arrow(Left|Right)$/.test(e.key)) {
      var all = $$('button', t.parentElement), n = all[(all.indexOf(t) + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
      n.focus(); n.click();
    }
  });

  // A tooltip closed with Esc can open again after the pointer or focus leaves.
  $$('.side-social button').forEach(function (b) {
    ['mouseleave', 'blur'].forEach(function (ev) { b.addEventListener(ev, function () { b.classList.remove('tip-off'); }); });
  });

  /* ---------- Start ---------- */
  setTheme(store.get('theme') || 'light');
  setScript(store.get('lang') === 'Lat' ? 'Lat' : 'Ћир');
  var bar = store.get('social');
  if (bar === 'closed' || (!bar && innerWidth < 1400)) $('.side-social').classList.add('closed');
  if (location.hash && $(location.hash)) $(location.hash).scrollIntoView();
  watch();
})();
