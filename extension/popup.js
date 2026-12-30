const $ = (s) => document.querySelector(s);
bdSettings().catch(() => chrome.runtime.openOptionsPage()); // not signed in yet
const say = (m, err) => { const e = $("#msg"); e.textContent = m; e.className = err ? "err" : ""; };

// Runs in the page being looked at (needs only the click on the toolbar icon, thanks to activeTab).
async function readPage(what) {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !/^https?:/.test(tab.url || "")) throw new Error("Can't read this kind of page.");
  const [{ result }] = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: (what) => {
      if (what === "selection") return { text: String(window.getSelection()).trim() };
      const el = document.querySelector("article") || document.querySelector("main") || document.body;
      return { text: (el.innerText || "").replace(/\s+/g, " ").trim().slice(0, 8000) };
    },
    args: [what],
  });
  return { tab, text: result.text };
}

function shrink(dataUrl, w) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = Math.round((im.height * w) / im.width);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      res(c.toDataURL("image/jpeg", 0.6));
    };
    im.onerror = rej;
    im.src = dataUrl;
  });
}

async function saveNote() {
  const text = $("#t").value.trim();
  if (!text) return say("Type or say something first.", true);
  say("Saving...");
  try {
    const r = await bdAdd({ text });
    $("#t").value = "";
    say(bdSaidSaved(r));
  } catch (e) { say(e.message, true); }
}

$("#save").onclick = saveNote;
$("#t").addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) saveNote(); });

$("#mic").onclick = () => chrome.windows.create({ url: "voice.html", type: "popup", width: 380, height: 320 });

$("#sel").onclick = async () => {
  try {
    const { tab, text } = await readPage("selection");
    if (!text) return say("Highlight some text on the page first.", true);
    say("Saving...");
    await bdAdd({ text: text.slice(0, 3000), kind: "selection", url: tab.url, title: tab.title });
    say("Saved the selection.");
  } catch (e) { say(e.message, true); }
};

let pending = null;
$("#page").onclick = async () => {
  try {
    say("Reading the page...");
    const { tab, text } = await readPage("page");
    let thumb = "";
    try { thumb = await shrink(await chrome.tabs.captureVisibleTab(undefined, { format: "jpeg", quality: 60 }), 360); } catch (e) { /* no thumbnail, that's fine */ }
    pending = { text: "", kind: "page", url: tab.url, title: tab.title, pageText: text, thumb };
    $("#pimg").src = thumb;
    $("#pimg").hidden = !thumb;
    $("#ptitle").textContent = tab.title || tab.url;
    $("#pmeta").textContent = new URL(tab.url).hostname + " - " + text.length + " characters of text";
    $("#prev").hidden = false;
    say("");
  } catch (e) { say(e.message, true); }
};
$("#cancel").onclick = () => { pending = null; $("#prev").hidden = true; say(""); };
$("#send").onclick = async () => {
  if (!pending) return;
  say("Saving...");
  try {
    await bdAdd(pending);
    pending = null;
    $("#prev").hidden = true;
    say("Saved the page.");
  } catch (e) { say(e.message, true); }
};

$("#open").onclick = async (e) => {
  e.preventDefault();
  const c = await bdSettings();
  chrome.tabs.create({ url: c.url + "/?k=" + encodeURIComponent(c.key) });
};
