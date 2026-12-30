// Two pretend people on a throwaway database, with the AI and push servers faked: npm test
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import assert from "node:assert/strict";
import w from "./src/worker.js";

function d1() {
  const db = new DatabaseSync(":memory:");
  const stmt = (sql, a = []) => ({
    bind: (...v) => stmt(sql, v),
    run: async () => { db.prepare(sql).run(...a); return {}; },
    all: async () => ({ results: db.prepare(sql).all(...a) }),
    first: async () => db.prepare(sql).get(...a) ?? null,
    exec: () => db.prepare(sql).run(...a),
  });
  return { db, prepare: (s) => stmt(s), batch: async (l) => { db.exec("BEGIN"); try { l.forEach((s) => s.exec()); db.exec("COMMIT"); } catch (e) { db.exec("ROLLBACK"); throw e; } } };
}
let reply = () => { throw new Error("down"); }, prompts = [];
const items = (...l) => { reply = () => JSON.stringify({ items: l }); };
function world() {
  const env = { DB: d1(), SETUP_PASSWORD: "correct horse", AI: { run: async (m, o) => { prompts.push(o.messages[0].content); return { response: reply() }; } } };
  const call = async (k, p, body) => { const r = await w.fetch(new Request("https://x.test" + p, { method: body ? "POST" : "GET", headers: { "x-key": k || "" }, body: body && JSON.stringify(body) }), env); return { status: r.status, ...(r.headers.get("content-type").includes("json") ? { j: await r.json() } : {}) }; };
  return { env, call };
}
async function team() {
  const x = world(), { call } = x;
  const ana = (await call("", "/api/setup", { password: "correct horse", name: "Ana" })).j.key;
  const t1 = (await call(ana, "/api/people", { invite: true })).j.token, t2 = (await call(ana, "/api/people", { invite: true })).j.token;
  const bo = (await call("", "/api/join", { token: t1, name: "Bo" })).j.key, cy = (await call("", "/api/join", { token: t2, name: "Cy" })).j.key;
  const people = (await call(ana, "/api/list")).j.people, id = Object.fromEntries(people.map((p) => [p.name, p.id]));
  const add = async (k, category, text, extra = {}) => { items({ category, text, tags: ["t"], ...extra }); return (await call(k, "/add", { text: "RAW " + text })).j; };
  const list = async (k) => (await call(k, "/api/list")).j;
  return { ...x, ana, bo, cy, id, add, list, t1 };
}

test("setup, invites and links", async () => {
  const { env, call, ana, t1, id } = await team();
  assert.equal((await call("", "/api/list")).status, 401);
  assert.equal((await call("wrong", "/api/list")).status, 401);
  assert.equal((await call("", "/api/setup", { password: "nope", name: "Eve" })).status, 401);
  assert.equal((await call("", "/api/join", { token: t1, name: "Eve" })).status, 410, "an invite works once");
  assert.equal((await call(ana, "/api/list")).j.me.owner, true);
  const again = (await call("", "/api/setup", { password: "correct horse" })).j.key; // lost link
  assert.equal((await call(ana, "/api/list")).status, 401);
  assert.equal((await call(again, "/api/list")).j.me.id, id.Ana);
  for (let i = 0; i < 25; i++) await call("", "/api/setup", { password: "guess" + i });
  assert.equal((await call("", "/api/setup", { password: "correct horse" })).status, 429);
  env.SETUP_PASSWORD = "change-me-please";
  assert.equal((await call("", "/api/setup", { password: "change-me-please" })).status, 500, "the sample password is refused");
});

test("notes are private, and stay private through every endpoint", async () => {
  const { call, ana, bo, add, list, id } = await team();
  const n = await add(ana, "Worries", "secret");
  assert.equal((await list(bo)).thoughts.length, 0);
  await call(bo, "/api/edit", { id: n.id, text: "x", done: true, category: "Fun", remove: true });
  await call(bo, "/api/order", { ords: { [n.id]: 1 } });
  await call(bo, "/api/resort", { ids: [n.id] });
  const mine = await add(bo, "Ideas", "mine");
  assert.equal((await call(bo, "/api/edit", { id: mine.id, parent: n.id })).status, 400);
  assert.equal((await call(bo, "/thumb/" + n.id)).status, 404);
  assert.equal((await call(bo, "/api/people", { reset: id.Ana })).status, 403);
  assert.equal((await call(bo, "/api/people", { invite: true })).status, 403);
  const l = await list(ana);
  assert.deepEqual([l.thoughts.length, l.thoughts[0].category, l.thoughts[0].done, l.thoughts[0].ord], [1, "Worries", undefined, undefined]);
});

