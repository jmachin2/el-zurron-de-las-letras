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
  const pages = BOOKS.find(item => item.id === "el-arrorro-de-rita").alts;
  const wordsOf = text => text.toLocaleLowerCase("es").normalize("NFC").match(/[\p{L}]+/gu) || [];
  let guided = false;
  let paused = false;
  let resumeTimer;
  let generation = 0;
  function continueListening() {
    clearTimeout(resumeTimer);
    const token = generation;
    resumeTimer = setTimeout(() => {
      if (token === generation && guided && !paused && location.hash === routePrefix + currentPage) listen();
    }, 850);
  }
  let currentPage;
  let active;
  let timer;
  let advanceTimer;
  let mistakes = 0;
  let finished = false;
  const retry = document.getElementById("voice-retry");
  const next = document.getElementById("voice-next");
  const routePrefix = "#el-arrorro-de-rita/";
  const pageNumber = () => Number(location.hash.slice(routePrefix.length));
  const advance = () => {
    if (guided && location.hash === routePrefix + currentPage) location.hash = routePrefix + (currentPage + 1);
  };
  next.onclick = advance;
  const instructionRate = 0.30;
  const readingRate = 0.30;
  const synth = window.speechSynthesis;
  let speechVersion = 0;
  function speak(text, role, done = () => {}) {
    const version = ++speechVersion;
    const voices = (synth?.getVoices() || []).filter(v => v.localService && /^es(?:-|$)/i.test(v.lang));
    const readingVoice = voices.find(v => /^es-ES$/i.test(v.lang)) || voices[0];
    const voice = role === "reading" ? readingVoice :
      (voices.find(v => v.voiceURI !== readingVoice?.voiceURI) || readingVoice);
    if (!voice || typeof SpeechSynthesisUtterance !== "function") {
      done();
      return;
    }
    const message = new SpeechSynthesisUtterance(text);
    message.voice = voice;
    message.lang = voice.lang;
    message.rate = role === "reading" ? readingRate : instructionRate;
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      done();
    };
    const timeout = setTimeout(() => {
      settled = true;
      if (version === speechVersion && (synth.speaking || synth.pending)) synth.cancel();
      done();
    }, Math.max(12000, text.length * 320));
    message.onend = finish;
    message.onerror = finish;
    try { synth.speak(message); }
    catch { finish(); }
  }
  function modelReading(phrase) {
    readingStatus.textContent = "Lee conmigo: «" + phrase + "» Después, pulsa Página siguiente.";
    next.hidden = false;
    const page = currentPage;
    speak(phrase, "reading", () => {
      if (guided && currentPage === page && location.hash === routePrefix + page) {
        speak("Ahora, pasa a la página siguiente.", "instructions");
      }
    });
  }
  const supported = Boolean(Recognition && typeof Recognition.available === "function" &&
    "processLocally" in Recognition.prototype);
  function update() {
    open.hidden = !/^#el-arrorro-de-rita(?:\/|$)/.test(location.hash);
    if (open.hidden && dialog.open) dialog.close();
    const page = pageNumber();
    if (!open.hidden && page === currentPage) return;
    clearTimeout(advanceTimer);
    clearTimeout(resumeTimer);
    generation++;
    synth?.cancel();
    retry.disabled = false;
    if (active) {
      const previous = active;
      active = undefined;
      clearTimeout(timer);
      previous.abort();
    }
    if (open.hidden || !Number.isInteger(page) || page < 1 || page > pages.length) guided = false;
    currentPage = page;
    reading.hidden = !guided;
    mistakes = 0;
    finished = false;
    stop.hidden = !guided || paused || page === 1;
    next.hidden = true;
    retry.hidden = !guided || !paused || page === 1;
    retry.textContent = "Leer esta página";
    if (guided) readingStatus.textContent = page === 1 ?
      "Esta es la portada. Pasa a una página para leer conmigo." :
      "Mira la página. En un momento te escucho.";
    if (guided && page > 1 && !paused) continueListening();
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
    if (!active) {
      synth?.cancel();
      speak("Pulsa Empezar a leer. Cuando veas Te escucho, lee la frase en voz alta. Al terminar, haz una pausa.", "instructions");
    }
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
    paused = true;
    generation++;
    clearTimeout(timer);
    clearTimeout(resumeTimer);
    clearTimeout(advanceTimer);
    const session = active;
    active = undefined;
    session?.abort();
    synth?.cancel();
    stop.hidden = true;
    retry.hidden = finished;
    next.hidden = !finished;
    retry.disabled = false;
    retry.textContent = "Reanudar escucha";
    readingStatus.textContent = "Escucha en pausa.";
  };
  start.onclick = () => {
    if (!supported || start.disabled || !dialog.open || active) return;
    mistakes = 0;
    finished = false;
    clearTimeout(advanceTimer);
    synth?.cancel();
    dialog.close();
    guided = true;
    paused = false;
    const page = pageNumber();
    currentPage = Number.isInteger(page) && page >= 2 && page <= pages.length ? page : 2;
    location.hash = routePrefix + currentPage;
    listen();
  };
  retry.onclick = () => { paused = false; listen(); };
  function listen() {
    if (!guided || paused || active || finished || currentPage < 2 || !pages[currentPage - 1]) return;
    synth?.cancel();
    const phrase = pages[currentPage - 1];
    const expected = wordsOf(phrase);
    retry.textContent = "Volver a leer";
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
      }, 30000);
      const listeningPage = currentPage;
      let receivedResult = false;
      session.onresult = event => {
        if (active !== session || receivedResult || location.hash !== routePrefix + listeningPage) return;
        receivedResult = true;
        const readings = Array.from(event.results[0], item =>
          item.transcript.toLocaleLowerCase("es").normalize("NFC").match(/[\p{L}]+/gu) || []);
        if (readings.some(words => words.join(" ") === expected.join(" "))) {
          finished = true;
          readingStatus.textContent = "¡Muy bien! Vamos a la página siguiente.";
          clearTimeout(advanceTimer);
          advanceTimer = setTimeout(() => {
            if (currentPage === listeningPage && location.hash === routePrefix + listeningPage) advance();
          }, 1500);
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
          const parts = phrase.split(/\s+/u);
          const middle = Math.ceil(parts.length / 2);
          readingStatus.textContent = "Ayuda 3. Lee en dos partes: «" + parts.slice(0,middle).join(" ") +
            "» / «" + parts.slice(middle).join(" ") + "». Luego júntalas.";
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
        if (finished && mistakes > 3) modelReading(phrase);
        if (readingStatus.textContent.startsWith("Ayuda ")) {
          retry.hidden = true;
          stop.hidden = false;
          const token = generation;
          speak(readingStatus.textContent, "instructions", () => {
            if (token === generation && guided && !paused) continueListening();
          });
        }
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
