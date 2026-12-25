"use strict";
const sequencePanel = document.getElementById("sequence");
const sequenceMoments = ["Primero", "Luego", "Después", "Al final"];
const sequenceBoard = document.getElementById("sequence-board");
const sequenceLinks = document.getElementById("sequence-links");
const sequenceColors = ["#176652", "#245a9c", "#80457c", "#9a4f15"];
let redrawSequence = () => {};
new ResizeObserver(() => redrawSequence()).observe(sequenceBoard);
const sequenceGames = new Map();
function hasSequence(item) {
  return Object.hasOwn(SEQUENCE_CARDS, item.id);
}

function showSequence(item, focusHeading = true) {
  document.getElementById("sequence-next")?.remove();
  const entries = SEQUENCE_CARDS[item.id];
  const moments = item.sequenceLabels || sequenceMoments;
  const genreMatch = Boolean(item.sequenceLabels);
  if (!sequenceGames.has(item.id)) sequenceGames.set(item.id, newSequence());
  const game = sequenceGames.get(item.id);
  const scenes = document.getElementById("sequence-scenes");
  const targets = document.getElementById("sequence-moments");
  const info = document.getElementById("sequence-feedback");
  const check = document.getElementById("sequence-check");
  const heading = document.getElementById("sequence-title");
  heading.textContent = genreMatch ? "Relaciona cada parte con su texto" : "Une cada imagen con su momento";
  const preview = document.getElementById("sequence-preview");
  const previewImage = document.getElementById("sequence-preview-image");
  const enlarge = document.getElementById("sequence-enlarge");
  enlarge.onclick = () => {
    const zoomed = preview.classList.toggle("enlarged");
    enlarge.textContent = zoomed ? "Ajustar" : "Más grande";
    enlarge.setAttribute("aria-pressed", String(zoomed));
  };

  const cards = game.order.map((scene, cardIndex) => {
    const card = document.createElement("div");
    card.className = "sequence-card";
    const button = document.createElement("button");
    button.type = "button";
    const badge = document.createElement("span");
    badge.textContent = String.fromCharCode(65 + cardIndex);
    const [pageIndex, text, ratio, crop, artwork] = entries[scene];
    const original = artwork || item.pages[pageIndex];
    const caption = document.createElement("strong");
    caption.className = "sequence-caption";
    caption.textContent = text;
    button.setAttribute("aria-label", "Tarjeta " + badge.textContent + ". " + text);
    button.append(badge);
    if (item.id !== "la-luna-y-la-lava") {
      const art = document.createElement("div");
      art.className = "sequence-art";
      const cropped = document.createElement("div");
      cropped.className = "sequence-crop";
      cropped.style.setProperty("--ratio", ratio);
      cropped.style.setProperty("--crop", crop);
      const image = document.createElement("img");
      image.src = original;
      image.alt = "";
      image.draggable = false;
      cropped.append(image);
      art.append(cropped);
      button.append(art);
    }
    button.append(caption);
    button.style.setProperty("--pair-color", sequenceColors[cardIndex]);

    const place = () => {
      if (game.selected === null) {
        info.textContent = "Elige primero una etiqueta de la izquierda.";
        return;
      }
      const previous = game.matches.indexOf(scene);
      if (previous !== -1) game.matches[previous] = null;
      game.matches[game.selected] = scene;
      game.selected = null;
      game.checked = false;
      refresh();
    };
    button.onclick = place;
    button.ondragover = event => {
      if (game.selected === null) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
      button.classList.add("drop-target");
    };
    button.ondragleave = () => button.classList.remove("drop-target");
    button.ondrop = event => {
      event.preventDefault();
      button.classList.remove("drop-target");
      if (event.dataTransfer.getData("text/plain") === "momento:" + game.selected) place();
    };

    const read = document.createElement("button");
    read.type = "button";
    read.className = "sequence-read secondary";
    read.textContent = "Leer";
    read.setAttribute("aria-label", "Leer imagen " + badge.textContent + " en grande");
    read.onclick = () => {
      document.getElementById("sequence-preview-title").textContent = "Imagen " + badge.textContent;
      previewImage.src = original;
      previewImage.alt = text;
      preview.classList.remove("enlarged");
      enlarge.textContent = "Más grande";
      enlarge.setAttribute("aria-pressed", "false");
      preview.showModal();
      previewImage.parentElement.scrollTo(0, 0);
    };
    card.append(button, read);
    return {card, button};
  });
  const spaces = moments.map((label, position) => {
    const button = document.createElement("button");
    button.type = "button";
    button.draggable = true;
    const select = () => {
      game.selected = position;
      refresh();
      info.textContent = label + " seleccionado. Elige su imagen.";
    };
    button.onclick = select;
    button.ondragstart = event => {
      event.dataTransfer.setData("text/plain", "momento:" + position);
      event.dataTransfer.effectAllowed = "move";
      select();
    };
    return button;
  });
  scenes.replaceChildren(...cards.map(entry => entry.card));
  targets.replaceChildren(...spaces);
  check.onclick = () => {
    game.checked = true;
    refresh();
    const correct = game.matches.every((scene, i) => scene === i);
    if(correct){markActivity(item,"order");const f=document.querySelector(".sequence-actions");if(!f.querySelector("#sequence-next")){const b=document.createElement("button");b.type="button";b.id="sequence-next";b.textContent="Siguiente: sonidos";b.onclick=()=>move(sectionIndex(item,"phonology"));f.append(b);}}
    showReaction(correct, correct ? (genreMatch ? "¡Relacionaste todas las partes!" : "¡Ordenaste la lectura!") : (genreMatch ? "Revisa las parejas y prueba otra vez." : "Revisa el orden y prueba otra vez."));
  };
  document.getElementById("sequence-reset").onclick = () => {
    const next = newSequence();
    if (next.order.every((v, i) => v === game.order[i])) next.order.push(next.order.shift());
    sequenceGames.set(item.id, next);
    showSequence(item);
  };
  redrawSequence = drawLinks;
  refresh();
  if (focusHeading) heading.focus();

  function refresh() {
    let placed = 0;
    let correct = 0;
    for (const [i, scene] of game.order.entries()) {
      cards[i].button.classList.toggle("assigned", game.matches.includes(scene));
    }
    for (const [i, moment] of moments.entries()) {
      const scene = game.matches[i];
      const cell = spaces[i];
      const ok = scene === i;
      if (scene !== null) placed++;
      if (ok) correct++;
      cell.setAttribute("aria-pressed", String(game.selected === i));
      cell.style.setProperty("--pair-color", scene === null ? "#b7c9c0" : sequenceColors[game.order.indexOf(scene)]);
      cell.textContent = moment + (scene === null ? "" : " · " + String.fromCharCode(65 + game.order.indexOf(scene)));
      if (game.checked) {
        cell.dataset.result = ok ? "correct" : "review";
        cell.textContent += ok ? " ✓" : " · Revisar";
      } else {
        delete cell.dataset.result;
      }
    }
    drawLinks();
    check.disabled = placed !== moments.length;
    info.textContent = game.checked
      ? (correct === moments.length ? (genreMatch ? "¡Muy bien! Has relacionado las partes." : "¡Muy bien! Has ordenado la lectura.") : correct + " de 4 correctas. Puedes cambiar las parejas.")
      : placed + " de 4 parejas";
  }
  function drawLinks() {
    if (sequencePanel.hidden) return;
    const board = sequenceBoard.getBoundingClientRect();
    const lines = [];
    for (const [i, scene] of game.matches.entries()) {
      if (scene === null) continue;
      const cardIndex = game.order.indexOf(scene);
      const from = spaces[i].getBoundingClientRect();
      const to = cards[cardIndex].button.getBoundingClientRect();
      const x1 = from.right - board.left, y1 = from.top + from.height / 2 - board.top;
      const x2 = to.left - board.left, y2 = to.top + to.height / 2 - board.top;
      const middle = (x1 + x2) / 2;
      const color = sequenceColors[cardIndex];
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M " + x1 + " " + y1 + " C " + middle + " " + y1 + ", " + middle + " " + y2 + ", " + x2 + " " + y2
        + " m -7 -5 l 7 5 l -7 5");
      path.setAttribute("stroke", color);
      path.setAttribute("stroke-width", "3");
      path.setAttribute("stroke-linejoin", "round");
      path.setAttribute("fill", "none");
      lines.push(path);
    }
    sequenceLinks.replaceChildren(...lines);
  }

}

function newSequence() {
  const order = shuffled(sequenceMoments.length);
  if (order.every((scene, i) => scene === i)) order.push(order.shift());
  return {order, matches: sequenceMoments.map(() => null), selected:null, checked:false};
}

