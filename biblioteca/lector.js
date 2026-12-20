"use strict";
const get = id => document.getElementById(id);
const shelf = get("shelf"), page = get("page"), stage = get("stage");
const christmasCollection = "El Zurrón en Navidad";
const readableBooks = BOOKS.filter(book => book.type === "Decodificables" || book.letter === christmasCollection || book.type === "Exploradores");
const categoryFor = label => label === christmasCollection ? "navidad" : label === thematicCollection ? "topics" : EXPLORER_LEVELS.includes(label) ? "exploradores" : "letters";
const printAsMini = item => !!item && item.pages.length === 8 &&
  ["letters", "navidad"].includes(categoryFor(item.letter));
const printAsA4 = item => !!item && categoryFor(item.letter) === "letters" && !printAsMini(item);
const reader = get("reader"), fullscreen = get("fullscreen");
const filters = get("filters");
const thematicCollection = "Leo lo que me interesa";
const thematicLabel = "Mis temas de interés";
const labels = readableBooks.map(item => item.letter);
const availableLetters = [...new Set([...BOOKS.filter(item => item.type === "Cartilla").map(item => item.letter), ...labels])]
  .filter(label => label !== thematicCollection && labels.includes(label));
availableLetters.push(thematicCollection);
let selectedLetter = "";
let selectedCategory = "";
let explorerTheme = "";
const booksById = new Map(readableBooks.map(book => [book.id, book]));
let book, index = 0, touchX, touchY;
let progress = {};
try { progress = JSON.parse(localStorage.getItem("zurron-lecturas-v1")) || {}; } catch {}
const normalize = value => value.toLocaleLowerCase("es").normalize("NFD").replace(/\p{M}/gu, "");
const path = (id, i) => "#" + id + "/" + (i + 1);
function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}
for(const [id,data] of Object.entries(ACTIVIDADES)) QUESTIONS[id]=data.questions;
const sequenceIndex = item => item.pages.length+1;
const sectionIndex=(item,section)=>({read:0,quiz:item.pages.length,order:sequenceIndex(item),phonology:sequenceIndex(item)+1,dictation:sequenceIndex(item)+2,vocabulary:sequenceIndex(item)+3})[section];
const lengthOf=item=>sectionIndex(item,"vocabulary")+1;
const sectionAt=(item,i)=>i<item.pages.length?"read":i===item.pages.length?"quiz":i===sequenceIndex(item)?"order":i===sectionIndex(item,"phonology")?"phonology":i===sectionIndex(item,"dictation")?"dictation":"vocabulary";
function saveProgress(){try{localStorage.setItem("zurron-lecturas-v1",JSON.stringify(progress));}catch{}}
function markActivity(item,kind){
 const saved=progress[item.id]||{};
 progress[item.id]={...saved,checks:{...saved.checks,[kind]:true},time:Date.now()};
 saveProgress();if(book===item)updateChecks(item);
}
function updateChecks(item){
 const saved=progress[item.id]||{},checks=saved.checks||{};
 const done=activitySteps.filter(k=>checks[k]).length;
 get("activity-checks").hidden=false;
 get("activity-checks").textContent=done+" de 6 actividades completadas";
 for(const button of get("r-sections").querySelectorAll("button[data-section]")){
  const k=button.dataset.section;
  const complete=k==="read"?saved.readFinished:checks[k];
  button.textContent=activityNames[k]+(complete?" ✓":"");
  button.classList.toggle("activity-completed",Boolean(complete));
 }
}

