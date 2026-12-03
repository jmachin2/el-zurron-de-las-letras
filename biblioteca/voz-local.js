(() => {
  const open = document.getElementById("voice-practice");
  const dialog = document.getElementById("voice-dialog");
  const start = document.getElementById("voice-start");
  const install = document.getElementById("voice-install");
  let checkVersion = 0;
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
