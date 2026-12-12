// Shows the page in one language: the one in the link (?lang=es), else the one chosen before, else the browser's
// (Spanish or English), else English.
// Elements marked data-l="en" or data-l="es" belong to a language; without script, both show.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var browser = (navigator.language || 'en').slice(0, 2) === 'es' ? 'es' : 'en';

  function show(lang) {
    root.classList.remove('en', 'es');
    root.classList.add('js', lang);
    root.lang = lang;
    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;
    var buttons = document.querySelectorAll('.langs button');
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-set') === lang));
  }

  var linked = (location.search.match(/[?&]lang=(en|es)/) || [])[1];
  show(linked || saved || browser);
  document.addEventListener('DOMContentLoaded', function () {
    show(root.lang);
    var buttons = document.querySelectorAll('.langs button');
    for (var i = 0; i < buttons.length; i++) buttons[i].addEventListener('click', function () {
      var lang = this.getAttribute('data-set');
      try { localStorage.setItem('lang', lang); } catch (e) {}
      show(lang);
    });
  });
})();