function renderShelf() {
  if (!selectedCategory) return;
  const query = normalize(get("search").value.trim());
  const matches = readableBooks.filter(item => categoryFor(item.letter) === selectedCategory && (!selectedLetter || item.letter === selectedLetter) && (!explorerTheme || selectedCategory !== "exploradores" || item.theme === explorerTheme) &&
    (selectedCategory === "letters" && (/^[a-z]$/u.test(query) || query === "rr") ? normalize(item.letter) === query : normalize(item.title + " " + item.letter + " " + (item.theme || "") + " " + (item.subcollection || "") + " " + (item.subject || "") + (item.letter === thematicCollection ? " " + thematicLabel : "")).includes(query)));
  get("count").textContent = matches.length ? matches.length + (matches.length === 1 ? " lectura" : " lecturas") : "No hay lecturas con esa búsqueda.";
  const sections = new Map();
  for (const item of matches) {
    if (!sections.has(item.letter)) sections.set(item.letter, []);
    sections.get(item.letter).push(item);
  }
  const letters = availableLetters.filter(letter => sections.has(letter));
  const rendered = letters.map(letter => {
    const section = element("section", "shelf-letter");
    const heading = element(categoryFor(letter) === "letters" ? "h3" : "h2", "", letter === christmasCollection ? christmasCollection : letter === thematicCollection ? thematicLabel : EXPLORER_LEVELS.includes(letter) ? letter : "Letra " + letter);
    heading.id = letter === christmasCollection ? "navidad-titulo" : letter === thematicCollection ? "tematicos" : "letra-" + letter.toLowerCase();
    section.setAttribute("aria-labelledby", heading.id);
    const row = element("div", "shelf-books");
    row.append(...sections.get(letter).map(renderCard));
    section.append(heading);
    if (letter === christmasCollection) {
      const credit = element("p", "christmas-credit", "Lectura compartida · Cuentos inspirados en los personajes de ");
      const source = element("a", "", "El Zurrón de las Letras");
      source.href = "https://www3.gobiernodecanarias.org/medusa/ecoescuela/elzurrondelasletras/";
      credit.append(source, " · Gobierno de Canarias");
      section.append(credit);
    }
    section.append(row);
    return section;
  });
  if (selectedCategory === "navidad") { shelf.replaceChildren(...rendered); return; }
  if (selectedCategory === "exploradores") {
    const intro = element("p", "", "Colección de lecturas originales · Cuadernillos A5.");
    const themes = element("div", "filters");
    themes.setAttribute("role","group");
    themes.setAttribute("aria-label","Colecciones de Exploradores");
    for (const [value,name] of [["","Todas"],["Así vivimos","Así vivimos"],["Descubrimos nuestra tierra","Descubrimos nuestra tierra"],["Nuestras costumbres","Nuestras costumbres"],["Canarias investiga","Canarias investiga"],["Nuestra gente","Nuestra gente"],["De isla en isla","De isla en isla"]]) {
      const button = element("button","",name); button.type="button";
      button.setAttribute("aria-pressed",String(explorerTheme===value));
      button.onclick=()=>{explorerTheme=value;renderShelf();};
      themes.append(button);
    }
    const levels = EXPLORER_LEVELS.map((level, i) => {
      const match = rendered.find(section => sections.has(level) && section.querySelector("h2")?.textContent === level);
      if (match) return match;
      if (query) return null;
      const section = element("section", "shelf-letter");
      section.append(element("h2", "", level), element("p", "", "Lecturas en preparación."));
      return section;
    }).filter(Boolean);
    const note=explorerTheme==="Nuestra gente"?element("h2","","Canarias tiene nombre"):null;
    shelf.replaceChildren(intro, themes, ...(note?[note]:[]), ...levels); return;
  }
  const groups = [];
  const letterGroups = rendered.filter(section => section.getAttribute("aria-labelledby") !== "tematicos");
  if (letterGroups.length) {
    const group = element("section", "shelf-letter");
    group.append(element("h2", "", "Las letras del Zurrón"), ...letterGroups);
    groups.push(group);
  }
  const themes = rendered.find(section => section.getAttribute("aria-labelledby") === "tematicos");
  if (themes) groups.push(themes);
  shelf.replaceChildren(...groups);
}
function resumeReadingIndex(item) {
  const saved=progress[item.id]||{};
  if(saved.readFinished||saved.finished)return 0;
  return Math.max(0,Math.min(saved.lastReadIndex ?? (saved.index >= item.pages.length ? Math.max(0,...(saved.visitedPages||[])) : saved.index) ?? 0,item.pages.length-1));
}
function renderCard(item) {
  const saved = progress[item.id];
  const card = element("a", "card");
  card.href = path(item.id, resumeReadingIndex(item));
  const cover = element("div", "cover");
  const img = element("img");
  img.src = item.cover || item.pages[0];
  img.alt = "";
  img.loading = "lazy";
  cover.append(img);
  if (item.letter && categoryFor(item.letter) === "letters") cover.append(element("b", "", item.letter));
  const info = element("div", "info");
  info.append(element("h4", "", item.title),
    element("small", "", (saved?.checks && activitySteps.every(k=>saved.checks[k])) ? "6 de 6 actividades" : saved?.checks && Object.values(saved.checks).some(Boolean) ? activitySteps.filter(k=>saved.checks[k]).length+" de 6 actividades" : saved?.finished ? "Lectura terminada · nuevas actividades" : saved?.index >= item.pages.length ? "Volver al libro" : saved?.index ? "Continuar · pág. " + (resumeReadingIndex(item) + 1) : (item.pilot ? "Prueba · " : "") + item.pages.length + (item.pages.length === 1 ? " página" : " páginas")));
  if(item.theme){const levelNote=element("small", "", item.theme + " · " + item.readingSupport);levelNote.title=item.graphemes || "";info.append(levelNote); }
  card.append(cover, info);
  return card;
}
function showPage() {
  get("page-error").hidden=true;page.hidden=false;
  const current=sectionAt(book,index),reading=current==="read",answering=current==="quiz",ordering=current==="order";
  stopActivityAudio();
  stage.hidden=!reading;get("page-controls").hidden=!reading;get("zoom").hidden=!reading;get("progress").hidden=!reading;
  get("activity-title").hidden=true;get("jump-activity").hidden=true;get("jump-sequence").hidden=true;
  const sections=get("r-sections");sections.hidden=reading;get("find-clue").hidden=reading;
  if(reading) setFullscreen(true); else exitFullscreen();
  fullscreen.hidden=!reading;
  get("number").hidden=!reading;
  for(const button of sections.querySelectorAll("button")) {
   if(button.dataset.section===current)button.setAttribute("aria-current","step");
   else button.removeAttribute("aria-current");
  }
  quiz.hidden=!answering;sequencePanel.hidden=!ordering;get("extra-activity").hidden=reading||answering||ordering;
  if(ordering)showSequence(book);
  else if(answering)showQuiz(book,book.activities?.[0]?.src||"",true);
  else if(reading){page.src=book.pages[index];page.alt=book.alts?.[index]||book.title+" · Página "+(index+1);}
  else showMoreActivity(book,current);
  get("number").value=String(index);
  get("prev").disabled=index===0;get("next").disabled=false;
  get("end").hidden=true;
  get("next").textContent=index===book.pages.length-1?"Ir a actividades":"Siguiente";
  get("progress").max=book.pages.length;get("progress").value=Math.min(index+1,book.pages.length);
  const old=progress[book.id]||{},visited=new Set(old.visitedPages||[]);
  if(reading)visited.add(index);
  progress[book.id]={...old,index,...(reading?{lastReadIndex:index}:{}),time:Date.now(),visitedPages:[...visited],readFinished:Boolean(old.readFinished||old.finished||visited.size>=book.pages.length)};
  updateChecks(book);get("activity-checks").hidden=reading;saveProgress();
  if(book.pages[index+1])new Image().src=book.pages[index+1];
}
function route() {
  const [id, position] = location.hash.slice(1).split("/");
  const nextBook = booksById.get(id);
  const target = nextBook ? categoryFor(nextBook.letter) : id === "navidad" ? "navidad" : id === "exploradores" ? "exploradores" : "";
  if (target && selectedCategory !== target) selectCategory(target);
  for (const link of reader.querySelectorAll('.reader-top > a, #end a')) link.href = target === "navidad" || target === "exploradores" ? "#" + target : "#";
  const changed = book !== nextBook;
  book = nextBook;
  get("library").hidden = !!book;
  reader.hidden = !book;
  get("find-clue").hidden = !book;
  if (changed && get("clue-dialog").open) get("clue-dialog").close();
  const printButton = get("print-book");
  printButton.hidden = !book || (!printAsA4(book) && book.pages.length > 24);
  printButton.textContent = printAsMini(book) ? "Imprimir minilibro (1 hoja A4)" : printAsA4(book) ? "Imprimir texto A4" : "Imprimir cuadernillo A5";
  for (const [id, key] of [["pdf-a5","pdfA5"],["pdf-duplex","pdfDuplex"]]) {
    const link=get(id); link.hidden=!book?.[key]; if(book?.[key])link.href=book[key]; else link.removeAttribute("href");
  }
  if (!book) {
    stopActivityAudio();get("extra-activity").hidden=true;get("activity-checks").hidden=true;
    updateAudio();
    exitFullscreen();
    sequencePanel.hidden = true;
    quiz.hidden = true;
    const preview = get("sequence-preview");
    if (preview.open) preview.close();
    renderShelf();
    if (changed) {
      get("shelf-title").focus({preventScroll: true});
      window.scrollTo(0, 0);
    }
    if (id === "navidad" || id === "exploradores") get("category-"+id).scrollIntoView({block:"start"});
    return;
  }
  index = Math.max(0, Math.min((Number.parseInt(position, 10) || 1) - 1, lengthOf(book) - 1));
  if (changed) {
    get("book-title").textContent = book.title;
    get("number").replaceChildren(...Array.from({length: book.pages.length}, (_, i) => {
      const option = element("option", "", (i + 1) + " de " + book.pages.length);
      option.value = i;
      return option;
    }));
    stage.classList.remove("zoomed");
    get("zoom").textContent = "Ampliar";
    get("zoom").setAttribute("aria-pressed", "false");
    get("book-title").focus();
    window.scrollTo(0, 0);
  }
  showPage();
  updateAudio();
}
function move(value) {
  if (book && value >= 0 && value < lengthOf(book)) location.hash = path(book.id, value);
}
function selectLetter(letter) {
  selectedLetter = letter;
  get("search").value = "";
  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.letter === letter));
  }
  renderShelf();
}