test("sharing a board", async () => {
  const { call, ana, bo, cy, id, add, list } = await team();
  const a = await add(ana, "Projects", "launch plan"), priv = await add(ana, "Worries", "secret"), gone = await add(ana, "Projects", "trashed");
  await call(ana, "/api/edit", { id: gone.id, remove: true });
  const s = (await call(ana, "/api/share", { create: "Projects", members: [id.Bo] })).j.id, B = "Projects (shared)";
  let l = await list(bo);
  assert.deepEqual(l.thoughts.map((t) => [t.text, t.category, t.by, t.mine]), [["launch plan", B, "Ana", false]]);
  assert.equal(JSON.stringify(l).includes("RAW"), false, "the original ramble never reaches teammates");
  assert.equal((await call(bo, "/api/trash")).j.length, 0);
  assert.equal((await list(cy)).thoughts.length, 0);
  assert.ok((await list(bo)).fixed.includes("Projects") && l.fixed.includes(B), "Bo's own Projects board is still there");
  assert.ok(!(await list(ana)).fixed.includes("Projects"));
  // both can work on it
  await call(bo, "/api/edit", { id: a.id, done: true });
  assert.equal((await list(ana)).thoughts.find((t) => t.id === a.id).done, true);
  // only the author can take a note off, or change who is on the board
  assert.equal((await call(bo, "/api/edit", { id: a.id, category: "Fun" })).status, 403);
  assert.equal((await call(bo, "/api/share", { id: s, members: [id.Cy] })).status, 403);
  assert.equal((await call(cy, "/api/share", { id: s, auto: true })).status, 404);
  // Bo adds one, takes it back
  const m = await add(bo, "Ideas", "from bo");
  await call(bo, "/api/edit", { id: m.id, category: B });
  assert.equal((await list(ana)).thoughts.find((t) => t.id === m.id).by, "Bo");
  await call(bo, "/api/edit", { id: m.id, category: "Ideas" });
  assert.ok(!(await list(ana)).thoughts.some((t) => t.id === m.id));
  await call(bo, "/api/edit", { id: m.id, parent: a.id }); // tucking it inside a shared note shares it
  assert.equal((await list(ana)).thoughts.find((t) => t.id === m.id).category, B);
  // renaming and re-listing boards never turns the shared board into a private one
  l = await list(bo);
  await call(bo, "/api/prefs", { boards: l.fixed, renames: { [B]: "Stolen" } });
  assert.equal((await list(bo)).fixed.filter((c) => c === B).length, 1);
  // leaving: Bo's note stays, Bo is out
  await call(bo, "/api/share", { id: s, leave: true });
  assert.equal((await list(bo)).thoughts.length, 0);
  assert.equal((await list(ana)).thoughts.find((t) => t.id === m.id).mine, true);
  // stop sharing: back to normal
  await call(ana, "/api/share", { id: s, members: [id.Bo] });
  await call(ana, "/api/share", { id: s, stop: true });
  assert.equal((await list(bo)).thoughts.length, 0);
  assert.deepEqual((await list(ana)).thoughts.map((t) => t.category).sort(), ["Projects", "Projects", "Worries"]);
  assert.ok(priv.id);
});

