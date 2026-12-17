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
let activeWorld=null,view="overview",utterance=null,gateTimer=null;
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
function bookState(m,bid){if(!m.books[bid])m.books[bid]={page:0,seen:[0],readPages:[],quiz:0,order:null,stage:"read",selected:[],records:{}};return m.books[bid];}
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
 profileUI();renderPassport();renderQuest();renderPhrase();renderDiploma();
}
function renderPassport(){
 const root=$("passport"),p=current();root.replaceChildren();
 if(!p){root.append(el("p","quest-placeholder","Crea tu pasaporte para descubrir tus cinco aventuras sorpresa."));return;}
 const done=worlds.filter(w=>p.missions[p.assigned[w.id]]?.finished).length;
 const head=el("div","pass-head");head.append(el("h2","","Pasaporte de "+p.alias),el("span","pass-meter",done+" de 5 palabras"));root.append(head);
 const grid=el("div","world-grid");
 for(const w of worlds){
  const r=challengeMap.get(p.assigned[w.id]),m=p.missions[r.id];const card=el("article","world-card");card.style.setProperty("--world",w.color);
  card.append(el("span","world-icon",w.icon),el("h3","",w.name));
  const progress=el("div","world-progress");progress.setAttribute("aria-label",(m?.completed.length||0)+" de 3 libros");
  for(let i=0;i<3;i++){progress.append(el("span",m?.completed.length>i?"filled":""));}
  card.append(progress,el("p","",(m?.completed.length||0)+" de 3 libros"));
  if(m?.finished){card.append(el("strong","",w.badge),el("div","key",r.word),btn("Ver aventura",()=>openWorld(w.id),"secondary"));}
  else if(m){card.append(el("p","",r.title),btn("Continuar",()=>openWorld(w.id)));}
  else{card.append(el("p","","Aventura secreta"),btn("Descubrir reto",()=>openWorld(w.id)));}
  grid.append(card);
 }
 root.append(grid,progressReport(p));
}
function openWorld(id){activeWorld=id;view="overview";closeAudio();const p=current(),r=challengeMap.get(p.assigned[id]);getMission(p,r);save();render();$("quest-panel").focus({preventScroll:true});$("quest-panel").scrollIntoView({block:"start",behavior:"smooth"});}
function go(v){closeAudio();view=v;renderQuest();$("quest-panel").scrollIntoView({block:"start",behavior:"smooth"});}
function renderQuest(){
 stopGate();
 const root=$("quest-panel"),p=current();root.hidden=!p||!activeWorld;root.replaceChildren();if(root.hidden)return;
 root.className="quest-panel";const w=worlds.find(x=>x.id===activeWorld),r=challengeMap.get(p.assigned[w.id]),m=getMission(p,r);
 const top=el("div","quest-top"),h=el("div");h.append(el("p","",w.icon+" "+w.name),el("h2","",r.title));
 top.append(h,btn("Volver al pasaporte",()=>{closeAudio();stopGate();activeWorld=null;root.hidden=true;$("passport").scrollIntoView({block:"start",behavior:"smooth"});},"secondary"));root.append(top);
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
// A short reading pause is counted only while the page is visible in the active tab.
function readingSeconds(text){return Math.max(3,Math.min(15,Math.ceil(words(text).length/2.5)));}
function stopGate(){if(gateTimer!==null){clearInterval(gateTimer);gateTimer=null;}}
function readingGate(img,button,status,text,alreadyRead,onComplete){
 stopGate();if(alreadyRead){button.disabled=false;status.textContent="";return;}
 button.disabled=true;const required=readingSeconds(text)*1000;let elapsed=0,last=performance.now();
 function tick(){
  const now=performance.now(),delta=Math.min(500,Math.max(0,now-last));last=now;
  const rect=img.getBoundingClientRect();
  const intersects=rect.bottom>0&&rect.top<window.innerHeight;
  if(document.visibilityState!=="hidden"&&img.complete&&intersects)elapsed+=delta;
  if(elapsed>=required){stopGate();button.disabled=false;status.textContent="Puedes continuar cuando hayas terminado de leer.";onComplete?.();return;}
  const msg="Lee con calma · "+Math.ceil((required-elapsed)/1000)+" s";
  if(status.textContent!==msg)status.textContent=msg;
 }
 status.textContent="Lee con calma · "+readingSeconds(text)+" s";gateTimer=setInterval(tick,250);
}
function record(holder,key){
 if(!holder.records)holder.records={};if(!holder.records[key])holder.records[key]={attempts:0,solved:false,reviews:0,guided:0,review:false};
 return holder.records[key];
}
function attempt(rec,correct){rec.attempts++;if(correct)rec.solved=true;save();}
function progressReport(p){
 const d=el("details","reading-report"),summary=el("summary","","Registro lector · para familias y docentes");d.append(summary);
 const table=el("table"),head=el("thead"),tr=el("tr");
 for(const title of ["Mundo","A la primera","Intentos","Relecturas","Ayudas guiadas"]){tr.append(el("th","",title));}head.append(tr);table.append(head);
 const body=el("tbody"),rows=[];
 for(const w of worlds){
  const m=p.missions[p.assigned[w.id]],records=[...Object.values(m?.records||{}),...Object.values(m?.books||{}).flatMap(b=>Object.values(b.records||{}))].filter(r=>r.attempts>0);
  const completed=records.filter(r=>r.solved),first=completed.filter(r=>r.attempts===1).length;
  const vals=[w.name,first+" / "+completed.length,records.reduce((a,r)=>a+r.attempts,0),records.reduce((a,r)=>a+r.reviews,0),records.reduce((a,r)=>a+r.guided,0)];
  rows.push(vals);const row=el("tr");for(const v of vals)row.append(el("td","",String(v)));body.append(row);
 }
 table.append(body);const scroller=el("div","report-scroll");scroller.append(table);d.append(scroller,el("p","","Solo recoge intentos desde esta actualización. No es una calificación; muestra cómo el lector usa las ayudas y las relecturas."));
 d.append(btn("Descargar registro CSV",()=>{
  const csv=[["Lector",p.alias],["Mundo","A la primera","Intentos","Relecturas","Ayudas guiadas"],...rows].map(row=>row.map(v=>'"'+String(v).replace(/^[=+@-]/,m=>"'"+m).replace(/"/g,'""')+'"').join(";")).join("\n");
  const url=URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"})),a=el("a");a.href=url;a.download="Registro-Superretos.csv";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
 },"secondary"));return d;
}
function reading(root,r,m,b,s){
 const panel=el("div","quest-reading"),heading=el("h3","",b.title),page=el("img","book-image");page.src=b.pages[s.page];page.alt=b.alts?.[s.page]||b.title;
 panel.append(heading,el("p","","Libro "+(m.completed.length+1)+" de 3 · Página "+(s.page+1)+" de "+b.pages.length),page);
 if(!Array.isArray(s.readPages))s.readPages=(s.seen||[]).filter(i=>i!==s.page); // preserve already visited pages from older passports
 if(!s.seen.includes(s.page)){s.seen.push(s.page);save();}
 const audioStatus=el("p","quest-feedback","");audioStatus.setAttribute("role","status");const timeStatus=el("p","reading-wait","");
 const actions=el("div","quest-actions"),back=btn("Anterior",()=>{s.page--;save();go("book");},"secondary");back.disabled=s.page===0;
 const next=btn(s.page===b.pages.length-1?"Preguntas de comprensión":"Siguiente página",()=>{
   if(!s.readPages.includes(s.page))return;
   if(s.page===b.pages.length-1){const missing=b.pages.findIndex((_,i)=>!s.readPages.includes(i));if(missing!==-1){s.page=missing;save();go("book");return;}s.stage="quiz";}
   else{s.page++;}save();go("book");
 });
 actions.append(back,btn("🔊 Escuchar página",()=>speak(page.alt,audioStatus),"secondary"),next);panel.append(timeStatus,actions,audioStatus,btn("Ver los tres libros",()=>go("overview"),"secondary"));root.append(panel);
 readingGate(page,next,timeStatus,page.alt,s.readPages.includes(s.page),()=>{if(!s.readPages.includes(s.page))s.readPages.push(s.page);save();});
}
function questionPanel(root,question,caption){
 const panel=el("div","quest-question");panel.append(el("p","",caption),el("h3","",question));root.append(panel);return panel;
}
function reviewPage(b,prompt,answer){
 const target=words(answer).join(" "),fallback=ACTIVIDADES[b.id].clue[0];let best=fallback,score=0;
 const terms=new Set(words(prompt).filter(w=>w.length>3)),answerTerms=new Set(words(answer).filter(w=>w.length>2));
 for(let i=1;i<b.pages.length;i++){const pageWords=words(b.alts[i]);const norm=" "+pageWords.join(" ")+" ";
  const n=pageWords.filter(w=>terms.has(w)).length+2*pageWords.filter(w=>answerTerms.has(w)).length+(target&&norm.includes(" "+target+" ")?10:0);
  if(n>score){best=i;score=n;}
 }return best;
}
function reviewScreen(root,b,pageIndex,question,rec,done,hint=""){
 const panel=questionPanel(root,question,"📖 Volvamos al texto");
 panel.append(el("p","review-guide",rec.attempts>=2?"Zurronín te ayuda. Lee esta página y busca la parte que responde a la pregunta.":"No pasa nada. Vuelve a leer antes de intentarlo otra vez."));
 if(hint&&rec.attempts>=3)panel.append(el("p","review-hint",hint));
 const img=el("img","book-image");img.src=b.pages[pageIndex];img.alt=b.alts[pageIndex];panel.append(img);
 const timeStatus=el("p","reading-wait",""),audioStatus=el("p","quest-feedback",""),next=btn("He leído. Volver a intentarlo",()=>{rec.reviews++;if(rec.attempts>=2)rec.guided++;done();save();go("book");});
 const actions=el("div","quest-actions");actions.append(btn("🔊 Escuchar página",()=>speak(img.alt,audioStatus),"secondary"),next);
 panel.append(timeStatus,actions,audioStatus,readHelp(b),btn("Ver los tres libros",()=>go("overview"),"secondary"));readingGate(img,next,timeStatus,img.alt,false);
}
function quiz(root,r,m,b,s){
 const questions=ACTIVIDADES[b.id].questions;
 if(s.quiz>=questions.length){s.stage="clue";save();clue(root,r,m,b,s);return;}
 const [prompt,...options]=questions[s.quiz],rec=record(s,"q"+s.quiz);
 if(rec.review){const idx=reviewPage(b,prompt,options[0]);const pageWords=words(b.alts[idx]),key=words(options[0]).find(w=>w.length>=4&&pageWords.includes(w));const hint=key?"Fíjate en esta palabra del texto: "+key.toLocaleUpperCase("es")+".":"Fíjate en lo que dice sobre la pregunta. Puedes consultar el libro completo.";
  reviewScreen(root,b,idx,prompt,rec,()=>{rec.review=false;s.order=shuffle(options.map((_,i)=>i));},hint);return;}
 const panel=questionPanel(root,prompt,"Comprensión · Pregunta "+(s.quiz+1)+" de "+questions.length),feedback=el("p","quest-feedback","");feedback.setAttribute("role","status");
 if(!s.order){s.order=shuffle(options.map((_,i)=>i));save();}
 const choices=el("div","quest-answers");
 const advance=()=>{s.quiz++;s.order=null;if(s.quiz===questions.length)s.stage="clue";save();go("book");};
 for(const i of s.order){const btt=btn(options[i],()=>{
  if(rec.solved||rec.review)return;attempt(rec,i===0);
  if(i===0){btt.classList.add("chosen-correct");choices.querySelectorAll("button").forEach(x=>x.disabled=true);feedback.textContent="¡Correcto!";feedback.classList.remove("error");panel.append(btn(s.quiz===questions.length-1?"Buscar la pista":"Siguiente pregunta",advance));renderPassport();}
  else{rec.review=true;save();go("book");renderPassport();}
 });if(rec.solved){btt.disabled=true;if(i===0)btt.classList.add("chosen-correct");}choices.append(btt);}
 panel.append(btn("🔊 Escuchar pregunta",()=>speak(prompt,feedback),"secondary"),choices,feedback,readHelp(b,s),btn("Ver los tres libros",()=>go("overview"),"secondary"));
 if(rec.solved){feedback.textContent="¡Correcto!";panel.append(btn(s.quiz===questions.length-1?"Buscar la pista":"Siguiente pregunta",advance));}
}
function readHelp(b,s){const d=el("details"),sm=el("summary","","Consultar el libro"),img=el("img"),controls=el("div","quest-actions"),position=el("span");let i=0;const back=btn("Anterior",()=>{i--;refresh();},"secondary"),next=btn("Siguiente",()=>{i++;refresh();},"secondary");
 function refresh(){img.src=b.pages[i];img.alt=b.alts[i];position.textContent=(i+1)+" de "+b.pages.length;back.disabled=i===0;next.disabled=i===b.pages.length-1;}refresh();controls.append(back,position,next);d.append(sm,img,controls);return d;}
const words=t=>String(t||"").toLocaleLowerCase("es").match(/[\p{L}\p{N}]+/gu)||[];
function clue(root,r,m,b,s){
 const [pageIndex,q,answer]=ACTIVIDADES[b.id].clue,rec=record(s,"clue");
 if(rec.review){reviewScreen(root,b,pageIndex,q,rec,()=>{s.selected=[];rec.review=false;},"La pista empieza por «"+(words(answer)[0]||"")+"».");return;}
 const panel=questionPanel(root,q,"🔎 Busca la pista · Libro "+(m.completed.length+1)+" de 3");
 panel.append(el("p","","Señala las palabras de la frase que demuestran tu respuesta."));
 const img=el("img","book-image");img.src=b.pages[pageIndex];img.alt=b.alts[pageIndex];panel.append(img);
 const feedback=el("p","quest-feedback","");feedback.setAttribute("role","status");
 const parts=b.alts[pageIndex].match(/\S+/gu)||[],tokens=el("div","clue-tokens");
 let check;
 parts.forEach((word,i)=>{const t=btn(word,()=>{s.selected=s.selected.includes(i)?s.selected.filter(x=>x!==i):[...s.selected,i];t.setAttribute("aria-pressed",String(s.selected.includes(i)));check.disabled=s.selected.length===0;save();feedback.textContent="";},"secondary");t.setAttribute("aria-pressed",String(s.selected.includes(i)));tokens.append(t);});
 check=btn("Comprobar pista",()=>{
   if(rec.review||rec.solved||!s.selected.length)return;
   const selected=[...s.selected].sort((a,b)=>a-b),contiguous=selected.length>0&&selected.every((v,i)=>!i||v===selected[i-1]+1);
   const correct=contiguous&&words(selected.map(i=>parts[i]).join(" ")).join(" ")===words(answer).join(" ");attempt(rec,correct);
   if(correct){
     if(!m.completed.includes(b.id))m.completed.push(b.id);s.stage="done";save();renderPassport();
     const reveal=el("div","clue-reveal");reveal.append(el("strong","","¡Pista conseguida!"),el("p","",answer),btn(m.completed.length===3?"Resolver la misión final":"Ver el siguiente libro",()=>go(m.completed.length===3?"final":"overview")));
     tokens.querySelectorAll("button").forEach(x=>x.disabled=true);panel.querySelectorAll(".quest-actions button").forEach(x=>x.disabled=true);feedback.textContent="¡Muy bien!";panel.append(reveal);
   }else{rec.review=true;s.selected=[];save();go("book");renderPassport();}
 });check.disabled=!s.selected.length;
 panel.append(tokens,el("div","quest-actions"),feedback);panel.querySelector(".quest-actions").append(btn("🔊 Escuchar pregunta",()=>speak(q,feedback),"secondary"),check,btn("Borrar selección",()=>{s.selected=[];save();go("book");},"secondary"),btn("Ver los tres libros",()=>go("overview"),"secondary"));
}
function finalChallenge(root,r,m){
 const rec=record(m,"final");
 if(rec.review){
  const idx=rec.reviewIndex||0,id=r.books[idx],b=bookMap.get(id),[page,q,answer]=ACTIVIDADES[id].clue;
  const panel=questionPanel(root,r.question,"📖 Relee tus pistas · "+(idx+1)+" de 3");
  panel.append(el("p","review-guide","Vuelve a leer la pista de «"+b.title+"» antes de resolver el misterio."));
  if(rec.attempts>=2)panel.append(el("p","review-hint",q));
  const img=el("img","book-image");img.src=b.pages[page];img.alt=b.alts[page];panel.append(img);
  const timeStatus=el("p","reading-wait",""),sound=el("p","quest-feedback",""),next=btn(idx===2?"Volver a la misión final":"Releer la siguiente pista",()=>{
   rec.reviews++;if(rec.attempts>=2)rec.guided++;rec.reviewIndex=idx+1;
   if(rec.reviewIndex>=3){rec.review=false;rec.reviewIndex=0;m.finalOrder=shuffle([0,1,2]);}save();go("final");renderPassport();
  });const actions=el("div","quest-actions");actions.append(btn("🔊 Escuchar página",()=>speak(img.alt,sound),"secondary"),next);panel.append(timeStatus,actions,sound,btn("Ver los tres libros",()=>go("overview"),"secondary"));readingGate(img,next,timeStatus,img.alt,false);return;
 }
 const panel=questionPanel(root,r.question,"🔑 La misión final");
 const evidence=el("div","book-grid");for(const id of r.books){const b=bookMap.get(id),card=el("div","quest-book");let img=el("img");img.src=b.cover||b.pages[0];img.alt=b.title;card.append(img,el("strong","",b.title),el("p","clue-chip",ACTIVIDADES[id].clue[2]),readHelp(b));evidence.append(card);}panel.append(evidence);
 const message=el("p","quest-feedback","");message.setAttribute("role","status");
 if(m.finalSolved){oral();return;}
 panel.append(btn("🔊 Escuchar misión",()=>speak(r.question,message),"secondary"));
 if(!m.finalOrder){m.finalOrder=shuffle([0,1,2]);save();}
 const choices=el("div","quest-answers");
 for(const i of m.finalOrder){const answer=btn(r.answers[i],()=>{
  if(rec.review||m.finalSolved)return;attempt(rec,i===0);
  if(i===0){m.finalSolved=true;save();go("final");renderPassport();}
  else{rec.review=true;rec.reviewIndex=0;save();go("final");renderPassport();}
 });choices.append(answer);}panel.append(choices,message,btn("Revisar los tres libros",()=>go("overview"),"secondary"));
 function oral(){const box=el("div","clue-reveal");box.append(el("strong","","¡Has resuelto el misterio!"),el("p","","Ahora cuenta en voz alta qué aprendiste de los tres libros. Usa: primero, luego, después y al final."),btn("Ya lo he explicado. ¡Descubrir mi palabra!",()=>{m.finished=true;save();render();}));panel.append(box);}
}
function renderSuccess(root,w,r){
 const box=el("div","clue-reveal");box.append(el("h3","","¡Aventura superada! "+w.icon),el("p","","Has conseguido una palabra de la frase secreta."),el("strong","secret-key",r.word),el("p","",w.badge),btn("Volver al pasaporte",()=>{activeWorld=null;render();$("passport").scrollIntoView({behavior:"smooth"});}));
 if(allWorldsDone(current()))box.append(btn("Ordenar mis cinco palabras",()=>{$("master-phrase").scrollIntoView({behavior:"smooth",block:"start"});},"secondary"));
 root.append(box);
}
function phraseWords(p){return worlds.map(w=>challengeMap.get(p.assigned[w.id]).word);}
function phraseText(p){const words=phraseWords(p);return words[0].charAt(0).toUpperCase()+words[0].slice(1)+" "+words.slice(1).join(" ")+".";}
function allWorldsDone(p){return Boolean(p&&worlds.every(w=>p.missions[p.assigned[w.id]]?.finished));}
function renderPhrase(){
 const root=$("master-phrase"),p=current();root.replaceChildren();root.hidden=!allWorldsDone(p);if(root.hidden)return;
 root.className="quest-panel phrase-panel";
 root.append(el("h2","","La frase secreta de Zurronín"));
 if(p.phraseSolved){
  root.append(el("p","","¡Has reunido y ordenado las cinco palabras!"),el("p","literary-phrase",phraseText(p)));
  root.append(btn(p.diplomaGenerated?"Ver mi diploma":"Generar mi diploma",()=>{p.diplomaGenerated=true;save();renderDiploma();$("super-diploma").scrollIntoView({behavior:"smooth",block:"start"});}));
  return;
 }
 const words=phraseWords(p);
 if(!Array.isArray(p.phraseOrder)||p.phraseOrder.length!==5){p.phraseOrder=shuffle([0,1,2,3,4]);if(p.phraseOrder.every((v,i)=>v===i))p.phraseOrder.reverse();p.phraseSelected=[];save();}
 if(!Array.isArray(p.phraseSelected))p.phraseSelected=[];
 root.append(el("p","","Toca las palabras en el orden de los cinco mundos para descubrir la frase. Si te equivocas, toca de nuevo una palabra para devolverla."));
 const slots=el("div","phrase-slots"),bank=el("div","phrase-bank"),feedback=el("p","quest-feedback","");
 feedback.setAttribute("role","status");
 const redraw=()=>{
  slots.replaceChildren();bank.replaceChildren();
  for(let i=0;i<5;i++){
   const ix=p.phraseSelected[i];const slot=el("div","phrase-slot");slot.append(el("span","",worlds[i].icon+" "+(i+1)));
   if(ix===undefined)slot.append(el("strong","","…"));
   else{const b=btn(i===0?words[ix].charAt(0).toUpperCase()+words[ix].slice(1):words[ix],()=>{p.phraseSelected.splice(i,1);save();feedback.textContent="";redraw();},"secondary");slot.append(b);}
   slots.append(slot);
  }
  for(const ix of p.phraseOrder)if(!p.phraseSelected.includes(ix))bank.append(btn(words[ix],()=>{p.phraseSelected.push(ix);save();feedback.textContent="";redraw();},"secondary"));
  check.disabled=p.phraseSelected.length!==5;
 };
 const check=btn("Comprobar frase",()=>{
  if(p.phraseSelected.every((v,i)=>v===i)&&p.phraseSelected.length===5){p.phraseSolved=true;save();renderPhrase();}
  else{feedback.classList.add("error");feedback.textContent="Casi. Recuerda el orden de los cinco mundos de tu pasaporte.";}
 });
 root.append(slots,bank,el("div","quest-actions"),feedback);root.querySelector(".quest-actions").append(btn("Volver a empezar",()=>{p.phraseSelected=[];save();feedback.textContent="";redraw();},"secondary"),check);redraw();
}
function renderDiploma(){
 const d=$("super-diploma"),p=current();d.replaceChildren();d.hidden=!allWorldsDone(p)||!p.phraseSolved||!p.diplomaGenerated;if(d.hidden)return;
 d.append(el("h2","","Tu diploma de Superlector"));
 const canvas=el("canvas","diploma-art");canvas.width=1800;canvas.height=1273;
 canvas.setAttribute("role","img");canvas.setAttribute("aria-label","Diploma de Gran Superlector del Zurrón para "+p.alias+". "+phraseText(p)+ " Cinco aventuras superadas y quince libros leídos.");d.append(canvas);drawDiploma(canvas,p);
 const status=el("p","quest-feedback","");status.setAttribute("role","status");
 const emailForm=el("form","diploma-email");const label=el("label","","Correo del maestro o maestra");label.htmlFor="teacher-email";
 const select=el("select");select.id="teacher-email";select.required=true;
 for(const [v,t] of [["","Selecciona el correo del maestro"],["zmelber@gobiernodecanarias.org","zmelber@gobiernodecanarias.org"],["bramchi@gobiernodecanarias.org","bramchi@gobiernodecanarias.org"],["jmacherb@gobiernodecanarias.org","jmacherb@gobiernodecanarias.org"],["other","Otro correo"]]){const o=el("option","",t);o.value=v;select.append(o);}
 const other=el("input");other.type="email";other.placeholder="Otro correo del maestro";other.setAttribute("aria-label","Otro correo del maestro");other.hidden=true;
 if(p.teacherEmail){if([...select.options].some(o=>o.value===p.teacherEmail)){select.value=p.teacherEmail;}else{select.value="other";other.value=p.teacherEmail;other.hidden=false;other.required=true;}}
 select.onchange=()=>{other.hidden=select.value!=="other";other.required=!other.hidden;};
 const actions=el("div","diploma-actions");
 actions.append(btn("Imprimir diploma",()=>window.print(),"secondary"),btn("Descargar diploma PDF",()=>{try{downloadDiploma(canvas,p);status.textContent="Diploma descargado. Puedes adjuntarlo al correo.";}catch{status.textContent="No se ha podido generar el PDF. Usa Imprimir diploma y selecciona Guardar como PDF.";}}));
 const send=el("button","","Preparar correo al maestro");send.type="submit";
 emailForm.append(label,select,other,send,el("p","email-help","Descarga el PDF y adjúntalo al mensaje que se abrirá. El correo no se envía automáticamente."));
 emailForm.onsubmit=e=>{
  e.preventDefault();const recipient=select.value==="other"?other.value.trim():select.value;if(!recipient)return;
  p.teacherEmail=recipient;save();
  const subject="Diploma de Superlector del Zurrón — "+p.alias;
  const body="Hola,\n\nHe completado los cinco superretos del Zurrón y he leído quince libros. Mi frase secreta es: "+phraseText(p)+"\n\nAdjunto mi diploma.\n\n"+p.alias;
  location.href="mailto:"+encodeURIComponent(recipient).replace(/%40/g,"@")+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
  status.textContent="Adjunta el diploma PDF al mensaje y revisa el correo antes de enviarlo.";
 };
 d.append(actions,emailForm,status);
}
function drawDiploma(canvas,p){
 const c=canvas.getContext("2d"),W=canvas.width,H=canvas.height;
 c.fillStyle="#fffaf0";c.fillRect(0,0,W,H);
 c.strokeStyle="#c59a42";c.lineWidth=7;c.strokeRect(40,40,W-80,H-80);c.lineWidth=2;c.strokeRect(57,57,W-114,H-114);
 c.fillStyle="#17443a";c.fillRect(74,74,W-148,160);
 c.fillStyle="#eac66b";c.fillRect(74,226,W-148,8);
 c.textAlign="center";c.textBaseline="middle";
 function line(text,y,size,color="#17443a",weight="700",family="Arial"){c.fillStyle=color;c.font=weight+" "+size+"px "+family;let s=size;while(c.measureText(text).width>W-210&&s>22){s-=2;c.font=weight+" "+s+"px "+family;}c.fillText(text,W/2,y);}
 line("EL ZURRÓN DE LAS LETRAS  ·  CEIP CAMINO LARGO",126,31,"#f7dfa1");
 line("DIPLOMA DE SUPERLECTURA",185,48,"#ffffff");
 line("Gran Superlector del Zurrón",299,65,"#17443a","700","Georgia");
 line("Se concede este reconocimiento a",378,32,"#47625a","400");
 line(p.alias,451,72,"#17443a","700","Georgia");
 c.strokeStyle="#d6b66e";c.lineWidth=3;c.beginPath();c.moveTo(420,510);c.lineTo(W-420,510);c.stroke();
 line("Por leer quince libros, superar cinco aventuras y descubrir la frase secreta:",552,32,"#48675b","400");
 c.fillStyle="#f5e7bc";c.fillRect(155,594,W-310,104);line("«"+phraseText(p)+"»",646,48,"#17443a","700","Georgia");
 line("LAS CINCO AVENTURAS",755,27,"#806025");
 const colors=["#d9e8ff","#e2efde","#f9ead3","#f5dce5","#f9ecc4"];
 worlds.forEach((w,i)=>{
  let y=802+i*60;const r=challengeMap.get(p.assigned[w.id]);c.fillStyle=colors[i];c.beginPath();c.arc(255,y,23,0,Math.PI*2);c.fill();c.fillStyle="#17443a";c.font="700 23px Arial";c.fillText(String(i+1),255,y);
  c.textAlign="left";c.font="400 29px Arial";c.fillText(r.title,302,y);c.textAlign="right";c.font="700 28px Georgia";c.fillText(r.word,W-240,y);c.textAlign="center";
 });
 c.strokeStyle="#d6b66e";c.beginPath();c.moveTo(220,1090);c.lineTo(W-220,1090);c.stroke();
 line("Leer es una aventura que continúa.",1140,35,"#17443a","700","Georgia");
 line("El Zurrón de las Letras   ·   1.º de Primaria",1192,25,"#557168","400");
}
function diplomaPDF(canvas){
 const encoded=canvas.toDataURL("image/jpeg",.96).split(",")[1],jpeg=Uint8Array.from(atob(encoded),x=>x.charCodeAt(0));
 const encoder=new TextEncoder(),chunks=[],offsets=[0];let length=0;
 const add=x=>{const bytes=typeof x==="string"?encoder.encode(x):x;chunks.push(bytes);length+=bytes.length;};
 add("%PDF-1.4\n%âãÏÓ\n");
 const obj=(n,body)=>{offsets[n]=length;add(n+" 0 obj\n"+body+"\nendobj\n");};
 obj(1,"<< /Type /Catalog /Pages 2 0 R >>");
 obj(2,"<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
 obj(3,"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 841.89 595.28] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>");
 offsets[4]=length;add("4 0 obj\n<< /Type /XObject /Subtype /Image /Width "+canvas.width+" /Height "+canvas.height+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+jpeg.length+" >>\nstream\n");add(jpeg);add("\nendstream\nendobj\n");
 const stream="q\n841.89 0 0 595.28 0 0 cm\n/Im0 Do\nQ\n";obj(5,"<< /Length "+encoder.encode(stream).length+" >>\nstream\n"+stream+"endstream");
 const xref=length;add("xref\n0 6\n0000000000 65535 f \n");for(let i=1;i<=5;i++)add(String(offsets[i]).padStart(10,"0")+" 00000 n \n");add("trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n");return new Blob(chunks,{type:"application/pdf"});
}
function downloadDiploma(canvas,p){
 const url=URL.createObjectURL(diplomaPDF(canvas)),a=el("a");a.href=url;a.download="Diploma-Superlector-"+p.alias.replace(/[^\p{L}\p{N}-]+/gu,"-")+".pdf";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
}
window.addEventListener("pagehide",()=>{stopGate();closeAudio();});
render();
