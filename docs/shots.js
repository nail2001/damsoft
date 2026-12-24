// A game's or app's own page: a small screenshot opens big over the page, with the others one step away (arrows, keys or swipe).
// Without script, or in a browser without <dialog>, each one is just a link to its picture.
(function () {
  if (!window.HTMLDialogElement) return;
  var WORDS = {
    en: { close: 'Close', before: 'Previous screenshot', after: 'Next screenshot' },
    es: { close: 'Cerrar', before: 'Captura anterior', after: 'Captura siguiente' },
    ca: { close: 'Tanca', before: 'Captura anterior', after: 'Captura següent' }
  };
  var links = [], at = 0, startX = null;
  var box = document.createElement('dialog');
  box.className = 'big';
  box.innerHTML = '<img alt=""><button type="button" data-do="before">‹</button><button type="button" data-do="after">›</button><button type="button" data-do="close">×</button>';
  document.body.appendChild(box);
  var picture = box.querySelector('img');

  function show(n) {
    at = (n + links.length) % links.length;
    picture.src = links[at].href;
    picture.alt = links[at].querySelector('img').alt;
  }

  function open(link) {
    links = Array.prototype.slice.call(link.parentNode.querySelectorAll('a'));
    var words = WORDS[document.documentElement.lang] || WORDS.en;
    box.querySelectorAll('button').forEach(function (button) {
      var word = words[button.getAttribute('data-do')];
      button.setAttribute('aria-label', word);
      button.title = word;
    });
    show(links.indexOf(link));
    box.showModal();
  }

  document.querySelectorAll('.shots a').forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      open(link);
    });
  });
  // anywhere but the arrows closes it
  box.addEventListener('click', function (event) {
    var what = event.target.getAttribute('data-do');
    if (what === 'before') show(at - 1);
    else if (what === 'after') show(at + 1);
    else box.close();
  });
  box.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') show(at - 1);
    if (event.key === 'ArrowRight') show(at + 1);
  });
  box.addEventListener('touchstart', function (event) { startX = event.touches.length === 1 ? event.touches[0].clientX : null; }, { passive: true });
  box.addEventListener('touchend', function (event) {
    if (startX === null) return;
    var moved = event.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(moved) > 50) show(moved < 0 ? at + 1 : at - 1);
  });
})();