test("the sorter can't share anything unless asked", async () => {
  const { call, ana, bo, id, add, list } = await team();
  const s = (await call(ana, "/api/share", { create: "Projects", members: [id.Bo] })).j.id, B = "Projects (shared)";
  prompts = [];
  let n = await add(ana, B, "oops");
  assert.ok(!prompts[0].includes(B));
  assert.equal(n.category, "Unsorted");
  n = await add(ana, "Projects", "private project");
  assert.equal(n.category, "Projects");
  await call(ana, "/api/resort", { ids: [n.id] });
  assert.equal((await list(bo)).thoughts.length, 0);
  await call(ana, "/api/share", { id: s, auto: true });
  n = await add(ana, B, "on purpose");
  assert.equal(n.category, B);
  assert.deepEqual((await list(bo)).thoughts.map((t) => t.text), ["on purpose"]);
  assert.equal(JSON.stringify(await list(bo)).includes("RAW"), false);
});

test("a write that raced with un-sharing loses", async () => {
  const { env, call, ana, bo, id, add, list } = await team();
  const a = await add(ana, "Projects", "p");
  const s = (await call(ana, "/api/share", { create: "Projects", members: [id.Bo] })).j.id;
  const real = env.DB.batch;
  env.DB.batch = async (l) => { env.DB.batch = real; await call(ana, "/api/share", { id: s, stop: true }); return real(l); };
  await call(bo, "/api/edit", { id: a.id, done: true });
  assert.equal((await list(bo)).thoughts.length, 0);
  assert.equal((await list(ana)).thoughts[0].done, undefined);
});

test("removing a person", async () => {
  const { call, ana, bo, cy, id, add, list, env } = await team();
  await add(bo, "Worries", "bo private"); await add(bo, "Projects", "bo shared"); await add(bo, "Ideas", "bo solo");
  await call(bo, "/api/share", { create: "Projects", members: [id.Cy] });
  await call(ana, "/api/people", { remove: id.Bo });
  assert.equal((await call(bo, "/api/list")).status, 401);
  assert.equal((await list(ana)).thoughts.length, 0, "the owner doesn't inherit boards they weren't on");
  const c = await list(cy);
  assert.deepEqual([c.thoughts.length, c.thoughts[0].mine, Object.values(c.shares)[0].mine], [1, true, true]);
  assert.equal(env.DB.db.prepare("SELECT count(*) n FROM notes").get().n, 1);
});

test("spoken days, fallback, and time zones", async () => {
  const { call, ana, add } = await team();
  const RD = Date; // Wednesday 2026-12-30, 1:40 PM in Chicago
  const now = RD.parse("2026-12-30T19:40:00Z");
  globalThis.Date = class extends RD { constructor(...a) { super(...(a.length ? a : [now])); } static now() { return now; } };
  try {
    for (const [said, want] of [["friday 09:00", "2027-01-01T09:00"], ["next tuesday 10:30", "2027-01-05T10:30"], ["wednesday 9:00", "2027-01-06T09:00"], ["tomorrow 09:00", "2026-12-31T09:00"], ["today 15:40", "2026-12-30T15:40"], ["today 08:00", undefined], ["2027-01-15 09:00", "2027-01-15T09:00"], ["2027-02-31 09:00", undefined], ["2026-01-09T18:00", undefined], ["someday", undefined]])
      assert.equal((await add(ana, "Ideas", "x", { due: said })).due, want, said);
    await call(ana, "/api/prefs", { tz: "Asia/Tokyo" }); // already Thursday there
    assert.equal((await add(ana, "Ideas", "x", { due: "tomorrow 09:00" })).due, "2027-01-01T09:00");
  } finally { globalThis.Date = RD; }
  reply = () => { throw new Error("daily free allocation used up"); };
  const n = (await call(ana, "/add", { text: "keep me" })).j;
  assert.deepEqual([n.category, n.text], ["Unsorted", "keep me"]);
});

