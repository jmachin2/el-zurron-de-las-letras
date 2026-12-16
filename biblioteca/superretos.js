"use strict";
const worlds = [
 {id:"ciencia",name:"Ciencia y descubrimientos",icon:"🔬",color:"#e5effc",badge:"Especialista en ciencia"},
 {id:"naturaleza",name:"Naturaleza y exploración",icon:"🌍",color:"#e3f1df",badge:"Explorador de la naturaleza"},
 {id:"deportes",name:"Deportes, juegos y aventuras",icon:"🏅",color:"#fcebd6",badge:"Campeón de aventuras"},
 {id:"emociones",name:"Cuerpo, emociones y convivencia",icon:"❤️",color:"#f8e2e8",badge:"Guardián de las emociones"},
 {id:"canarias",name:"Canarias, cultura y tradiciones",icon:"🇮🇨",color:"#fff1c1",badge:"Embajador de Canarias"}
];
const bookMap=new Map(BOOKS.map(b=>[b.id,b])),challengeMap=new Map(Object.values(SUPERRETOS).flat().map(r=>[r.id,r]));
const $=id=>document.getElementById(id);
const storageKey="zurron-superretos-v1";
const fresh=()=>({version:1,active:null,profiles:[]});
let store=fresh(),storageError=false;
try{const saved=JSON.parse(localStorage.getItem(storageKey));if(saved?.version===1&&Array.isArray(saved.profiles))store=saved;}catch{storageError=true;}
let activeWorld=null,view="overview",utterance=null;
function save(){try{localStorage.setItem(storageKey,JSON.stringify(store));}catch{storageError=true;}if(storageError){$("storage-warning").hidden=false;$("storage-warning").textContent="Este navegador no permite guardar el pasaporte. No cierres la página o se perderá el progreso.";}}
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function btn(text,fn,cls=""){const b=el("button",cls,text);b.type="button";b.onclick=fn;return b;}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function allocate(){
 const groups=worlds.map(w=>shuffle(SUPERRETOS[w.id]));const picked={};
 // Randomized search makes the 15 assigned titles distinct whenever possible.
 function find(i,used){if(i===groups.length)return true;for(const r of groups[i]){
  if(r.books.some(id=>used.has(id)))continue;
  picked[worlds[i].id]=r.id;
  if(find(i+1,new Set([...used,...r.books])))return true;
 }return false;}
 if(!find(0,new Set()))throw new Error("No se pudieron asignar cinco aventuras sin repetir libros.");
 return picked;
}
const current=()=>store.profiles.find(p=>p.id===store.active);
function makeProfile(alias){return {id:globalThis.crypto?.randomUUID?.()||Date.now()+"-"+Math.random(),alias,assigned:allocate(),missions:{}};}
function getMission(p,r){
 if(!p.missions[r.id])p.missions[r.id]={completed:[],books:{},finalSolved:false,finished:false};
 return p.missions[r.id];
}
function bookState(m,bid){if(!m.books[bid])m.books[bid]={page:0,seen:[0],quiz:0,order:null,stage:"read",selected:[]};return m.books[bid];}
function closeAudio(){if(utterance){utterance=null;window.speechSynthesis?.cancel();}}
function speak(text,status){
 closeAudio();
 try{
  if(!window.speechSynthesis||typeof SpeechSynthesisUtterance!=="function")throw Error();
  let u=new SpeechSynthesisUtterance(text.replace(/\n+/g," "));u.lang="es-ES";const voice=speechSynthesis.getVoices().find(v=>v.localService&&/^es[-_]/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/^es(?:[-_]|$)/i.test(v.lang));if(voice)u.voice=voice;u.rate=.75;utterance=u;
  if(status)status.textContent="Escuchando…";u.onend=()=>{if(utterance===u){utterance=null;if(status)status.textContent="";}};u.onerror=()=>{if(utterance===u){utterance=null;if(status)status.textContent="No hay audio disponible. Puedes leer el texto.";}};speechSynthesis.speak(u);
 }catch{if(status)status.textContent="No hay audio disponible. Puedes leer el texto.";}
}
function profileUI(){
 const s=$("profile-select");s.replaceChildren();if(!current()){const o=el("option","","Elige o crea tu pasaporte");o.value="";s.append(o);}
 for(const p of store.profiles){let o=el("option","",p.alias);o.value=p.id;s.append(o);}s.value=store.active||"";
 $("profile-form").hidden=Boolean(current());$("cancel-profile").hidden=!current();
 if(storageError){$("storage-warning").hidden=false;$("storage-warning").textContent="El almacenamiento del navegador no está disponible. Conserva esta página abierta.";}
}
$("new-profile").onclick=()=>{$("profile-form").hidden=false;$("profile-name").focus();};
$("cancel-profile").onclick=()=>{$("profile-form").hidden=true;};
$("profile-select").onchange=e=>{store.active=e.target.value;activeWorld=null;view="overview";closeAudio();save();render();};
$("profile-form").onsubmit=e=>{
 e.preventDefault();const alias=$("profile-name").value.trim();if(!alias)return;
 const existing=store.profiles.find(p=>p.alias.toLocaleLowerCase("es")===alias.toLocaleLowerCase("es"));
 if(existing)store.active=existing.id;else{const p=makeProfile(alias);store.profiles.push(p);store.active=p.id;}
 $("profile-name").value="";activeWorld=null;view="overview";save();render();
};
function render(){
 profileUI();renderPassport();renderQuest();renderDiploma();
}
function renderPassport(){
 const root=$("passport"),p=current();root.replaceChildren();
 if(!p){root.append(el("p","quest-placeholder","Crea tu pasaporte para descubrir tus cinco aventuras sorpresa."));return;}
 const done=worlds.filter(w=>p.missions[p.assigned[w.id]]?.finished).length;
 const head=el("div","pass-head");head.append(el("h2","","Pasaporte de "+p.alias),el("span","pass-meter",done+" de 5 claves"));root.append(head);
 const grid=el("div","world-grid");
 for(const w of worlds){
  const r=challengeMap.get(p.assigned[w.id]),m=p.missions[r.id];const card=el("article","world-card");card.style.setProperty("--world",w.color);
  card.append(el("span","world-icon",w.icon),el("h3","",w.name));
  const progress=el("div","world-progress");progress.setAttribute("aria-label",(m?.completed.length||0)+" de 3 libros");
  for(let i=0;i<3;i++){progress.append(el("span",m?.completed.length>i?"filled":""));}
  card.append(progress,el("p","",(m?.completed.length||0)+" de 3 libros"));
  if(m?.finished){card.append(el("strong","",w.badge),el("div","key",r.key),btn("Ver aventura",()=>openWorld(w.id),"secondary"));}
  else if(m){card.append(el("p","",r.title),btn("Continuar",()=>openWorld(w.id)));}
  else{card.append(el("p","","Aventura secreta"),btn("Descubrir reto",()=>openWorld(w.id)));}
  grid.append(card);
 }
 root.append(grid);
}
function openWorld(id){activeWorld=id;view="overview";closeAudio();const p=current(),r=challengeMap.get(p.assigned[id]);getMission(p,r);save();render();$("quest-panel").focus({preventScroll:true});$("quest-panel").scrollIntoView({block:"start",behavior:"smooth"});}
function go(v){closeAudio();view=v;renderQuest();$("quest-panel").scrollIntoView({block:"start",behavior:"smooth"});}
function renderQuest(){
 const root=$("quest-panel"),p=current();root.hidden=!p||!activeWorld;root.replaceChildren();if(root.hidden)return;
 root.className="quest-panel";const w=worlds.find(x=>x.id===activeWorld),r=challengeMap.get(p.assigned[w.id]),m=getMission(p,r);
 const top=el("div","quest-top"),h=el("div");h.append(el("p","",w.icon+" "+w.name),el("h2","",r.title));
 top.append(h,btn("Volver al pasaporte",()=>{closeAudio();activeWorld=null;root.hidden=true;$("passport").scrollIntoView({block:"start",behavior:"smooth"});},"secondary"));root.append(top);
 if(m.finished){renderSuccess(root,w,r);return;}
 if(view==="overview"){overview(root,r,m);return;}
 if(m.completed.length===3){finalChallenge(root,r,m);return;}
 const b=bookMap.get(r.books[m.completed.length]),s=bookState(m,b.id);
 if(s.stage==="read")reading(root,r,m,b,s);
 else if(s.stage==="quiz")quiz(root,r,m,b,s);
 else if(s.stage==="clue")clue(root,r,m,b,s);
}
function overview(root,r,m){
 root.append(el("p","quest-intro","¡Zurronín necesita tu ayuda! Lee estos tres libros, responde a las preguntas y reúne las tres pistas. Así podrás resolver el misterio: "+r.question));
 const grid=el("div","book-grid");
 r.books.forEach((id,i)=>{
  const b=bookMap.get(id),completed=m.completed.includes(id),locked=i>m.completed.length;
  const card=el("article","quest-book"+(locked?" locked":"")),img=el("img");img.src=b.cover||b.pages[0];img.alt="Portada de "+b.title;img.loading="lazy";
  card.append(img,el("strong","",(i+1)+". "+b.title),el("span","book-status",completed?"✓ Pista conseguida":locked?"🔒 Bloqueado":"Disponible"));
  if(completed){card.append(el("p","clue-chip","Pista: "+ACTIVIDADES[id].clue[2]),readHelp(b));}
  else if(!locked){card.append(btn(m.books[id]?"Continuar libro":"Leer libro",()=>go("book")));}
  grid.append(card);
 });root.append(grid);
 if(m.completed.length===3)root.append(btn("🔑 Resolver el superreto final",()=>go("final")));
 else root.append(el("p","","Consigue las tres pistas para abrir el reto final."));
}
function reading(root,r,m,b,s){
 const panel=el("div","quest-reading"),heading=el("h3","",b.title),page=el("img","book-image");page.src=b.pages[s.page];page.alt=b.alts?.[s.page]||b.title;
 panel.append(heading,el("p","","Libro "+(m.completed.length+1)+" de 3 · Página "+(s.page+1)+" de "+b.pages.length),page);
 if(!s.seen.includes(s.page)){s.seen.push(s.page);save();}
 const audioStatus=el("p","quest-feedback","");audioStatus.setAttribute("role","status");
 const actions=el("div","quest-actions"),back=btn("Anterior",()=>{s.page--;save();go("book");},"secondary");back.disabled=s.page===0;
 const next=btn(s.page===b.pages.length-1?"Preguntas de comprensión":"Siguiente página",()=>{
   if(s.page===b.pages.length-1){if(s.seen.length!==b.pages.length){audioStatus.textContent="Lee todas las páginas antes de continuar.";return;}s.stage="quiz";}
   else{s.page++;}save();go("book");
 });
 actions.append(back,btn("🔊 Escuchar página",()=>speak(page.alt,audioStatus),"secondary"),next);panel.append(actions,audioStatus,btn("Ver los tres libros",()=>go("overview"),"secondary"));root.append(panel);
}
function questionPanel(root,question,caption){
 const panel=el("div","quest-question");panel.append(el("p","",caption),el("h3","",question));root.append(panel);return panel;
}
function quiz(root,r,m,b,s){
 const questions=ACTIVIDADES[b.id].questions;
 if(s.quiz>=questions.length){s.stage="clue";save();clue(root,r,m,b,s);return;}
 const [prompt,...options]=questions[s.quiz],panel=questionPanel(root,prompt,"Comprensión · Pregunta "+(s.quiz+1)+" de "+questions.length),feedback=el("p","quest-feedback","");feedback.setAttribute("role","status");
 if(!s.order){s.order=shuffle(options.map((_,i)=>i));save();}
 const choices=el("div","quest-answers");
 for(const i of s.order){const btt=btn(options[i],()=>{
  if(i===0){btt.classList.add("chosen-correct");choices.querySelectorAll("button").forEach(x=>x.disabled=true);feedback.textContent="¡Correcto!";feedback.classList.remove("error");
   const next=btn(s.quiz===questions.length-1?"Buscar la pista":"Siguiente pregunta",()=>{s.quiz++;s.order=null;if(s.quiz===questions.length)s.stage="clue";save();go("book");});panel.append(next);
  }else{btt.classList.add("chosen-error");feedback.textContent="Vuelve a leer y prueba otra vez.";feedback.classList.add("error");}
 });choices.append(btt);}
 panel.append(btn("🔊 Escuchar pregunta",()=>speak(prompt,feedback),"secondary"),choices,feedback,readHelp(b,s),btn("Ver los tres libros",()=>go("overview"),"secondary"));
}
function readHelp(b,s){const d=el("details"),sm=el("summary","","Consultar el libro"),img=el("img"),controls=el("div","quest-actions"),position=el("span");let i=0;const back=btn("Anterior",()=>{i--;refresh();},"secondary"),next=btn("Siguiente",()=>{i++;refresh();},"secondary");
 function refresh(){img.src=b.pages[i];img.alt=b.alts[i];position.textContent=(i+1)+" de "+b.pages.length;back.disabled=i===0;next.disabled=i===b.pages.length-1;}refresh();controls.append(back,position,next);d.append(sm,img,controls);return d;}
