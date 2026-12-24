// The "Did you like it?" box, on each game's page and under each card of the home page: sends the answer to DAMSoft's own Google Sheet (feedback/Code.gs).
// It sends only what the player chose and wrote, their email if they gave one, the game and the page's language. Until SEND_TO is filled in, the box stays hidden.
(function () {
  var SEND_TO = 'https://script.google.com/macros/s/AKfycbwfkM0V-hPvERbTWTGrIWmgbjVl2JFylj5Ftka0dsoPxnhhIyFWsQNOPgqfppl7RWOFpw/exec';
  if (!SEND_TO) return;

  // a game's own page has its box in place
  var own = document.querySelector('.tell');
  if (own) {
    start(own);
    // the game's own question, at its end, opens the page with the answer: it is chosen here, and sent only if the player presses Send
    var answer = (location.search.match(/[?&]liked=(yes|so-so|no)(&|$)/) || [])[1];
    if (answer) {
      own.querySelector('input[name="liked"][value="' + answer + '"]').checked = true;
      window.addEventListener('load', function () { own.scrollIntoView({ block: 'center' }); });
    }
  }

  // on the home page, each card's talk balloon opens and closes a box under it
  var balloons = document.querySelectorAll('.ask');
  for (var b = 0; b < balloons.length; b++) {
    balloons[b].hidden = false;
    balloons[b].addEventListener('click', function () { toggle(this); });
  }

  function toggle(balloon) {
    var card = balloon.closest('.game'), game = balloon.getAttribute('data-game'), box = card.querySelector('.tell');
    if (box) box.hidden = !box.hidden;
    else {
      box = document.getElementById('tell').content.firstElementChild.cloneNode(true);
      box.querySelector('form').setAttribute('data-game', game);
      var policy = box.querySelector('.policy');
      policy.setAttribute('data-go', game + '/privacy/');
      policy.href = game + '/privacy/?lang=' + document.documentElement.lang;
      card.appendChild(box);
      start(box);
    }
    balloon.setAttribute('aria-expanded', String(!box.hidden));
    if (!box.hidden) box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function start(box) {
    var form = box.querySelector('form'), button = form.querySelector('button');
    box.hidden = false;

    function say(name) {
      var notes = box.querySelectorAll('[data-note]');
      for (var i = 0; i < notes.length; i++) notes[i].hidden = notes[i].getAttribute('data-note') !== name;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var liked = form.querySelector('input[name="liked"]:checked');
      var text = form.elements.text.value.trim();
      if (!liked && !text) return say('empty');
      button.disabled = true;
      say('sending');
      var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 20000);
      // plain text, so the browser sends it to Google's address without asking first
      fetch(SEND_TO, { method: 'POST', credentials: 'omit', signal: stop.signal, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({
        game: form.getAttribute('data-game'), language: document.documentElement.lang, liked: liked ? liked.value : '', text: text, email: form.elements.email.value.trim(), website: form.elements.website.value
      }) }).then(function (answer) { return answer.json(); }).then(function (answer) {
        if (!answer.ok) throw new Error('not saved');
        form.hidden = true;
        say('thanks');
      }).catch(function () {
        button.disabled = false;
        say('failed');
      }).then(function () { clearTimeout(timer); });
    });
  }
})();
