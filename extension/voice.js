// Dictation lives in its own small window because Chrome can't ask for the microphone from inside the toolbar popup.
const $ = (s) => document.querySelector(s);
const say = (m, err) => { const e = $("#msg"); e.textContent = m; e.className = err ? "err" : ""; };
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null, listening = false, finalText = "";

function start() {
  if (!SR) { $("#state").textContent = "This browser can't do dictation. Press fn twice on your Mac to dictate into the box."; return; }
  rec = new SR();
  rec.continuous = true;
  rec.interimResults = true;
  rec.lang = "en-US";
  rec.onstart = () => { listening = true; $("#state").textContent = "Listening... say what's on your mind."; $("#toggle").textContent = "Stop"; };
  rec.onresult = (e) => {
    let interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const r = e.results[i];
      if (r.isFinal) finalText += r[0].transcript + " "; else interim += r[0].transcript;
    }
    $("#t").value = finalText + interim;
  };
  rec.onerror = (e) => {
    $("#state").textContent = e.error === "not-allowed" ? "The microphone is blocked. Allow it for this extension in Chrome's site settings, then try again." : "Dictation stopped (" + e.error + ").";
  };
  rec.onend = () => { listening = false; $("#toggle").textContent = "Start"; if ($("#state").textContent.startsWith("Listening")) $("#state").textContent = "Stopped."; };
  rec.start();
}

$("#toggle").onclick = () => { if (listening) rec.stop(); else { finalText = $("#t").value ? $("#t").value + " " : ""; start(); } };
$("#save").onclick = async () => {
  const text = $("#t").value.trim();
  if (!text) return say("Nothing to save yet.", true);
  if (listening) rec.stop();
  say("Saving...");
  try {
    const r = await bdAdd({ text });
    say(bdSaidSaved(r));
    setTimeout(() => window.close(), 1200);
  } catch (e) { say(e.message, true); }
};
start();