const words=t=>String(t||"").toLocaleLowerCase("es").match(/[\p{L}\p{N}]+/gu)||[];
function clue(root,r,m,b,s){
 const [pageIndex,q,answer]=ACTIVIDADES[b.id].clue,panel=questionPanel(root,q,"🔎 Busca la pista · Libro "+(m.completed.length+1)+" de 3");
 panel.append(el("p","","Señala las palabras de la frase que demuestran tu respuesta."));
 const img=el("img","book-image");img.src=b.pages[pageIndex];img.alt=b.alts[pageIndex];panel.append(img);
 const feedback=el("p","quest-feedback","");feedback.setAttribute("role","status");
 const parts=b.alts[pageIndex].match(/\S+/gu)||[],tokens=el("div","clue-tokens");
 parts.forEach((word,i)=>{const t=btn(word,()=>{s.selected=s.selected.includes(i)?s.selected.filter(x=>x!==i):[...s.selected,i];t.setAttribute("aria-pressed",String(s.selected.includes(i)));save();feedback.textContent="";},"secondary");t.setAttribute("aria-pressed",String(s.selected.includes(i)));tokens.append(t);});
 const check=btn("Comprobar pista",()=>{
   const selected=[...s.selected].sort((a,b)=>a-b),contiguous=selected.length>0&&selected.every((v,i)=>!i||v===selected[i-1]+1);
   if(contiguous&&words(selected.map(i=>parts[i]).join(" ")).join(" ")===words(answer).join(" ")){
     if(!m.completed.includes(b.id))m.completed.push(b.id);s.stage="done";save();renderPassport();
     const reveal=el("div","clue-reveal");reveal.append(el("strong","","¡Pista conseguida!"),el("p","",answer),btn(m.completed.length===3?"Resolver la misión final":"Ver el siguiente libro",()=>go(m.completed.length===3?"final":"overview")));
     tokens.querySelectorAll("button").forEach(x=>x.disabled=true);panel.querySelectorAll(".quest-actions button").forEach(x=>x.disabled=true);feedback.textContent="¡Muy bien!";panel.append(reveal);
   }else{feedback.textContent="Marca solo las palabras exactas que demuestran tu respuesta.";feedback.classList.add("error");}
 });
 panel.append(tokens,el("div","quest-actions"),feedback);panel.querySelector(".quest-actions").append(btn("🔊 Escuchar pregunta",()=>speak(q,feedback),"secondary"),check,btn("Borrar selección",()=>{s.selected=[];save();go("book");},"secondary"),btn("Ver los tres libros",()=>go("overview"),"secondary"));
}
function finalChallenge(root,r,m){
 const panel=questionPanel(root,r.question,"🔑 La misión final");
 const evidence=el("div","book-grid");for(const id of r.books){const b=bookMap.get(id),card=el("div","quest-book");let img=el("img");img.src=b.cover||b.pages[0];img.alt=b.title;card.append(img,el("strong","",b.title),el("p","clue-chip",ACTIVIDADES[id].clue[2]),readHelp(b));evidence.append(card);}panel.append(evidence);
 const message=el("p","quest-feedback","");message.setAttribute("role","status");
 if(m.finalSolved){oral();return;}
 panel.append(btn("🔊 Escuchar misión",()=>speak(r.question,message),"secondary"));
 if(!m.finalOrder){m.finalOrder=shuffle([0,1,2]);save();}
 const choices=el("div","quest-answers");
 for(const i of m.finalOrder){const answer=btn(r.answers[i],()=>{
  if(i===0){m.finalSolved=true;save();go("final");}
  else{answer.classList.add("chosen-error");message.classList.add("error");message.textContent="Revisa las tres pistas y vuelve a intentarlo.";}
 });choices.append(answer);}panel.append(choices,message,btn("Revisar los tres libros",()=>go("overview"),"secondary"));
 function oral(){const box=el("div","clue-reveal");box.append(el("strong","","¡Has resuelto el misterio!"),el("p","","Ahora cuenta en voz alta qué aprendiste de los tres libros. Usa: primero, luego, después y al final."),btn("Ya lo he explicado. ¡Descubrir mi clave!",()=>{m.finished=true;save();render();}));panel.append(box);}
}
function renderSuccess(root,w,r){
 const box=el("div","clue-reveal");box.append(el("h3","","¡Aventura superada! "+w.icon),el("p","","Has conseguido esta clave secreta."),el("strong","secret-key",r.key),el("p","",w.badge),btn("Volver al pasaporte",()=>{activeWorld=null;render();$("passport").scrollIntoView({behavior:"smooth"});}));
 root.append(box);
}
function renderDiploma(){
 const d=$("super-diploma"),p=current();d.replaceChildren();d.hidden=!p||!worlds.every(w=>p.missions[p.assigned[w.id]]?.finished);if(d.hidden)return;
 d.append(el("p","","CEIP Camino Largo · El Zurrón de las Letras"),el("h2","","🏆 Gran Superlector del Zurrón"),el("p","diploma-name",p.alias),el("p","","Has superado cinco aventuras, leído quince libros y conseguido las cinco claves secretas."));
 const ul=el("ul");for(const w of worlds){const r=challengeMap.get(p.assigned[w.id]);ul.append(el("li","",w.icon+" "+r.title+" · "+r.key));}d.append(ul,btn("Imprimir diploma",()=>window.print()));
}
window.addEventListener("pagehide",closeAudio);
render();
