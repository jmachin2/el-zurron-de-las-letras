"use strict";
const clueWords=text=>String(text||"").toLocaleLowerCase("es").match(/[\p{L}\p{N}]+/gu)||[];
document.getElementById("find-clue").onclick=()=>{
 if(!book)return;
 const item=book,[pageIndex,question,answer]=ACTIVIDADES[item.id].clue;
 const sentence=item.alts[pageIndex];
 const parts=sentence.match(/\S+/gu)||[];
 const target=clueWords(answer).join(" ");
 const dialog=get("clue-dialog"),feedback=get("clue-feedback"),check=get("clue-check"),next=get("clue-next");
 get("clue-question").textContent=question;get("clue-page").src=item.pages[pageIndex];get("clue-page").alt=sentence;
 feedback.textContent="";check.disabled=false;next.hidden=true;
 const buttons=parts.map(word=>{
  const button=element("button","secondary",word);button.type="button";button.setAttribute("aria-pressed","false");
  button.onclick=()=>{button.setAttribute("aria-pressed",String(button.getAttribute("aria-pressed")==="false"));feedback.textContent="";};
  return button;
 });
 get("clue-words").replaceChildren(...buttons);
 check.onclick=()=>{
  const selected=buttons.map((b,i)=>b.getAttribute("aria-pressed")==="true"?i:-1).filter(i=>i>=0);
  const contiguous=selected.length>0&&selected.every((v,i)=>!i||v===selected[i-1]+1);
  const correct=contiguous&&clueWords(selected.map(i=>parts[i]).join(" ")).join(" ")===target;
  showReaction(correct,correct?"¡Encontraste la pista!":"Vuelve a leer y busca la pista.");
  feedback.textContent=correct?"¡Encontraste la pista! Responde en voz alta con una oración completa.":"Marca solo las palabras que demuestran tu respuesta.";
  if(correct){markActivity(item,"clue");check.disabled=true;buttons.forEach(b=>b.disabled=true);next.hidden=false;}
 };
 get("clue-listen").onclick=()=>pronounce(question,feedback);
 next.onclick=()=>{dialog.close();move(sectionIndex(item,"order"));};
 dialog.addEventListener("close",stopActivityAudio,{once:true});dialog.showModal();
};
