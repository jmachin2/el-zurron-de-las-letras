(() => {
  const open = document.getElementById("voice-practice");
  const dialog = document.getElementById("voice-dialog");
  const start = document.getElementById("voice-start");
  const install = document.getElementById("voice-install");
  let checkVersion = 0;
  const reading = document.getElementById("voice-reading");
  const readingStatus = document.getElementById("voice-reading-status");
  const stop = document.getElementById("voice-stop");
  const status = document.getElementById("voice-status");
  const Recognition = window.SpeechRecognition;
  const localOptions = {langs: ["es-ES"], processLocally: true};
  const expected = ["mamá", "tararea", "el", "arrorró"];
  let active;
  let timer;
  const supported = Boolean(Recognition && typeof Recognition.available === "function" &&
    "processLocally" in Recognition.prototype);
  function update() {
    open.hidden = !/^#el-arrorro-de-rita(?:\/|$)/.test(location.hash);
    if (open.hidden) {
      if (dialog.open) dialog.close();
      if (active) stop.click();
      reading.hidden = true;
    }
  }
  update();
  window.addEventListener("hashchange", update);
  async function checkLocal() {
    const version = ++checkVersion;
    start.disabled = true;
    install.hidden = true;
    status.textContent = "Comprobando el reconocimiento local en español…";
    try {
      const state = supported ? await Recognition.available(localOptions) : "unavailable";
      if (version !== checkVersion || !dialog.open) return;
      start.disabled = state !== "available";
      install.hidden = !["downloadable", "downloading"].includes(state) ||
        typeof Recognition.install !== "function";
      status.textContent = state === "available" ? "Pulsa Empezar a leer y lee la frase." :
        !install.hidden ? "El paquete de español se puede instalar en este dispositivo." :
        "El reconocimiento local en español no está disponible aquí. Consulta los pasos de ayuda.";
    } catch {
      if (version === checkVersion && dialog.open) status.textContent =
        "No se pudo comprobar el reconocimiento local. Abre el libro directamente en el navegador.";
    }
  }
  open.onclick = () => {
    dialog.showModal();
    checkLocal();
  };
  install.onclick = async () => {
    const version = checkVersion;
    install.disabled = true;
    status.textContent = "Instalando español en este dispositivo…";
    try {
      if (await Recognition.install(localOptions)) {
        if (dialog.open && version === checkVersion) await checkLocal();
        return;
      }
      throw new Error("Installation incomplete");
    } catch {
      if (dialog.open && version === checkVersion) status.textContent =
        "No se pudo instalar español. Comprueba tu conexión y vuelve a intentarlo.";
    } finally {
      install.disabled = false;
    }
  };
  dialog.addEventListener("close", () => {
    checkVersion++;
    status.textContent = "";
  });
  stop.onclick = () => {
    if (!active) return;
    const session = active;
    active = undefined;
    clearTimeout(timer);
    session.abort();
    stop.hidden = true;
    readingStatus.textContent = "Micrófono detenido. Puedes volver a pulsar Lee en voz alta.";
  };
  start.onclick = () => {
    if (!supported || start.disabled || !dialog.open || active) return;
    dialog.close();
    location.hash = "#el-arrorro-de-rita/3";
    reading.hidden = false;
    stop.hidden = true;
    readingStatus.textContent = "Activando el micrófono…";
    reading.scrollIntoView({block: "nearest"});
    try {
      const session = new Recognition();
      session.lang = localOptions.langs[0];
      session.processLocally = true;
      if (session.processLocally !== true) {
        readingStatus.textContent = "El micrófono no se puede activar en modo local.";
        return;
      }
      session.maxAlternatives = 3;
      session.interimResults = false;
      session.continuous = false;
      stop.hidden = false;
      active = session;
      start.disabled = true;
      session.onaudiostart = () => {
        if (active === session) readingStatus.textContent = "Te escucho… Lee la frase y haz una pausa.";
      };
      timer = setTimeout(() => {
        if (active !== session) return;
        stop.click();
        readingStatus.textContent = "No recibí una lectura. Comprueba el micrófono y vuelve a intentarlo.";
      }, 18000);
      session.onresult = event => {
        if (active !== session) return;
        const readings = Array.from(event.results[0], item =>
          item.transcript.toLocaleLowerCase("es").normalize("NFC").match(/[\p{L}]+/gu) || []);
        if (readings.some(words => words.join(" ") === expected.join(" "))) {
          readingStatus.textContent = "¡Has leído la frase completa!";
          return;
        }
        const [words] = readings;
        const differences = words?.length === expected.length ?
          expected.filter((word, i) => word !== words[i]) : [];
        readingStatus.textContent = differences.length === 1 ?
          "Revisa esta palabra: " + differences[0] + ". Lee la frase otra vez." :
          "No te oí con claridad. ¿Lees la frase otra vez?";
      };
      session.onerror = () => {
        if (active === session) readingStatus.textContent = "No pude escucharte. Revisa el permiso del micrófono o inténtalo otra vez.";
      };
      session.onend = () => {
        if (active !== session) return;
        active = undefined;
        clearTimeout(timer);
        stop.hidden = true;
        if (/^(Te escucho|Activando)/.test(readingStatus.textContent)) readingStatus.textContent = "No te oí bien. ¿Lo intentas otra vez?";
      };
      session.start();
    } catch {
      clearTimeout(timer);
      active = undefined;
      stop.hidden = true;
      readingStatus.textContent = "No se pudo iniciar el micrófono en modo local.";
    }
  };
})();
