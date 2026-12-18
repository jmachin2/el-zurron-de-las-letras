"use strict";
// Shared voice preference and activity state for each available reading.
const activityStates = new Map();
const activityNames={read:"Leer",quiz:"Preguntas",clue:"Busca la pista",order:"Ordenar",phonology:"Sonidos",dictation:"Dictado",vocabulary:"Vocabulario"};
const activitySteps=["quiz","clue","order","phonology","dictation","vocabulary"];
const labelsForMode={
 count:"Cuenta las sílabas",initial:"Sonido inicial",final:"Sonido final",
 firstsy:"Sílaba inicial",lastsy:"Sílaba final",order:"Ordena las sílabas"
};
let activityUtterance;
function stopActivityAudio(){if(activityUtterance){activityUtterance=null;window.speechSynthesis?.cancel();}}
function pronounce(value,status,onComplete){
 const synth=window.speechSynthesis;
 if(!synth||typeof SpeechSynthesisUtterance!=="function"){if(status)status.textContent="No hay audio disponible. Pide ayuda a un adulto.";return false;}
 try{
  stopActivityAudio();if(typeof cancelAudio==="function")cancelAudio();
  const voice=ZurronVoice.choose();
  if(!voice){if(status)status.textContent="No hay una voz en español disponible en este dispositivo.";return false;}
  function speak(selected,retried=false){
   const utterance=ZurronVoice.utterance(value,.85,selected);
   activityUtterance=utterance;
   utterance.onend=()=>{if(activityUtterance===utterance){activityUtterance=null;if(status)status.textContent="";if(onComplete)onComplete();}};
   utterance.onerror=()=>{if(activityUtterance!==utterance)return;const fallback=!retried&&ZurronVoice.choose([ZurronVoice.id(selected)],true);if(fallback){speak(fallback,true);return;}activityUtterance=null;if(status)status.textContent="No se pudo reproducir. Prueba otra vez o pide ayuda a un adulto.";};
   if(status)status.textContent="Escuchando…";synth.speak(utterance);
  }
  speak(voice);return true;
 }catch{if(status)status.textContent="No se pudo reproducir. Pide ayuda a un adulto.";return false;}
}
function activityButton(label,action,style="secondary"){
 const b=document.createElement("button");b.type="button";b.className=style;b.textContent=label;b.onclick=action;return b;
}
function make(tag,cls,txt){let n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function feedbackText(node,correct,txt){node.textContent=txt;node.dataset.result=correct?"ok":"retry";showReaction(correct,txt);}
function activityNext(item,kind,container){
 const next=activitySteps[activitySteps.indexOf(kind)+1];
 if(next==="clue"){container.append(activityButton("Ahora busca la pista",()=>get("find-clue").click(),"primary"));return;}
 if(next){container.append(activityButton("Siguiente: "+activityNames[next],()=>move(sectionIndex(item,next)),"primary"));return;}
 container.append(activityButton("Volver a la biblioteca",()=>{location.hash=item.letter===christmasCollection?"#navidad":"#";},"primary"));
}
function ensureActivityState(item,kind){
 const key=item.id+":"+kind;
 if(!activityStates.has(key))activityStates.set(key,{step:0,correct:false,selected:[],paper:false,revealed:false});
 return activityStates.get(key);
}
function showMoreActivity(item,kind){
 stopActivityAudio();
 const root=get("extra-activity"),data=ACTIVIDADES[item.id],state=ensureActivityState(item,kind);
 root.hidden=false;root.replaceChildren();
 const label=make("div","extra-kicker",activityNames[kind]);
 const title=make("h2","extra-title"),status=make("p","extra-audio-status","");status.setAttribute("role","status");
 const feedback=make("p","extra-feedback","");feedback.setAttribute("role","status");
 const body=make("div","extra-body"),actions=make("div","extra-actions");
 root.append(label,title,body,status,feedback,actions);
 const listen=(text,label="🔊 Escuchar")=>activityButton(label,()=>pronounce(text,status));
 function finish(){
  markActivity(item,kind);title.textContent="¡Actividad completada!";
  body.replaceChildren(make("p","extra-done","¡Muy bien!"),make("p","","Has terminado "+activityNames[kind].toLowerCase()+"."));
  actions.replaceChildren();
  activityNext(item,kind,actions);
  actions.append(activityButton("Repetir actividad",()=>{activityStates.delete(item.id+":"+kind);showMoreActivity(item,kind);}));
 }
 if(kind==="dictation"){
  const word=data.dictation.word;
  title.textContent="Escucha y escribe una palabra";
  const instr=make("p","","Repite la palabra en voz alta. Escríbela sin ver el libro.");
  body.append(instr,listen(word,"🔊 Escuchar la palabra"));
  if(state.correct){finish();return;}
  const entry=make("div","dictation-entry");
  const input=make("input","dictation-input");input.type="text";input.autocomplete="off";input.autocapitalize="off";input.spellcheck=false;input.setAttribute("aria-label","Escribe la palabra del dictado");input.placeholder="Escribe aquí";input.value=state.typed||"";
  const check=activityButton("Comprobar",()=>{
   const value=input.value.normalize("NFC").trim().toLocaleLowerCase("es");
   if(!value){feedback.textContent="Primero escribe la palabra.";return;}
   if(value===word.normalize("NFC").toLocaleLowerCase("es")){
    state.correct=true;markActivity(item,kind);feedbackText(feedback,true,"¡Muy bien!");input.disabled=true;check.disabled=true;actions.append(activityButton("Continuar",()=>showMoreActivity(item,kind),"primary"));
   }else{feedbackText(feedback,false,"Escucha de nuevo y revisa cómo la has escrito.");input.focus();}
  },"primary");
  input.oninput=()=>{state.typed=input.value;feedback.textContent="";};
  input.onkeydown=e=>{if(e.key==="Enter")check.click();};
  entry.append(input,check);
  body.append(entry);
  const paper=make("details","paper-mode"),summary=make("summary","","Escribir en el cuaderno");
  const reveal=make("div","paper-reveal");paper.append(summary,make("p","","Escucha, escribe y comprueba solo cuando hayas acabado."));
  const show=activityButton("Ya he escrito. Ver solución",()=>{
   reveal.replaceChildren(make("strong","solution-word",word),make("p","","Compara letra por letra con lo que has escrito."));
   reveal.append(activityButton("La he escrito bien",()=>{state.correct=true;markActivity(item,kind);feedbackText(feedback,true,"¡Has revisado tu dictado!");actions.append(activityButton("Continuar",()=>showMoreActivity(item,kind),"primary"));},"primary"),activityButton("Necesito otro intento",()=>{reveal.replaceChildren();pronounce(word,status);}));
  });
  paper.append(show,reveal);body.append(paper);const adult=make("details","paper-mode");adult.append(make("summary","","Ayuda de una persona adulta si no hay sonido"),make("p","","Solo la persona adulta debe mirar esta palabra y dictarla: "+word));body.append(adult);return;
 }
 const list=kind==="phonology"?data.phonology:data.vocab;
 if(state.step>=list.length){finish();return;}
 const itemData=list[state.step];
 label.textContent=activityNames[kind]+" · "+(state.step+1)+" de "+list.length;
 function solved(){
  if(state.correct)return;state.correct=true;feedbackText(feedback,true,"¡Muy bien! Lo has conseguido.");
  body.querySelectorAll("button").forEach(b=>b.disabled=true);
  actions.replaceChildren(activityButton(state.step+1===list.length?"Terminar actividad":"Siguiente reto",()=>{state.step++;state.correct=false;state.selected=[];state.order=null;showMoreActivity(item,kind);},"primary"));
 }
 function retry(message){feedbackText(feedback,false,message);}
 function selectOptions(opts,answer,display,verify,gate){
  const grid=make("div","extra-choices");if(!state.order)state.order=shuffled(opts.length);
  for(const i of state.order){
   const b=activityButton(display?display(opts[i],i):String(opts[i]),()=>{
    if(state.correct)return;
    if(verify?verify(opts[i],answer):opts[i]===answer){b.dataset.result="ok";solved();}
    else{b.dataset.result="retry";retry("Prueba otra vez.");}
   },"choice");
   if(gate)gate(b);grid.append(b);
  }body.append(grid);
 }
 if(kind==="phonology"){
  const {mode,word,options,correct}=itemData;
  title.textContent=labelsForMode[mode];
  const instructions={
   count:"Escucha la palabra. Da una palmada por cada sílaba y elige cuántas sílabas tiene.",
   order:"Escucha la palabra. Después toca sus sílabas en el orden en que suenan y pulsa Comprobar.",
   initial:"Escucha la palabra y las tres opciones. Busca la que empiece por el mismo sonido.",
   final:"Escucha la palabra y las tres opciones. Busca la que termine con el mismo sonido.",
   firstsy:"Escucha la palabra y las tres opciones. Busca la que empiece por la misma sílaba.",
   lastsy:"Escucha la palabra y las tres opciones. Busca la que termine con la misma sílaba."
  };
  if(state.heardStep!==state.step){state.heardStep=state.step;state.heard=new Set();}
  const heard=state.heard;
  const needsOptions=mode!=="count"&&mode!=="order";
  const required=["instructions","word",...(needsOptions?options.map((_,i)=>"option-"+i):[])];
  const audioProgress=make("p","audio-gate-status","");audioProgress.setAttribute("role","status");
  const ready=()=>required.every(key=>heard.has(key));
  const refreshGate=()=>{
   const total=required.filter(key=>heard.has(key)).length;
   audioProgress.textContent=ready()?"✓ Ya has escuchado todo. ¡Ahora responde!":"Escucha todos los audios antes de responder · "+total+" de "+required.length;
   audioProgress.dataset.ready=String(ready());
   body.querySelectorAll("[data-audio-gated]").forEach(b=>b.disabled=state.correct||!ready());
   body.querySelectorAll("[data-audio-key]").forEach(b=>{
    const done=heard.has(b.dataset.audioKey);b.dataset.heard=String(done);
    b.textContent=b.dataset.audioLabel+(done?" ✓":"");
   });
  };
  const gate=b=>{b.dataset.audioGated="true";b.disabled=state.correct||!ready();return b;};
  const audioHelp=(key,text,buttonLabel)=>{
   const b=activityButton(buttonLabel,()=>pronounce(text,status,()=>{heard.add(key);refreshGate();}));
   b.dataset.audioKey=key;b.dataset.audioLabel=buttonLabel;return b;
  };
  const instructionAudio=audioHelp("instructions",instructions[mode],"🔊 Escuchar instrucciones");
  body.append(make("p","",instructions[mode]),instructionAudio,audioHelp("word",word,"🔊 Escuchar palabra"),audioProgress);
  if(mode==="count"){
   selectOptions(options,correct,null,null,gate);
  }else if(mode==="order"){
   if(!state.order)state.order=shuffled(correct.length);
   const answer=make("div","syllable-answer"),bank=make("div","syllable-bank");
   const redraw=()=>{
    answer.replaceChildren(...state.selected.map(i=>gate(activityButton(options[i],()=>{state.selected=state.selected.filter(x=>x!==i);redraw();},"syllable"))));
    if(!state.selected.length)answer.append(make("span","placeholder","Toca las sílabas en orden"));
    bank.replaceChildren(...state.order.filter(i=>!state.selected.includes(i)).map(i=>gate(activityButton(options[i],()=>{state.selected.push(i);redraw();},"syllable"))));
   };redraw();body.append(answer,bank,gate(activityButton("Comprobar",()=>{
    if(state.selected.map(i=>options[i]).join("|")===correct.join("|"))solved();
    else retry("Escucha la palabra y cambia el orden.");
   },"primary")));
  }else{
   if(!state.order)state.order=shuffled(options.length);
   const grid=make("div","sound-options");
   for(const [k,i] of state.order.entries()){
    const tile=make("div","sound-option");
    tile.append(audioHelp("option-"+i,options[i],"🔊 Oír "+(k+1)),gate(activityButton("Elegir "+(k+1),()=>{if(options[i]===correct)solved();else retry("Escucha las opciones otra vez.");},"primary")));grid.append(tile);
   }body.append(grid);
  }
  refreshGate();
  if(!state.correct&&!heard.has("instructions"))instructionAudio.click();

 }else{
  const {word,meaning,options,wordOptions,page:pageIndex}=itemData;
  if(state.step%2===0){
   title.textContent="¿Qué significa "+word+"?";
   body.append(listen(word,"🔊 Escuchar palabra"));
   const art=make("details","vocab-context"),sum=make("summary","","Ver la palabra en el libro"),image=make("img");image.src=item.pages[pageIndex];image.alt=item.alts[pageIndex];art.append(sum,image);body.append(art);
   selectOptions(options,meaning);
  }else{
   title.textContent="¿Qué palabra tiene este significado?";
   body.append(make("p","vocab-definition",meaning),listen(meaning,"🔊 Escuchar significado"));
   selectOptions(wordOptions,word);
  }
 }
 if(state.correct){state.correct=false;solved();}
}
