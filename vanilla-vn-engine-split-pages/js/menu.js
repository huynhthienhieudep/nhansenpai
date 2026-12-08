(() => {
  const bgm = document.querySelector("#bgm");
  const clickSfx = document.querySelector("#button-sfx");
  let audioStarted = false;

  function startAudio() {
    if (audioStarted) return;
    audioStarted = true;
    if (bgm) {
      bgm.volume = 0.5;
      const p = bgm.play();
      if (p && p.catch) p.catch(() => {});
    }
  }

  function clickSound() {
    if (!clickSfx) return;
    clickSfx.currentTime = 0;
    clickSfx.volume = 0.75;
    const p = clickSfx.play();
    if (p && p.catch) p.catch(() => {});
  }

  document.addEventListener("pointerdown", startAudio, { once: true });
  document.querySelectorAll(".menu-button").forEach(button => {
    button.addEventListener("click", clickSound);
  });
})();
