// Shared by the popup, the voice window and the background worker.
async function bdSettings() {
  const s = await chrome.storage.local.get({ url: "", key: "" });
  if (!s.url || !s.key) throw Object.assign(new Error("Paste your personal link on the options page first."), { setup: true });
  return s;
}

async function bdAdd(payload) {
  const c = await bdSettings();
  const r = await fetch(c.url + "/add", {
    method: "POST",
    headers: { "x-key": c.key, "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!r.ok) throw new Error(r.status === 401 ? "Your link has changed. Paste the new one on the extension's options page." : "Couldn't save (" + r.status + "). Try again.");
  return r.json();
}

function bdSaidSaved(r) {
  return r && r.count > 1 ? "Saved " + r.count + " notes." : "Saved.";
}