for (const letter of ["", ...availableLetters.filter(letter => categoryFor(letter) === "letters")]) {
  const button = element("button", "", letter === thematicCollection ? thematicLabel : (letter || "Todas"));
  button.type = "button";
  button.dataset.letter = letter;
  button.setAttribute("aria-pressed", String(!letter));
  if (letter && letter !== thematicCollection) button.setAttribute("aria-label", "Letra " + letter);
  button.addEventListener("click", () => selectLetter(letter));
  filters.append(button);
}
function selectCategory(category) {
  selectedCategory = category;
  get("category-letters").setAttribute("aria-pressed", String(category === "letters"));
  get("category-topics").setAttribute("aria-pressed", String(category === "topics"));
  get("category-navidad").setAttribute("aria-pressed", String(category === "navidad"));
  get("category-exploradores").setAttribute("aria-pressed", String(category === "exploradores"));
  get("category-books").hidden = false;
  filters.hidden = category !== "letters";
  selectLetter("");
}
get("category-navidad").onclick = () => {
  selectCategory("navidad");
  if (location.hash !== "#navidad") history.replaceState(null, "", "#navidad");
};
get("category-exploradores").onclick = () => { selectCategory("exploradores"); history.replaceState(null, "", "#exploradores"); };
for (const id of ["letters","topics"]) get("category-"+id).addEventListener("click", () => {
  if (["#navidad","#exploradores"].includes(location.hash)) history.replaceState(null, "", location.pathname + location.search);
});
get("category-letters").onclick = () => selectCategory("letters");
get("category-topics").onclick = () => selectCategory("topics");
shelf.addEventListener("click", event => {
  const card = event.target.closest("a.card");
  if (!card || event.defaultPrevented || event.button !== 0 ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  location.hash = card.hash;
  route();
  if (book && index < book.pages.length) requestReadingFullscreen();
});


get("search").addEventListener("input", renderShelf);
get("r-sections").addEventListener("click", event => {
  if (!book || !event.target.matches("button[data-section]")) return;
  const section = event.target.dataset.section;
  if(section==="clue")return;
  if(section==="read"){
    if(index<book.pages.length)return;
    const target=resumeReadingIndex(book);
    move(target);route();requestReadingFullscreen();return;
  }
  move(sectionIndex(book,section));
});
get("jump-sequence").onclick = () => move(sequenceIndex(book));
get("jump-activity").onclick = event => move(Number(event.target.dataset.target));
get("prev").onclick = () => move(index - 1);
get("next").onclick = () => index === book.pages.length-1 ? closeReading() : move(index + 1);
get("number").onchange = event => move(Number(event.target.value));
function setFullscreen(active) {
  reader.classList.toggle("fullscreen-reader", active);
  fullscreen.setAttribute("aria-label", "Cerrar modo lectura y mostrar actividades");
}
function exitFullscreen() {
  setFullscreen(false);
  if (document.fullscreenElement === reader) document.exitFullscreen().catch(() => {});
}
function closeReading() {
  if(!book || index>=book.pages.length)return;
  // The reading position is kept separately from the activity route.
  move(sectionIndex(book,"quiz"));
  route();
  window.scrollTo(0,0);
}
function requestReadingFullscreen() {
  if (document.fullscreenEnabled && reader.requestFullscreen && !document.fullscreenElement) {
    reader.requestFullscreen().then(() => {
      if(!book || index>=book.pages.length)exitFullscreen();
    }).catch(() => {}); // The fixed viewport reader works without browser fullscreen.
  }
}
fullscreen.onclick = closeReading;
document.addEventListener("fullscreenchange", () => {
  if (document.fullscreenElement === reader) return;
  if (reader.classList.contains("fullscreen-reader") && book && index<book.pages.length) closeReading();
});

get("zoom").onclick = event => {
  const active = stage.classList.toggle("zoomed");
  event.target.textContent = active ? "Ajustar" : "Ampliar";
  event.target.setAttribute("aria-pressed", String(active));
};
page.onerror = () => { page.hidden = true; get("page-error").hidden = false; };
get("retry").onclick = showPage;
window.addEventListener("hashchange", route);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && reader.classList.contains("fullscreen-reader") &&
      !document.fullscreenElement && !get("sequence-preview").open && !get("clue-dialog").open) {
    closeReading();
    return;
  }
  if (!book || index >= book.pages.length || event.altKey || event.ctrlKey || event.metaKey || event.target.matches("select,input,textarea")) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    const target=index+(event.key==="ArrowRight"?1:-1);if(target>=0&&target<book.pages.length)move(target);
  }
});
stage.addEventListener("touchstart", event => { touchX = event.changedTouches[0].clientX; touchY = event.changedTouches[0].clientY; }, {passive:true});
stage.addEventListener("touchend", event => {
  const dx = event.changedTouches[0].clientX - touchX;
  const dy = event.changedTouches[0].clientY - touchY;
  if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5 && book && index<book.pages.length) {const target=index+(dx<0?1:-1);if(target>=0&&target<book.pages.length)move(target);}
}, {passive:true});
const speech = window.speechSynthesis;
let audioPlaying = false;
let audioPaused = false;
let audioPage;
let audioTimer;
let audioVersion = 0;

