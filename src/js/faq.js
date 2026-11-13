/* FAQ accordion */
(function () {
  if (window.matchMedia('(min-width: 1320px)').matches && !document.querySelector('.faq-item[open]') && !document.querySelector('[data-faq-closed]')) {
    var first = document.querySelector('.faq-item:nth-child(5)');
    if (first) first.open = true;
  }

  var KEEP_MS = 400;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var frame = null;
  var stop = function () { if (frame) { cancelAnimationFrame(frame); frame = null; } };

  document.addEventListener('click', function (e) {
    var summary = e.target.closest && e.target.closest('.faq-item > summary');
    if (!summary || reduce.matches) return;
    stop();
    var top = summary.getBoundingClientRect().top;
    var until = performance.now() + KEEP_MS;
    var tick = function (now) {
      var delta = summary.getBoundingClientRect().top - top;
      if (Math.abs(delta) > 0.5) window.scrollBy(0, delta);
      frame = now < until ? requestAnimationFrame(tick) : null;
    };
    frame = requestAnimationFrame(tick);
  });
  ['wheel', 'touchstart', 'keydown'].forEach(function (type) { window.addEventListener(type, stop, { passive: true }); });
})();
