const $ = (s) => document.querySelector(s);
const say = (m, err) => { $("#msg").textContent = m; $("#msg").className = err ? "err" : ""; };
chrome.storage.local.get({ url: "", key: "" }).then((s) => { if (s.url && s.key) $("#link").value = s.url + "/?k=" + s.key; });
$("#save").onclick = async () => {
  try {
    const u = new URL($("#link").value.trim()), key = u.searchParams.get("k");
    if (u.protocol !== "https:" || !key) throw new Error("That doesn't look like a personal link. It starts with https:// and has ?k= in it.");
    const r = await fetch(u.origin + "/api/list", { headers: { "x-key": key } });
    if (!r.ok) throw new Error("That link doesn't work any more. Copy a fresh one.");
    const { me } = await r.json();
    await chrome.storage.local.set({ url: u.origin, key });
    say("Signed in as " + me.name + ".");
  } catch (e) { say(/Invalid URL/.test(e.message) ? "Paste the whole link, starting with https://" : e.message, true); }
};
