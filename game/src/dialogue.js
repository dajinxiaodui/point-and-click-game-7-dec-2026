// The Last Light — dialogue box: speaker, typewriter line, click to continue.
// A queue of [speaker, line] pairs plays in order; clicking finishes the
// current line instantly, then advances.

export function createDialogue(elements) {
  const { box, speakerEl, lineEl } = elements;
  let queue = [];
  let typing = null; // interval id while a line is typing out
  let currentText = '';
  let onDone = null;

  function stopTyping() {
    if (typing !== null) {
      clearInterval(typing);
      typing = null;
    }
  }

  function showSpeaker(speaker) {
    speakerEl.textContent = speaker;
  }

  function typeLine(text, done) {
    stopTyping();
    currentText = text;
    lineEl.textContent = '';
    box.classList.remove('empty');
    let i = 0;
    typing = setInterval(() => {
      i += 2;
      lineEl.textContent = text.slice(0, i);
      if (i >= text.length) {
        stopTyping();
        lineEl.textContent = text;
        if (done) done();
      }
    }, 18);
  }

  function next() {
    stopTyping();
    if (queue.length === 0) {
      box.classList.add('empty');
      speakerEl.innerHTML = '&nbsp;';
      lineEl.textContent = '';
      const done = onDone;
      onDone = null;
      if (done) done();
      return;
    }
    const [speaker, text] = queue.shift();
    showSpeaker(speaker);
    typeLine(text, () => { /* line finished; wait for the player's click */ });
  }

  // Play a list of [speaker, line] pairs, then call done when the player
  // has clicked through them all.
  function say(lines, done) {
    stopTyping();
    queue = lines.slice();
    onDone = done || null;
    next();
  }

  // One line on its own.
  function sayOne(pair, done) {
    say([pair], done);
  }

  function advance() {
    // Clicking mid-line finishes it at once; clicking a finished line moves on.
    if (typing !== null) {
      stopTyping();
      lineEl.textContent = currentText;
      return;
    }
    next();
  }

  function busy() {
    return queue.length > 0 || typing !== null || !box.classList.contains('empty');
  }

  box.addEventListener('click', advance);
  box.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      advance();
    }
  });

  return { say, sayOne, advance, busy };
}
