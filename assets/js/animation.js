$(function () {
  $('.type-cycle').each(function () {
    const $el      = $(this);
    const words    = $el.text().trim().split('|');   // ['Apple','Banana',...]
    let   wordIdx  = 0;          // current word index
    let   charIdx  = 0;          // current character index inside the word
    let   isTyping = true;       // true = typing, false = deleting
    const typeSpeed   = 120;     // ms per character while typing
    const deleteSpeed = 80;      // ms per character while deleting
    const pauseTime   = 1500;    // ms to wait after a word is fully typed

    $el.empty();                 // start with an empty span

    function step() {
      const word = words[wordIdx];

      if (isTyping) {
        // ---- TYPE ----
        $el.text(word.substring(0, charIdx + 1));
        charIdx++;

        if (charIdx === word.length) {
          // word fully typed → pause, then start deleting
          isTyping = false;
          setTimeout(step, pauseTime);
          return;
        }
      } else {
        // ---- DELETE ----
        $el.text(word.substring(0, charIdx));
        charIdx--;

        if (charIdx < 0) {
          // word fully deleted → move to next word
          wordIdx = (wordIdx + 1) % words.length;
          isTyping = true;
          setTimeout(step, typeSpeed);
          return;
        }
      }

      // schedule next step
      setTimeout(step, isTyping ? typeSpeed : deleteSpeed);
    }

    // tiny start delay
    setTimeout(step, 500);
  });
});