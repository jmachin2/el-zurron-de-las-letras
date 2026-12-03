(() => {
  const open = document.getElementById("voice-practice");
  const dialog = document.getElementById("voice-dialog");
  const start = document.getElementById("voice-start");
  const status = document.getElementById("voice-status");
  const Recognition = window.SpeechRecognition;
  const localOptions = {langs: ["es-ES"], processLocally: true};
  const expected = ["mamá", "tararea", "el", "arrorró"];
  let active;
  const supported = Boolean(Recognition && typeof Recognition.available === "function" &&
    "processLocally" in Recognition.prototype);
  function update() {
    open.hidden = !/^#el-arrorro-de-rita(?:\/|$)/.test(location.hash);
    if (open.hidden && dialog.open) dialog.close();
  }
  update();
  window.addEventListener("hashchange", update);
  open.onclick = async () => {
    start.disabled = true;
    status.textContent = "Comprobando si este dispositivo puede escuchar en español.";
    dialog.showModal();
    try {
      const ready = supported && await Recognition.available(localOptions) === "available";
      start.disabled = !ready;
      status.textContent = ready ? "Pulsa Empezar a leer y lee la frase." :
        "Este navegador necesita tener disponible el reconocimiento local en español para escuchar.";
    } catch {
      status.textContent = "La lectura en voz alta no está disponible en este dispositivo.";
    }
  };
  dialog.addEventListener("close", () => {
    if (active) {
      const session = active;
      active = undefined;
      session.abort();
    }
    status.textContent = "";
  });
  start.onclick = () => {
    if (!supported || start.disabled || !dialog.open || active) return;
    const session = new Recognition();
    session.lang = localOptions.langs[0];
    session.processLocally = true;
    if (session.processLocally !== true) {
      status.textContent = "La lectura en voz alta no está disponible en este dispositivo.";
      return;
    }
    session.maxAlternatives = 3;
    session.interimResults = false;
    session.continuous = false;
    active = session;
    start.disabled = true;
    status.textContent = "Te escucho…";
    session.onresult = event => {
      if (active !== session || !dialog.open) return;
      const readings = Array.from(event.results[0], item =>
        item.transcript.toLocaleLowerCase("es").normalize("NFC").match(/[\p{L}]+/gu) || []);
      if (readings.some(words => words.join(" ") === expected.join(" "))) {
        status.textContent = "¡Has leído la frase completa!";
        return;
      }
      const [words] = readings;
      const differences = words?.length === expected.length ?
        expected.filter((word, i) => word !== words[i]) : [];
      status.textContent = differences.length === 1 ?
        "Revisa esta palabra: " + differences[0] + ". Lee la frase otra vez." :
        "No te oí con claridad. ¿Lees la frase otra vez?";
    };
    session.onerror = () => {
      if (active === session) status.textContent = "No pude escucharte. Revisa el permiso del micrófono o inténtalo otra vez.";
    };
    session.onend = () => {
      if (active !== session) return;
      active = undefined;
      start.disabled = false;
      if (status.textContent === "Te escucho…") status.textContent = "No te oí bien. ¿Lo intentas otra vez?";
    };
    try { session.start(); }
    catch {
      active = undefined;
      start.disabled = false;
      status.textContent = "No se pudo iniciar el micrófono en modo local.";
    }
  };
})();
