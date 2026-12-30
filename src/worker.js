// Brain Dump for teams: one Cloudflare Worker (API, sorting, reminders) plus the page in page.js.
// Bindings: DB (D1) and AI (Workers AI). Secret: SETUP_PASSWORD. Optional secret: ANTHROPIC_API_KEY (sorts with Claude instead).
//
// Privacy rule the whole file leans on: a note is visible to its author, and to the members of a shared board if the note
// is on one (notes.share). Nothing else reads notes. The sorter never files onto a shared board unless that person turned it on.
import { PAGE, ICON } from "./page.js";
import { VERSION, UPSTREAM } from "./version.js";

const FIXED = ["Work To-Do", "Projects", "Meetings", "People", "Ideas", "Home To-Do", "Family", "Shopping", "Worries", "Fun"];
const GROUPS = {
  "Work To-Do": "Work", Projects: "Work", Meetings: "Work", People: "Work", Ideas: "Work",
  "Home To-Do": "Home", Family: "Home", Shopping: "Home", Worries: "Home", Fun: "Home",
};
const FREE_MODEL = "@cf/google/gemma-4-26b-a4b-it";
const CLAUDE_MODEL = "claude-haiku-5-5";
const DAY = 864e5;

const json = (o, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store", "access-control-allow-origin": "*" } });
const bad = (error, s = 400) => json({ error }, s);

// ---- Storage -------------------------------------------------------------------------------------------------------
const SCHEMA = [
  "CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, name TEXT NOT NULL, keyhash TEXT NOT NULL UNIQUE, owner INTEGER NOT NULL DEFAULT 0, prefs TEXT NOT NULL DEFAULT '{}', created INTEGER NOT NULL)",
  "CREATE UNIQUE INDEX IF NOT EXISTS one_owner ON users(owner) WHERE owner = 1",
  "CREATE TABLE IF NOT EXISTS invites (hash TEXT PRIMARY KEY, expires INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS shares (id TEXT PRIMARY KEY, name TEXT NOT NULL, owner TEXT NOT NULL, created INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS members (share TEXT NOT NULL, user TEXT NOT NULL, auto INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (share, user))",
  "CREATE INDEX IF NOT EXISTS members_user ON members(user)",
  "CREATE TABLE IF NOT EXISTS notes (id TEXT PRIMARY KEY, user TEXT NOT NULL, share TEXT, ts INTEGER NOT NULL, due_at INTEGER, gone_at INTEGER, data TEXT NOT NULL)",
  "CREATE INDEX IF NOT EXISTS notes_user ON notes(user)",
  "CREATE INDEX IF NOT EXISTS notes_share ON notes(share) WHERE share IS NOT NULL",
  "CREATE INDEX IF NOT EXISTS notes_due ON notes(due_at) WHERE due_at IS NOT NULL",
  "CREATE INDEX IF NOT EXISTS notes_gone ON notes(gone_at) WHERE gone_at IS NOT NULL",
  "CREATE TABLE IF NOT EXISTS thumbs (id TEXT PRIMARY KEY, v TEXT NOT NULL)",
  "CREATE TABLE IF NOT EXISTS subs (endpoint TEXT PRIMARY KEY, user TEXT NOT NULL)",
  "CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT NOT NULL)",
];
const ready = new WeakMap(); // tables are made on first use, so a fresh deploy needs no database step
function init(env) {
  if (!ready.has(env.DB)) {
    const p = env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s)));
    p.catch(() => ready.delete(env.DB));
    ready.set(env.DB, p);
  }
  return ready.get(env.DB);
}
const q = (env, sql, ...a) => env.DB.prepare(sql).bind(...a);
const all = async (env, sql, ...a) => (await q(env, sql, ...a).all()).results;
const one = (env, sql, ...a) => q(env, sql, ...a).first();
const getMeta = async (env, k) => { const r = await one(env, "SELECT v FROM meta WHERE k = ?", k); return r && r.v; };
const setMeta = (env, k, v) => q(env, "INSERT INTO meta (k, v) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET v = excluded.v", k, v).run();

