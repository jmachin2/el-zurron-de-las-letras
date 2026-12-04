(() => {
  const songs = document.getElementById("zurron-songs");
  const players = [...songs.querySelectorAll("audio")];
  for (const player of players) {
    player.addEventListener("play", () => {
      for (const other of players) if (other !== player) other.pause();
    });
  }
  function pauseSongs() {
    players.forEach(player => player.pause());
  }
  songs.addEventListener("toggle", () => { if (!songs.open) pauseSongs(); });
  window.addEventListener("hashchange", () => {
    if (document.getElementById("library").hidden) pauseSongs();
  });
})();