test("reminders: right person, once, no text in the push", async () => {
  const { env, call, ana, bo, id, add } = await team();
  const a = await add(ana, "Projects", "send invoice");
  await call(ana, "/api/share", { create: "Projects", members: [id.Bo] });
  await call(bo, "/api/edit", { id: a.id, due: "2026-01-05T09:00" });
  assert.equal(env.DB.db.prepare("SELECT due_at FROM notes").get().due_at, Date.parse("2026-01-05T15:00:00Z"), "Chicago is UTC-6 in January");
  assert.equal((await call(ana, "/api/push", { endpoint: "https://evil.example/x" })).status, 400);
  await call(ana, "/api/push", { endpoint: "https://web.push.apple.com/ana" });
  await call(bo, "/api/push", { endpoint: "https://fcm.googleapis.com/bo" });
  env.DB.db.prepare("UPDATE notes SET due_at = ?").run(Date.now() - 1000);
  const sent = [], rf = globalThis.fetch;
  globalThis.fetch = async (u, o) => { sent.push([u, o]); return new Response("", { status: 410 }); };
  try { for (let i = 0; i < 2; i++) await w.scheduled({ scheduledTime: Date.now() }, env); } finally { globalThis.fetch = rf; }
  assert.deepEqual(sent.map((s) => s[0]), ["https://fcm.googleapis.com/bo"]);
  assert.equal(sent[0][1].body, undefined);
  const [h, p, sig] = sent[0][1].headers.authorization.match(/t=([^,]+)/)[1].split("."), un = (s) => Buffer.from(s, "base64url");
  const pub = await crypto.subtle.importKey("raw", un(sent[0][1].headers.authorization.match(/k=(.+)$/)[1]), { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
  assert.ok(await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, pub, un(sig), Buffer.from(h + "." + p)));
  assert.equal(JSON.parse(un(p)).aud, "https://fcm.googleapis.com");
  assert.deepEqual((await call(bo, "/api/due")).j.map((t) => t.text), ["send invoice"]);
  assert.equal((await call(ana, "/api/due")).j.length, 0);
  assert.equal(env.DB.db.prepare("SELECT count(*) n FROM subs").get().n, 1, "a dead device is forgotten");
});

test("updates: owner only, and the hook never comes back out", async () => {
  const { call, ana, bo } = await team(), rf = globalThis.fetch, hits = [], hook = "https://api.cloudflare.com/client/v4/workers/builds/deploy_hooks/abc-1";
  globalThis.fetch = async (u) => { hits.push(u); return new Response("export const VERSION = 99;"); };
  try {
    assert.equal((await call(bo, "/api/update")).status, 403);
    assert.equal((await call(bo, "/api/update", { go: true })).status, 403);
    assert.equal((await call(ana, "/api/update", { hook: "https://evil.example/deploy_hooks/x" })).status, 400);
    assert.equal((await call(ana, "/api/update", { go: true })).status, 400);
    await call(ana, "/api/update", { hook });
    const u = (await call(ana, "/api/update")).j;
    assert.deepEqual([u.latest, u.hook], [99, true]);
    assert.equal((await call(ana, "/api/update", { go: true })).status, 200);
    assert.equal(hits.at(-1), hook);
  } finally { globalThis.fetch = rf; }
});

test("a rebuild swaps in a newer release, and never an older or broken one", async () => {
  const fs = await import("node:fs"), { execFileSync } = await import("node:child_process"), { update } = await import("./update.mjs");
  const d = fs.mkdtempSync("/tmp/bdt-"), rf = globalThis.fetch;
  const release = (v, worker = "export default {};") => {
    fs.rmSync(d + "/up", { recursive: true, force: true }); fs.mkdirSync(d + "/up/src", { recursive: true });
    fs.writeFileSync(d + "/up/src/version.js", "export const VERSION = " + v + ";"); fs.writeFileSync(d + "/up/src/page.js", "export const PAGE = 1;"); fs.writeFileSync(d + "/up/src/worker.js", worker);
    execFileSync("tar", ["-czf", d + "/a.tgz", "-C", d, "up"]);
    globalThis.fetch = async () => new Response(fs.readFileSync(d + "/a.tgz"));
  };
  fs.mkdirSync(d + "/mine"); fs.writeFileSync(d + "/mine/worker.js", "old");
  const now = () => fs.readFileSync(d + "/mine/worker.js", "utf8");
  try {
    release(3); assert.match(await update(d + "/mine", 3), /already/); assert.equal(now(), "old");
    release(4, "export default {"); await assert.rejects(update(d + "/mine", 3)); assert.equal(now(), "old");
    release(4); assert.match(await update(d + "/mine", 3), /3 to 4/); assert.equal(now(), "export default {};");
  } finally { globalThis.fetch = rf; fs.rmSync(d, { recursive: true }); }
});