function cancelAudio() {
  audioVersion++;
  clearTimeout(audioTimer);
  if (audioPlaying) speech?.cancel();
  audioPlaying = false;
}
function currentAudioPage() {
  return book && index < book.pages.length && book.alts?.some(Boolean) ? path(book.id, index) : null;
}
function updateAudio() {
  const next = currentAudioPage();
  get("audio-reading").hidden = !next;
  if (audioPage === next) return;
  const continueReading = audioPlaying && next && audioPage?.split("/")[0] === next.split("/")[0];
  cancelAudio();
  audioPaused = false;
  audioPage = next;
  get("audio-status").textContent = "";
  get("audio-toggle").textContent = "Escuchar el libro";
  if (continueReading) readAudioPage();
}
function readAudioPage() {
  const pagePath = currentAudioPage();
  if (!pagePath || pagePath !== location.hash) return;
  stopActivityAudio();
  cancelAudio();
  ZurronVoice.refresh();
  const voice = ZurronVoice.choose();
  const status = get("audio-status");
  const toggle = get("audio-toggle");
  if (!voice || typeof SpeechSynthesisUtterance !== "function") {
    status.textContent = "No hay una voz en español disponible en este dispositivo. Prueba otro navegador o activa una voz en español.";
    toggle.textContent = "Escuchar el libro";
    return;
  }
  const rate = Number(get("audio-rate").value);
  audioPlaying = true;
  audioPaused = false;
  toggle.textContent = "Pausar";
  status.textContent = "Escuchando…";
  const version = audioVersion;
  function finishPage() {
    if (version !== audioVersion || location.hash !== pagePath) return;
    if (index + 1 >= book.pages.length) {
      cancelAudio();
      toggle.textContent = "Escuchar el libro";
      status.textContent = "Fin del libro.";
      return;
    }
    status.textContent = "Mira la ilustración.";
    audioTimer = setTimeout(() => {
      if (version === audioVersion && location.hash === pagePath) move(index + 1);
    }, 3000);
  }
  function audioError() {
    if (version !== audioVersion) return;
    cancelAudio();
    toggle.textContent = "Escuchar el libro";
    status.textContent = "No se pudo reproducir esta página. Puedes repetirla.";
  }
  const text = book.alts[index]?.trim();
  if (!text) {
    finishPage();
    return;
  }
  function speakPage(selectedVoice, retried = false) {
    const message = ZurronVoice.utterance(text, rate, selectedVoice);
    message.onend = finishPage;
    const onError = () => {
      if (version !== audioVersion || location.hash !== pagePath) return;
      const fallback = !retried && ZurronVoice.choose([ZurronVoice.id(selectedVoice)], true);
      if (fallback) {
        status.textContent = "La voz elegida no está disponible. Usando una voz de este dispositivo.";
        speakPage(fallback, true);
      } else audioError();
    };
    message.onerror = onError;
    try { speech.speak(message); } catch { onError(); }
  }
  speakPage(voice);
}
get("audio-toggle").onclick = () => {
  if (!audioPlaying) {
    readAudioPage();
    return;
  }
  cancelAudio();
  audioPaused = true;
  get("audio-toggle").textContent = "Continuar";
  get("audio-status").textContent = "En pausa. Al continuar se repite esta página.";
};
get("audio-repeat").onclick = readAudioPage;
get("audio-rate").onchange = () => { if (audioPlaying && !audioPaused) readAudioPage(); };
get("audio-voice").onchange = () => { ZurronVoice.pick(get("audio-voice").value); if (audioPlaying && !audioPaused) readAudioPage(); };
window.addEventListener("pagehide", cancelAudio);
route();

