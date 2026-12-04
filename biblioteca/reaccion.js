let reactionTimer;
let reactionAudio;
function showReaction(correct, message) {
  const clue = document.getElementById("clue-dialog");
  const surface = clue.open ? clue : document.getElementById("reader");
  const reaction = document.getElementById("book-reaction");
  surface.append(reaction);
  reaction.classList.toggle("reaction-success", correct);
  reaction.querySelector("img").src = correct ? "zurrin.webp?v=canarias" : "zurronin-triste.webp?v=canarias";
  reaction.querySelector("p").textContent = message;
  reaction.hidden = false;
  clearTimeout(reactionTimer);
  reactionTimer = setTimeout(() => { reaction.hidden = true; }, 2300);
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    reactionAudio ||= new Audio();
    reactionAudio.resume().catch(() => {});
    const start = reactionAudio.currentTime;
    const notes = correct ? [784, 988, 1175, 1568] : [392, 330, 262];
    notes.forEach((pitch, i) => {
      const tone = reactionAudio.createOscillator();
      const volume = reactionAudio.createGain();
      const time = start + i * (correct ? .09 : .15);
      tone.type = correct ? "sine" : "triangle";
      tone.frequency.value = pitch;
      volume.gain.setValueAtTime(.001, time);
      volume.gain.exponentialRampToValueAtTime(.12, time + .025);
      volume.gain.exponentialRampToValueAtTime(.001, time + .32);
      tone.connect(volume).connect(reactionAudio.destination);
      tone.start(time);
      tone.stop(time + .33);
    });
  } catch {
    // Visual feedback remains available even when audio is blocked.
  }
}
window.addEventListener("hashchange", () => {
  document.getElementById("book-reaction").hidden = true;
});
