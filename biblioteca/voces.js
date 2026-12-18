"use strict";
// Narration preferences are per device; never send pupil names or progress.
window.ZurronVoice = (() => {
  const synth = window.speechSynthesis;
  const key = "zurron-voz-v2";
  let preferred = "";
  try { preferred = localStorage.getItem(key) || ""; } catch {}
  const spanish = v => /^es(?:[-_]|$)/i.test(v.lang || "");
  const quality = v => {
    const name = v.name || "";
    let value = /^es[-_]ES$/i.test(v.lang) ? 25 : 0;
    if (/canari/i.test(name)) value += 30;
    if (/neural|natural|premium|enhanced|mejorada|alta calidad/i.test(name)) value += 100;
    else if (/google|wavenet|online|microsoft.*(?:elvira|alvaro|álvaro|abril|irene|laia|dario|darío|nuria)/i.test(name)) value += 60;
    if (v.default) value += 3;
    if (/espeak|compact|eloquence|robotic/i.test(name)) value -= 50;
    return value;
  };
  const id = v => v.voiceURI || v.name;
  const voices = () => (synth?.getVoices() || []).filter(spanish).sort((a,b) => quality(b)-quality(a) || a.name.localeCompare(b.name));
  const choose = (excluded = [], localOnly = false) => {
    const candidates = voices().filter(v => !excluded.includes(id(v)) && (!localOnly || v.localService));
    return candidates.find(v => id(v) === preferred) || candidates[0];
  };
  const utterance = (text, rate, voice) => {
    const out = new SpeechSynthesisUtterance(text);
    out.lang = voice?.lang || "es-ES";
    if (voice) out.voice = voice;
    out.rate = rate;
    out.pitch = 1;
    return out;
  };
  const refresh = () => {
    const select = document.getElementById("audio-voice");
    if (!select) return;
    const available = voices();
    select.replaceChildren(new Option("Automática · mejor disponible", ""));
    for (const voice of available) {
      select.add(new Option(voice.name + (voice.localService ? "" : " · en línea"), id(voice)));
    }
    select.value = available.some(v => id(v) === preferred) ? preferred : "";
    select.disabled = !available.length;
  };
  const pick = value => {
    preferred = value || "";
    try { localStorage.setItem(key, preferred); } catch {}
  };
  synth?.addEventListener?.("voiceschanged", refresh);
  refresh();
  return { choose, utterance, refresh, pick, id };
})();