get("print-book").onclick = async () => {
  const selected = book;
  if (!selected || (!printAsA4(selected) && selected.pages.length > 24)) return;
  if (!printAsMini(selected) && !printAsA4(selected) && selected.pdfDuplex) { window.open(selected.pdfDuplex, "_blank", "noopener"); return; }
  const button = get("print-book"), sheet = get("print-minilibro");
  button.disabled = true;
  try {
    if (printAsMini(selected)) {
      // Original one-sheet eight-page folding model. Top row is rotated 180°.
      const pages = await Promise.all([0, 7, 6, 5, 1, 2, 3, 4].map(async (i, panel) => {
        const image = new Image();
        image.alt = "Página " + (i + 1);
        image.src = selected.pages[i];
        await image.decode();
        if (panel < 4) image.classList.add("print-turned");
        return image;
      }));
      if (book !== selected) return;
      sheet.replaceChildren(...pages);
      if (!window.confirm("Imprime en una sola hoja A4 horizontal, a una cara, al 100 %. Desactiva los encabezados y pies de página. Dobla por las divisiones y corta por la línea discontinua central para montar el minilibro.")) {
        sheet.replaceChildren();
        return;
      }
      const pageStyle = document.createElement("style");
      pageStyle.id = "print-a4-page-style";
      pageStyle.textContent = "@media print { @page { size: A4 landscape; margin: 6mm; } }";
      document.head.append(pageStyle);
      document.body.classList.add("printing-original-mini");
      window.print();
      return;
    }
    if (printAsA4(selected)) {
      const pages = await Promise.all(selected.pages.map(async (src, i) => {
        const panel = element("div", "a4-side");
        const img = new Image();
        img.alt = "Página " + (i + 1);
        img.src = src;
        await img.decode();
        panel.append(img);
        return panel;
      }));
      if (book !== selected) return;
      sheet.replaceChildren(...pages);
      if (!window.confirm("Imprime en A4 vertical, una página por hoja, al 100 %. Desactiva los encabezados y pies de página.")) {
        sheet.replaceChildren();
        return;
      }
      const pageStyle = document.createElement("style");
      pageStyle.id = "print-a4-page-style";
      pageStyle.textContent = "@media print { @page { size: A4 portrait; margin: 7mm; } }";
      document.head.append(pageStyle);
      document.body.classList.add("printing-a4");
      window.print();
      return;
    }
    const total = Math.max(8, Math.ceil(selected.pages.length / 4) * 4);
    const order = [];
    for(let i=0;i<total/4;i++) order.push([total-1-2*i,2*i],[2*i+1,total-2-2*i]);
    const sides = await Promise.all(order.map(async pair => {
      const side = element("div","booklet-side");
      const cells = await Promise.all(pair.map(async i => {
        const panel = element("div","booklet-panel");
        if(i<selected.pages.length){const img=new Image();img.alt="";img.src=selected.pages[i];await img.decode();panel.append(img);}
        return panel;
      }));
      side.append(...cells);return side;
    }));
    if(book!==selected)return;
    sheet.replaceChildren(...sides);
    if(!window.confirm("Imprime en A4 horizontal, a doble cara por el borde corto, al 100 %. Después anida las hojas y pliégalas por la mitad. Desactiva los encabezados y pies de página."))return;
    document.body.classList.add("printing-minilibro");window.print();
  } catch { window.alert("No se pudo preparar la impresión. Vuelve a intentarlo."); }
  finally {button.disabled=false;}
};
window.addEventListener("afterprint", () => {
  document.body.classList.remove("printing-minilibro", "printing-a4", "printing-original-mini");get("print-a4-page-style")?.remove();get("print-minilibro").replaceChildren();
});


