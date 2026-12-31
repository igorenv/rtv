/* Icon motion on mouse hover and keyboard focus. No libraries (Web Animations API).
   Sun and moon use the timing of phosphor-animated.com (MIT); the rest are written in the same spirit.
   Off when the reader asks for reduced motion. */
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var OUT = 'cubic-bezier(.22, 1, .36, 1)';
  var steps = function (list) { return list.map(function (t) { return { transform: t }; }); };
  function run(el, frames, ms, delay) {
    el.animate(frames, { duration: ms, delay: delay || 0, easing: 'ease-in-out' });
  }
  function all(svg, t, ms) { run(svg, steps(t), ms || 500); }

  var nudge = function (x, y) {
    return function (s) { all(s, ['translate(0,0)', 'translate(' + x + 'px,' + y + 'px)', 'translate(0,0)', 'translate(' + x / 2 + 'px,' + y / 2 + 'px)', 'translate(0,0)'], 600); };
  };
  var pop = function (s) { all(s, ['scale(1)', 'scale(1.18)', 'scale(.96)', 'scale(1)']); };
  var swing = function (s) { all(s, ['rotate(0)', 'rotate(-12deg)', 'rotate(8deg)', 'rotate(-4deg)', 'rotate(0)'], 700); };
  var rock = function (s) {
    s.animate([{ transform: 'rotate(0)', offset: 0, easing: 'ease-out' }, { transform: 'rotate(-7.6deg)', offset: .18, easing: 'ease-in-out' },
      { transform: 'rotate(4deg)', offset: .48, easing: 'ease-in-out' }, { transform: 'rotate(-2.1deg)', offset: .74, easing: OUT },
      { transform: 'rotate(0)', offset: 1 }], { duration: 1280 });
  };
  var drift = function (s) { all(s, ['translateX(0)', 'translateX(2px)', 'translateX(-2px)', 'translateX(0)'], 900); };
  var fall = function (s) { all(s, ['translateY(0)', 'translateY(2px)', 'translateY(-1px)', 'translateY(0)'], 700); };
  var turn = function (deg) { return function (s) { all(s, ['rotate(0)', 'rotate(' + deg + 'deg)'], 400); }; };

  var MOVES = {
    sun: function (s) {
      s.querySelectorAll('[data-p]').forEach(function (p) {
        p.style.transformOrigin = '128px 128px';
      });
      run(s.querySelector('[data-p=core]'), steps(['scale(1)', 'scale(1.08)', 'scale(1)']), 544);
      s.querySelectorAll('[data-p=ray]').forEach(function (r, i) {
        run(r, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.09)', opacity: .4 }, { transform: 'scale(1)', opacity: 1 }], 544, 96 + i * 88.5);
      });
    },
    'w-sun': function (s) { all(s, ['rotate(0)', 'rotate(90deg)'], 800); },
    moon: rock, 'w-moon': rock,
    list: function (s) {
      s.querySelectorAll('[data-p=row]').forEach(function (l, i) { run(l, steps(['translateX(0)', 'translateX(16px)', 'translateX(0)']), 400, i * 80); });
    },
    x: turn(90),
    // religious symbols stay still
    cross: null, orthodox: null, 'star-of-david': null, 'star-and-crescent': null,
    'arrow-up': nudge(0, -3), 'arrow-right': nudge(3, 0),
    'caret-up': nudge(0, -2), 'caret-down': nudge(0, 2), 'caret-left': nudge(-2, 0), 'caret-right': nudge(2, 0),
    'paper-plane-tilt': nudge(3, -3), 'pencil-simple-line': swing, printer: fall,
    link: swing, 'magnifying-glass': function (s) { all(s, ['translate(0,0) rotate(0)', 'translate(1px,-2px) rotate(-10deg)', 'translate(-1px,1px) rotate(6deg)', 'translate(0,0) rotate(0)'], 700); },
    play: pop, pause: pop, 'play-circle': pop, 'speaker-high': pop, 'speaker-low': pop,
    'hand-heart': function (s) { all(s, ['scale(1)', 'scale(1.14)', 'scale(1)', 'scale(1.1)', 'scale(1)'], 700); },
    users: fall, drop: fall, wind: drift,
    'w-cloud': drift, 'cloud-fog': drift, 'w-cloud-fog': drift, 'rainbow-cloud': drift,
    'w-cloud-sun': drift, 'w-cloud-moon': drift,
    'cloud-rain': fall, 'cloud-snow': fall, 'w-cloud-sun-rain': fall,
    'x-social': pop
  };

  var ICONS = 'svg[data-ic], .social a img';
  var HOST = 'a, button, li';
  function host(el) { return el.closest(HOST) || el.closest('i'); }
  function play(h) {
    if (calm.matches || !Element.prototype.animate) return;
    h.querySelectorAll(ICONS).forEach(function (s) {
      // icons inside a nested link or button belong to that one
      if (host(s) !== h || (s.getAnimations && s.getAnimations({ subtree: true }).length)) return;
      var motion = MOVES[s.dataset.ic];
      if (motion !== null) (motion || pop)(s);
    });
  }
  document.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse') return;
    var h = e.target.closest(HOST) || e.target.closest('i[data-icon]');
    if (h && !h.contains(e.relatedTarget)) play(h);
  });
  document.addEventListener('focusin', function (e) {
    if (e.target.matches(':focus-visible')) play(e.target);
  });
})();
