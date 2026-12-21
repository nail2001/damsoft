// Shows the page in one language: the one in the link (?lang=ca), else the one chosen before, else the browser's
// (Catalan, Spanish or English), else English. A page offers the languages it has a data-title-<lang> for; one it
// lacks falls back to Spanish for Catalan, else to English.
// Elements marked data-l="en", "es" or "ca" belong to a language; without script, all show.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var code = (navigator.language || 'en').slice(0, 2);
  var browser = code === 'ca' || code === 'es' ? code : 'en';

  function offers(lang) { return root.hasAttribute('data-title-' + lang); }

  function show(lang) {
    if (!offers(lang)) lang = lang === 'ca' && offers('es') ? 'es' : 'en';
    root.classList.remove('en', 'es', 'ca');
    root.classList.add('js', lang);
    root.lang = lang;
    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;
    var buttons = document.querySelectorAll('.langs button');
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-set') === lang));
    // the games played in the browser start in the page's language
    var plays = document.querySelectorAll('a[data-play]');
    for (var j = 0; j < plays.length; j++) plays[j].setAttribute('href', plays[j].getAttribute('data-play') + '?lang=' + lang);
  }

  var linked = (location.search.match(/[?&]lang=(en|es|ca)/) || [])[1];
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
