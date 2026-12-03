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
  let advanceTimer;
  let mistakes = 0;
  let finished = false;
  const retry = document.getElementById("voice-retry");
  const next = document.getElementById("voice-next");
  const practicePage = "#el-arrorro-de-rita/3";
  const nextPage = "#el-arrorro-de-rita/4";
  const phrase = "Mamá tararea el arrorró.";
  const advance = () => { if (location.hash === practicePage) location.hash = nextPage; };
  next.onclick = advance;
  function modelReading() {
    readingStatus.textContent = "Lee conmigo: «" + phrase + "» Después, pulsa Página siguiente.";
    next.hidden = false;
    const synth = window.speechSynthesis;
    const voice = synth?.getVoices().find(v => v.localService && /^es(?:-|$)/i.test(v.lang));
    if (voice && typeof SpeechSynthesisUtterance === "function") {
      const message = new SpeechSynthesisUtterance(phrase);
      message.voice = voice;
      message.lang = voice.lang;
      message.rate = 0.8;
      synth.speak(message);
    }
  }
  const supported = Boolean(Recognition && typeof Recognition.available === "function" &&
    "processLocally" in Recognition.prototype);
  function update() {
    open.hidden = !/^#el-arrorro-de-rita(?:\/|$)/.test(location.hash);
    if (open.hidden && dialog.open) dialog.close();
    if (location.hash !== practicePage) {
      clearTimeout(advanceTimer);
      if (active) stop.click();
      reading.hidden = true;
      mistakes = 0;
      finished = false;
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
    retry.hidden = finished;
    readingStatus.textContent = "Micrófono detenido. Puedes volver a pulsar Lee en voz alta.";
  };
  start.onclick = () => {
    if (!supported || start.disabled || !dialog.open || active) return;
    mistakes = 0;
    finished = false;
    clearTimeout(advanceTimer);
    dialog.close();
    location.hash = practicePage;
    listen();
  };
  retry.onclick = listen;
  function listen() {
    if (active || finished) return;
    retry.hidden = true;
    next.hidden = true;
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
          finished = true;
          readingStatus.textContent = "¡Muy bien! Vamos a la página siguiente.";
          advanceTimer = setTimeout(advance, 1500);
          return;
        }
        mistakes++;
        const [words] = readings;
        const index = expected.findIndex((word, i) => word !== words?.[i]);
        const focus = expected[index] || expected.at(-1);
        if (mistakes === 1) {
          readingStatus.textContent = "Ayuda 1. Sigue cada palabra con el dedo y lee despacio.";
        } else if (mistakes === 2) {
          readingStatus.textContent = "Ayuda 2. Practica esta palabra: «" + focus + "». Luego lee la frase entera.";
        } else if (mistakes === 3) {
          readingStatus.textContent = "Ayuda 3. Lee en dos partes: «Mamá tararea» / «el arrorró». Luego júntalas.";
        } else {
          finished = true;
        }
      };
      session.onerror = () => {
        if (active === session) readingStatus.textContent = "No pude escucharte. Revisa el permiso del micrófono o inténtalo otra vez.";
      };
      session.onend = () => {
        if (active !== session) return;
        active = undefined;
        clearTimeout(timer);
        stop.hidden = true;
        retry.hidden = finished;
        if (finished && mistakes > 3) modelReading();
        if (/^(Te escucho|Activando)/.test(readingStatus.textContent)) readingStatus.textContent = "No te oí bien. ¿Lo intentas otra vez?";
      };
      session.start();
    } catch {
      clearTimeout(timer);
      active = undefined;
      stop.hidden = true;
      retry.hidden = false;
      readingStatus.textContent = "No se pudo iniciar el micrófono en modo local.";
    }
  }
})();