// ---- Sign-in -------------------------------------------------------------------------------------------------------
// Each person has a long random key inside their personal link. Only its hash is stored. Being random (not a chosen password)
// it needs no slow hashing, which would not fit in the free plan's 10 ms of CPU.
const b64u = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const newKey = () => b64u(crypto.getRandomValues(new Uint8Array(24)));
const hash = async (s) => b64u(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
const cleanName = (s) => String(s || "").trim().slice(0, 40);

async function setup(env, b) {
  const pw = String(env.SETUP_PASSWORD || "");
  if (pw.length < 8 || pw === "change-me-please") return bad("Set SETUP_PASSWORD to something of your own (8 or more characters) in Cloudflare first.", 500);
  const f = JSON.parse((await getMeta(env, "fails")) || '{"n":0,"t":0}'), now = Date.now();
  if (now - f.t > 36e5) { f.n = 0; f.t = now; }
  if (f.n >= 20) return bad("Too many tries. Wait an hour.", 429);
  if ((await hash(String(b.password || ""))) !== (await hash(pw))) {
    f.n++;
    await setMeta(env, "fails", JSON.stringify(f));
    return bad("That setup password isn't right.", 401);
  }
  const key = newKey(), kh = await hash(key), owner = await one(env, "SELECT id FROM users WHERE owner = 1");
  if (owner) await q(env, "UPDATE users SET keyhash = ? WHERE id = ?", kh, owner.id).run(); // lost link: the setup password gets the owner a new one
  else {
    const name = cleanName(b.name);
    if (!name) return bad("What's your name?");
    await q(env, "INSERT INTO users (id, name, keyhash, owner, created) VALUES (?, ?, ?, 1, ?)", crypto.randomUUID(), name, kh, now).run();
  }
  return json({ key });
}
async function join(env, b) {
  const name = cleanName(b.name);
  if (!name) return bad("What's your name?");
  // Deleting the row is what claims the invite, so two people can't use the same one.
  const inv = await one(env, "DELETE FROM invites WHERE hash = ? AND expires > ? RETURNING hash", await hash(String(b.token || "")), Date.now());
  if (!inv) return bad("That invite was already used or has expired. Ask for a new one.", 410);
  const key = newKey();
  await q(env, "INSERT INTO users (id, name, keyhash, created) VALUES (?, ?, ?, ?)", crypto.randomUUID(), name, await hash(key), Date.now()).run();
  return json({ key });
}

// Everything about the person asking: who they are, their prefs, and the shared boards they are on.
async function whoami(env, key) {
  if (!key) return null;
  const u = await one(env, "SELECT * FROM users WHERE keyhash = ?", await hash(key));
  if (!u) return null;
  const me = { id: u.id, name: u.name, owner: !!u.owner, prefs: readPrefs(u.prefs) };
  const rows = await all(env, `SELECT s.id, s.name, s.owner, m.auto, (SELECT json_group_array(json_object('id', u.id, 'name', u.name)) FROM members x JOIN users u ON u.id = x.user WHERE x.share = s.id) AS people
    FROM members m JOIN shares s ON s.id = m.share WHERE m.user = ? ORDER BY s.created, s.id`, u.id);
  // A shared board always reads "Name (shared)", so it can't be mistaken for, or collide with, a private one.
  const used = new Set();
  me.shares = rows.map((s) => {
    let label = s.name + " (shared)";
    for (let i = 2; used.has(label); i++) label = s.name + " (shared " + i + ")";
    used.add(label);
    return { id: s.id, name: s.name, label, mine: s.owner === u.id, auto: !!s.auto, people: JSON.parse(s.people) };
  });
  return me;
}
const readPrefs = (s) => ({ rules: "", boards: FIXED, groups: { ...GROUPS }, parents: {}, showGroups: false, lessons: [], tz: "America/Chicago", ...JSON.parse(s || "{}") });
const savePrefs = (env, me) => q(env, "UPDATE users SET prefs = ? WHERE id = ?", JSON.stringify(me.prefs), me.id).run();
const freshPrefs = async (env, me) => { me.prefs = readPrefs((await one(env, "SELECT prefs FROM users WHERE id = ?", me.id)).prefs); };
const SHARED = /\s*\(shared( \d+)?\)$/i;
const boardName = (s) => String(s == null ? "" : s).replace(SHARED, "").trim().slice(0, 30).trim(); // a private board can never carry the "(shared)" mark

// ---- Notes ---------------------------------------------------------------------------------------------------------
// load() returns what this person may see, oldest first. save() writes back only the notes that changed.
async function load(env, me) {
  const ids = me.shares.map((s) => s.id), label = new Map(me.shares.map((s) => [s.id, s.label]));
  const rows = await all(env, "SELECT id, user, share, data FROM notes WHERE (user = ?1 AND share IS NULL) OR share IN (SELECT value FROM json_each(?2)) ORDER BY ts, id", me.id, JSON.stringify(ids));
  const list = rows.map((r) => { const t = { ...JSON.parse(r.data), id: r.id, user: r.user, share: r.share }; if (r.share) t.category = label.get(r.share); return t; })
    .filter((t) => !t.deleted || Date.now() - (t.deletedTs || 0) < 30 * DAY);
  me.was = new Map(list.map((t) => [t.id, { s: JSON.stringify(t), share: t.share }]));
  return list;
}
function toRow(t, me, was) {
  const { id, user, share, ...d } = t;
  if (share) delete d.category;
  const due = t.due && !t.notified && !t.done && !t.deleted ? toUtc(t.dueTz || me.prefs.tz, t.due) : null;
  return { id, user, share: share || null, ts: t.ts, due, gone: t.deleted ? t.deletedTs : null, data: JSON.stringify(d), was };
}
async function save(env, me, list) {
  const add = [], upd = [];
  for (const t of list) {
    const w = me.was.get(t.id);
    if (!w) add.push(toRow(t, me, null));
    else if (w.s !== JSON.stringify(t)) upd.push(toRow(t, me, w.share || null));
  }
  const j = (k) => `json_extract(j.value, '$.${k}')`, st = [];
  if (add.length) st.push(q(env, `INSERT INTO notes (id, user, share, ts, due_at, gone_at, data) SELECT ${["id", "user", "share", "ts", "due", "gone", "data"].map(j)} FROM json_each(?) j`, JSON.stringify(add)));
  // "was": if the note was shared or un-shared since we read it, this write loses rather than putting it back where it was.
  if (upd.length) st.push(q(env, `UPDATE notes SET share = ${j("share")}, due_at = ${j("due")}, gone_at = ${j("gone")}, data = ${j("data")} FROM json_each(?) j WHERE notes.id = ${j("id")} AND notes.share IS ${j("was")}`, JSON.stringify(upd)));
  if (st.length) await env.DB.batch(st);
}
const topTags = (ts) => {
  const freq = {};
  ts.forEach((t) => (t.tags || []).forEach((g) => (freq[g] = (freq[g] || 0) + 1)));
  return Object.keys(freq).sort((a, b) => freq[b] - freq[a]).slice(0, 40);
};
// Boards the sorter may use: private ones, plus shared boards this person switched on.
const knownBoards = (me, notes) => [...new Set([...me.prefs.boards, ...notes.filter((t) => !t.share).map((t) => t.category), ...me.shares.filter((s) => s.auto).map((s) => s.label)])].filter((c) => c && c !== "Unsorted");
async function claimGroups(env, me, items) {
  const add = items.filter((s) => s.category !== "Unsorted" && !SHARED.test(s.category));
  if (!add.some((s) => !me.prefs.groups[s.category])) return;
  await freshPrefs(env, me); // sorting took a few seconds; don't write back stale prefs
  add.forEach((s) => { if (!me.prefs.groups[s.category]) me.prefs.groups[s.category] = s.group === "Work" ? "Work" : "Home"; });
  await savePrefs(env, me);
}

// ---- Dates ---------------------------------------------------------------------------------------------------------
// Due dates are kept as the person's local "YYYY-MM-DDTHH:mm".
const localAt = (tz, ms) => new Date(ms).toLocaleString("sv-SE", { timeZone: tz }).replace(" ", "T").slice(0, 16);
const okTz = (tz) => { try { localAt(tz, 0); return typeof tz === "string" && !!tz; } catch { return false; } };
function toUtc(tz, s) {
  const want = Date.parse(s + "Z");
  let g = want;
  for (let i = 0; i < 2; i++) g += want - Date.parse(localAt(tz, g) + "Z"); // second pass settles daylight-saving edges
  return g;
}
const WD = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
// The model only names the day ("friday 09:00"); the calendar math happens here, because small models get it wrong.
function resolveDue(tz, v) {
  const m = String(v || "").toLowerCase().trim().match(/^(today|tomorrow|(?:next |this )?(?:sun|mon|tues|wednes|thurs|fri|satur)day|\d{4}-\d\d-\d\d)[ t]+(\d\d?):(\d\d)$/);
  if (!m || +m[2] > 23 || +m[3] > 59) return "";
  const now = localAt(tz, Date.now()), d = new Date(now.slice(0, 10) + "T00:00Z"), wd = WD.indexOf(m[1].split(" ").pop());
  let day = m[1];
  if (!/^\d/.test(day)) {
    d.setUTCDate(d.getUTCDate() + (day === "today" ? 0 : day === "tomorrow" ? 1 : (wd - d.getUTCDay() + 7) % 7 || 7));
    day = d.toISOString().slice(0, 10);
  } else { const c = new Date(day + "T00:00Z"); if (isNaN(c) || c.toISOString().slice(0, 10) !== day) return ""; }
  const out = day + "T" + m[2].padStart(2, "0") + ":" + m[3];
  return out > now && out < localAt(tz, Date.now() + 730 * DAY) ? out : "";
}

// ---- Links ---------------------------------------------------------------------------------------------------------
// Only http(s) links to public-looking hosts are saved or fetched.
const safeUrl = (u) => {
  try {
    const x = new URL(String(u));
    if (!/^https?:$/.test(x.protocol) || !x.hostname.includes(".")) return "";
    if (/^(10\.|127\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|0\.)/.test(x.hostname)) return "";
    return x.href.slice(0, 500);
  } catch { return ""; }
};
// Fetches a page and boils it down to a title and plain text. Pages that need a login just come back thin.
async function fetchPage(u) {
  try {
    const r = await fetch(u, { headers: { "user-agent": "Mozilla/5.0 (compatible; BrainDump/1.0)", accept: "text/html" }, redirect: "follow", signal: AbortSignal.timeout(8000) });
    if (!r.ok || !/html|text/.test(r.headers.get("content-type") || "")) return { title: "", text: "" };
    const html = (await r.text()).slice(0, 200000);
    const ent = { "&nbsp;": " ", "&amp;": "&", "&quot;": '"', "&#39;": "'", "&lt;": "<", "&gt;": ">" };
    const dec = (s) => s.replace(/&nbsp;|&amp;|&quot;|&#39;|&lt;|&gt;/g, (e) => ent[e]).replace(/\s+/g, " ").trim();
    const title = dec(((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "")).slice(0, 200);
    const body = html.replace(/<(script|style|nav|footer|noscript)[\s\S]*?<\/\1>|<!--[\s\S]*?-->/gi, " ").replace(/<[^>]+>/g, " ");
    const og = html.match(/<meta[^>]+(?:property|name)=["'](?:og:image|twitter:image)["'][^>]*content=["']([^"']+)["']/i)
      || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]*(?:property|name)=["'](?:og:image|twitter:image)["']/i);
    let image = "";
    if (og) { try { image = safeUrl(new URL(dec(og[1]), u).href); } catch { /* no usable image */ } }
    return { title, text: dec(body).slice(0, 8000), image };
  } catch { return { title: "", text: "" }; }
}

// ---- Sorting -------------------------------------------------------------------------------------------------------
async function ask(env, prompt) {
  if (env.ANTHROPIC_API_KEY) {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: CLAUDE_MODEL, max_tokens: 1500, messages: [{ role: "user", content: prompt }] }),
      signal: AbortSignal.timeout(20000),
    });
    const j = await r.json();
    if (!r.ok) throw new Error(r.status + " " + (j.error && j.error.message));
    return j.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  }
  let timer;
  const late = new Promise((_, no) => { timer = setTimeout(() => no(new Error("the free AI took too long")), 20000); });
  try {
    const r = await Promise.race([env.AI.run(FREE_MODEL, { messages: [{ role: "user", content: prompt }], max_tokens: 1500, temperature: 0.2, chat_template_kwargs: { enable_thinking: false } }), late]);
    return r.choices ? r.choices[0].message.content : typeof r.response === "string" ? r.response : JSON.stringify(r.response);
  } finally { clearTimeout(timer); }
}
// Never loses a thought: if the AI fails, times out or the free daily allowance is used up, it lands in "Unsorted".
async function sort(env, me, text, known, tags, { split, ctx, wantDue } = {}) {
  const { prefs } = me, tz = prefs.tz;
  try {
    const page = ctx && ctx.kind === "page";
    const lead = page
      ? `This person saved a web page. Title: ${JSON.stringify(ctx.title || "")}. URL: ${ctx.url}. The page text may be partial, or just a login or error page: if so, write the note from the title alone. Write ONE short note (1-2 plain sentences, under 40 words, no quotes from the page) saying what the page is and why it might matter to them. Return exactly one item. `
      : ctx && ctx.kind === "selection"
        ? `This person highlighted this text on a web page titled ${JSON.stringify(ctx.title || "")}. Keep it as ONE note under 40 words with its meaning intact; if the selection is longer, shorten it to the key point. Return exactly one item. `
        : split
          ? `This person dictated this brain-dump message. If it holds several separate thoughts (different tasks, topics or boards), split it into one item per thought, at most 8; otherwise return one item. `
          : `This is ONE brain-dump thought: return exactly one item. `;
    const clean = page ? "" : "Also lightly clean the text (fix dictation errors, keep their voice, add nothing). ";
    const dueAsk = wantDue
      ? `It is now ${localAt(tz, Date.now())} (${new Date().toLocaleDateString("en-US", { weekday: "long", timeZone: tz })}) in their time zone. If an item clearly names a day or time they want to be reminded or to do it by, add "due":"DAY HH:mm" to that item. DAY is the day the way they said it: "today", "tomorrow", a weekday name like "friday", or YYYY-MM-DD only when they gave a calendar date. Do not turn a weekday into a date yourself. Use 09:00 when no time is named, and 24-hour time. If no day or time is named, leave "due" out; never guess one. `
      : "";
    const rules = prefs.rules ? `Their own sorting rules, follow them first: ${JSON.stringify(prefs.rules)}. ` : "";
    const ex = prefs.lessons.slice(-20).map((l) => `- ${JSON.stringify(l.t)} -> ${l.to}`).join("\n");
    const lessons = ex ? `Examples of how they re-filed earlier thoughts, match their taste:\n${ex}\n` : "";
    const reply = await ask(env,
      lead +
      `Give each item ONE category. Prefer an existing category: ${JSON.stringify(known)}. ` +
      `Only invent a new short category (1-3 words, Title Case) if none fit, and then add "group":"Work" or "group":"Home" to that item. ` +
      clean +
      `Also give 2-4 tags: short lowercase single words (people, places, occasions, topics) that would link this thought to related ones. Reuse an existing tag when it fits: ${JSON.stringify(tags)}. ` +
      rules + lessons + dueAsk +
      `Reply with JSON only: {"items":[{"category":"...","text":"...","tags":["..."]}]}\n\n` +
      (page ? `Page text:\n${String(ctx.pageText || "").slice(0, 6000)}` : `Message: ${text}`));
    const out = JSON.parse(reply.match(/\{[\s\S]*\}/)[0]);
    const items = (Array.isArray(out.items) ? out.items : [out]).slice(0, split ? 8 : 1).map((o) => {
      const due = wantDue ? resolveDue(tz, o.due) : "", c = String(o.category || "");
      return {
        category: known.includes(c) ? c : SHARED.test(c) ? "Unsorted" : boardName(c), // a shared board that isn't switched on is never used
        text: String(o.text || "").trim().slice(0, 4000),
        tags: (Array.isArray(o.tags) ? o.tags : []).map((s) => String(s).toLowerCase().trim().slice(0, 20)).filter(Boolean).slice(0, 4),
        ...(o.group === "Work" || o.group === "Home" ? { group: o.group } : {}),
        ...(due ? { due, dueTz: tz, dueBy: me.id } : {}),
      };
    }).filter((i) => i.text && i.category);
    if (!items.length) throw new Error("no items in reply");
    return items;
  } catch (e) {
    return [{ category: "Unsorted", text, tags: [], err: String(e).slice(0, 200) }]; // err is stored so failures are diagnosable
  }
}

// ---- Reminders (Web Push, no outside account) ------------------------------------------------------------------------
// The push itself is empty: it only wakes the person's own device, which then asks /api/due what to show. So no note text
// ever passes through Apple's or Google's push servers.
const PUSH_HOSTS = /(^|\.)(googleapis\.com|push\.apple\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/;
async function vapid(env) {
  let v = await getMeta(env, "vapid");
  if (!v) {
    const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    const made = JSON.stringify({ pub: b64u(await crypto.subtle.exportKey("raw", kp.publicKey)), jwk: await crypto.subtle.exportKey("jwk", kp.privateKey) });
    await q(env, "INSERT OR IGNORE INTO meta (k, v) VALUES ('vapid', ?)", made).run();
    v = await getMeta(env, "vapid");
  }
  return JSON.parse(v);
}
async function push(env, endpoint) {
  const v = await vapid(env), enc = (o) => b64u(new TextEncoder().encode(JSON.stringify(o)));
  const key = await crypto.subtle.importKey("jwk", v.jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const head = enc({ typ: "JWT", alg: "ES256" }) + "." + enc({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: (await getMeta(env, "origin")) || "https://example.com" });
  const sig = b64u(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, new TextEncoder().encode(head)));
  return fetch(endpoint, { method: "POST", headers: { authorization: `vapid t=${head}.${sig}, k=${v.pub}`, ttl: "43200", urgency: "high" }, signal: AbortSignal.timeout(8000) });
}
async function remind(env) {
  const now = Date.now();
  // Ten at a time; the rest go out a minute later. Who gets it: whoever set the due date, if they can still see the note.
  const due = await all(env, `SELECT n.id, n.due_at, coalesce(json_extract(n.data, '$.dueBy'), n.user) AS who FROM notes n WHERE n.due_at <= ? ORDER BY n.due_at LIMIT 10`, now);
  if (!due.length) return;
  const mark = (ids) => q(env, "UPDATE notes SET due_at = NULL, data = json_set(data, '$.notified', ?) WHERE id IN (SELECT value FROM json_each(?))", now, JSON.stringify(ids)).run();
  await mark(due.map((t) => t.id)); // marked first, so /api/due can find them and nothing is ever sent twice
  const who = [...new Set(due.filter((t) => t.due_at > now - DAY).map((t) => t.who))]; // over a day late: no ping
  const subs = await all(env, "SELECT endpoint FROM subs WHERE user IN (SELECT value FROM json_each(?)) LIMIT 20", JSON.stringify(who));
  await Promise.all(subs.map(async ({ endpoint }) => {
    try {
      const r = await push(env, endpoint);
      if (r.status === 404 || r.status === 410) await q(env, "DELETE FROM subs WHERE endpoint = ?", endpoint).run(); // that device unsubscribed
      else if (!r.ok) console.log("push failed", r.status);
    } catch (e) { console.log("push failed", String(e)); }
  }));
}
const SW = `
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => e.waitUntil((async () => {
  let l = [];
  try {
    const k = await (await (await caches.open("bd")).match("/key")).text();
    l = await (await fetch("/api/due", { headers: { "x-key": k } })).json();
  } catch (x) {}
  if (!Array.isArray(l) || !l.length) l = [{ id: "due", category: "", text: "Something is due. Tap to see it." }];
  await Promise.all(l.map((t) => self.registration.showNotification("Brain Dump" + (t.category ? ": " + t.category : ""), { body: t.text, tag: t.id, icon: "/icon.png" })));
})()));
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const w = await self.clients.matchAll({ type: "window" });
    if (w.length) return w[0].focus();
    const m = await (await caches.open("bd")).match("/key");
    return self.clients.openWindow("/" + (m ? "?k=" + encodeURIComponent(await m.text()) : ""));
  })());
});`;

// ---- People and shared boards ----------------------------------------------------------------------------------------
// Someone comes off a board: what they added stays, and now belongs to the board's owner.
const leaveSql = (env, share, users) => [
  q(env, "UPDATE notes SET data = json_remove(data, '$.dueBy') WHERE share = ? AND json_extract(data, '$.dueBy') IN (SELECT value FROM json_each(?))", share, JSON.stringify(users)),
  q(env, "UPDATE notes SET user = (SELECT owner FROM shares WHERE id = ?1) WHERE share = ?1 AND user IN (SELECT value FROM json_each(?2))", share, JSON.stringify(users)),
  q(env, "DELETE FROM members WHERE share = ? AND user IN (SELECT value FROM json_each(?))", share, JSON.stringify(users)),
];
async function shareApi(env, me, b) {
  if (b.create !== undefined) {
    const name = boardName(b.create);
    if (!name || name === "Unsorted") return bad("Pick a board to share.");
    const id = crypto.randomUUID(), people = await teammates(env, me, b.members);
    if (!people.length) return bad("Pick at least one person to share with.");
    // The board's own notes come along (not ones in the trash), then the private board goes away.
    await env.DB.batch([
      q(env, "INSERT INTO shares (id, name, owner, created) VALUES (?, ?, ?, ?)", id, name, me.id, Date.now()),
      q(env, "INSERT INTO members (share, user) SELECT ?, value FROM json_each(?)", id, JSON.stringify([me.id, ...people])),
      q(env, "UPDATE notes SET share = ?, data = json_remove(data, '$.raw', '$.err') WHERE user = ? AND share IS NULL AND gone_at IS NULL AND json_extract(data, '$.category') = ?", id, me.id, name),
    ]);
    const p = me.prefs;
    p.boards = p.boards.filter((x) => x !== name);
    if (!p.boards.length) p.boards = ["Ideas"];
    p.lessons = p.lessons.filter((l) => l.to !== name);
    p.parents = Object.fromEntries(Object.entries(p.parents).filter(([k, v]) => k !== name && v !== name));
    await savePrefs(env, me);
    return json({ ok: true, id });
  }
  const s = me.shares.find((x) => x.id === b.id);
  if (!s) return bad("That board isn't shared with you.", 404);
  if (typeof b.auto === "boolean") {
    await q(env, "UPDATE members SET auto = ? WHERE share = ? AND user = ?", b.auto ? 1 : 0, s.id, me.id).run();
    return json({ ok: true });
  }
  if (b.leave) {
    if (s.mine) return bad("It's your board. Stop sharing it instead.");
    await env.DB.batch(leaveSql(env, s.id, [me.id]));
    return json({ ok: true });
  }
  if (!s.mine) return bad("Only the person who shared this board can change that.", 403);
  if (b.stop) { // everyone gets their own notes back on a private board of the same name
    await env.DB.batch([
      q(env, "UPDATE notes SET share = NULL, data = json_remove(json_set(data, '$.category', ?), '$.dueBy') WHERE share = ?", s.name, s.id),
      q(env, "DELETE FROM members WHERE share = ?", s.id),
      q(env, "DELETE FROM shares WHERE id = ?", s.id),
    ]);
    return json({ ok: true });
  }
  if (b.name !== undefined) {
    const name = boardName(b.name);
    if (!name || name === "Unsorted") return bad("Give it a name.");
    await q(env, "UPDATE shares SET name = ? WHERE id = ?", name, s.id).run();
    return json({ ok: true });
  }
  if (Array.isArray(b.members)) {
    const want = await teammates(env, me, b.members), gone = s.people.map((p) => p.id).filter((id) => id !== me.id && !want.includes(id));
    await env.DB.batch([
      q(env, "INSERT OR IGNORE INTO members (share, user) SELECT ?, value FROM json_each(?)", s.id, JSON.stringify(want)),
      ...(gone.length ? leaveSql(env, s.id, gone) : []),
    ]);
    return json({ ok: true });
  }
  return bad("Nothing to change.");
}
const teammates = async (env, me, ids) =>
  (await all(env, "SELECT id FROM users WHERE id != ? AND id IN (SELECT value FROM json_each(?))", me.id, JSON.stringify((Array.isArray(ids) ? ids : []).map(String).slice(0, 100)))).map((r) => r.id);

async function peopleApi(env, me, b) {
  if (!me.owner) return bad("Only the person who set this up can do that.", 403);
  if (b.invite) {
    const token = newKey();
    await q(env, "INSERT INTO invites (hash, expires) VALUES (?, ?)", await hash(token), Date.now() + 7 * DAY).run();
    return json({ token });
  }
  const u = await one(env, "SELECT id FROM users WHERE id = ? AND owner = 0", String(b.reset || b.remove || ""));
  if (!u) return bad("Can't find that person.", 404);
  if (b.reset) {
    const key = newKey();
    await q(env, "UPDATE users SET keyhash = ? WHERE id = ?", await hash(key), u.id).run();
    return json({ key });
  }
  // Removing someone: boards they shared pass to another member (never to someone who couldn't already see them),
  // what they added to shared boards stays, and their private notes are erased.
  await env.DB.batch([
    q(env, "UPDATE notes SET data = json_remove(data, '$.dueBy') WHERE share IS NOT NULL AND json_extract(data, '$.dueBy') = ?", u.id),
    q(env, "UPDATE shares SET owner = coalesce((SELECT user FROM members m WHERE m.share = shares.id AND m.user != ?1 LIMIT 1), owner) WHERE owner = ?1", u.id),
    q(env, "UPDATE notes SET user = (SELECT owner FROM shares WHERE id = notes.share) WHERE user = ? AND share IS NOT NULL", u.id),
    q(env, "DELETE FROM thumbs WHERE id IN (SELECT id FROM notes WHERE user = ?)", u.id),
    q(env, "DELETE FROM notes WHERE user = ?", u.id),
    q(env, "DELETE FROM members WHERE user = ?", u.id),
    q(env, "DELETE FROM shares WHERE owner = ?", u.id),
    q(env, "DELETE FROM subs WHERE user = ?", u.id),
    q(env, "DELETE FROM users WHERE id = ?", u.id),
  ]);
  return json({ ok: true });
}

// Updates (owner only). The hook is a Cloudflare "deploy hook" address: calling it rebuilds this copy, and update.mjs
// brings in the newest version. It is a credential, so it is stored but never sent back to the page.
const HOOK = /^https:\/\/api\.cloudflare\.com\/client\/v4\/workers\/builds\/deploy_hooks\/[\w-]+$/;
async function updateApi(env, me, b) {
  if (!me.owner) return bad("Only the person who set this up can do that.", 403);
  if (b && b.hook !== undefined) {
    const h = String(b.hook).trim();
    if (!HOOK.test(h)) return bad("That isn't a deploy hook address. It starts with https://api.cloudflare.com/ and has deploy_hooks in it.");
    await setMeta(env, "hook", h);
    return json({ ok: true });
  }
  const hook = await getMeta(env, "hook");
  if (b) {
    if (!hook) return bad("Add the deploy hook first.");
    const r = await fetch(hook, { method: "POST", signal: AbortSignal.timeout(10000) }).catch(() => null);
    return r && r.ok ? json({ ok: true }) : bad("Cloudflare didn't accept that. Make a new deploy hook and paste it here.", 502);
  }
  let latest = VERSION;
  try {
    const r = await fetch(`https://raw.githubusercontent.com/${UPSTREAM}/main/src/version.js`, { signal: AbortSignal.timeout(5000) });
    if (r.ok) latest = Number(((await r.text()).match(/VERSION = (\d+)/) || [])[1]) || VERSION;
  } catch { /* offline: say nothing */ }
  return json({ version: VERSION, latest, hook: !!hook });
}

// ---- Requests --------------------------------------------------------------------------------------------------------
async function handle(req, env) {
  const url = new URL(req.url), post = req.method === "POST", path = url.pathname;
  if (req.method === "OPTIONS")
    return new Response(null, { headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "x-key, content-type", "access-control-allow-methods": "GET, POST, OPTIONS" } });
  if (path === "/")
    return new Response(PAGE, { headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-cache", "referrer-policy": "no-referrer", "x-frame-options": "DENY", "x-robots-tag": "noindex" } });
  if (path === "/icon.png")
    return new Response(Uint8Array.from(atob(ICON), (c) => c.charCodeAt(0)), { headers: { "content-type": "image/png", "cache-control": "public, max-age=86400" } });
  if (path === "/sw.js") return new Response(SW, { headers: { "content-type": "text/javascript", "cache-control": "no-cache" } });
  if (path === "/manifest.json") // no start_url on purpose: the home-screen icon then opens the page it was added from, personal link included
    return json({ name: "Brain Dump", short_name: "Brain Dump", display: "standalone", background_color: "#f4ecdf", theme_color: "#f4ecdf", icons: [{ src: "/icon.png", sizes: "180x180", type: "image/png" }] });

  await init(env);
  const b = post ? await req.json().catch(() => null) : null;
  if (post && (!b || typeof b !== "object")) return bad("bad request");
  if (path === "/api/setup") return post ? setup(env, b) : json({ claimed: !!(await one(env, "SELECT 1 AS x FROM users WHERE owner = 1")) });
  if (path === "/api/join" && post) return join(env, b);

  const me = await whoami(env, req.headers.get("x-key") || url.searchParams.get("k"));
  if (!me) return bad("nope", 401);
  const { prefs } = me;

  if (path === "/api/share" && post) return shareApi(env, me, b);
  if (path === "/api/people" && post) return peopleApi(env, me, b);
  if (path === "/api/update") return updateApi(env, me, b);
  if (path === "/api/me" && post) {
    if (b.name !== undefined) {
      if (!cleanName(b.name)) return bad("What's your name?");
      await q(env, "UPDATE users SET name = ? WHERE id = ?", cleanName(b.name), me.id).run();
    }
    if (b.newLink) { const key = newKey(); await q(env, "UPDATE users SET keyhash = ? WHERE id = ?", await hash(key), me.id).run(); return json({ key }); }
    return json({ ok: true });
  }
  if (path === "/api/push") {
    if (!post) return json({ key: (await vapid(env)).pub });
    const ep = String(b.endpoint || "");
    if (b.off) { await q(env, "DELETE FROM subs WHERE endpoint = ? AND user = ?", ep, me.id).run(); return json({ ok: true }); }
    let host = "";
    try { const x = new URL(ep); if (x.protocol === "https:") host = x.hostname; } catch { /* refused below */ }
    if (!PUSH_HOSTS.test(host)) return bad("This browser's notifications aren't supported.");
    await setMeta(env, "origin", url.origin);
    await q(env, "INSERT INTO subs (endpoint, user) VALUES (?, ?) ON CONFLICT (endpoint) DO UPDATE SET user = excluded.user", ep, me.id).run();
    return json({ ok: true });
  }

  const thoughts = await load(env, me);
  const names = new Map(me.shares.flatMap((s) => s.people.map((p) => [p.id, p.name])));
  // What leaves the server. "raw" is the whole dictated ramble, which can mention things from other, private notes: author only.
  const view = ({ user, share, dueTz, dueBy, raw, err, ...t }) => ({ ...t, ...(user === me.id && !share ? { raw, err } : {}), ...(share ? { shared: true, mine: user === me.id, by: names.get(user) || "" } : {}) });

  if (path.startsWith("/thumb/")) {
    const id = path.slice(7), r = thoughts.some((t) => t.id === id) && (await one(env, "SELECT v FROM thumbs WHERE id = ?", id));
    const m = r && r.v.match(/^data:(image\/[a-z]+);base64,(.+)$/);
    if (!m) return new Response("not found", { status: 404 });
    return new Response(Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0)), { headers: { "content-type": m[1], "cache-control": "private, max-age=86400" } });
  }

  if (path === "/api/due") { // what the device shows when a reminder wakes it: what just came due, or the latest one if the phone was off for a while
    const l = thoughts.filter((t) => t.notified > Date.now() - DAY / 2 && (t.dueBy || t.user) === me.id && !t.done && !t.deleted).sort((x, y) => y.notified - x.notified);
    return json(l.filter((t, i) => !i || t.notified > Date.now() - 10 * 6e4).slice(0, 5).map((t) => ({ id: t.id, category: t.category, text: t.text.slice(0, 300) })));
  }

  if (path === "/add" && post) {
    const text = String(b.text || "").trim().slice(0, 8000);
    // Three kinds of input: plain thoughts; a pasted link (we fetch the page); or a page/selection sent by the
    // Chrome extension (which reads the page itself, so logged-in pages work too).
    let ctx = null;
    const linkOnly = text.match(/^https?:\/\/\S+$/i);
    if (linkOnly || (b.kind === "page" && b.url)) {
      const u = safeUrl(linkOnly ? text : b.url);
      if (!u) return bad("bad link");
      const page = b.pageText ? { title: "", text: "" } : await fetchPage(u);
      ctx = { kind: "page", url: u, title: String(b.title || page.title || "").slice(0, 200), pageText: String(b.pageText || page.text || "").slice(0, 8000), image: page.image || "" };
    } else if (b.kind === "selection" && text) {
      ctx = { kind: "selection", url: safeUrl(b.url), title: String(b.title || "").slice(0, 200) };
    }
    if (!text && !ctx) return bad("empty");
    const page = ctx && ctx.kind === "page", now = Date.now();
    const raw = page ? "Page: " + (ctx.title || ctx.url) : text.slice(0, 1000);
    const items = await sort(env, me, page ? ctx.title || ctx.url : text, knownBoards(me, thoughts), topTags(thoughts), { split: !ctx, ctx, wantDue: !ctx });
    const link = ctx && ctx.url ? { url: ctx.url, title: ctx.title, kind: ctx.kind } : {};
    const byLabel = new Map(me.shares.map((s) => [s.label, s.id]));
    const made = items.map(({ group, ...s }, i) => {
      const share = byLabel.get(s.category) || null;
      return { ts: now + i, ...(share ? {} : { raw }), ...s, ...link, id: crypto.randomUUID(), user: me.id, share };
    });
    if (page) {
      const th = typeof b.thumb === "string" && b.thumb.length < 120000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(b.thumb) ? b.thumb : "";
      if (th) { await q(env, "INSERT INTO thumbs (id, v) VALUES (?, ?)", made[0].id, th).run(); made[0].thumb = true; }
      else if (ctx.image) made[0].img = ctx.image;
    }
    await claimGroups(env, me, items);
    await save(env, me, made);
    return json({ ...view(made[0]), count: made.length });
  }

  if (path === "/api/list")
    return json({
      thoughts: thoughts.filter((t) => !t.deleted).map(view),
      fixed: [...prefs.boards, ...me.shares.map((s) => s.label)], groups: prefs.groups, parents: prefs.parents, showGroups: !!prefs.showGroups, look: prefs.look || null, tz: prefs.tz,
      me: { id: me.id, name: me.name, owner: me.owner }, shares: Object.fromEntries(me.shares.map((s) => [s.label, s])),
      people: await all(env, "SELECT id, name, owner FROM users ORDER BY created"),
    });
  if (path === "/api/trash")
    return json(thoughts.filter((t) => t.deleted).sort((x, y) => y.deletedTs - x.deletedTs).slice(0, 30).map(({ id, text, category, deletedTs }) => ({ id, text, category, deletedTs })));

  if (path === "/api/edit" && post) {
    const old = thoughts.find((t) => t.id === b.id);
    if (!old) return json({ ok: true });
    const t2 = { ...old };
    const to = b.category == null ? null : me.shares.find((s) => s.label === String(b.category));
    let cat = b.category == null ? old.category : to ? to.label : boardName(b.category) || old.category;
    let share = b.category == null ? old.share : to ? to.id : null, dirty = false;
    if (b.remove) { t2.deleted = true; t2.deletedTs = Date.now(); } // soft delete: restorable for 30 days
    if (b.restore) { delete t2.deleted; delete t2.deletedTs; }
    if (b.color === null) delete t2.color;
    else if (Number.isFinite(b.color)) t2.color = Math.max(-1, Math.min(360, Math.round(b.color)));
    if (typeof b.done === "boolean") { if (b.done) { t2.done = true; t2.doneTs = Date.now(); } else { delete t2.done; delete t2.doneTs; } }
    if (cat !== old.category) {
      t2.pinned = true; // a note someone moves by hand stays put: Re-sort never touches it
      if (cat !== "Unsorted" && !b.unlearn && !old.share && (!to || to.auto)) {
        const l = { t: old.text.slice(0, 100), from: old.category, to: cat };
        prefs.lessons = prefs.lessons.filter((x) => x.t !== l.t).concat(l).slice(-25);
        dirty = true;
      }
      if (!to && !prefs.groups[cat]) { prefs.groups[cat] = b.group === "Work" ? "Work" : "Home"; dirty = true; }
    }
    if (b.unlearn) { // undoing a move also forgets what it taught
      prefs.lessons = prefs.lessons.filter((x) => !(x.t === old.text.slice(0, 100) && x.to === old.category));
      dirty = true;
    }
    if (b.pri !== undefined) { const p = Math.round(Number(b.pri)); if (p >= 1 && p <= 3) t2.pri = p; else delete t2.pri; }
    if (b.due !== undefined) {
      if (/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(b.due) && !isNaN(Date.parse(b.due + "Z"))) Object.assign(t2, { due: b.due, dueTz: prefs.tz, dueBy: me.id });
      else { delete t2.due; delete t2.dueTz; delete t2.dueBy; }
      delete t2.notified;
    }
    if (Array.isArray(b.list)) {
      const l = b.list.slice(0, 50).map((x) => ({ t: String((x && x.t) || "").trim().slice(0, 200), d: !!(x && x.d) })).filter((x) => x.t);
      if (l.length) t2.list = l; else delete t2.list;
    }
    // Sub-notes: parent = id of another open note ("" clears). Self-parenting and cycles are refused.
    // Nesting pulls the note onto its parent's board so they stay together.
    if (b.parent !== undefined) {
      const pa = b.parent && thoughts.find((x) => x.id === b.parent && !x.deleted);
      let ok = !!pa && pa.id !== old.id;
      for (let x = pa, i = 0; ok && x && i < 40; i++) { if (x.id === old.id) ok = false; x = thoughts.find((y) => y.id === x.parent); }
      if (b.parent && !ok) return bad("can't nest there");
      if (ok) { t2.parent = pa.id; if (pa.category !== cat) { cat = pa.category; share = pa.share; t2.pinned = true; } } else delete t2.parent;
    }
    // Moving a note on or off a shared board changes who can see it, so only its author may.
    if (share !== old.share && old.user !== me.id) return bad("Only the person who added this note can move it off this board.", 403);
    t2.category = cat;
    t2.share = share;
    if (share) { delete t2.raw; delete t2.err; }
    else if (old.share && t2.dueBy) t2.dueBy = me.id; // private again: its reminder is only the author's now
    if (b.keep === false) delete t2.kept;
    if (b.keep === true) t2.kept = Date.now();
    if (typeof b.pinned === "boolean") { if (b.pinned) t2.pinned = true; else delete t2.pinned; }
    if (t2.category !== old.category || (t2.parent || "") !== (old.parent || "")) delete t2.ord;
    if (dirty) await savePrefs(env, me);
    await save(env, me, [t2]);
    return json({ ok: true });
  }

  // Manual order: { ords: { id: number | null } } sets (or clears) each note's position.
  if (path === "/api/order" && post) {
    const m = new Map(Object.entries(b.ords && typeof b.ords === "object" ? b.ords : {}).slice(0, 300));
    await save(env, me, thoughts.filter((t) => m.has(t.id)).map((t) => {
      const { ord, ...rest } = t, v = m.get(t.id);
      return Number.isFinite(v) ? { ...rest, ord: v } : rest;
    }));
    return json({ ok: true });
  }

  if (path === "/api/resort" && post) {
    // Re-file up to 10 of this person's private notes (the page sends batches). Shared notes are left alone.
    const want = new Set((Array.isArray(b.ids) ? b.ids : []).slice(0, 10)), can = (t) => want.has(t.id) && !t.share && !t.pinned && !t.done && !t.deleted;
    const known = me.prefs.boards.concat(thoughts.filter((t) => !t.share).map((t) => t.category)).filter((c, i, a) => c && c !== "Unsorted" && a.indexOf(c) === i);
    const todo = thoughts.filter(can), tags = topTags(thoughts);
    const res = new Map(await Promise.all(todo.map(async (t) => [t.id, (await sort(env, me, t.text, known, tags))[0]])));
    await claimGroups(env, me, [...res.values()].filter((r) => !r.err));
    let moved = 0;
    const now = (await load(env, me)).filter((t) => can(t) && res.has(t.id) && !res.get(t.id).err); // read again: sorting took a while
    now.forEach((t) => { const r = res.get(t.id); if (r.category !== t.category) moved++; t.category = r.category; t.tags = r.tags; delete t.err; });
    await save(env, me, now);
    return json({ moved, failed: [...res.values()].filter((r) => r.err).length });
  }

  if (path === "/api/prefs") {
    if (post) {
      if (typeof b.rules === "string") prefs.rules = b.rules.slice(0, 1000);
      if (typeof b.showGroups === "boolean") prefs.showGroups = b.showGroups;
      if (okTz(b.tz)) prefs.tz = b.tz;
      const label = new Set(me.shares.map((s) => s.label));
      if (Array.isArray(b.boards)) {
        const bs = [...new Set(b.boards.filter((s) => !label.has(String(s))).map(boardName).filter((s) => s && s !== "Unsorted"))].slice(0, 30);
        if (bs.length) prefs.boards = bs;
      }
      const rn = new Map(Object.entries(b.renames && typeof b.renames === "object" ? b.renames : {}).filter(([k]) => !label.has(k)).map(([k, v]) => [k, boardName(v)]).filter(([, v]) => v));
      if (rn.size) {
        await save(env, me, thoughts.map((t) => (!t.share && rn.get(t.category) ? { ...t, category: rn.get(t.category) } : t)));
        prefs.lessons = prefs.lessons.map((l) => ({ ...l, from: rn.get(l.from) || l.from, to: rn.get(l.to) || l.to }));
        prefs.parents = Object.fromEntries(Object.entries(prefs.parents).map(([k, v]) => [rn.get(k) || k, rn.get(v) || v]).filter(([k, v]) => k !== "Unsorted" && v !== "Unsorted" && k !== v));
        rn.forEach((to, from) => { if (prefs.groups[from] && !prefs.groups[to]) prefs.groups[to] = prefs.groups[from]; delete prefs.groups[from]; });
      }
      if (b.groups && typeof b.groups === "object")
        for (const [k, v] of Object.entries(b.groups)) prefs.groups[String(k).slice(0, 45)] = v === "Work" ? "Work" : "Home";
      if (b.parents && typeof b.parents === "object") { // sub-boards: { child: parent }; self-parents and cycles are dropped
        const ps = {};
        for (const [k, v] of Object.entries(b.parents)) {
          const c = String(k).trim().slice(0, 45), p = String(v).trim().slice(0, 45);
          let x = p, ok = !!c && !!p && c !== p;
          for (let i = 0; ok && x && i < 40; i++) { if (x === c) ok = false; x = ps[x] || b.parents[x]; }
          if (ok) ps[c] = p;
        }
        prefs.parents = ps;
      }
      if (b.look && typeof b.look === "object")
        prefs.look = {
          theme: ["light", "dark"].includes(b.look.theme) ? b.look.theme : "auto",
          bg: /^\d{1,3}$/.test(b.look.bg) ? String(b.look.bg) : "",
          sort: ["due", "new", "man"].includes(b.look.sort) ? b.look.sort : "pri",
        };
      if (b.forget === "all") prefs.lessons = [];
      else if (Number.isInteger(b.forget)) prefs.lessons = prefs.lessons.filter((_, i) => i !== b.forget);
      await savePrefs(env, me);
    }
    return json({ rules: prefs.rules, boards: prefs.boards, groups: prefs.groups, parents: prefs.parents, showGroups: !!prefs.showGroups, lessons: prefs.lessons });
  }
  return bad("not found", 404);
}

export default {
  async fetch(req, env) {
    try { return await handle(req, env); } catch (e) { console.error(e); return bad("Something went wrong. Try again.", 500); }
  },
  // Every minute: send reminders that just came due. Once a day: clear trash older than 30 days and old invites.
  async scheduled(ev, env) {
    await init(env);
    await remind(env);
    if (new Date(ev.scheduledTime).toISOString().slice(11, 16) !== "09:00") return;
    const old = Date.now() - 30 * DAY;
    await env.DB.batch([
      q(env, "DELETE FROM thumbs WHERE id IN (SELECT id FROM notes WHERE gone_at < ?)", old),
      q(env, "DELETE FROM notes WHERE gone_at < ?", old),
      q(env, "DELETE FROM invites WHERE expires < ?", Date.now()),
    ]);
  },
};
