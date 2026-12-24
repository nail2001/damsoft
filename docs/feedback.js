// The "Did you like it?" box on each game's page: sends the answer to DAMSoft's own Google Sheet (feedback/Code.gs).
// It sends only what the player chose and wrote, their email if they gave one, the game and the page's language. Until SEND_TO is filled in, the box stays hidden.
(function () {
  var SEND_TO = 'https://script.google.com/macros/s/AKfycbwfkM0V-hPvERbTWTGrIWmgbjVl2JFylj5Ftka0dsoPxnhhIyFWsQNOPgqfppl7RWOFpw/exec';
  var box = document.querySelector('.tell');
  if (!box || !SEND_TO) return;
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
})();
