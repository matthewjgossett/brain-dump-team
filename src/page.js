// The page, and the home-screen icon as base64. Kept as text so the Worker needs no build step.
export const PAGE = String.raw`<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Brain Dump">
<meta name="theme-color" content="#f4ecdf">
<link rel="apple-touch-icon" href="/icon.png">
<link rel="icon" href="/icon.png">
<link rel="manifest" href="/manifest.json">
<title>Brain Dump</title>
<style>
:root{--bg:#f4ecdf;--dot:#8a5a2b14;--ink:#2b2433;--muted:#7d7388;--panel:#fffaf0b3;--line:#2b243322;--tray:#fffaf0;--nl:82%;--tl:16%;--sat:85%;--lab:#2c2c2a;--labink:#f1efe8;--labmut:#b4b2a9;--red:#d6453d;--green:#3b6d11;--amber:#e0a21b;--danger:#a32d2d;--hi:#fff;--ui:ui-rounded,"SF Pro Rounded",system-ui,-apple-system,sans-serif;color-scheme:light}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;-webkit-text-size-adjust:100%;-webkit-tap-highlight-color:transparent;color:var(--ink);font:16px/1.4 var(--ui);background-color:var(--bg);background-image:radial-gradient(var(--dot) 1.2px,transparent 1.6px);background-size:16px 16px;padding:18px 16px 32px;padding-top:max(18px,env(safe-area-inset-top))}
body.tray{padding-bottom:320px}
main{max-width:1100px;margin:0 auto}
header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;position:relative}
h1{margin:0;font-size:1.35rem;font-weight:800;letter-spacing:-.02em;display:flex;align-items:center;gap:8px;white-space:nowrap}
h1:before{content:"";flex:0 0 auto;width:30px;height:30px;border-radius:7px;background:url(/icon.png) center/cover;box-shadow:1px 2px 4px #0003}
.link{background:none;border:0;color:var(--muted);font:inherit;font-size:.9rem;cursor:pointer;padding:6px 4px}
.link:hover{color:var(--ink)}
.hr{display:flex;align-items:center;gap:8px;white-space:nowrap}
.sw{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);border-radius:999px;padding:3px 10px 3px 4px;font:inherit;font-size:.78rem;color:var(--muted);background:var(--tray);cursor:pointer}
.tr{width:30px;height:16px;border-radius:8px;background:var(--labmut);position:relative;display:inline-block;transition:background .2s}
.tr i{position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#fff;transition:left .2s}
.sw.on{border-color:#97c459;background:#eaf3de;color:#27500a}
.sw.on .tr{background:var(--green)}
.sw.on .tr i{left:16px}
#co{position:fixed;z-index:9;width:min(300px,calc(100vw - 24px));background:var(--lab);color:var(--labink);border-radius:12px;padding:12px 14px;font-size:.85rem;line-height:1.5;box-shadow:0 8px 24px #0004;animation:copop .25s}
@keyframes copop{from{opacity:0;transform:translateY(6px)}}
#co:before{content:"";position:absolute;left:var(--ax,28px);border:8px solid transparent}
#co.up:before{top:-8px;border-top:0;border-bottom-color:var(--lab)}
#co.dn:before{bottom:-8px;border-bottom:0;border-top-color:var(--lab)}
#co .st{display:block;color:var(--labmut);font-size:.72rem;margin-bottom:3px}
#co .bt{display:flex;align-items:center;gap:14px;margin-top:10px}
#co .go{background:var(--labink);color:var(--lab);border:0;border-radius:8px;padding:6px 14px;font:inherit;font-weight:600;font-size:.8rem;cursor:pointer}
#co .sk{background:none;border:0;color:var(--labmut);font:inherit;font-size:.8rem;cursor:pointer;padding:0}
.tipt{outline:2px solid #378add!important;outline-offset:3px;border-radius:6px}
.set{max-width:680px;margin:0 auto}
.board.set{margin-bottom:22px;padding-bottom:16px}
.ta{width:100%;font:inherit;padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:var(--tray);color:var(--ink);resize:vertical}
.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px}
.bh{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.bn{display:flex;gap:8px;margin:0 0 8px}
.sm,.add.sm{padding:9px 16px;font-size:.9rem}
.ls{display:flex;gap:10px;align-items:baseline;padding:8px 0;border-bottom:1px solid var(--line);font-size:.9rem}
.ls span{flex:1}
#toast{position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:8;max-width:calc(100vw - 32px);box-shadow:0 8px 24px #0004;animation:tpop .25s;background:var(--lab);color:var(--labink);padding:10px 16px;border-radius:12px;font-size:.9rem}
.menu{position:absolute;right:0;top:38px;z-index:5;min-width:236px;background:var(--tray);border:1px solid var(--line);border-radius:14px;padding:6px;box-shadow:0 8px 24px #0003;animation:copop .18s}
.menu button{display:block;width:100%;text-align:left;background:none;border:0;color:var(--ink);font:inherit;padding:10px 12px;border-radius:10px;cursor:pointer}
.menu button:hover{background:var(--line)}
form{display:flex;gap:8px;margin:0 0 22px}
input{flex:1;min-width:0;font:inherit;padding:13px 15px;border-radius:14px;border:1px solid var(--line);background:var(--tray);color:var(--ink)}
.add:active{transform:scale(.97)}
.add{border:0;border-radius:14px;padding:0 18px;background:var(--ink);color:var(--bg);font:inherit;font-weight:600;cursor:pointer}
.t3{grid-column:1/-1}
.t3 .lab{margin-bottom:6px}
.t3r{display:flex;align-items:center;gap:8px 10px;flex-wrap:wrap;padding:10px 2px;border-top:1px solid var(--line);cursor:pointer}
.t3r:first-of-type{border-top:0}
.t3t{flex:1 1 220px;min-width:0}
.t3r .bd{margin:0}
.cuw{display:flex;flex-wrap:wrap;gap:8px}
.cuw .hint{align-self:center;margin:0}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:22px 18px;align-items:start}
.board{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:16px 14px 8px;box-shadow:0 2px 10px #0000000f}
.board.empty{opacity:.55}
.lab{display:inline-block;background:var(--lab);color:var(--labink);font-size:.78rem;letter-spacing:.09em;padding:4px 11px;border-radius:3px;margin:0 0 16px;box-shadow:inset 0 -1px 0 #ffffff1f,0 1px 2px #0005;transform:rotate(var(--lr,0deg))}
.lab b{font-weight:500;color:var(--labmut);margin-left:6px}
.notes{display:flex;flex-wrap:wrap;align-items:flex-start;gap:20px 16px;padding-bottom:12px}
.hint{margin:0 0 12px;color:var(--muted);font-size:.85rem}
.note{position:relative;flex:1 1 128px;max-width:210px;min-height:92px;padding:14px 12px 8px;border-radius:2px;background:hsl(var(--h) var(--sat) var(--nl));color:hsl(var(--h) var(--sat) var(--tl));font:1.08rem/1.28 "Bradley Hand","Noteworthy","Marker Felt","Segoe Print",cursive;transform:rotate(var(--r,0deg));box-shadow:2px 4px 8px #0003;transition:transform .2s,box-shadow .2s;cursor:pointer;display:flex;flex-direction:column;justify-content:space-between}
.note:hover{transform:rotate(0) translateY(-3px);box-shadow:3px 8px 14px #0004}
.note:after{content:"";position:absolute;right:0;bottom:0;width:16px;height:16px;background:linear-gradient(135deg,transparent 50%,#0002 50%)}
.note.tape:before{content:"";position:absolute;top:-8px;left:50%;width:42px;height:15px;margin-left:-21px;background:#f1efe8cc;transform:rotate(-3deg)}
.note.pin:before{content:"";position:absolute;top:-6px;left:50%;width:13px;height:13px;margin-left:-6px;border-radius:50%;background:var(--red);box-shadow:inset -2px -2px 3px #0004,1px 2px 3px #0005}
.note.sel{outline:2px solid var(--ink);outline-offset:3px}
.note.rel{outline:2px dashed hsl(var(--h) 70% 45%);outline-offset:3px}
.note.fade{animation:fade .5s backwards;animation-delay:calc(var(--i,0)*35ms)}
.note.slap{animation:slap .75s cubic-bezier(.2,1.3,.4,1)}
@keyframes fade{from{opacity:0;transform:translateY(10px) rotate(var(--r,0deg))}}
@keyframes slap{0%{opacity:0;transform:translateY(-36px) scale(1.2) rotate(calc(var(--r,0deg)*4))}50%{opacity:1}}
.tx{white-space:pre-wrap;word-break:break-word}
.tx.cl,.tx.mc{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:5;overflow:hidden}
.tx.mc{-webkit-line-clamp:4}
.tx.cl.open{display:block;overflow:visible}
.mr{align-self:flex-start;background:none;border:0;padding:4px 0 0;margin:0;font:600 .74rem var(--ui);color:inherit;text-decoration:underline;cursor:pointer;opacity:.85}
.pv{display:block;width:100%;height:58px;object-fit:cover;object-position:top;border-radius:3px;margin:0 0 8px;background:#0001}
.lk{display:block;margin-top:6px;font:.72rem var(--ui);color:inherit;text-decoration:underline;opacity:.8;word-break:break-all}
.meta{display:flex;align-items:center;gap:6px;margin-top:8px;font:.7rem var(--ui);opacity:.75}
.meta span{flex:1}
.meta select,.meta .x{font:inherit;color:inherit;background:none;border:0;padding:0;max-width:64px;cursor:pointer}
.meta .ok{flex:0 0 auto;width:44px;height:44px;margin:-10px -12px -20px -12px;font-size:1.2rem;font-weight:700;opacity:1}
.del{min-height:44px;padding:0 16px;background:none;border:1px solid var(--line);border-radius:10px;color:var(--danger);font:inherit;font-size:.85rem;cursor:pointer}
.empty-msg{color:var(--muted);text-align:center;padding:40px 16px;max-width:420px;margin:30px auto;border:2px dashed var(--line);border-radius:18px}
#grp{display:flex;gap:6px;margin:-8px 0 16px}
#grp:empty{display:none}
.chip{border:1px solid var(--line);background:var(--tray);color:var(--muted);border-radius:999px;padding:5px 14px;font:inherit;font-size:.82rem;cursor:pointer}
.chip.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.note.peel{animation:peel .3s forwards}
@keyframes peel{to{opacity:0;transform:translateY(-16px) rotate(8deg) scale(.9)}}
.shelf .note{filter:grayscale(.6);opacity:.85}
.ut{background:none;border:0;color:var(--labink);font:inherit;font-weight:700;text-decoration:underline;margin-left:14px;cursor:pointer}
#tray{position:fixed;left:0;right:0;bottom:0;z-index:4;background:var(--tray);border-top:1px solid var(--line);box-shadow:0 -8px 24px #0002;padding:12px 16px calc(14px + env(safe-area-inset-bottom));animation:up .3s;max-height:62vh;overflow-y:auto}
@keyframes up{from{transform:translateY(100%)}}
.th{display:flex;align-items:center;gap:10px}
.cr{display:flex;align-items:center;gap:8px;margin-top:10px;overflow-x:auto;padding:3px 3px 2px}
.cl{font-size:.78rem;color:var(--muted);margin-right:2px;flex:0 0 auto}
.dot{flex:0 0 auto;width:24px;height:24px;border-radius:50%;border:2px solid #0002;cursor:pointer;padding:0}
.dot.on{border-color:var(--ink);box-shadow:0 0 0 2px var(--tray)}
.cr .link{flex:0 0 auto;white-space:nowrap}
.th .lab{margin:0}
.th q{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--muted);font-size:.85rem;quotes:none}
.rail{display:flex;gap:18px;overflow-x:auto;padding:14px 4px 6px}
.rail .note{flex:0 0 170px;min-height:84px;font-size:1rem}
.rw{flex:0 0 170px}
.why{display:flex;flex-wrap:wrap;gap:4px;margin-top:8px}
.why i{font:normal .68rem var(--ui);padding:1px 7px;border-radius:3px;background:var(--labink);color:#444441}
.sub{margin-top:14px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}
.sub .board{background:#ffffff59}
.bd{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;font:.7rem var(--ui)}
.bd i{font-style:normal;padding:1px 7px;border-radius:3px;background:#0002}
.bd .p1,.bd .od{background:var(--red);color:#fff}
.bd .p2{background:var(--amber);color:#2b2433}
.ck{display:flex;align-items:flex-start;gap:6px;margin-top:5px;font:.85rem/1.3 var(--ui);cursor:pointer}
.ck input{flex:0 0 auto;width:18px;height:18px;padding:0;margin:0}
.ck.d span{text-decoration:line-through;opacity:.6}
.cr input{flex:0 1 220px;padding:6px 10px}
.cr .chip{flex:0 0 auto}
.rows{display:flex;flex-direction:column;gap:6px;margin-top:4px}
.row2{display:flex;align-items:center;gap:8px;padding:8px 8px 8px 12px;border-radius:10px;background:var(--tray);border:1px solid var(--line);border-left:6px solid hsl(var(--h) 70% 55%);cursor:pointer}
.row2.sel{outline:2px solid var(--ink)}
.row2.done{opacity:.65}
.row2.done .rx{text-decoration:line-through}
input.sq{display:block;width:100%;margin:0 0 14px;border-style:dashed}
.row2 .rt{flex:1;min-width:0}
.row2 .rx{word-break:break-word}
.row2 .rm{margin-top:3px;color:var(--muted)}
.row2 .link{flex:0 0 auto;width:44px;height:44px;padding:0;margin:-8px -8px -8px 0;font-size:1.1rem}
.cc{margin:8px 0 0}
.note,.sn,.row2,.lab{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.drop{box-shadow:0 0 0 3px var(--ink),0 8px 18px #0004!important}
.note.drop{transform:rotate(0) scale(1.04)}
.dropb{box-shadow:0 -5px 0 0 var(--ink)!important}
.dropa{box-shadow:0 5px 0 0 var(--ink)!important}
.sn.drop,.row2.drop,.board.drop{background-color:var(--hi)}
body.dragging .note,body.dragging .sn,body.dragging .row2,body.dragging .board{transition:transform .1s ease-out,box-shadow .1s ease-out,background-color .1s ease-out}
.dragsrc{opacity:.28}
body.dragging{-webkit-user-select:none;user-select:none;touch-action:none;overscroll-behavior:none}
body.dragging,body.dragging *{cursor:grabbing!important}
@media (hover:hover) and (pointer:fine){.note,.sn,.row2,.board[data-board]>.lab,.board[data-board]>.bh>.lab{cursor:grab}}
.note img,.note a{-webkit-user-drag:none}
#ghost{position:fixed;left:0;top:0;z-index:30;pointer-events:none;will-change:transform;margin:0}
#ghost>*{margin:0!important;width:100%!important;max-width:none!important;height:100%;min-height:0!important;flex:none!important;animation:none!important;pointer-events:none;transition:transform .12s ease-out,box-shadow .12s ease-out!important}
#ghost.up>*{transform:scale(1.04) rotate(-1.5deg)!important;box-shadow:0 12px 26px #0006!important}
#ghost.takeout:after{content:"Take out";position:absolute;right:-6px;top:-12px;z-index:2;background:var(--green);color:#fff;font:600 .72rem var(--ui);padding:3px 10px;border-radius:99px;box-shadow:0 2px 6px #0004}
#outz{position:fixed;left:0;right:0;top:0;z-index:25;height:56px;display:flex;align-items:center;justify-content:center;background:var(--ink);color:var(--bg);font-weight:600;font-size:.95rem;transition:background-color .1s}
#outz.drop{background:var(--green);box-shadow:none!important}
.sn{margin-top:6px;padding:5px 6px 5px 8px;border-radius:3px;background:#ffffff73;font:.85rem/1.25 var(--ui);cursor:pointer}
.sn .sn{margin-left:10px}
.sn.sel{outline:2px solid var(--ink)}
.sr{display:flex;align-items:center;gap:6px}
.sr span{flex:1;min-width:0;word-break:break-word}
.sr .link{flex:0 0 auto;width:44px;height:44px;padding:0;margin:-14px -6px -14px -10px;color:inherit;font-size:1.05rem}
#bar{display:flex;flex-wrap:wrap;gap:6px;margin:-8px 0 16px}
select.chip{-webkit-appearance:none;appearance:none;text-align:center}
#bar:empty{display:none}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
@keyframes tpop{from{opacity:0;transform:translate(-50%,8px)}}
input:focus-visible,.ta:focus-visible{outline:2px solid var(--ink);outline-offset:1px}
button:focus-visible,select:focus-visible{outline:2px solid #378add;outline-offset:2px}
:root[data-theme=dark]{color-scheme:dark;--bg:#1c1921;--dot:#ffffff0f;--ink:#f1ecf6;--muted:#a79fb3;--panel:#2a2631b3;--line:#ffffff24;--tray:#2a2631;--nl:76%;--lab:#4a4454;--labink:#f4eff8;--labmut:#bdb5c8;--danger:#f09595;--hi:#3b3644}
[data-theme=dark] .sw.on{border-color:#5c9a2a;background:#22331a;color:#c0dd97}
[data-theme=dark] .sub .board{background:#ffffff0d}
[data-theme=dark] .note{box-shadow:2px 4px 10px #0008}
:root[data-bg]{--bg:hsl(var(--bh) 60% 95%)}
:root[data-theme=dark][data-bg]{--bg:hsl(var(--bh) 22% 13%)}
.look{border-top:1px solid var(--line);margin-top:6px;padding:10px 6px 6px}
.look p{margin:0 0 6px;font-size:.75rem;color:var(--muted)}
.seg,.bgs{display:flex;gap:6px}
.seg{margin-bottom:12px}
.menu .seg button{flex:1;text-align:center;padding:7px 0;font-size:.82rem;border:1px solid var(--line);border-radius:999px;color:var(--muted)}
.menu .seg button.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.menu .bgs button{flex:0 0 auto;width:24px;height:24px;padding:0;border-radius:50%;border:2px solid var(--line)}
.menu .bgs button.on{border-color:var(--ink)}
.by{font-weight:600}
.pp{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--line)}
.pp span{flex:1;min-width:0;word-break:break-word}
.pp input[type=checkbox]{width:22px;height:22px;flex:0 0 auto}
.set input.ta{min-height:0;width:100%}
.door{max-width:440px;margin:8vh auto 0}
.door .ta{margin:6px 0}
</style>
<script>
// Look: theme (auto / light / dark) and an optional pale background tint, remembered on this device only.
const LS = (k, v) => { try { if (v === undefined) return localStorage[k] || ""; localStorage[k] = v; } catch (e) {} return ""; };
const DARK = matchMedia("(prefers-color-scheme: dark)");
function look() {
  const d = document.documentElement, th = LS("theme") || "auto", bg = LS("bg");
  d.dataset.theme = th === "auto" ? (DARK.matches ? "dark" : "light") : th;
  if (bg) { d.dataset.bg = bg; d.style.setProperty("--bh", bg); } else delete d.dataset.bg;
  document.querySelector("meta[name=theme-color]").content = getComputedStyle(d).getPropertyValue("--bg").trim();
}
look();
DARK.addEventListener("change", look);
</script></head><body>
<main>
<header><h1>Brain dump</h1><div class="hr"><button class="sw on" id="tp" role="switch" aria-checked="true" title="Turn tips on or off"><span class="tr"><i></i></span><span id="tpl">Tips on</span></button><button class="link" id="ex">Settings &#9662;</button></div>
<div class="menu" id="menu" hidden><button data-v="tidy">Tidy up</button><button data-v="settings">Sorting preferences</button><button data-v="account">People, reminders, my link</button><div class="look"><p>Theme</p><div class="seg" id="th"><button data-t="auto">Auto</button><button data-t="light">Light</button><button data-t="dark">Dark</button></div><p>Background</p><div class="bgs" id="bgs"></div></div></div></header>
<form id="f"><input id="t" placeholder="What's on your mind?" autocomplete="off"><button class="add" id="go">Add</button></form>
<div id="grp"></div><div id="bar"></div>
<div id="view"></div>
</main>
<div id="tray" hidden></div>
<div id="co" hidden></div>
<script>
const $ = (s) => document.querySelector(s);
let key = new URLSearchParams(location.search).get("k");
try { if (key) localStorage.k = key; else key = localStorage.k; } catch (e) {}
let view = "notes", data = { thoughts: [], done: [], fixed: [], groups: {}, parents: {}, showGroups: false, shares: {}, people: [], me: {} }, sig = "", seen = null, first = true, sel = "";
let grp = "all", shelfOpen = false;
try { grp = localStorage.grp || "all"; } catch (e) {}

const api = (p, body) => fetch(p, { method: body ? "POST" : "GET", headers: { "x-key": key, "content-type": "application/json" }, body: body && JSON.stringify(body) })
  .then((r) => (r.ok ? r.json() : r.json().catch(() => ({})).then((j) => { const e = new Error(j.error || "Couldn't do that. Try again."); e.status = r.status; throw e; })));
const oops = (e) => toast(e && e.status ? e.message : "Couldn't do that. Try again.", 5000);
const el = (tag, props, kids) => { const e = document.createElement(tag); Object.assign(e, props); (kids || []).forEach((k) => e.append(k)); return e; };
const h2 = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) | 0; return Math.abs(h); };
const FIXHUE = [18, 48, 215, 150, 270, 340, 175, 4, 85, 300, 195, 30];
const hue = (c) => { const i = data.fixed.indexOf(c); return i >= 0 ? FIXHUE[i % FIXHUE.length] : h2(c) % 360; };
// o = a color picked for one sticky (a hue, -1 = gray); otherwise the board's color.
const PAL = [18, 30, 48, 85, 150, 175, 195, 215, 270, 300, 340, 4, -1];
const PALN = ["Orange", "Peach", "Yellow", "Lime", "Green", "Teal", "Sky", "Blue", "Purple", "Magenta", "Pink", "Red", "Gray"];
const tint = (e, c, o) => {
  const h = o != null ? o : hue(c);
  e.style.setProperty("--h", h < 0 ? 0 : h);
  e.style.setProperty("--sat", h < 0 || (o == null && c === "Unsorted") ? "8%" : "85%");
  return e;
};
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + "..." : s);
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return "page"; } };
const ago = (ts) => {
  const m = Math.round((Date.now() - ts) / 60000);
  if (m < 1) return "just now"; if (m < 60) return m + "m ago";
  const h = Math.round(m / 60); if (h < 24) return h + "h ago";
  return Math.round(h / 24) + "d ago";
};

// The Work/Home switch is optional: with it off (the default), every board shows.
const inGroup = (c) => !data.showGroups || grp === "all" || c === "Unsorted" || (data.groups[c] || "Home") === grp;
const cats = (all) => {
  const c = data.fixed.slice();
  data.thoughts.forEach((t) => { if (c.indexOf(t.category) < 0 && t.category !== "Unsorted") c.push(t.category); });
  if (data.thoughts.some((t) => t.category === "Unsorted")) c.push("Unsorted");
  return all ? c : c.filter(inGroup);
};
// The chosen order (the Sort chip, remembered on this device): "pri" = High first then due date, "due" = soonest due first
// then priority, "new" = newest first. Lists are newest-first before sorting and the sort is stable, so ties stay newest-first.
// "man" = drag order (the note's ord field); notes not placed yet count as newest-first above the placed ones.
let sortBy = LS("sort") || "pri";
const eo = (t) => (t.ord == null ? -t.ts : t.ord);
const byRank = (a, b) => {
  if (sortBy === "man") return eo(a) - eo(b);
  const p = (a.pri || 4) - (b.pri || 4), d = (a.due || "9").localeCompare(b.due || "9");
  return sortBy === "new" ? 0 : sortBy === "due" ? d || p : p || d;
};
// The notes that share a spot with t (same board, or same parent note), in display order. Manual reordering only happens inside one of these.
const sibs = (t) => { const p = parentOf(t); return data.thoughts.filter((x) => (p ? x.parent === p.id : !parentOf(x) && x.category === t.category)).reverse().sort(byRank); };
const inCat = (c) => data.thoughts.filter((t) => t.category === c).reverse().sort(byRank);
const PRI = ["", "High", "Medium", "Low"];
// Search: every typed word must appear in the note's text, tags, board name or checklist items (case-insensitive).
const matches = (t, q) => { const h = [t.text, (t.tags || []).join(" "), t.category, (t.list || []).map((x) => x.t).join(" ")].join("\n").toLowerCase(); return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => h.includes(w)); };
let q = "", prevView = "notes";
function openSearch() { prevView = view; view = "search"; q = ""; sel = ""; render(); const i = $("#sq"); if (i) i.focus(); }
function closeSearch() { view = prevView; q = ""; sel = ""; render(); }
function paintResults() { // fills only the results, so the typing box (and the keyboard) are left alone
  const box = $("#sres");
  if (!box) return;
  box.replaceChildren();
  const hits = data.thoughts.filter((t) => matches(t, q)).reverse().sort(byRank).concat(data.done.filter((t) => matches(t, q)).sort((a, b) => (b.doneTs || 0) - (a.doneTs || 0)));
  if (!hits.length) box.append(el("p", { className: "empty-msg", textContent: "No matches" }));
  else box.append(el("p", { className: "hint", textContent: hits.length + (hits.length === 1 ? " note" : " notes") }), el("div", { className: "rows" }, hits.map((t) => row(t))));
  paint();
}
function searchView(root) {
  root.className = "";
  const inp = el("input", { id: "sq", className: "sq", type: "search", placeholder: "Search your notes", value: q, autocomplete: "off", enterKeyHint: "search", oninput: () => { q = inp.value; if (!q.trim()) closeSearch(); else paintResults(); } });
  root.append(el("div", { className: "lab", textContent: "Search your notes" }), inp, el("div", { id: "sres" }));
  paintResults();
}
const parentOf = (t) => (t.parent ? data.thoughts.find((x) => x.id === t.parent) : undefined); // the open note this one is tucked under, if any
const subs = (t, sameBoard) => data.thoughts.filter((x) => x.parent === t.id && (!sameBoard || x.category === t.category)).reverse().sort(byRank);
// On a board a note is nested only under a parent on that same board; a done or deleted parent just leaves its sub-notes standing on their own.
const tops = (c) => inCat(c).filter((t) => { const p = parentOf(t); return !(p && p.category === c); });
function chip(t, d) {
  const c = el("div", { className: "sn", onclick: (e) => { e.stopPropagation(); choose(t.id); }, onpointerdown: (e) => dragStart(e, "note", t.id, t.text) }, [el("div", { className: "sr" }, [
    el("span", { textContent: t.text }),
    el("button", { className: "link", title: "Done", textContent: "\u2713", onclick: (e) => { e.stopPropagation(); act({ id: t.id, done: true }, "Marked done", { id: t.id, done: false }); } }),
  ])]);
  c.dataset.id = t.id;
  if (d < 3) subs(t, true).forEach((x) => c.append(chip(x, d + 1)));
  return c;
}
// A prefilled Google Calendar "new event" page for a note's due time (30 minutes; times have no zone so they land in the calendar's own zone).
const calUrl = (t) => {
  const f = (d) => { const p = (n) => String(n).padStart(2, "0"); return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "T" + p(d.getHours()) + p(d.getMinutes()) + "00"; };
  const s = new Date(t.due);
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(t.text.slice(0, 100)) + "&dates=" + f(s) + "/" + f(new Date(+s + 18e5)) + "&details=" + encodeURIComponent(t.text.length > 100 ? t.text.slice(0, 1000) : "From Brain Dump");
};
const dueTxt = (d) => new Date(d).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

const STOP = new Set(("the and for are but not you your all any can had her was one our out has him his how its may new now old see two way who did get let put say she too use this that with have from they will what when where which there their them then than been were would could should just really very also need needs want wants about into over some more most like dont didnt cant im ive ill its than get got going gonna").split(" "));
const norm = (w) => { w = w.replace(/'s$/, ""); return w.length > 3 && /s$/.test(w) && !/ss$/.test(w) ? w.slice(0, -1) : w; };
const words = (s) => s.toLowerCase().replace(/[^a-z0-9' ]/g, " ").split(/\s+/).map(norm).filter((w) => w.length > 2 && !STOP.has(w));
const terms = (t) => {
  const o = Object.create(null);
  (t.tags || []).forEach((g) => { o[norm(g)] = 3; });
  words(t.text).forEach((w) => { if (!o[w]) o[w] = 1; });
  return o;
};
const related = (t) => {
  const a = terms(t), out = [];
  data.thoughts.forEach((u) => {
    if (u.id === t.id) return;
    const b = terms(u), why = [];
    let score = 0;
    for (const w in a) if (b[w]) { const s = Math.min(a[w], b[w]); score += s; why.push([w, s]); }
    if (!score) return;
    if (u.category === t.category) score += 0.5;
    why.sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1));
    out.push({ t: u, score, why: why.slice(0, 3).map((x) => x[0]) });
  });
  return out.sort((x, y) => y.score - x.score || y.t.ts - x.t.ts).slice(0, 6);
};

const edit = (body) => api("/api/edit", body).then(() => { sig = ""; return load(); });
// Do something to a note, then offer Undo for 8 seconds (so nothing is ever a one-way trip).
function act(body, msg, undoBody) {
  return api("/api/edit", body)
    .then(() => { sig = ""; return load(); })
    .then(() => toast(msg, 8000, "Undo", () => api("/api/edit", undoBody).then(() => { sig = ""; return load(); })))
    .catch(oops);
}
function drawGrp() {
  const g = $("#grp");
  g.replaceChildren();
  if (["settings", "search", "account", "share"].includes(view) || !data.showGroups) return;
  [["all", "All"], ["Work", "Work"], ["Home", "Home"]].forEach(([v, l]) => {
    g.append(el("button", { className: "chip" + (grp === v ? " on" : ""), textContent: l, onclick: () => { grp = v; try { localStorage.grp = v; } catch (e) {} render(); } }));
  });
}
function shelf() {
  const lab = el("div", { className: "lab" }, ["Done", el("b", { textContent: data.done.length })]);
  const head = el("div", { className: "bh" }, [lab, el("button", { className: "link", textContent: shelfOpen ? "Hide" : "Show", onclick: () => { shelfOpen = !shelfOpen; render(); } })]);
  const b = tint(el("section", { className: "board shelf" }, [head]), "Unsorted");
  b.style.gridColumn = "1 / -1";
  if (shelfOpen) {
    const box = el("div", { className: "notes" });
    data.done.slice().sort((x, y) => (y.doneTs || 0) - (x.doneTs || 0)).forEach((t, i) => box.append(card(t, i)));
    b.append(box);
  }
  return b;
}

function card(t, i, mini) {
  const s = el("select", { onchange: () => {
    let v = s.value; if (v === "+ New...") v = prompt("New board name?");
    if (v) act({ id: t.id, category: v, group: data.showGroups && grp !== "all" ? grp : undefined }, "Moved to " + v, { id: t.id, category: t.category, pinned: !!t.pinned, unlearn: true });
    else s.selectedIndex = 0;
  }, onclick: (e) => e.stopPropagation() }, ["Move..."].concat(cats(true), ["+ New..."]).map((o) => el("option", { textContent: o })));
  const chk = el("button", { className: "x ok", title: t.done ? "Not done" : "Done", textContent: t.done ? "\u21a9" : "\u2713", onclick: (e) => {
    e.stopPropagation();
    const nn = e.target.closest(".note");
    if (nn && !t.done) nn.classList.add("peel");
    setTimeout(() => act({ id: t.id, done: !t.done }, t.done ? "Back on the board" : "Marked done", { id: t.id, done: !!t.done }), nn && !t.done ? 300 : 0);
  } });
  const kids = [];
  if (!mini && (t.thumb || t.img)) kids.push(el("img", { className: "pv", alt: "", loading: "lazy", referrerPolicy: "no-referrer", src: t.thumb ? "/thumb/" + t.id + "?k=" + encodeURIComponent(key) : t.img, onerror: (e) => e.target.remove() }));
  kids.push(el("div", { className: "tx" + (mini ? " mc" : t.text.length > 90 ? " cl" : ""), textContent: t.text }));
  if (!mini && (t.pri || t.due)) kids.push(el("div", { className: "bd" }, [
    ...(t.pri ? [el("i", { className: "p" + t.pri, textContent: PRI[t.pri] })] : []),
    ...(t.due ? [el("i", { className: !t.done && new Date(t.due) < Date.now() ? "od" : "", textContent: "Due " + dueTxt(t.due) })] : []),
  ]));
  if (!mini) (t.list || []).forEach((x, i) => kids.push(el("label", { className: "ck" + (x.d ? " d" : ""), onclick: (e) => e.stopPropagation() }, [
    el("input", { type: "checkbox", checked: !!x.d, onchange: () => edit({ id: t.id, list: t.list.map((y, j) => (j === i ? { t: y.t, d: !y.d } : y)) }) }),
    el("span", { textContent: x.t }),
  ])));
  if (!mini && !t.done) subs(t, true).forEach((x) => kids.push(chip(x, 1)));
  if (!mini && t.url) kids.push(el("a", { className: "lk", href: t.url, target: "_blank", rel: "noopener noreferrer", textContent: "Open " + host(t.url), onclick: (e) => e.stopPropagation() }));
  if (!mini) kids.push(el("div", { className: "meta" }, [s, el("span", { textContent: (t.shared && !t.mine ? t.by + " \u00b7 " : "") + ago(t.ts) }), chk]));
  const n = el("div", { className: "note " + (h2(t.id) % 3 ? "tape" : "pin") + (first && !mini ? " fade" : "") + (!first && !mini && seen && !seen[t.id] ? " slap" : ""), onclick: () => choose(t.id), onpointerdown: (e) => { if (!mini) dragStart(e, "note", t.id, t.text); } }, kids);
  n.dataset.id = t.id;
  n.style.setProperty("--i", i);
  n.style.setProperty("--r", (((h2(t.id) >> 3) % 5) - 2) * 0.9 + "deg");
  return tint(n, t.category, t.color);
}

function empty(root) {
  root.append(el("p", { className: "empty-msg", textContent: "Nothing here yet. Type your first thought above." }));
}

// One board; sub-boards (data.parents maps child -> parent) sit inside it.
function board(c, depth) {
  const all = inCat(c), items = tops(c), kids = depth > 4 ? [] : cats(true).filter((k) => data.parents[k] === c);
  const lab = el("div", { className: "lab", title: "Tap to rename. Press and hold, then drag onto another board to put it inside.", onclick: () => { if (c !== "Unsorted") renameBoard(c); } }, [c, el("b", { textContent: all.length || "" })]);
  lab.style.setProperty("--lr", ((h2(c) % 7) - 3) * 0.5 + "deg");
  if (c !== "Unsorted") lab.onpointerdown = (e) => dragStart(e, "board", c, c);
  const out = data.parents[c] ? el("button", { className: "link", textContent: "Take out", onclick: () => moveBoard(c, "") }) : null;
  let head = c === "Unsorted" ? el("div", { className: "bh" }, [lab, el("button", { className: "link", textContent: "Re-sort these", onclick: () => resort(all.map((t) => t.id)) })]) : out ? el("div", { className: "bh" }, [lab, out]) : lab;
  if (c !== "Unsorted" && (data.shares[c] || data.people.length > 1)) {
    const h = el("button", { className: "link", textContent: data.shares[c] ? "With " + (data.shares[c].people.filter((p) => p.id !== data.me.id).map((p) => p.name).join(", ") || "nobody yet") : "Share", onclick: () => openShare(c) });
    h.style.whiteSpace = "normal";
    if (head === lab) head = el("div", { className: "bh" }, [lab, h]); else head.append(h);
  }
  const b = tint(el("section", { className: "board" + (all.length || kids.length ? "" : " empty") }, [head]), c);
  if (c !== "Unsorted") b.dataset.board = c;
  if (!all.length && !kids.length) b.append(el("p", { className: "hint", textContent: "Nothing yet" }));
  if (items.length) { const box = el("div", { className: "notes" }); items.forEach((t, i) => box.append(card(t, i))); b.append(box); }
  if (kids.length) b.append(el("div", { className: "grid sub" }, kids.map((k) => board(k, (depth || 0) + 1))));
  return b;
}

// Today's 3: the three open notes most worth doing now. Overdue first, then due today or tomorrow, then by priority.
// A note with no due date, no priority, or a due date past tomorrow is never picked. "Not today" hides a note on this device until tomorrow.
const dayKey = () => { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
const skipped = () => { try { const s = JSON.parse(LS("skip3") || "{}"); return s.day === dayKey() ? s.ids : []; } catch (e) { return []; } };
function today3() {
  const p = (n) => String(n).padStart(2, "0"), f = (d) => d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + "T" + p(d.getHours()) + ":" + p(d.getMinutes());
  const now = new Date(), n = f(now), e = f(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2)), skip = skipped(); // e = midnight after tomorrow
  const tier = (t) => (t.due && t.due < n ? 0 : t.due && t.due < e ? 1 : t.pri ? 2 : 3);
  return data.thoughts.filter((t) => tier(t) < 3 && skip.indexOf(t.id) < 0)
    .sort((a, b) => tier(a) - tier(b) || (tier(a) < 2 ? a.due.localeCompare(b.due) : a.pri - b.pri || (a.due || "9").localeCompare(b.due || "9") || b.ts - a.ts)).slice(0, 3);
}
function today3Card() {
  const l = today3();
  if (!l.length) return null;
  const rows = l.map((t) => el("div", { className: "t3r", onclick: () => choose(t.id) }, [
    el("span", { className: "t3t", textContent: cut(t.text, 90) }),
    el("span", { className: "bd" }, [
      ...(t.due ? [el("i", { className: new Date(t.due) < Date.now() ? "od" : "", textContent: (new Date(t.due) < Date.now() ? "Overdue " : "Due ") + dueTxt(t.due) })] : []),
      ...(t.pri ? [el("i", { className: "p" + t.pri, textContent: PRI[t.pri] })] : []),
    ]),
    el("button", { className: "chip on", textContent: "Done", onclick: (e) => { e.stopPropagation(); act({ id: t.id, done: true }, "Marked done", { id: t.id, done: false }); } }),
    el("button", { className: "chip", textContent: "Not today", onclick: (e) => { e.stopPropagation(); LS("skip3", JSON.stringify({ day: dayKey(), ids: skipped().concat(t.id) })); render(); } }),
  ]));
  return el("section", { className: "board t3" }, [el("div", { className: "lab" }, ["Today", el("b", { textContent: l.length })]), ...rows]);
}
// Coming up: open notes due in the next 7 days that Today's 3 is not already showing. Nothing due, no strip.
const pad2 = (n) => String(n).padStart(2, "0");
const localStr = (d) => d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()) + "T" + pad2(d.getHours()) + ":" + pad2(d.getMinutes());
function comingCard() {
  const now = new Date(), n = localStr(now), e = localStr(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 8));
  const shown = today3().map((t) => t.id).concat(skipped());
  const l = data.thoughts.filter((t) => t.due && t.due >= n && t.due < e && shown.indexOf(t.id) < 0).sort((a, b) => a.due.localeCompare(b.due));
  if (!l.length) return null;
  const day = (d) => { const x = new Date(d), k = Math.round((new Date(x.getFullYear(), x.getMonth(), x.getDate()) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5); return k === 0 ? "Today" : k === 1 ? "Tomorrow" : x.toLocaleDateString([], { weekday: "short" }); };
  const chips = l.slice(0, 8).map((t) => el("button", { className: "chip", title: dueTxt(t.due), textContent: day(t.due) + ": " + cut(t.text, 28), onclick: () => choose(t.id) }));
  if (l.length > 8) chips.push(el("span", { className: "hint", textContent: "+" + (l.length - 8) + " more" }));
  return el("section", { className: "board t3" }, [el("div", { className: "lab", textContent: "Coming up" }), el("div", { className: "cuw" }, chips)]);
}

// Tidy up (Settings menu): Unsorted notes, plus open notes with no due date that have sat 3 weeks untouched. Same rule as the Sunday nudge.
const STALE = 21 * 864e5;
function tidy(root) {
  root.className = "";
  const l = data.thoughts.filter((t) => !parentOf(t) && (t.category === "Unsorted" || (!t.due && Date.now() - (t.kept || t.ts) > STALE)))
    .sort((a, b) => (a.category === "Unsorted" ? 0 : 1) - (b.category === "Unsorted" ? 0 : 1) || a.ts - b.ts);
  const un = l.filter((t) => t.category === "Unsorted");
  const head = el("div", { className: "bh" }, [el("div", { className: "lab" }, ["Tidy up", el("b", { textContent: l.length || "" })])]);
  if (un.length) head.append(el("button", { className: "link", textContent: "Re-sort Unsorted", onclick: () => resort(un.map((t) => t.id)) }));
  const box = el("div", { className: "rows" });
  box.dataset.out = "1";
  l.forEach((t) => box.append(row(t)));
  const b = tint(el("section", { className: "board" }, [head, l.length ? box : el("p", { className: "hint", textContent: "All tidy. Nothing unsorted or older than 3 weeks." })]), "Unsorted");
  b.dataset.out = "1";
  root.append(b);
}
function notes(root) {
  root.className = "grid";
  if (!data.thoughts.length && !data.done.length && !Object.keys(data.shares).length) { root.className = ""; return empty(root); }
  const t3 = today3Card();
  if (t3) root.append(t3);
  const cu = comingCard();
  if (cu) root.append(cu);
  const all = cats(true);
  // Boards follow the Sort chip too: the board holding the most urgent note comes first (stable, so Newest and ties keep their own board order).
  // ponytail: a board is ranked by its own notes only, not by notes on its sub-boards.
  const top = (c) => inCat(c)[0] || {};
  all.filter((c) => (!data.parents[c] || all.indexOf(data.parents[c]) < 0) && inGroup(c)).sort((a, b) => (sortBy === "man" ? 0 : byRank(top(a), top(b)))).forEach((c) => root.append(board(c, 0)));
  if (data.done.length) root.append(shelf());
}

// Every open note from every board as one plain list of rows: priority first, then due date, then newest.
function row(t) {
  const m = [el("span", { textContent: t.category + (t.shared && !t.mine ? " \u00b7 " + t.by : "") + (view === "tidy" ? " \u00b7 " + ago(t.ts) : "") })];
  if (t.pri) m.push(el("i", { className: "p" + t.pri, textContent: PRI[t.pri] }));
  if (t.done) m.push(el("i", { textContent: "Done" }));
  if (t.due) m.push(el("i", { className: !t.done && new Date(t.due) < Date.now() ? "od" : "", textContent: "Due " + dueTxt(t.due) }));
  if ((t.list || []).length) m.push(el("i", { textContent: t.list.filter((x) => x.d).length + "/" + t.list.length }));
  const r = el("div", { className: "row2" + (t.done ? " done" : ""), onclick: () => choose(t.id), onpointerdown: (e) => { if (view !== "search") dragStart(e, "note", t.id, t.text); } }, [
    el("div", { className: "rt" }, [el("div", { className: "rx", textContent: t.text }), el("div", { className: "bd rm" }, m)]),
    el("button", { className: "link", title: t.done ? "Not done" : "Done", textContent: t.done ? "\u21a9" : "\u2713", onclick: (e) => { e.stopPropagation(); act({ id: t.id, done: !t.done }, t.done ? "Back on the board" : "Marked done", { id: t.id, done: !!t.done }); } }),
  ]);
  if (view === "tidy" && t.category !== "Unsorted") r.append(el("button", { className: "link", title: "Keep it, ask again in 3 weeks", textContent: "Keep", onclick: (e) => { e.stopPropagation(); act({ id: t.id, keep: true }, "Kept", { id: t.id, keep: false }); } }));
  r.dataset.id = t.id;
  return tint(r, t.category, t.color);
}
function everything(root) {
  root.className = "";
  if (!data.thoughts.length && !data.done.length) return empty(root);
  const box = el("div", { className: "rows" });
  box.dataset.out = "1";
  const add = (t, d) => { const r = row(t); r.style.marginLeft = d * 18 + "px"; box.append(r); if (d < 6) subs(t, false).forEach((x) => add(x, d + 1)); };
  data.thoughts.slice().reverse().sort(byRank).filter((t) => !parentOf(t)).forEach((t) => add(t, 0));
  const b = tint(el("section", { className: "board" }, [el("div", { className: "lab" }, ["Everything", el("b", { textContent: data.thoughts.length })]), box]), "Unsorted");
  b.dataset.out = "1";
  root.append(b);
  if (data.done.length) root.append(el("div", { className: "grid", style: "margin-top:22px" }, [shelf()]));
}

function choose(id, force) {
  if (!tipSeen.note) { tipSeen.note = 1; tipSave(); }
  sel = !force && sel === id ? "" : id;
  paint();
  if (force) {
    const e = document.querySelector('#view [data-id="' + id + '"]');
    if (e && e.scrollIntoView) e.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function paint() { paintInner(); tip(); }
function paintInner() {
  const t = ["settings", "account", "share"].includes(view) ? null : data.thoughts.find((x) => x.id === sel) || data.done.find((x) => x.id === sel);
  if (!t) sel = "";
  const rel = t ? related(t) : [];
  const ids = {};
  rel.forEach((r) => { ids[r.t.id] = 1; });
  document.querySelectorAll("#view [data-id]").forEach((e) => {
    const id = e.dataset.id;
    e.classList.toggle("sel", id === sel);
    e.classList.toggle("rel", !!ids[id]);
  });
  const tray = $("#tray");
  document.body.classList.toggle("tray", !!t);
  tray.hidden = !t;
  tray.replaceChildren();
  if (!t) return;
  tray.append(el("div", { className: "th" }, [
    el("span", { className: "lab", textContent: "Related" }),
    el("q", { textContent: t.text }),
    el("button", { className: "link", textContent: "\u2715", title: "Close", onclick: () => { sel = ""; paint(); } }),
  ]));
  const cr = el("div", { className: "cr" }, [el("span", { className: "cl", textContent: "Color" })]);
  PAL.forEach((h, i) => {
    const dot = el("button", { className: "dot" + ((t.color == null ? -2 : t.color) === h ? " on" : ""), title: PALN[i], onclick: () => act({ id: t.id, color: h }, "Color changed", { id: t.id, color: t.color == null ? null : t.color }) });
    dot.style.background = "hsl(" + (h < 0 ? 0 : h) + " " + (h < 0 ? 8 : 85) + "% 82%)";
    cr.append(dot);
  });
  if (t.color != null) cr.append(el("button", { className: "link", textContent: "Board color", title: "Back to this board's color", onclick: () => act({ id: t.id, color: null }, "Back to the board's color", { id: t.id, color: t.color }) }));
  tray.append(cr);
  const pa = parentOf(t);
  if (pa) tray.append(el("div", { className: "cr" }, [el("span", { className: "cl", textContent: "Inside: " + cut(pa.text, 24) }), el("button", { className: "link", textContent: "Take out", onclick: () => act({ id: t.id, parent: "" }, "Taken out", { id: t.id, parent: pa.id }) })]));
  const pr = el("div", { className: "cr" }, [el("span", { className: "cl", textContent: "Priority" })]);
  PRI.forEach((n, i) => pr.append(el("button", { className: "chip" + ((t.pri || 0) === i ? " on" : ""), textContent: n || "None", onclick: () => act({ id: t.id, pri: i }, "Priority set", { id: t.id, pri: t.pri || 0 }) })));
  tray.append(pr);
  const du = el("div", { className: "cr" }, [el("span", { className: "cl", textContent: "Due" }),
    el("input", { type: "datetime-local", value: t.due || "", onchange: (e) => act({ id: t.id, due: e.target.value }, "Due date set", { id: t.id, due: t.due || "" }) })]);
  if (t.due) du.append(el("a", { className: "link", textContent: "Add to Google Calendar", target: "_blank", rel: "noopener", href: calUrl(t) }));
  if (t.due) du.append(el("button", { className: "link", textContent: "Clear", onclick: () => act({ id: t.id, due: "" }, "Due date cleared", { id: t.id, due: t.due }) }));
  tray.append(du);
  if (!t.done) {
    const sn = el("div", { className: "cr" }, [el("span", { className: "cl", textContent: t.due ? "Snooze" : "Remind me" })]);
    const opts = [["1 hour", () => new Date(Date.now() + 36e5)], ["Tomorrow", () => { const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(9, 0, 0, 0); return d; }], ["Next week", () => { const d = new Date(); d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7)); d.setHours(9, 0, 0, 0); return d; }]];
    opts.forEach(([n, f]) => sn.append(el("button", { className: "chip", textContent: n, onclick: () => { const v = localStr(f()); act({ id: t.id, due: v }, (t.due ? "Snoozed to " : "Reminder set for ") + dueTxt(v), { id: t.id, due: t.due || "" }); } })));
    tray.append(sn);
  }
  if ((t.list || []).length) tray.append(el("div", { className: "cc" }, t.list.map((x, i) => el("label", { className: "ck" + (x.d ? " d" : "") }, [
    el("input", { type: "checkbox", checked: !!x.d, onchange: () => edit({ id: t.id, list: t.list.map((y, j) => (j === i ? { t: y.t, d: !y.d } : y)) }) }),
    el("span", { textContent: x.t }),
  ]))));
  const ai = el("input", { placeholder: "Add a checklist item", maxLength: 200 });
  const addItem = () => { const v = ai.value.trim(); if (v) edit({ id: t.id, list: (t.list || []).concat({ t: v, d: false }) }); };
  ai.onkeydown = (e) => { if (e.key === "Enter") addItem(); };
  const ck = el("div", { className: "cr" }, [el("span", { className: "cl", textContent: "Checklist" }), ai, el("button", { className: "link", textContent: "Add", onclick: addItem })]);
  if ((t.list || []).some((x) => x.d)) ck.append(el("button", { className: "link", textContent: "Clear ticked", onclick: () => edit({ id: t.id, list: t.list.filter((x) => !x.d) }) }));
  tray.append(ck);
  tray.append(el("div", { className: "cr" }, [el("button", { className: "del", textContent: "Delete this note", onclick: () => act({ id: t.id, remove: true }, "Deleted", { id: t.id, restore: true }) })]));
  const rail = el("div", { className: "rail" });
  if (!rel.length) rail.append(el("p", { className: "hint", textContent: "Nothing related yet. As more thoughts come in, links will show up here." }));
  rel.forEach((r, i) => {
    const m = card(r.t, i, true);
    m.onclick = () => choose(r.t.id, true);
    rail.append(el("div", { className: "rw" }, [m, el("div", { className: "why" }, r.why.map((w) => el("i", { textContent: w })))]));
  });
  tray.append(rail);
}

let resorting = false;
async function resort(ids) {
  if (resorting || !ids.length) return;
  resorting = true;
  let moved = 0, failed = 0;
  try {
    for (let i = 0; i < ids.length; i += 8) {
      toast("Re-sorting " + Math.min(i + 8, ids.length) + " of " + ids.length + "...", 60000);
      const r = await api("/api/resort", { ids: ids.slice(i, i + 8) });
      moved += r.moved; failed += r.failed;
    }
    toast((moved ? moved + (moved === 1 ? " note" : " notes") + " moved" : "Nothing needed to move") + (failed ? ". " + failed + " couldn't be checked, try again." : ""));
  } catch (e) { toast("Couldn't finish. Try again."); }
  resorting = false;
  sig = "";
  load();
}
function toast(msg, ms, label, fn) {
  let t = $("#toast");
  if (!t) { t = el("div", { id: "toast" }); document.body.append(t); }
  t.replaceChildren(msg);
  if (label) t.append(el("button", { className: "ut", textContent: label, onclick: () => { t.hidden = true; fn(); } }));
  t.style.bottom = (document.body.classList.contains("tray") ? 330 : 24) + "px";
  t.hidden = false;
  clearTimeout(toast.h);
  toast.h = setTimeout(() => { t.hidden = true; }, ms || 2600);
}
function panel(title, kids) {
  const lab = el("div", { className: "lab", textContent: title });
  lab.style.setProperty("--lr", ((h2(title) % 7) - 3) * 0.5 + "deg");
  return el("section", { className: "board set" }, [lab].concat(kids));
}
function settings(root) {
  root.className = "set";
  root.append(el("p", { className: "hint", textContent: "Loading..." }));
  api("/api/prefs").then((p) => {
    if (view !== "settings") return;
    root.replaceChildren();
    const ta = el("textarea", { className: "ta", rows: 4, maxLength: 1000, value: p.rules || "", placeholder: "For example: Anything about the kids goes in Family. Appointments are always To-Do." });
    root.append(panel("How I like things sorted", [
      el("p", { className: "hint", textContent: "Write it the way you'd tell a person. New thoughts will follow these." }),
      ta,
      el("div", { className: "row" }, [el("button", { className: "add sm", textContent: "Save", onclick: () => api("/api/prefs", { rules: ta.value }).then(() => toast("Saved. Re-sort below to apply it to older notes.")).catch(() => toast("Couldn't save. Try again.")) })]),
    ]));
    const un = data.thoughts.filter((t) => t.category === "Unsorted").map((t) => t.id);
    const free = data.thoughts.filter((t) => !t.pinned && !t.shared).map((t) => t.id);
    root.append(panel("Tidy up older notes", [
      el("p", { className: "hint", textContent: "Ask me to file notes again using your rules. Notes you moved yourself always stay where you put them." }),
      el("div", { className: "row" }, [
        el("button", { className: "add sm", textContent: "Re-sort Unsorted (" + un.length + ")", onclick: () => (un.length ? resort(un) : toast("Nothing in Unsorted")) }),
        el("button", { className: "add sm", textContent: "Re-sort all (" + free.length + ")", onclick: () => { if (free.length && confirm("File " + free.length + " notes again using your rules? Notes you moved yourself stay put.")) resort(free); } }),
      ]),
    ]));
    const sw = el("button", { className: "sw" + (p.showGroups ? " on" : ""), title: "Turn the Work / Home switch on or off", onclick: () => api("/api/prefs", { showGroups: !p.showGroups }).then(() => { sig = ""; return load(); }) }, [el("span", { className: "tr" }, [el("i")]), el("span", { textContent: p.showGroups ? "Switch on" : "Switch off" })]);
    sw.setAttribute("role", "switch");
    sw.setAttribute("aria-checked", !!p.showGroups);
    root.append(panel("Work / Home switch", [
      el("p", { className: "hint", textContent: "Optional. Adds a small All / Work / Home switch under the type box so you can see one side at a time. Pick Work or Home for each board below. A board you haven't set counts as Home." }),
      el("div", { className: "row" }, [sw]),
    ]));
    const rows = p.boards.map((n) => ({ old: n, name: n, group: (p.groups || {})[n] || "Home" })), list = el("div");
    const count = (n) => data.thoughts.filter((t) => t.category === n).length;
    const draw = () => {
      list.replaceChildren();
      rows.forEach((r, i) => list.append(el("div", { className: "bn" }, [
        el("input", { value: r.name, maxLength: 30, oninput: (e) => { r.name = e.target.value; } }),
        ...(p.showGroups ? [el("select", { onchange: (e) => { r.group = e.target.value; } }, ["Work", "Home"].map((o) => el("option", { textContent: o, selected: o === r.group })))] : []),
        el("button", { className: "link", textContent: "\u2715", title: "Remove board", onclick: () => {
          if (rows.length < 2) return toast("Keep at least one board");
          const c = r.old ? count(r.old) : 0;
          if (c && !confirm(c + " note(s) on this board will move to Unsorted. Remove it?")) return;
          rows.splice(i, 1);
          draw();
        } }),
      ])));
    };
    draw();
    const nb = el("input", { placeholder: "New board name", maxLength: 30 });
    root.append(panel("My boards", [
      el("p", { className: "hint", textContent: "Rename a board and its notes come with it. Removing one moves its notes to Unsorted." + (p.showGroups ? " Set each board to Work or Home." : "") }),
      list,
      el("div", { className: "bn" }, [nb, el("button", { className: "add sm", textContent: "Add board", onclick: () => { const v = nb.value.trim(); if (!v) return; rows.push({ old: "", name: v, group: grp === "Work" ? "Work" : "Home" }); nb.value = ""; draw(); } })]),
      el("div", { className: "row" }, [el("button", { className: "add sm", textContent: "Save boards", onclick: () => {
        const names = rows.map((r) => r.name.trim()).filter(Boolean), renames = {}, kept = {};
        rows.forEach((r) => { if (r.old && r.name.trim()) { kept[r.old] = 1; if (r.name.trim() !== r.old) renames[r.old] = r.name.trim(); } });
        p.boards.forEach((o) => { if (!kept[o]) renames[o] = "Unsorted"; });
        const groups = {};
        rows.forEach((r) => { if (r.name.trim()) groups[r.name.trim()] = r.group || "Home"; });
        api("/api/prefs", { boards: names, renames, groups }).then(() => { sig = ""; toast("Saved"); return load(); }).catch(() => toast("Couldn't save. Try again."));
      } })]),
    ]));
    const ls = p.lessons.slice().reverse();
    root.append(panel("What I've learned", ls.length ? [
      el("p", { className: "hint", textContent: "Each time you move a note to a different board, I remember it. Forget any that were mistakes." }),
      ...ls.map((l, i) => el("div", { className: "ls" }, [
        el("span", { textContent: '"' + cut(l.t, 60) + '" \u2192 ' + l.to }),
        el("button", { className: "link", textContent: "Forget", onclick: () => api("/api/prefs", { forget: p.lessons.length - 1 - i }).then(() => render()) }),
      ])),
      el("div", { className: "row" }, [el("button", { className: "link", textContent: "Forget everything I've learned", onclick: () => { if (confirm("Forget all learned corrections?")) api("/api/prefs", { forget: "all" }).then(() => render()); } })]),
    ] : [el("p", { className: "hint", textContent: "Nothing yet. When you move a note to a different board, I'll remember it for next time." })]));
    api("/api/trash").then((tr) => {
      root.append(panel("Recently deleted", tr.length ? [
        el("p", { className: "hint", textContent: "Deleted notes stay here for 30 days." }),
        ...tr.map((t) => el("div", { className: "ls" }, [
          el("span", { textContent: cut(t.text, 70) }),
          el("button", { className: "link", textContent: "Restore", onclick: () => api("/api/edit", { id: t.id, restore: true }).then(() => { sig = ""; toast("Restored"); return load(); }) }),
        ])),
      ] : [el("p", { className: "hint", textContent: "Nothing deleted lately. Deleted notes stay here for 30 days." })]));
    }).catch(() => {});
    tip();
  }).catch(() => { root.textContent = "Can't load. Check your link."; });
}

let tipOn = true, tipSeen = {}, tipId = null, flashT = 0;
try { tipOn = localStorage.tips !== "off"; tipSeen = JSON.parse(localStorage.tipSeen || "{}"); } catch (e) {}
const tipSave = () => { try { localStorage.tips = tipOn ? "on" : "off"; localStorage.tipSeen = JSON.stringify(tipSeen); } catch (e) {} };
const TIPS = {
  type: { n: 1, t: "#t", ready: () => true, txt: "Type a thought here, or tap the mic on your keyboard. Say several things at once and I'll split them into separate notes. Paste a web link and I'll save the page." },
  note: { n: 2, t: "#view .note", ready: () => view === "notes" && !!$("#view .note"), txt: "Tap a note to see the notes that go with it. The tiny row at the bottom moves it to another board (I learn from that), checks it off as done, or deletes it. You can always Undo. Tapping a note also lets you pick its color, priority, due date and checklist. Press and hold a note, then drag it onto another to tuck it inside." },
  groups: { n: 6, t: "#grp", ready: () => view === "notes" && data.showGroups && !!$("#grp button"), txt: "Switch between Work and Home here, so you only see what you want right now." },
  explore: { n: 3, t: "#ex", ready: () => view === "notes" && data.thoughts.length >= 3, txt: "Settings has your sorting preferences, plus theme and background colors. Peek whenever you feel like it. It's never in the way." },
  related: { n: 4, t: "#tray", ready: () => !!sel, txt: "These are notes that go with the one you tapped. Tap one to jump to it. You can also pick a color for the note you tapped." },
  prefs: { n: 5, t: "#view textarea", ready: () => view === "settings" && !!$("#view textarea"), txt: "Tell me how you like things sorted, then tap Re-sort to tidy older notes. Every time you move a note, I learn from it too." },
  off: { n: 0, t: "#tp", ready: () => true, txt: "Tips are off. Flip this switch to bring them back." },
};
function curTip() {
  if (Date.now() < flashT) return "off";
  if (!tipOn) return null;
  if (view === "settings") return tipSeen.prefs ? null : "prefs";
  if (sel && !tipSeen.related) return "related";
  if (view === "notes" && data.showGroups && !tipSeen.groups && TIPS.groups.ready()) return "groups"; // only once the switch is on
  for (const id of ["type", "note", "explore"]) if (!tipSeen[id]) return TIPS[id].ready() ? id : null;
  return null;
}
function place() {
  const co = $("#co");
  if (co.hidden || !tipId) return;
  const target = $(TIPS[tipId].t);
  if (!target) return;
  const r = target.getBoundingClientRect(), w = co.offsetWidth, h = co.offsetHeight;
  const up = tipId === "related" ? false : r.bottom + h + 20 < innerHeight;
  const cx = r.left + r.width / 2, left = Math.max(12, Math.min(innerWidth - w - 12, cx - w / 2));
  co.style.top = (up ? r.bottom + 12 : Math.max(8, r.top - h - 12)) + "px";
  co.style.left = left + "px";
  co.style.setProperty("--ax", Math.max(14, Math.min(w - 30, cx - left - 8)) + "px");
  co.className = up ? "up" : "dn";
}
function tip() {
  const id = curTip(), co = $("#co");
  document.querySelectorAll(".tipt").forEach((e) => e.classList.remove("tipt"));
  const target = id && $(TIPS[id].t);
  if (!target) { co.hidden = true; tipId = null; return; }
  target.classList.add("tipt");
  if (tipId !== id) {
    tipId = id;
    const T = TIPS[id], kids = [];
    if (T.n) kids.push(el("span", { className: "st", textContent: T.n + " of 6" }));
    kids.push(T.txt);
    if (T.n) kids.push(el("div", { className: "bt" }, [
      el("button", { className: "go", textContent: id === "related" || id === "prefs" || id === "groups" ? "Got it" : "Next", onclick: () => { tipSeen[id] = 1; tipSave(); tip(); } }),
      el("button", { className: "sk", textContent: "Skip tips", onclick: () => setTips(false, true) }),
    ]));
    co.replaceChildren(...kids);
    if (id === "note") target.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  co.hidden = false;
  place();
}
function setTips(on, flash) {
  tipOn = on; tipId = null;
  if (on) tipSeen = {};
  tipSave();
  $("#tp").classList.toggle("on", on);
  $("#tp").setAttribute("aria-checked", on);
  $("#tpl").textContent = on ? "Tips on" : "Tips off";
  if (flash) { flashT = Date.now() + 4500; setTimeout(tip, 4600); }
  tip();
}
$("#tp").onclick = () => setTips(!tipOn);
$("#tp").classList.toggle("on", tipOn);
$("#tp").setAttribute("aria-checked", tipOn);
$("#tpl").textContent = tipOn ? "Tips on" : "Tips off";
addEventListener("resize", place);
addEventListener("scroll", place, { passive: true });

function drawBar() {
  const g = $("#bar");
  g.replaceChildren();
  if (view === "search") { g.append(el("button", { className: "chip on", textContent: "Search", title: "Close search", onclick: closeSearch })); return; }
  if (view !== "notes" && view !== "all") return;
  g.append(
    el("button", { className: "chip" + (view === "all" ? " on" : ""), textContent: "Everything", onclick: () => { view = view === "all" ? "notes" : "all"; sel = ""; render(); } }),
    el("button", { className: "chip", textContent: "+ Board", onclick: addBoard }),
    el("button", { className: "chip", textContent: "Search", onclick: openSearch }),
    el("select", { className: "chip", title: "Sort notes", ariaLabel: "Sort notes", onchange: (e) => { sortBy = e.target.value; LS("sort", sortBy); pushLook(); render(); } },
      [["pri", "Sort: Priority"], ["due", "Sort: Due date"], ["new", "Sort: Newest"], ["man", "Sort: Manual"]].map(([v, l]) => el("option", { value: v, textContent: l, selected: v === sortBy }))),
  );
}
const taken = (v) => v === "Unsorted" || cats(true).indexOf(v) >= 0;
function addBoard() {
  const v = (prompt("New board name?") || "").trim().slice(0, 30);
  if (!v) return;
  if (taken(v)) return toast("There's already a board called " + v);
  if (data.fixed.length >= 30) return toast("30 boards is the limit");
  api("/api/prefs", { boards: data.fixed.concat(v), groups: data.showGroups && grp !== "all" ? { [v]: grp } : undefined })
    .then(() => { sig = ""; toast("Board added"); return load(); }).catch(oops);
}
function renameBoard(c) {
  if (data.shares[c]) return openShare(c);
  const v = (prompt("Rename this board:", c) || "").trim().slice(0, 30);
  if (!v || v === c) return;
  if (taken(v)) return toast("There's already a board called " + v);
  api("/api/prefs", { boards: data.fixed.map((b) => (b === c ? v : b)), renames: { [c]: v } })
    .then(() => { sig = ""; toast("Renamed"); return load(); }).catch(oops);
}
// Put board c inside board "to" (empty takes it out). Same prefs.parents map as always; the server refuses cycles.
function moveBoard(c, to) {
  const cur = data.parents, next = { ...cur };
  if (to) next[c] = to; else delete next[c];
  const redo = (m) => api("/api/prefs", { parents: m }).then(() => { sig = ""; return load(); });
  redo(next).then(() => toast(data.parents[c] === (to || undefined) ? (to ? c + " is now inside " + to : c + " moved out") : "Can't put it there.", 8000, "Undo", () => redo(cur))).catch(oops);
}

// Drag to nest or take out. Touch: press and hold (0.3s) a sticky, chip, list row or board title, then drag. Mouse: just drag (6px).
// Pointer events, not HTML5 drag-and-drop, because that does not fire on iPhone touch. A quick swipe cancels the hold so scrolling and taps still work.
// The thing you drag is a real clone of the item that follows the pointer (rAF + transform). Dropping a sub-item anywhere that is not a note, clearly outside its parent, takes it out.
let dg = null, dragEnd = 0;
const RM = matchMedia("(prefers-reduced-motion: reduce)"), ms = (n) => (RM.matches ? 0 : n);
const under = (id, anc) => { for (let x = id, i = 0; x && i < 40; i++) { if (x === anc) return true; const n = data.thoughts.find((y) => y.id === x); x = n && n.parent; } return false; };
const boardUnder = (c, anc) => { for (let x = c, i = 0; x && i < 40; x = data.parents[x], i++) if (x === anc) return true; return false; };
const boardEl = (c) => [...document.querySelectorAll("#view [data-board]")].find((e) => e.dataset.board === c);
const far = (d, r, m) => d.x < r.left - m || d.x > r.right + m || d.y < r.top - m || d.y > r.bottom + m;
function dragStart(e, kind, id) {
  if (e._dg || !e.isPrimary || (dg && dg.end) || (e.pointerType === "mouse" && e.button) || e.target.closest("select,button,input,a,label")) return;
  e._dg = true; // the same event bubbles through nested stickies; only the innermost one starts the drag
  dragStop();
  const d = (dg = { kind, id, src: e.currentTarget, pid: e.pointerId, mouse: e.pointerType === "mouse", on: false, end: false, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, over: null, dirty: false });
  if (!d.mouse) d.timer = setTimeout(() => { if (dg === d) dragBegin(); }, 300);
}
function dragNested() {
  if (dg.kind === "board") return !!data.parents[dg.id];
  const t = data.thoughts.find((x) => x.id === dg.id);
  return !!(t && parentOf(t));
}
function dragBegin() {
  const d = dg, src = d.src;
  if (!src.isConnected) return dragStop();
  d.on = true;
  d.nested = dragNested();
  const r = src.getBoundingClientRect();
  d.ox = d.x0 - r.left; d.oy = d.y0 - r.top; d.w = r.width; d.h = r.height; // keep the grab point under the pointer
  const c = src.cloneNode(true);
  [c, ...c.querySelectorAll("[data-id],[data-board]")].forEach((e) => { e.removeAttribute("data-id"); e.removeAttribute("data-board"); e.removeAttribute("id"); });
  c.classList.remove("fade", "slap", "sel", "rel", "dim", "dragsrc", "drop");
  if (src.classList.contains("sn") && src.closest(".note")) { // a chip is see-through on its sticky; make the copy opaque in the same look
    const cs = getComputedStyle(src.closest(".note"));
    c.style.backgroundColor = cs.backgroundColor; c.style.backgroundImage = "linear-gradient(#ffffff73,#ffffff73)"; c.style.color = cs.color;
  }
  c.style.transformOrigin = d.ox + "px " + d.oy + "px";
  const g = el("div", { id: "ghost" }, [c]);
  g.style.width = r.width + "px"; g.style.height = r.height + "px";
  g.style.transform = "translate3d(" + r.left + "px," + r.top + "px,0)";
  document.body.append(g);
  d.ghost = g;
  g.offsetWidth; // so the lift below animates
  requestAnimationFrame(() => g.classList.add("up"));
  d.pl = d.kind === "board" ? src.closest(".board") : src; // faded placeholder: the original stays in place, so nothing shifts
  d.pl.classList.add("dragsrc");
  document.body.classList.add("dragging");
  if (d.nested) document.body.append(el("div", { id: "outz", textContent: "Drop here to take it out" }));
  if (d.mouse) { try { src.setPointerCapture(d.pid); } catch (x) { /* fine */ } }
  else { try { if (navigator.vibrate) navigator.vibrate(10); } catch (x) { /* iOS has no vibrate */ } }
  d.dirty = true;
  d.raf = requestAnimationFrame(dragTick);
}
function dragTick() {
  const d = dg;
  if (!d || d.end) return;
  const top = $("#outz") ? 56 : 0, zone = 90;
  const sc = d.y > innerHeight - zone ? 1 + Math.round(19 * Math.min(1, (d.y - innerHeight + zone) / zone))
    : d.y >= top && d.y < top + zone ? -(1 + Math.round(19 * Math.min(1, (top + zone - d.y) / zone))) : 0; // faster the closer to the edge
  if (sc) scrollBy(0, sc);
  if (d.dirty || sc) {
    d.dirty = false;
    d.ghost.style.transform = "translate3d(" + (d.x - d.ox).toFixed(1) + "px," + (d.y - d.oy).toFixed(1) + "px,0)";
    dragPick(d);
  }
  d.raf = requestAnimationFrame(dragTick);
}
// Has the pointer clearly left both the dragged item's own spot and its parent? Only then does "empty space" mean take it out.
function dragLeft(d) {
  if (!far(d, (d.kind === "board" ? d.src.closest(".board") : d.src).getBoundingClientRect(), 16)) return false;
  let els;
  if (d.kind === "board") els = [boardEl(data.parents[d.id])];
  else { const pa = parentOf(data.thoughts.find((x) => x.id === d.id) || {}); els = pa ? [...document.querySelectorAll("#view [data-id]")].filter((e) => under(e.dataset.id, pa.id)) : []; }
  return els.every((e) => !e || far(d, e.getBoundingClientRect(), 6));
}
function dragCandidate(d, stack, z, root) {
  if (z && stack.indexOf(z) >= 0) return z;
  if (d.kind === "board") {
    const cur = data.parents[d.id], b = stack.find((e) => e.dataset.board && !boardUnder(e.dataset.board, d.id));
    if (b) return cur && b.dataset.board === cur ? null : b; // back inside its own parent: nothing to do
    return cur && dragLeft(d) ? root : null;
  }
  const t = data.thoughts.find((x) => x.id === d.id) || {}, pa = parentOf(t);
  const n = stack.find((e) => e.dataset.id && !under(e.dataset.id, d.id));
  if (n) return pa && n.dataset.id === pa.id ? null : n;
  if (pa && !dragLeft(d)) return null;
  const bd = stack.find((e) => e.dataset.board);
  if (bd) return !pa && bd.dataset.board === t.category ? null : bd; // its own board's background is only a target for taking a sub-note out
  return pa ? stack.find((e) => e.dataset.out) || root : null;
}
// Manual sort only: over the top or bottom third of a note that shares a spot with the dragged one means "put it before/after".
// The middle still tucks it inside. ("b" = before, "a" = after, "" = neither.)
function dragEdge(d, c) {
  if (sortBy !== "man" || view !== "notes" || d.kind !== "note" || !c || !c.dataset.id) return "";
  const a = data.thoughts.find((x) => x.id === d.id);
  if (!a || c.dataset.id === a.id || !sibs(a).some((x) => x.id === c.dataset.id)) return "";
  const r = c.getBoundingClientRect(), f = (d.y - r.top) / r.height;
  return f < 0.33 ? "b" : f > 0.67 ? "a" : "";
}
// Put note id before/after tid: renumber that spot's notes 0..n and save only the ones that changed.
function reorder(id, tid, edge) {
  const a = data.thoughts.find((x) => x.id === id), l = sibs(a).filter((x) => x.id !== id);
  l.splice(l.findIndex((x) => x.id === tid) + (edge === "a" ? 1 : 0), 0, a);
  const ords = {}, undo = {};
  l.forEach((x, i) => { if (x.ord !== i) { ords[x.id] = i; undo[x.id] = x.ord == null ? null : x.ord; } });
  const back = () => api("/api/order", { ords: undo }).then(() => { sig = ""; return load(); });
  return api("/api/order", { ords }).then(() => { sig = ""; return load(); }).then(() => toast("Moved", 8000, "Undo", back)).catch(oops);
}
function dragPick(d) {
  const z = $("#outz"), root = $("#view");
  const stack = document.elementsFromPoint(d.x, d.y).filter((e) => e === z || (root.contains(e) && e.dataset));
  let c = dragCandidate(d, stack, z, root);
  const o = d.over;
  if (o && c !== o && o.isConnected && c !== z && o !== root && !o.dataset.out && !far(d, o.getBoundingClientRect(), 8) && !(c && o.contains(c))) c = o; // a little stickiness so it does not flicker between neighbours
  if (c !== o) {
    if (o) o.classList.remove("drop", "dropb", "dropa");
    d.over = c;
  }
  d.edge = dragEdge(d, c);
  if (c && c !== root && !c.dataset.out) { c.classList.toggle("drop", !d.edge); c.classList.toggle("dropb", d.edge === "b"); c.classList.toggle("dropa", d.edge === "a"); }
  d.ghost.classList.toggle("takeout", !!(d.nested && c && (d.kind === "board" ? c === root || c === z : !c.dataset.id)));
}
// What dropping here would do, as a function (or null = nothing to do, so the item flies back).
function dragPlan(d) {
  const o = d.over, root = $("#view");
  if (!o) return null;
  if (d.edge) return () => reorder(d.id, o.dataset.id, d.edge);
  const outish = o.id === "outz" || o === root || o.dataset.out;
  if (d.kind === "board") {
    const to = outish ? "" : o.dataset.board;
    return to === (data.parents[d.id] || "") ? null : () => moveBoard(d.id, to);
  }
  const t = data.thoughts.find((x) => x.id === d.id);
  if (!t) return null;
  const undo = { id: t.id, parent: t.parent || "", category: t.category, pinned: !!t.pinned, unlearn: true };
  if (o.dataset.id) return () => act({ id: t.id, parent: o.dataset.id }, "Tucked inside another note", undo);
  const to = outish ? "" : o.dataset.board; // a board's background (or empty space, or the strip): leave the parent; join that board if it is a different one
  const b = { id: t.id, parent: "" };
  if (to && to !== t.category) b.category = to;
  if (!t.parent && !b.category) return null;
  return () => act(b, b.category ? "Moved to " + to : "Taken out", undo);
}
// Clean everything up at once: ghost, strip, placeholder, highlight.
function dragStop() {
  const d = dg;
  if (!d) return;
  clearTimeout(d.timer); cancelAnimationFrame(d.raf);
  document.querySelectorAll(".drop,.dropb,.dropa,.dragsrc").forEach((e) => e.classList.remove("drop", "dropb", "dropa", "dragsrc"));
  document.querySelectorAll("#ghost,#outz").forEach((e) => e.remove());
  document.body.classList.remove("dragging");
  try { if (d.on && d.mouse) d.src.releasePointerCapture(d.pid); } catch (x) { /* already released */ }
  dg = null;
}
// Finish with an animation: fly into the target on a valid drop, fly back to the origin otherwise. The board is not redrawn until it lands.
function dragFinish(fn) {
  const d = dg;
  d.end = true;
  cancelAnimationFrame(d.raf);
  const g = d.ghost, dur = ms(fn ? 150 : 180);
  let t;
  if (fn) { const r = d.over.getBoundingClientRect(); t = "translate3d(" + (r.left + r.width / 2 - d.w / 2) + "px," + (r.top + r.height / 2 - d.h / 2) + "px,0) scale(.2)"; }
  else { const r = d.src.getBoundingClientRect(); t = "translate3d(" + r.left + "px," + r.top + "px,0)"; }
  g.style.transition = "transform " + dur + "ms ease-" + (fn ? "in" : "out") + ",opacity " + dur + "ms";
  g.classList.remove("up", "takeout");
  g.offsetWidth;
  g.style.transform = t;
  if (fn) g.style.opacity = 0;
  setTimeout(() => { if (dg === d) { dragStop(); if (fn) fn(); } }, dur + 20);
}
document.addEventListener("pointermove", (e) => {
  const d = dg;
  if (!d || d.end || e.pointerId !== d.pid) return;
  d.x = e.clientX; d.y = e.clientY; d.dirty = true;
  if (!d.on) { const m = Math.hypot(d.x - d.x0, d.y - d.y0); if (d.mouse ? m > 6 : m > 8) { if (d.mouse) dragBegin(); else dragStop(); } }
});
document.addEventListener("pointerup", (e) => {
  const d = dg;
  if (!d || d.end || e.pointerId !== d.pid) return;
  if (!d.on) return dragStop();
  dragEnd = Date.now();
  dragFinish(dragPlan(d));
});
document.addEventListener("pointercancel", () => { if (dg) dragStop(); });
document.addEventListener("lostpointercapture", () => { if (dg && dg.mouse && dg.on && !dg.end) dragStop(); });
addEventListener("blur", () => { if (dg) dragStop(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && dg && dg.on && !dg.end) dragFinish(null); });
document.addEventListener("touchmove", (e) => { if (dg && dg.on) e.preventDefault(); }, { passive: false }); // no scrolling while a drag is live
document.addEventListener("contextmenu", (e) => { if (dg) e.preventDefault(); });
document.addEventListener("dragstart", (e) => { if (e.target.closest && e.target.closest("#view")) e.preventDefault(); }); // no native image or link drag
document.addEventListener("click", (e) => { if (Date.now() - dragEnd < 400) { e.stopPropagation(); e.preventDefault(); } }, true); // the tap that ends a drag must not open the tray

function render() {
  const root = $("#view");
  root.replaceChildren();
  $("#menu").hidden = true;
  drawGrp();
  drawBar();
  root.className = "";
  ({ notes, all: everything, settings, search: searchView, tidy, account, share: shareView })[view](root);
  $("#ex").innerHTML = view === "notes" ? "Settings &#9662;" : "&larr; Back";
  seen = {};
  data.thoughts.forEach((t) => { seen[t.id] = 1; });
  first = false;
  paint();
  addMore();
}
// Long notes show about five lines; "Show more" opens the rest in place. Only added where the text really is cut off.
function addMore() {
  document.querySelectorAll("#view .tx.cl").forEach((tx) => {
    if ((tx.nextSibling && tx.nextSibling.className === "mr") || tx.scrollHeight <= tx.clientHeight + 2) return;
    const b = el("button", { className: "mr", textContent: "Show more", onclick: (e) => {
      e.stopPropagation();
      b.textContent = tx.classList.toggle("open") ? "Show less" : "Show more";
    } });
    tx.after(b);
  });
}

function load() {
  return api("/api/list").then((d) => {
    if (dg && dg.on) return; // never redraw under a drag
    if (pullLook(d.look)) sig = ""; // another device changed the look or sort: redraw
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && tz !== d.tz) api("/api/prefs", { tz }).catch(() => {}); // reminders and "tomorrow" follow the zone this person is in
    const s = JSON.stringify([d.shares, d.people, d.me, d.groups, d.parents, d.showGroups, d.fixed, d.thoughts.map((t) => [t.id, t.category, t.text, t.tags, t.done, t.pinned, t.color, t.pri, t.due, t.list, t.parent, t.ord, t.kept])]);
    if (s === sig && data.fixed.length) return;
    sig = s;
    data = { thoughts: d.thoughts.filter((t) => !t.done), done: d.thoughts.filter((t) => t.done), fixed: d.fixed, groups: d.groups || {}, parents: d.parents || {}, showGroups: !!d.showGroups, shares: d.shares, people: d.people, me: d.me };
    if ((view === "account" || view === "share") && $("#view").children.length) return; // don't redraw under someone's typing
    if (view === "search" && $("#sq")) return paintResults(); // keep the typing box (and keyboard) as is
    render();
  }).catch((e) => { if (e.status === 401) door(); else if (!data.fixed.length) $("#view").textContent = "Can't load. Check your connection and try again."; });
}

$("#ex").onclick = () => {
  if (!tipSeen.explore) { tipSeen.explore = 1; tipSave(); tip(); }
  if (view !== "notes") { view = "notes"; render(); } else $("#menu").hidden = !$("#menu").hidden;
};
document.querySelectorAll("#menu button[data-v]").forEach((b) => { b.onclick = () => { view = b.dataset.v; sel = ""; render(); }; });
// Theme and background choices in the Settings menu. Swatches show a stronger shade than the page gets, so they are easy to tell apart.
const BGS = [["", "Default"], ["350", "Rose"], ["25", "Peach"], ["50", "Butter"], ["140", "Mint"], ["205", "Sky"], ["265", "Lavender"]];
BGS.forEach(([h, n]) => {
  const b = el("button", { title: n, onclick: () => { LS("bg", h); look(); drawLook(); pushLook(); } });
  b.dataset.h = h;
  b.setAttribute("aria-label", n + " background");
  b.style.background = h ? "hsl(" + h + " 65% 88%)" : "#f4ecdf";
  $("#bgs").append(b);
});
document.querySelectorAll("#th button").forEach((b) => { b.onclick = () => { LS("theme", b.dataset.t); look(); drawLook(); pushLook(); }; });
// Look and sort follow a person across devices: saved with their prefs on the server, and cached in localStorage so the page
// paints right before the server answers. Until something changes on any device, each device keeps its own.
let lookSent = 0;
function pushLook() { lookSent = Date.now(); api("/api/prefs", { look: { theme: LS("theme") || "auto", bg: LS("bg"), sort: sortBy } }).catch(() => {}); }
function pullLook(l) {
  if (!l || Date.now() - lookSent < 5000) return false; // a list fetched just before a change must not undo it
  if (l.theme === (LS("theme") || "auto") && l.bg === LS("bg") && l.sort === sortBy) return false;
  LS("theme", l.theme); LS("bg", l.bg); LS("sort", l.sort); sortBy = l.sort;
  look(); drawLook();
  return true;
}
function drawLook() {
  const th = LS("theme") || "auto", bg = LS("bg");
  document.querySelectorAll("#th button").forEach((b) => { b.classList.toggle("on", b.dataset.t === th); b.setAttribute("aria-pressed", b.dataset.t === th); });
  document.querySelectorAll("#bgs button").forEach((b) => { b.classList.toggle("on", b.dataset.h === bg); b.setAttribute("aria-pressed", b.dataset.h === bg); });
}
drawLook();
document.addEventListener("click", (e) => { if (!e.target.closest("#menu, #ex")) $("#menu").hidden = true; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { sel = ""; $("#menu").hidden = true; paint(); } });
$("#f").onsubmit = (e) => {
  e.preventDefault();
  const v = $("#t").value.trim();
  if (!v) return;
  if (!tipSeen.type) { tipSeen.type = 1; tipSave(); tip(); }
  $("#t").value = "";
  $("#go").textContent = "Sorting...";
  api("/add", { text: v }).then(load).catch(() => { $("#t").value = v; }).then(() => { $("#go").textContent = "Add"; });
};
document.addEventListener("visibilitychange", () => { if (!document.hidden && key) load(); });
setInterval(() => { if (!document.hidden && key) load(); }, 20000);

// ---- Signing in: no link yet, an invite link, or first-time setup.
const joinTok = new URLSearchParams(location.search).get("join");
const linkFor = (k) => location.origin + "/?k=" + encodeURIComponent(k);
// The key is also kept where the service worker can read it, so a reminder can fetch its own text.
const remember = () => { try { caches.open("bd").then((c) => c.put("/key", new Response(key))).catch(() => {}); } catch (e) {} };
function enter(k) { key = k; try { localStorage.k = k; } catch (e) {} location.replace(linkFor(k)); }
function door() {
  document.querySelectorAll("header .hr, #f, #co, #bar, #grp").forEach((e) => { e.style.display = "none"; });
  const root = $("#view");
  root.className = "door";
  const post = (p, b) => fetch(p, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) }).then((r) => r.json()).then((j) => { if (!j.key) throw new Error(j.error); enter(j.key); }).catch((e) => toast(e.message || "Couldn't do that. Try again.", 5000));
  const box = (o) => el("input", { className: "ta", autocomplete: "off", ...o });
  const name = box({ placeholder: "Your name", maxLength: 40 });
  if (joinTok) {
    root.replaceChildren(panel("You're invited", [
      el("p", { className: "hint", textContent: "You'll get your own private Brain Dump. Teammates only see boards you choose to share." }),
      name, el("div", { className: "row" }, [el("button", { className: "add sm", textContent: "Get started", onclick: () => post("/api/join", { token: joinTok, name: name.value }) })]),
    ]));
    return;
  }
  fetch("/api/setup").then((r) => r.json()).then(({ claimed }) => {
    const pw = box({ type: "password", placeholder: "Setup password" });
    const first = panel(claimed ? "Lost the owner's link?" : "Set up Brain Dump", [
      el("p", { className: "hint", textContent: claimed ? "For the person who set this up: the setup password gets you a new link, and turns off the old one. Everyone else, ask that person for a new link." : "Enter your name and the setup password you picked in Cloudflare. You'll invite everyone else in a minute." }),
      ...(claimed ? [] : [name]), pw, el("div", { className: "row" }, [el("button", { className: "add sm", textContent: claimed ? "Get a new link" : "Set it up", onclick: () => post("/api/setup", { password: pw.value, name: name.value }) })]),
    ]);
    const link = box({ placeholder: "Paste your personal link" });
    const go = () => { const m = link.value.match(/[?&]k=([^&#\s]+)/); if (m) enter(decodeURIComponent(m[1])); else toast("That doesn't look like a personal link. It has ?k= in it.", 5000); };
    root.replaceChildren(...(claimed ? [panel("Open your Brain Dump", [el("p", { className: "hint", textContent: "Use your personal link. You can copy it from any device you're already signed in on." }), link, el("div", { className: "row" }, [el("button", { className: "add sm", textContent: "Open", onclick: go })])])] : []), first);
  }).catch(() => { root.textContent = "Can't load. Check your connection and try again."; });
}

// ---- Account: name, personal link, reminders, and (for the owner) inviting people.
const copy = (text, msg) => { const no = () => prompt("Copy this:", text); try { navigator.clipboard.writeText(text).then(() => toast(msg, 4000), no); } catch (e) { no(); } };
const btn = (textContent, onclick, className) => el("button", { className: className || "add sm", textContent, onclick });
const redo = () => { sig = ""; return load().then(render); };
function account(root) {
  root.className = "set";
  const nm = el("input", { className: "ta", value: data.me.name || "", maxLength: 40 });
  root.append(panel("Me", [
    el("p", { className: "hint", textContent: "Your name, as teammates see it on shared boards." }), nm,
    el("div", { className: "row" }, [btn("Save name", () => api("/api/me", { name: nm.value }).then(redo).then(() => toast("Saved")).catch(oops))]),
  ]));
  root.append(panel("My personal link", [
    el("p", { className: "hint", textContent: "This link is your password. Open it on your phone or paste it into the Chrome extension to sign in there. Don't send it to anyone: they'd see all your notes." }),
    el("div", { className: "row" }, [btn("Copy my link", () => copy(linkFor(key), "Copied. Keep it to yourself.")),
      btn("Get a new link", () => { if (confirm("Turn off your current link and get a new one? You'll need to sign in again on your other devices.")) api("/api/me", { newLink: true }).then((r) => enter(r.key)).catch(oops); }, "link")]),
  ]));
  root.append(remindPanel());
  if (data.me.owner) root.append(updatePanel());
  const ppl = data.people.map((p) => el("div", { className: "pp" }, [el("span", { textContent: p.name + (p.id === data.me.id ? " (you)" : "") + (p.owner ? ", set this up" : "") }),
    ...(data.me.owner && !p.owner ? [
      btn("New link", () => { if (confirm("Make a new link for " + p.name + "? Their old one stops working.")) api("/api/people", { reset: p.id }).then((r) => copy(linkFor(r.key), "Copied. Send it only to " + p.name + ".")).catch(oops); }, "link"),
      btn("Remove", () => { if (confirm("Remove " + p.name + "? Their private notes are erased for good. Notes they added to shared boards stay.")) api("/api/people", { remove: p.id }).then(redo).catch(oops); }, "link"),
    ] : [])]));
  root.append(panel("People", [
    el("p", { className: "hint", textContent: "Everyone here has their own private Brain Dump. Nobody sees your notes in the app unless you share a board. Whoever runs the Cloudflare account could still get at the stored data there." }),
    ...ppl,
    ...(data.me.owner ? [el("div", { className: "row" }, [btn("Copy an invite link", () => api("/api/people", { invite: true }).then((r) => copy(location.origin + "/?join=" + r.token, "Invite copied. It works once, for 7 days.")).catch(oops))])] : []),
  ]));
}
function updatePanel() {
  const st = el("p", { className: "hint", textContent: "Checking..." }), more = el("div"), p = panel("Updates", [st, more]);
  api("/api/update").then((u) => {
    const out = u.latest > u.version;
    st.textContent = out ? "A new version is ready. Everyone's notes stay as they are." : "You have the newest version.";
    if (u.hook) { if (out) more.replaceChildren(el("div", { className: "row" }, [btn("Update now", () => api("/api/update", { go: true }).then(() => toast("Updating. Give it two minutes, then reload.", 6000)).catch(oops))])); return; }
    const h = el("input", { className: "ta", type: "password", autocomplete: "off", placeholder: "Paste the deploy hook address" });
    more.replaceChildren(
      el("p", { className: "hint", textContent: "To update with one tap from here, do this once: in Cloudflare open this Worker, then Settings, Builds, Deploy Hooks. Add one for the main branch, click its address once to copy it, and paste it below." }),
      h, el("div", { className: "row" }, [btn("Save", () => api("/api/update", { hook: h.value }).then(() => { toast("Saved"); p.replaceWith(updatePanel()); }).catch(oops)),
        el("a", { className: "link", textContent: "Open Cloudflare", href: "https://dash.cloudflare.com/?to=/:account/workers-and-pages", target: "_blank", rel: "noopener noreferrer" })]));
  }).catch(() => { st.textContent = "Couldn't check for updates."; });
  return p;
}
// The owner hears about a new version once a day at most, on whichever device is open.
function checkUpdate() {
  if (!data.me.owner || LS("upd") === dayKey()) return;
  LS("upd", dayKey());
  api("/api/update").then((u) => { if (u.latest > u.version) toast("A Brain Dump update is ready", 10000, "See it", () => { view = "account"; render(); }); }).catch(() => {});
}
function remindPanel() {
  const st = el("p", { className: "hint", textContent: "Get a notification on this device when a note comes due." }), row = el("div", { className: "row" });
  const p = panel("Reminders on this device", [st, row]);
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
    st.textContent = "On an iPhone, reminders work from your home screen: tap Share, then Add to Home Screen, open Brain Dump from there and come back to this page.";
    return p;
  }
  const bytes = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  const draw = () => navigator.serviceWorker.getRegistration().then((r) => (r ? r.pushManager.getSubscription() : null)).then((s) => {
    row.replaceChildren(s ? btn("Turn off", () => api("/api/push", { endpoint: s.endpoint, off: true }).then(() => s.unsubscribe()).then(draw).catch(oops)) : btn("Turn on", on));
    if (s) st.textContent = "Reminders are on for this device.";
    else st.textContent = "Get a notification on this device when a note comes due.";
  }).catch(() => {});
  const on = async () => {
    try {
      if ((await Notification.requestPermission()) !== "granted") return toast("Notifications are blocked. Allow them for this site in your settings, then try again.", 6000);
      remember();
      await navigator.serviceWorker.register("/sw.js");
      const r = await navigator.serviceWorker.ready, k = await api("/api/push");
      const s = await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(k.key) });
      await api("/api/push", { endpoint: s.endpoint });
      toast("Reminders are on");
    } catch (e) { toast(e.status ? e.message : "Couldn't turn on reminders here.", 5000); }
    draw();
  };
  draw();
  return p;
}

// ---- Sharing a board.
let shareOf = "";
function openShare(c) { shareOf = c; view = "share"; sel = ""; render(); }
function shareView(root) {
  root.className = "set";
  const c = shareOf, s = data.shares[c], others = data.people.filter((p) => p.id !== data.me.id), home = (msg) => { view = "notes"; return redo().then(() => toast(msg, 4000)); };
  if (s && !s.mine) {
    root.append(panel(c, [
      el("p", { className: "hint", textContent: "Everyone on this board can see, add, edit and check off its notes: " + s.people.map((p) => p.name).join(", ") + "." }), autoRow(s),
      el("div", { className: "row" }, [btn("Leave this board", () => { if (confirm("Leave " + s.name + "? Notes you added stay on the board and you won't see it any more.")) api("/api/share", { id: s.id, leave: true }).then(() => home("You left " + s.name)).catch(oops); }, "link")]),
    ]));
    return;
  }
  const on = new Set(s ? s.people.map((p) => p.id) : []);
  const n = data.thoughts.concat(data.done).filter((t) => t.category === c).length;
  const list = others.map((p) => el("label", { className: "pp" }, [el("span", { textContent: p.name }), el("input", { type: "checkbox", checked: on.has(p.id), onchange: (e) => { if (e.target.checked) on.add(p.id); else on.delete(p.id); } })]));
  const nm = s && el("input", { className: "ta", value: s.name, maxLength: 30 });
  root.append(panel(s ? c : "Share " + c, [
    el("p", { className: "hint", textContent: s ? "People you tick can see, add, edit and check off everything on this board." : "People you tick will see everything on this board" + (n ? ", including the " + n + (n === 1 ? " note" : " notes") + " already on it" : "") + ". They can add, edit and check things off. Your other boards stay private." }),
    ...list,
    el("div", { className: "row" }, [btn(s ? "Save people" : "Share it", () => {
      const members = [...on].filter((id) => id !== data.me.id);
      if (!members.length && !s) return toast("Tick at least one person");
      api("/api/share", s ? { id: s.id, members } : { create: c, members }).then(() => home(s ? "Saved" : c + " is shared")).catch(oops);
    })]),
  ]));
  if (!s) return;
  root.append(panel("Board settings", [
    autoRow(s), nm,
    el("div", { className: "row" }, [btn("Rename", () => api("/api/share", { id: s.id, name: nm.value }).then(() => home("Renamed")).catch(oops)),
      btn("Stop sharing", () => { if (confirm("Stop sharing " + s.name + "? Each person keeps the notes they added, on a private board of their own.")) api("/api/share", { id: s.id, stop: true }).then(() => home(s.name + " is private again")).catch(oops); }, "link")]),
  ]));
}
function autoRow(s) {
  return el("label", { className: "pp" }, [el("span", { textContent: "Let my new thoughts be sorted onto this board automatically. Off means only notes you move here yourself are shared." }),
    el("input", { type: "checkbox", checked: s.auto, onchange: (e) => api("/api/share", { id: s.id, auto: e.target.checked }).then(() => { s.auto = e.target.checked; toast("Saved"); }).catch(oops) })]);
}

if (key && !joinTok) { remember(); load().then(checkUpdate); } else door();
</script></body></html>`;

// The home-screen icon, 180x180.
export const ICON = "iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAIAAACyr5FlAABngElEQVR42o29eYAtV1Uuvr69q845Pd2+c5KbkUxAJIQAgYiIUUAQQR6C88joAx7oE8HHT0REBBlERhXeExAFVAgIyKDMhHkGQwISMo/35k7dt7vPOVW1v98fNa09VMcLhJvu06frVO299lrf961voVi/VSDqD0UgpMD7avut4A+ar1NE6h+B+h4pAkAAoZBU77DNm3fvCREKpPmL+o5g+3fQL039OlK9DfwXs3198/3mr0II9NtRBGy/ALTX2N0KE94nMroS9v9KDnyo5tsIP6T3BaC7FvpvD++OoH4Kop4a2td4DxeAwGSpp87uDg5ebfO7qX4a/Vf6X47maqgfjP+w++/qL7Jdpt3fu1tE/0l13+ofVXiPundmuHzap8Jw9XRfZPdhqJcG1OcW9c32AqLnpG9l8/7eD5LNp03ec1ISe7j/bvDI1faEfxv624/m3xM3vw4ONP23SWk2N/tbTybihb4ODq8e77rUjUP02PTrKXf1tupq6doX65+pPzNVMGD4/OJt0L+QrH+cUUhivzh5Fx86+Rni29v/VP+W/R3wvh29JdUTxcDvZP/p9ALB8IaXPpSacLmFz2bgt9J/zPpSEvd0+IGzC/JsPwcl8RbqmuPzgtFaJNRDCn946K6EIQT0H1LqniK4b+oOEOmVEV62eAu0fZd279W3xLUfonvY6i5Rxw4kPi+7w46y3XGA9qStMwFkibOiC4xMB7HoLEAiouj8oMlhoG40guQA259c/apH4jcivgy2J+5dh6DwWtvDLAps6uKpDh0gdURGac9gsuW/P0QI9McI2vWhTjLqxVqf5vp9MbgPkfxm987N7ySbdzSSPBhVTPYPpSh6dys6PLa9o0dFzfaegVGYogSHAfpt2H9sxkHZv+nwd0yToNCP6jqiMHmWMVxr9UNBH2Dgx0VSnDoC+o2f3EXdPlYXA//pBZHMRfuP3lnkv1u3FqAziaEj2g+0zZ+sy2L196H2Tb+tuuyGjJN/SZcH2D6QB7uKwZ3xAkwbME29OjCUnamLgJBiol0cLKq+GtJpr/cL0CWaSF26DjpBUIPONOkdKEye/UwujG5NgJD6P/pDMbhd6fgBLxzqQgbhbQRFxPSBBfBeCl3m6c2gvwb1HOsfwMDxnqxj4Z2OAGBgmuKKOneif2YjSCbAxIJrV3z/wqEywE9kRX8OnV7qGhsiCGLLQPZJxPlgf9xKGFC7nD21zeEtPv0wgowM0Xqjd831PWuyRgiiBI4QQdYeMwJdnyEZpTGcLaDbGSRUDkEJixMg3Mn0H1W9NQBddKl/8ZCI/le0mIqHWKTCiSo94WVwzV3oEw71wfvimxwuyly0LxClNfXv1nkKdaxOl75JsKb7vNQ7HwmwQwEA4Z1H6m3bv5tusVJHKgZwkw8XaVQHQX7v3RJG1QT6PDw4hZC4B16NSiYjOZowCy9V8sMVxSv5hOgWUr+NGCaV9PIDeMe5JOoOGv/WI4i0EgIZVEkl/eJOhWcdwxCHX4bFNhPp+sA57qd5COGErI8jSAFxeu0zdQ534ZuIS7T2UXTrGQoKZApDaK6B3aUwzl9UwUJJAVvRgYsBkCY+BRAcTF0BGdUe0A9KFwyp8i3xleDyIInQ1v4somq6zmU0NMYgSDQod18IwH9R+tzx7pdpTxCEpxfbGjQBH+kdyWRioZMtLxTU9zQA/GKAo4tDGKrIOQA5RxCCBgwQLx11mcAAnJX6IlX242U+GExEEGeg6NPhMINpa6o+qOg01P9d/a2ilz4nS+X/1h+IwHSIS5hkd0kcEYUN9NlGm7+py0V0ZT4WDoQZJUSFTbb1Q1ez+llniDfogIgkZOYd4fWWg/+rORB5QQWuskXRVS7ZL2t1Vnab2YDbkj/pyqxNs+CBuAwh6WDzeQk0Iix/AKwahrVFJBtAk2pwPYYW6d1r1E+Q0QbGwL2O4z77h0QESUqLYjHAkNlyQwPpW/Bb0IM/XjCKSB/ECL30CXSzT1Rg73NAzdJ1fyE4kO+1+ASCvJ3BA+44JIIqIDBAkuBF5eCzU53XSNbwFDHJBWIS4DfZp58MSIqoxICfpzSZHQcgd0bPxL89UMBRUJHDy/Sg9+sg2hKshPbTJZkRREAy/IOGqdcbdEmxh12S29HPoOIs/ZAQhkcqBBQ95gb/BiIJE8f8BuhFLQ6cNNSRg2Ee7OVf6M9XeuhjH/bBOqNtX8moAGGYfg1E8i436nOhniNFIuSoSwhkBwl0vqa26wyZDNNdXd5SZZocyj8QrENSRBzaG9I+C6gVE9UbOpGHKon6XdeFD78khg9De0uPHfTuwVJe9GAH/jAR30QoJgWiIEppcFdwZ3DRAZRIDaOnakV40Rr6mO/ughGAifw3TpmBKDlp8ycCQISh9Qm4pqnIVBxCn9oxXqItI0H4sbJJpZi+l1T8MNsICvVK1NW3ePcote2ZzEci1A89/klNi/o5tUmU1F6I87UXCKh3JOjpVGkZJanw+BZxzXJv0o4OrTH1M+tSEXiYAQYQ2JjZppfe08fuJFVJpol3KoTUj4lxDRxxUDXdOQClRFcSiCWQTOcQrg+ok8iDVINqAn3kgBevFK0N44k59F5BQHfpgpDBLU+S3wO5aJOUIEgjGXL83j1AfHDqOjYkztHHP53E0w+TEeYFD/RLhShEfFuXmQVYDFL3gGHZ7MHYwVkD/+SKjhItgEJcozEUc8TYQf/HiBgv9QFbPQcjWBRMMeM9BEMPlPe4RJ87Q6KqpPrw4b6jLiFVeFdxLwCBk7KSnuccAAoTaoTgmIhOYR1s9AFJJq4BTEklkJACEWm8Na6xGVVnUOldE8rjCtEprJbbnjjhV4ymRBke1MGmhmblVOITKAqB/450ockzkRZO1IlBd7gGopuYFQixfVU+QHyVYQy1JQk0DrPJTFFCPhg/yEEH8pQu5iBcYYHekjHdj4T6kAP1PGKup/3tWgHof2qj8zno+x+fGFqrBe96/UMrzFE8+FPVhxiAj70wBoZnLT0ATomvfJKPLYRKpu+4R3XSV4EM8hDq5EUqyaAPKiLxBv7JAERnV/+W4QLpzzJGaFGQVAX6BKY/hsqgEKKoTbWC1PHtf3gEtDhTnHskXmsoq5CP2wbd9d7TQzqYFCtECpqB+t5fjAF/xqiwkbSykEFAjQ7NONFhuK57RUL3W4b0puLRwom8gQnGM8U5IObWoQmXNFQaKOjjMIk+WWu5T0aHfVySao7RP24DMh8+VtG+P4KHzG0Oqrb2Q4pUY6DU8C+pB3IQUmugpBBixfbDCxTwyU0vMgTkM5Wygp2E1q/HdWBGIKoJq1l6BRSAqC5jQuqCqMsh6hAwyZsOjesqvlhvL3o8eCTdgw95S0o8SkbAZij0ZoJSGU4DIlSCEq6/sOYEQnqih8YR0rACERNEV+gl6jWGqCCERPWrNm3APzDFgiHNs4uEmKxuVxlWXoERJAFdQDRKsKSiLwoPZJB3QinG6TGGXezh8DPsEMa+Z8gvGnoCD4CkGThG9Gan1UP/yZt95SvKEArZ6sVKBtHX38+hOiw6HKkLEqYwa3oqRgQ7ib6oGn69FudoTGAFIeSpU0Dv94HJM4Mx8TbMTOriO52O+diYd3hEyLQGweFfqJfL0gtxgAY2kCBj2WCIvUAdHSANDxdBC4hzQP3hFZNQQrlexRXyAYl6B53gk/BCMgNKOaDYVI5MBoCxksOxv42dglpRetT6sPAc0PJgAggpgJbly3rNe5KEZRBYWkGeOC1taKAHNoy2ugUqHrC93P6DaUl8pMCDbs/yo2HwxVD7A0UDEjF70K6ZiN8UIV3dutn8cSSFpHMkq7LI8vF4cUk8rTXUE1DNE/XKCE5TRrUlFR8CidSjTIuGUhmqvpeamel7DXxgIrrjISOWBalSmODH6gFqxRPisDGYMevTIWxCRHhcMpmIxJA1o90LTfggzWRQKHT1k3finKuXgZCubqFzHevQpm4QVq4qZDQSLTJtYlX7rIhQuZX+u9rbMSgFRI2G3drz422yjY8R7YWeuOzBpf66tUrZe/csrHH6ncd0yO1psBjT2rbLE9HCV7Jd6UTFnZQtvSTgMT4SC5kbgrje8Y5SP/UmGDjXxoM6RjTNYrrWNGpHoY/59Udx04210XihYUna3pE+NIHg9m1x3bOHf3+gylEm4md3WPRnhzpZtP4S26l42nWSUoBHJ0emojc9GiKA2DgIsib0oN7n8rkuDDXSuV5yJn5yQ1/h0gXeuieFopqdWM6njbKRFdmcCR3A4JSQXIsMleIoVOG0RTwFxma5zSdNB32rwkEfYukz24zSOKTjhK450bX0w2vFaE4qo060oDBBYkdxOM6iVT7Fh1iXc4CgMJWNMqI/uK3gDGmQPlhyktBG0Eujw7LbVzCxlWUQbcOQBsqqqnSVa9cz1X4kFQQD8URS3Y2C+m7bw9kHUWNzR9JVMFZpj6NTv4sNKoFAV6ogEqvqphBqbEod7X2u7TcXNPdBhyWVoIEIAkOg/eVg92RdrWzfTUq1mpKUPIcaXUNQZVivCw4gpYSCSjxGFIHEq9+IhnRRI2/3mEGy791rVkNTlnj8Yx/Huw440JWOJWXJBOueEv06/8L6Ppk4B2pjFqDVgIJS6Pq61qMR4FWAvvRQK5VAUBhhiXETcZCwNz+RhUlr0OwjgRNGorGGodcF0hUxwxCbBq06DRWHUiwMLHYKhZXru6jZYpQw6HNi73a1z6XOeEiN7iHyrKCDiNBRDFIkJTSUBIQgW4NYOJFKWIoUwqm4TeEWuEm3JZzCbYJbJDi5DNleBBYa1Ggk0nIatokuGYbdnipVNUF8yvelrMr1Oq2fV0f2sagjSaB1DF0/WqiX7VJU+vRpLOVFoC5NnWgIzxgvq2Kz+7M8n88cSZCpDCqpNoFWSLlWE9BLN7vdb7Jyvrmxvr5j90nqI5Ou3rZOpBQWwrm4mXCTbk3cmrh1cEPcBrgpsgVOhVPhXDgTtyUyFymFFeCapUMnVTGd5qO9P29YKl6rCwNUdLLW7tQP0OtwSwn2vAIrkRi05XkmaUmRX2r2yI0fQxNK+KDYGcqb1cdEsnmPEf0RpMtEIkdmVRTSrRSP4OxbK7sctTvH1cWgBc88SxTSkYW4uSs3FyczmR8FT9QPXtwJuBPiNsANchNuQzgVmYubg4WgEnHwUl5f5gLTZuJWQKGt7/Ns49ZstUAOTwHrPwwvWYmVvwiVZfCq8IFqVD2JrNPZhrmDx/PBd9dIcqESPr0Aa+hJAQySaMM2Hfp0FaTaQUEhTJ67WVV3Y3e3o+2OblRxTe3Kzsinoji4iqwghbAiC5FKWJCFSCEsxRXgzLnZyEzy6bew+Z/itnRjMUUAA0Fdy7DRZ7QKq7CbCl2R4vestUmcMa48VpazLJ9QfPRRgsDJOGlPkKjoW3RCrFXLmgF1IksWCJKi2hfpbojgLAirFfRyRq3nQ0x5xxh0ByNR/baUj5sY8cwHTOucNlPAQCWsSAdxlAqsBA4sxM3Ezck5WAlnwkqEECfiRBxqJ51mORlhRVLEQSpW1dF17t3hBLbh4QC2sQlKDEUPSde3wPvU6ODLdvsBgFhx68V8a7Iw6QJlkK2jzqs9Gxmv18arRujx4JpWhESi9pYjyDw0IcwVdSHnZ9oakWQgWUlW21HreiyODbhBY/yqrs7mKpFSWArn4qbCTXAq3BTOhIXIbL4+c241s3UVVq8MajUK6URKSFmXPKqGNkpEYjx4u7m/Dm7unB1lU9iMVaznAFUzQ7CjkDDPQFjm9JvHQDaL2aZglzjRJHzrw6floz42b8JKJKj0/FOC7HPJPk2s/5dJAsH2P6tqFAigacWKpUuT7kebetvL5E3vI8l6sxYipbhC6pTNbQo3hZvi1uHW4NaEG+K2hFvCLbgZuSWcQUq6UsC6Illwi9PyMrqV1uwxE1hIRrFKy2u1lggwrTkNARHXggMgYYREg5qSgMkXxN6jKG/OUPQsMRWAnq4PwbDegipvwkUFwNr51ta6soDqjg/Agw8YZt2RDZ8HINb9GYGiJuXriL5aSeu/qAqBuKUMCW8uwhc/dZmeJUvhFNwSborbFK7DnZDqGNyauI0mueMWOBfZEs5Rr5Xa7IgiMH42Z3oVk7HNrzd07oDjEmjbrgtAbAs7m7bXte5Tcy2KobwX2YKCqDET0+r6WgskMZsbd0yWt2gNAA+lEK/mYtAvhGa9tRYmftEsQcUpxhTFbI2k504Cv3XREyGrNealFL56jEHfZoDrQ5/jWRyA4DEl3RaDKvuN3wkS+LghBFOQc/PT2PiQSF3ET8FC6uO/5+Tq9K2NK80dyEUQNpZ1rRIdBqcgeKluduWpdnyWiO2k4U6M0DRrqHl+ldRYBXx+SmcHMOzTGjjJSMOKo8kq7CLMZm8QBQTpUgIvV3q/tiSFly/3C0ggsLaqinXnnLGB846mVDjYSk4dNjAMNwUyAGgoIQvEN5KWz4rINjyyVozCZ/nbV259CcW3xSyIGIgRGEHuCdogaSINiL0x+vYEtA3+7Yvz8a5xdnLpRqgNBIQUK/VvlExQtVAY2hXZ90mT4kjSCSvnKsgWOTWYQzZEtgymwi3Ips3mkNLTYrbCi14tC6i91u5WNl3IRN9L2vvnNWxKA+VmOek2XFVam3sPAaGWiwP+IwG76a/WJKHSiUHQ5RyJV0PSy4Sem2oEXLKWE8OPYCIitCtiRiKZiBFYJdlp+aI6aYeuoKE1iOiMnFtnkr7A7WE4ca4sipnJx4QBKxGpy4pWxWcFlixF6FjRlc7NhLOq2nLlhnAD3DRmKzPTPJvndmZsaW0FONOy8z1WqQUTTXhDQ/EDfkBR0I22rWjJwi7hVI8e1lK4WZVllueARE30nRUsfSmMCiFNJEi6AneIAD1FZ1ubdzlHBIbQ70qJSedIN6UuAL45eZsEYQfFoLYg65ou+9Sq1wdBDHsIT6XmHW0GUd4MUFomCsWaE6N8fUZAMoohS3FzkTlkE7IhblO4Aa6LbFrMIHPI3NgSWWUWnEHdHAigJ+BIEbF9Wt6tEN2Q5q0TBasGWDBMyPoh7PElm/BjDI1slMV8vLDgKceCtqsO8G+CFzWhrzqqPQeHHvoT38XUDzNZhGJREJ+X7EVzjERaiOUtXqZMQuxu0IqB7v3q9ErBRtN/64ot9BsukOTCxwEn8/nhqvystZU1U2u2LObGzA1KSCmWqBMd+GUzTK21JqXppKDzRcjwAlpf/NUP1Ph2/Yyc8gAYBgB2l7aS+nCrX9AsjvnsLkxX4C9K6iyVXhts0NAo6G/1QNNklkQjU+rIoJgN8Fcm5EkK9aVZJSzo2Z8xgZ97HGaPKrXH8QCLD+nFcdMdC1c1eSrQIVRSV7D1ycN+B7ELo71EGq2fCcNmfIgWB3XbH9J62NBnTaEzVl/B31KpnaiiX23t/bBmcz6bDjiJd9V3tIU54J3j5bAIbnTEaokIMk1qdQebV+EF5seJqmSQx+pxX7MM5L65J0LEPfxIPnMaWB0IAnaVfe5hqe4xGUicAc/oEYhzLb0KI5O1plfedfVNXBrCL1CMeO5ELSgqRJO/B0aJTSVj7bQspo7OdtZhXSnbuRQB4W6ED3AgtuWUVDGlW36by8uovUdbjhte7sNUzcKELoESCU1BEoYwS4JMpEr7u/knaFdEMCHaTmGO3slPNhAIWuXHdmYGAIZt3SVqSYqWSFrgr3/c7zLvjsaWr/ZkFOiBXCEyM9ssZnSVWCudJtE7Q4GkS52n76dqiwCG5KaEDmo1kmBSUwHaFq6UJQFl0BWj9xTvzIy7p4wFYgQMdxr2CtiwIQdBfiDGfxP4zk9IPG9K0ODMDokKRDdEFLqiOAeE9qDp09HjRqFY4V5AhqZVDq2nDJTDRpbNy2Lqqope56PCMPqzjKGN0hDlhSi0DLUTAQZJzYzzTxL0rYtISlEDqVg8j8QsCMaB4U34DNACn1Bi0r6RST91hG1kaVlQbydUq3nQWGvCMzQMV4i/AmpyFQYw6jeie5xeug4DGDRvb8TrD0AnoG6BWOnsU4LHWF9jnhdVuVVVlScxDnzV+pai4FMwsZm9pUCli0hLPE3q/phEa174vJn2hw/ns3QebSPBRI368qmk5JsinJjC2F1CN/OJxP4H6E+37scRrgPp45y+NvpWluwkY7VLHNFmMwYAxSA3mFgxvgGBqIUODPkk9TtMWY/nWeGqraosGRgM99AdQuQwtP1IJgPi33wOnKpxr+yQfx7uiljRmSM0fVzf2Fyw0Je+iNtyApsKxjLWbqP53eGtawmMEknoM6j+IU2FmNbLxvispicPgg68Xkusn4gZCIzJ7MZNcuiKstg06NcbIpAZuppReRQYSqxhs0pkWpWl1xobUSJpB1Kk+b+EQLNrQw8XGwxC6yrfxtDrge59MIL4RW03li5irGAhlJurnAYBq+zlHX088KxBFT3RdznXS0eZWAFAx9ok/psIWZH7hPcy5QLX0k0G8zV73V8dv+VVx27/1y1k2/vWtHBtjbb5RrXNiVQLSQwh86osHQcmkMWjpQKFdtgEwxa7jrvTGVh3ttWKBOgsB4rjJi4GamYfg6PX/9EJWWGJhW62AX0BuQc69jWY8aDZoKnTqzv91uZenNyy8NvpFSPkJm0ODd9Ruu0/qKe5ZHbzWlfeUtrcuiOlyNjrLWXAxzFAg9qP5rneUmAMDWZlUdA5ofG03H0hhRRQ7c8joE9PahweksrBO5lgsnuiO+UZ9c5qhhcRJyMJ68+WcF+qj+yOsJak/kX1i0g0B02Zk3ZYn27Ub4m/pEVZWpDIICmWZE5A31G0A3khFNDa6XUzOBBu4SwL08gE6Q0QaZ8d0RFJHU/AlAODMbSYFsW8btEDUheugzEGRTU+/8K7yhyasJMFnp8pXk8tVKaknbwrEWhzbixJUpLsf1GPou3iVjiylkgWO34AQDQhRgbLO3rFdCJyeDaZxuP6ABbY+sHcGMPcLZw37oJio1au/5EDEM7Zrn1QnGJi0DcWqJoos7OymLuqlHy0vcUaBnTc8c3Rkg4//keGcbxLr/TenwNhBs7IdLR3pAzMPIyYZVUEStLPvc9mvRErgKjpSQQ9qTG0g2Tbe2tUMAxgCfWvhEr8qcA0JBydgnDdOs/AoDjG6c0FLPLd2eS0nL1MBYQRY2hHh79Y3vye6WytueXtCWiCnEZP3QOQZdOyKFxVxtNmtlFR9ClJMOOhaTSKm/mR2m+ShUj74GRbRDYb8E2ltV1NSkVsln31gyQ02TKsQJa25T3wsmgLJCLuyAqE+p0IL+7pYISHpvZff16rBZlhdpsrjzo4TM4Yj1YNnWtjA2AMbX7r5RuH3r0mG+SWO/3XxiyCRkf1ln63bWa3qvncubJu+9WAKLePHJ6zEjy9ulEES2hl6an8syh4NgO9kAyq+nhMUgnkwPgECpYa4S6i5C5ljhneK8YOev43CX/qKcIF67fhezl/Zx4NE7UEM6r9oOlNwGz9cMaCIrJ0wQiZcN4EJwA0+a3v3bz9n47k1shI8h0uZq89Abl3mCPPZ9WJuasq0gktB4w50n9INYULgVG6BzUMrLdMkognA3N4vz4IqqOgfV6fx73+XsQssdYXhortwZk70U7uhXxeJPOXaWdf0ggB/XFa/Vc82g4JkICQ9PQq9SOAK2Xz6qk1hplbOAfiqA6U7Jb3bh78l2O5zar5fPWy8b6HTVh6k2YYthV2iS5FJMsKlrOqLOi4XXdK0A/d3SFKOFijt/yD301GRNqcLNqoSksDv88f8eBJxuw5vJbOdgGDggURK83oVU9m2XVshDFn+9Dpu8cwxIDh0wyRpQcUo6cWhwEkF6n7VIyIgZSVKyliuoHQvfLCmPI4pzcVsMh2m8nJho6oO2jM+Jb3bhz852PGgCVXf3zhrCcv21ybOvR+Vu0bttKEdiXneeE4K4uCrMjM13Gmpl1pATpS4pLOKBDK9AeR5pCij5XhWYTQbdKBMQ0CZTH8zm91slEwEWaCQkLknL7bdVq5kGiAANSmS8/W8H8TjK2xbwgrcXSV39MJmNyur+GKT6x95evrh49yMsnucf7iZT82OeecTMrKOU+EVHvHz4+yODLHHItnTPIdtilBTH7re04ces+xzNpqXu540OispyzbvIGfwNiqAwyPPJBibQWZVWXhXFWDV+rzIdFvpMNPQnIct7AE9121paA5VqLhdaFNT1TWxjNP6M13joZoUzAhRpAiKrTBRAaqPTsGWPEG4SLTh4NeTzAjI2Jvv212/Y3TzSl3LJvTDuQnn2xF6Mpm95h8/NGPT9/45lu//4NpUYq1mWAuH9z427+Txz1m+ZlP3bW6Q1yJvhWHQsfxXixdNJ7fXO5+2AKs0IEmu/1fNw+9+6g1hpWsPnjhzKcs2Unlqn56h8f2U4uMtFtjszjKsqSrSHr2IT1U1DekRAlVYFQB0aeTHrjcv2PPxmVhakkFiCORYoRPioEjpfo9XSsVReDEjARj4Yltcym9r5B0BIvODqaL9I5KhiDPrvoe3v6uO6/4wtHDRwrSZJnZvSt/8KUrT/z1HeefJ27mzGjy9+/afPmrby4rWmsdG/FePjLrm3zLP258/5rqVS/bv283WFTtSUk4yZZ41u+ucs5s2bAUyczBj24c+pc1a21VVjsesnjmk5bMqGLVVVRIB8XePlDNfQAh07Ioq5q4l8iJUD83aQVBcXIC/6d844jEjCCIiNgX/tEfRKUjvG6RTsGc9ruHt27QnmDohOKKVJ19EVxLvYM2c21BMC9LiJnlrrHA9+72qHYIjMmzf7p867l/fPPXv7Uxm8HRCI3Abs1w5VWzj37i+Gmn5Offe+nDH9r6k5fdWsOaKyvmJx+y+LM/vXT38yeHDs2Pr2NxIbv++uKGG8ufeMhqZp01RG5Q41gkrDMZhRSL6SHe9PojtjBCWX3owhlPWrKjiq6uwU00UCcJMGg1Le88vI/2pOXllWw0hun0AOGDh0epIF0MIjYJZVR39jcy88eP++w47gJk2YZ69nms+t0yYAKvPzpERFrgPPLCVi0/0Wdqv6Lt5xppO8zEXP6+rRf/xW0U5LmluFNPGS0typ2HeecRl+Vy7Dhf+NIjzHa87v8erhxIXnB+/uI/2nvve2ViKJSn/OrCy1934t8/NR1PzBWfn/7WU29eWpDFSXnP8+0jH7bzHvccsyjoevmcHWO03xY3lrsetnLgV5dh5861uKoRGDRKVooU7FXMOowo50+A1k6rqnRV82okb7XyTtMOqLHeFr0ZExOiTIWeigiK9Vt92YgkbAIjmLzrKafTVoYSOvt0kxvqSz/+V6b8tiAnGYJgSovrjyGHDrJdwxf8+WXxPbPWyCS79of215503bG1yjmeegp+7+k7H/zA8eIEBw/j/R/deOs71ja3DISLi2Y+Y1m5Pburv//rA+ecZzlzjSrHytqa/Y1nHvr+NdUoR1k45+icqyq3d/f4lx6//PQnThbGzrERAMCY+VEWR7h4Vg4zr7WgJFwh5QkpDrvpzcXW9bMKPPlRy+OdrcodEdxWbwdTXXvduSfmDzpwxumLq3uyfGKsSQ+c1m45w6OFvWWRmKOrhppDE2+MZxsktczK0JBDIpzAdqXGYTIxi56/s4JK22cuYZ3s10DwJoUYfVc7HstkEOD228trbizf+e6tw0fKLMPuXfLal+678CIrcyeCM06TZz195eILF3//BXeur1fTLRprirL8rV/Zcc75hlPXFbauwo59eNRD8yuvnudZVjlWVQVgYSHf2OLf/t2RG260f/Gi/ZNRgznRVaOdGO8CyaoaTW8spre56Y3F1nWz+e1FddzJlEJyXmXWnPbrC5zpVM9PH0UgMhrN3FZZVSWd0ucxctnuPKswgC/7FXuYOyLQcjc4RyQ49NYDFFiAmLytkQHRTjkR1NlWnBAseXJfX9LNAGprM/AgBnWYn9FGJN3KGGXf+175jncf+dTn1g4dFqHkIzubVY9/9PKFF2Vuq2rYsIpSVg9+SPbU31x++WuPLkwykqsr7id/bCyFa8lhiMBkcvzO4qrvzzOLsuIvPy4740D2vWt4xZfc0eNuNMaH/qM4/7ytZz5tB2dVl9uR4sTc8g+ba59e57RqGiCNsZ2mbNGO97VOpm0bPVJDZ0ajmXNlC5K2NYeRcJ4xxDOIpnQCiT7r5IDVZ6QMavIAiYjfzjO0O7pDqQfjOsnHIQL6md2huxJjMi3THoxq8ORWaH2qvfacXk7dygLy7N3/uvnK191+5KjkeSb1MxLJrDzwfrkYV/dqNyUwRGbVI35y9H/fjo0NqSp3xmnmwMlZ09bfNtYVFV78quMf+tjM2Oz8c+R5z965tFKJs1d9X/7kL45958r5eJy9/V1rD79sdP45WVW1iaEx5bqc+OoWpkRXcdsy32nzA/nkDLt4wWj5wtzNXauKa19EbfAOIUZ5KSyrsnSuVRoDfRGrnfw7EQm1K+XA4QvpLcoZZKOaW/FChY+gxIQkkgKLFNmNENmlWYlLlX6gHFUXpE98qc7pePpks9LtyLz3gxsvetnByiHPpXLuvLOxMMm/890iy+xb37mxsJjd/z5jV0rfzVvh1AP5Pc6bfOXrc5ILi8jH0Cc+DNaP8itfn1fEOWfgRX+4c2kFnFtSLvgR+6oX7/2N/3nHnUd455Hyg/+x9pxn7UZnckmXL1d7Hjna+hqzlTw/kI1Pt/k+jPbbbNUgF6GwpJLNmyjlbz5XlpUiZeVcbb8c9MT4mUTvVdq3WDGGqUQkKjhSgw4yLz1B0MEU0aQxQu2dBa3Xvyb32kBKochiax/dj63rJGakkq63SrCEeTO0i3dzSTbDf/2geMVrDpEguXu3POupOx/90Hxrbv/nc45857vlFV9y3/7ukb97/Z77XDhyJTtNuh2Zk/Znzs2M4fq6bG0xX+qle3Syc6d9wXP23HpH8bMPHe0/CSyEMAJxUznzbnz0IydvftuGMeZbV1bCDKhIshEZFyc9JucjR7V/DIzQ1fZSZNEl+troH9TMR3vHrXVA4VxV+6uqZuEgt/M66pouPPozdhkw4di217IWV6rx35Fwgf7E8v+GyARJhUcdbJcoJmgsQFe7deUIQ85NO+EptSr1wfZ3/3D04J2lE+7fb9/4ylN+5RcWVhaxfy/e+Mp9/+NRkx0rbl7Mp9Oq99VsN0OWGYpYi5tvqa76r7nkClgFxblHPGz8xN9Y3L/XuAJs6BYIIE4eeN88z2AtrrtevvndMfJFM7JoB+uxoliKoxSOc0oZDDdqMRlICiJtTjdrC4O5q5yrKrIS197Pfr8ElaTqlTHiz1JC1Os60EAkIbdCv5NTIb0cdkH2Xd4YDlLotJYC0mFRkLfDLOMSp2uZ71BiF2j2OxtAqP5yY3Hr7e5zX56ORqaqymc/bc/F97NuoxBYqeSUk/iqF++65rrl+Zz3OCd3c/ZiJdAVcuRo7dLD6VS++NXZpZcuesNChCxqJzF0H7LZmwajkYGhgT1yhE975k0//qCl3/6V8b0vNDKvnFKxU4zfeM52mHKP2XjDQjphKcUYZ8zcVY7O1dxsSrgVtBMNIFRKVBmyd51zC3rdgJFEMwo95RwZtnEkMOxkl4QSyNRZrlkUjPoZeJ1ZQKhsMtHYkTjPZauiJqxcc21x5ChFcM5Z9pE/NZKZE1M39Usdj889Z3zBPce+Zllg5JZby+9evWUtSVprvvzVebHZ2ILCCR3byRq1PqO/XcbI9deWL3n1UefgnFCwNXX/9pGjT3zGbW9407HCWZPZrt0vcvpBwiIApDdtuMlfDFxmZ1XlakvMWvXTD/uMx0RGz1K8J8mU8jFAT5tS2kS29QNaLJcYnO5XFrFpZayaGYvk9H1BxZtkEzU/hObr8CYb1h84M+vrrqrgnJxxer6yisbqj73Xp6vIkuyPs+bkXjtRrq2XXdV3+Ggxm7l2Jk9zkWZszUJusraDuf6kI/nEZ7e+813nKCedhNNP5XQ2N5abU3nNX6+94KXHpmUWjVdE3FbgtfxC9e10XUmGeTarqspVVZOTBlNg6Q951lMNG7meJ4dJRZRAtxzMsocf5f1hK7HNyJD0SNp5Fv541a61aUSMolXbeaSguyI9AFB6cXkbMNj1OZpsZK/9wfwjHz9ujGTWHjxY3XFbiQx0aowjRShOq1ObqRvuzNPy886x87mDSFW5H33AZGnZONdrNtY35J3/vPUP7zjxg2vmZmTEGDFGAKn4I/cYn3l6fvfzste/bPe7/27vi567sn8filLGk/zy92+84c1HTJboENMtWVD9xQG9qXtQs2zumsVR6Vulu4XVAO+YovdLirDtz5+fqPqlUazf2pcYwYcIm3eRNhpLfwU6cWytG6c49ueGt7KukhTI1sRuozyjGBdF6M2MaASS5fl7PrD2ytfdfudRLExGpLiqOusM89qX7z3vbpmruh4ZsQbIrZQUca5il9JjxM98dvMZzz3miDx3//A3ey+616iaN94eZoRPfGr2xGfeYQ337zNPf/K+3/jlJSNFfXnG2NsPcmlRVlaclKWMsx/8wP3+Cw5//xqXZ8ba+dvesPu+Fy1UBUSVWloFHgZhQg2JaF5sDW+57W6Hjl+67+T9y6u7R5Nlm42MSTp80ptOSm/yDiMDKB/kCNVx7SHaPEHXH1u99NUfqpimxSPAvLXsD6d7IKdMVFufsnhGNJYckphL0tidQACbZX/7tuN/8rLDx9ezLLOkW1kRR/OfVxX/9tE1ZP1+zPLs8NHsbf+48ZTfu/XL39gyuRr9W/Ae52W7d2ZCY4DMtjWcNFDEhReMHvPI8cknm2Nr9iWvuuNNbzuCpXGdz5A8eb+sLFUsKkfjpjzvXPvql+zbt9dUzp3YkHe9d12nHKr46/MYlapBGxKruyF5NnNV5ZwjXT19igk/nljo6eGNSPfbw8PN/PighPDtmAhI3UOLu6pZmeqXbyUFvfkN0DdNWsFiC6B7zhTsj2FGA8EYlLUUycbmg/+++Zq/PlS//ozT7Ev/aMc7/nrfox4+fsD98h+9/yLLOgDRZva73+MTn3Xrn77ijg9/fOvqayrJoKecj0dmMhERmc149FilHIDJivv3yBv/Yu/733HK05+0JCjf+o61D//b/I5DWN+AI5yr41Ad9Iyb8bzz5RcfO5nPy1Fuv/5td+SoM/BB3QGhbCJQtrsjy2dk6aqKrhk8Jk6GRpdwqI/IG4zqzU1XdTS1sjtLzetmoODzPfKjzxbPe2DcsNuQjE51zPqVcM+5QiRuzGz97AnAWLnjEF7/pqMipix5/rmjv/7LU844rZSievWf7Skr5JmrSieAMXLoYPm8F95+9X9VZ5yePe7RS094zA43K8nWNxgyHpvJBBTSmWNrztNmga6iAffvxbOfuuOLX9365neq//2Ht+zeBUHxK09Yefbv7HRzOjENY+8gFX/80vxv3+Yg2cFD7ofXl5fc18q8JbEVkw49u5sR8kC27peSZXNIUVWOLRTmow/iHw/tdx0HbHxa41tGdK4ny/XyaYb/RGTmPtjQ5k83DbS9/fIxYiYtKdR3I4tusgk3l99VXtPoGd7/oRPX3TA3RlaW8eLn7znjDFYzlhVcVVlTVZWrtaIY2w/++/p3vrt13jl4y+tO+r1n7Fga10ruXiuf52Zx0QjhnBxfq/QIejY3GSxojFtZzowx55+/uLxid+2y9zhvIgRprDWkOb4uMJBSzjp9cspJI+c4nfLGm0uxfUQUnYHSby/t0WF6CT6Z2wIoXeWcc+KagYaSmB/mlxsGfWEDDowM7xDGxOQm7UNqwvqToeocEnlte26jvmy8R+6M9JT8ghryjt4Hid4iUu7c8OcmAJDppnzsk8etldm8evzPLd33vraaFjBojm1HCO3Iis2OHsHHPlsI8ISfG51zrnNbDdHvkRc5dq1asqLI0eNsVODoTzczMmLkS1+cfus/pysr2atfsvfAyS5DMV6AK8WOstvvwJ+98uDV35+95I/3PujSxcWVfMdKfsutc1JObLpEt7uoCsxXKnnoWzMFAtZW1hZVfYaRZLIrtZvljUAORV0iMW6Jgxp14j3CLCXdkEiD0w+MpSHSvtaIZswFU81qpdySP0Tao/DDICGdDWOfiRiDOw6WN91SWmusrR75UyNxrm0kN411OexHP7Z1xZe2vvmd+XU3uPEkz0doSlD2DHerC5LVHaZypOOxNXrzr0UI++WvVh/71IkPf2z94J3l4x49PvfsCqzECUsCsjXL/vhlB//9E5uQ4s47p2IXipJFAWNgLffthri2Y9YrBEPFfDTYomNWYa2zZl6LjAL1WGprMi5c0rVEYHPTddx7fSshaqWOhF7UN9Aq6A26i4Z2+U0iIhCzFHwStG6QgDefhaCnUe5WjsFtB4v1Ew7I9uzKzjkrl1JgYEZGIDKnq0BjPvLxzfd8cG1hUu3bOzl23F7+weIhD8LZdzMiIoWUlSc/XNlhah7/yOGqyfUAoZgcX/vG/Cm/e2Rri6Wr7nfx5LnP2gmWzhmBIWlzXP6e45/8zIk9u/P//Yzdj3r4ohTlbbfODx4qARmNsG//ipgRZR704qDxeqb0VmYBMg7FZLgsm5WVcx03G1v46LzPh8kTU0P1IYMwZnTrI/Ok8eFMQ/WVWva+/WQwr0tCZTvU6s+FTq4MPdvX+BfKFq2mTq0a0LMoWTkacLJgJ+NMgM2pffvfr5XF/Jd/ftf+kzMW1Z8+b8fjfjYf5Tz5pOVnPf/wd783+62n33LxvRdO3m9/4bHL556VN00oFAF2rWYQAjx8zNVT1erBjOJk7y6cfw6Kyj7ssh2/9vjJnj10JZveJ4sTx9w733O4cnz6k3f/5m8uyGYhgqqoptNCxDhn//INa6952d6T90pZhO0ayb54fUqj5yZdZmfzoubeHOno2JqtU3FtbVdLYw0YD8oIZiLrOcUJciTzGONQnhV12Uo8bSnKipBYrG3KU/e91SMWJRwyry9RjR8hQ3n08vJ4NMqqEmvr5dqW2XnS+AdXzV/x2jvL0n3sM8Wr/mzv3c/Dzp3msocsihMx2Z/+n31/8MJbr7u+vPHm+ea0XN8oX/YnJ2HW79OdO23d07S2xqKQ3Db6ZFfJWadnb3/jXkG2tFNkXriC9djqI8eMtbz6++4HPyzOOn38hMdMZFqQlFLOPz//lScsv+UdG5Ox+cY3N/7kpbPXvnTPKLOkiDih0Xykml/vd2v6/27NVlmWVVW5BiSl6u5hMCdySBoOSfosMj0NuRtPpEpQprRYgXKY20nSA9g/BFGXiKyz0GsjHP3DLzZBaFoNKKCTk/aNV5aNozu25n5wrRPh+Wfh139pae/e0ZVXl89/8Z3HjjsBXQlXGVe4+9/HvPNvTv4/v7v7Zx4++dlHLPzMQ3dI5djDU1xdNQZiDDY2zXRGlWjROVlcwNJCxVlZD4E0I/OZL8x/5heu+7lfvfFlrznuZPygSya799QZbZPYP/dZu379F5eKwo3G+Phntt734TUz9ipBnVUiOH+byA+tlsiyuXNVA4W5vtwL/HRSyBD8fi/2jOdQN0F7aSZyRIFHxjYPED3h1J8aMRFnQjc+6Z49G/oOC8LMY9EGXEmbafQMGzWqSk45yd3zfJSlq6rsQ/9+nPNiaVK95AV73/xX+08/kH3jW9N3vfuYWDEZTA4IXVEdOAVPf+rK375q79teu/8hPzp2JXtLaScry5JlBtZsbnFzS40MbpBItD1OEBg6nLzfnHl6duy4+e7V8yyzB07NxLqujiclt3z+/9754Esn87nLbfbOy6cn1mlMyg+X0g+CjbuAW9fgPJs2pUqdkzrnZ5I6YQTjRNI348CQ+MIfLGkYaI/CirmldQBCFeEesi4exA7fzgI+5WcWiFHHOHvJF6NEnr2vX7c1bIabbilvuGluLZxza2szsiKEpTzg0vGzf2cJ4Ac+Ojt+zNxwo/n2f1ZFSQGdEzd3rCo650r680q5ezXLc9Qg6dYWBZH5djt6DDCs5J7nZe9684HL337qLz9+ByDveM/6t785M3nvXOmcG4/5pF+dZJnLcnPttfzGf5YY9dIqbePQbXUk+n4aFibLCmHlasZeWpxU7Viga6rnAH6txRgJLycgVP0aFZbY7xdqGKvzM6MvNY28Azl41vRjxTBB7RxHr7oBBqYbMWT+K2de9frD111PQJaX3dN+a6eBiHMi5AyPedSOB126dOPN5hnPPfqE37rxV5560/d/WDRjvvohyaI8LUWcLC26US4QzAtZW3c+6NxkwVDOlqzEGjn3bPnT56/85IOzG26s3vwPG47tpMi6sJ67Sy4eX3jBqCxlNndf/vpmj7Bo0gkhm0IymBFOSmYLYelcRVc3gPfMdLsh+wkWiHoRPftXtLPutPt26ATJzoc0fCcFiGr3lS5kIDEbFsk2R48LpjiRnLLYR9I+WEBJFdlKy9FrrCECsbn58tfmn/jM1mhsKlc971m7HnDJpCroKHRCcrwjf8TDVouCX/jKRj6W3/ufu867W87Ss9ZrbazbcOW4Y4lLiyClmLu19appF/B2Myj1r2g9JglX0Nrqib+yuLrDfOVr85tvdjDtxdfGvEvm0vuPy5IicuONcykrab2htQ7GbwKDqmt7C8fMziFzOpJVzb2F20btbkpkdUyPJIFmUpIIi5eQpiVmweE1ZCAPJloKGNgytWmIFSxqJJAMLBi1B2PYOUzK+z60Ni9Qlbz/fewvPm6RBTunUZDztepzXzhRVu6B9x29400HnvbEHeO8FREpX9lur9Vfn0zM0pKhc2XJ9RNqHjX8MKzCW3NrSjn/vPGpp+RHjxW33F7USDkasy8jglNOHgFijJnNXCehDhqZ6T/hfiyRWs9ZXhozq1puVnqGRQt8oeY9gn2BAukHXNUvdiGs5YfnuuI14dgURugbY7mARI47qcqdvk1hO0WksTKGro51I1xrMgwT2AMBsrbmrrxqmmWGwsc/ejkf13epFermuPKqjc9/aX33Lvei5+2+21lwM88FgKKP6bY8I8cjs7yEOts7tlb5g2FrkQCFbKKH2nMUGeWYTITEbO6kt7Vv2I3ZvFGd5hnUJ4ICg1TCzc6pif1ucKSINZUxs7Ks2NJvpCcnj2UVfWZan1OQsFkyWJwuLE5NQjHWLeFQjyY+qxsJBJOLBf7KhGETOYj+1odJGFJHlTG483B15BgBWd2Bi+89kbKPmiTF4ur/mp844S68YHT3c8FZxEE0Qjkn4tq+JVIkz2VlBc7ROTl23DUokj7mQK+dq3fAxPq6HDnqRrnsWGrgJ2WZL7cfLOmcq9yePbaPK34O2G8iIM28U4xxeTatXFW5Pi31sMaEg2pjP6ozfGwjxAi74ruco+6H6IaTMBS2JcF5emnFgI6Q/cyuZvGaRUXMstEo9CRlfxFxpXx8ndOZkLJrZ7Z7lxVXY5X9xzq2XlUOe3cbZL7Au+XH+6OhK8+Jml5xFBhz/HhPh9bfN5mhWDvOlOyv3Xlje8WXZrffUezfyzNPs1KymYkgAiOzDfnWd+bWQqS694+M9MJCv1Wd12gABENpm1G4wlE2dRVbyQ+pbb1V8af0NMo0DSl9LmPEyqNbsii1jCf4xXJjeC7D4Zr1YfxOWt2D6Ivdkie1GEzBOvBSJM+MDjCAwKEfmQCDJqVdWhCAh4440gJO9XizGf4OMZkITFW6VvRGMbJnp4UYgEeO1vRKK40y5s1/v/HZz524+D6jx/3sytlnZ5xXAsAaGY++9pXZa990tCzlkQ9d3rMvc3MxFpIboYiV975j/VvfmVpr9+7Bgy5ZrLtw2Y1dUj2uVNMcgyjegYJ5PuOWq/XnXb7csE+Bm7Rutw7Grwz4zgYOHmoi9eCWDzIIH43yupgZmjsyoQxq18NSN3fOR+bFb9Gijt/1e+7aYcYjKQqur1drJ9zqqq3tU5qfquTu544XF83V36+uvwl3OxMsei97AoAxubn+uuLYcV54zwzND4sI9uzN6l27tla1gkkRQVXJv39i8/Nf2briSxvv++DGc393/2MfvVRsuZtvKj/yyfW/f+ehW26fXXzvpac+6SRxcxjecUgu/8Dx9Y3yzNPGr3vzYYqZz8tHP2L1wIHMzSsvnZW2+yn2VoEL9MMCybOZuMrR0Tk1n5AhhgVtoJlIDntRVi11pE+7q/ufyX/zD2LMC9EYNia4YAZmqE7MStMl3o7K7Oimfguwd+Hv6/9K9u6SXTtl/QSPHeMPr5uffsaClI0eAhQW7j73Gl94wejLX5+94f8effmLd2ejkkV9fhkYlJV961uOvfWdR6cz8/dvOPmiC23DlVBWd4CsjMHauisLMaaRJucZ/+S5q++83Hz1W/Mbbqpe/Io7P/qJE0eOFD+8fnbwUAUj97t48qo/3bd3j+McNNlL/vLQ+/7tRGaZ5zbLLcnTT8Vv/fKyVI6MetnhC31CQyjqJzbK5+za7YXd+mBEUoXiYf83gh436zUnU/sEIRsIGCrCUSt30vMZ/YmH/tVpo8FmFuIykUOqXo7dE7HeTaKmJ0VIWVnBvS4Y/fD6LSE++bnpZZctQAQWYiHOuVIWFs2Tfm3Xd6489G8f2SjmxdOeuPtHzs/N2AmMuOwVf3XkLf94pKx49ll2eQltugNxsnOZAsJgbYOzuVuc2OZ6Knfve9l733vXwYPmL1579IMfPfEfn1wn3cKCue99Fn724Uu/9D9WduwgZ5UYCCwJR2Z5Nh5nBgZ5+YLn7jlwQKpZ0O3OsAKAb9OHFo9pb2Sez8nCOceauydJJkToXlOHz8lDS9wkIftEqOfgAMXK9CDxGMRMQ/aRVWYnHsKSyEiw2SsEXW8OnxyE2buVGXnEZZMPfmQjH2Uf+ujsp35setlDl44fwvev2Tplvzn9VOsK88iHLT/pyvmb/v7oBz4y/dwX77j4QnPJfZdOOWV87Q3uny4/MR5nv/gzo9/57Z13O9NWRdV9luUVm2dGxGxsVLMplxZ6CaarRCrZv48v+f9W7zg4/9yXtx5+2eT3n7Hr3DPHo2XInCzbKd+sXvgHu+9zL/vd7/Fjn5pTaA1P3m/aykghxVRS3oSds+5Dalu3sjlQO8dVqkWou7EIxTeM5FZDT0xbzapbn0UD46JAFD/hvoBCAJuH082BUD7Ibt7bRhDK0l1SweTIgg/+0YX7XrTwze8UmxVf8OeHn3iDfOTjG1d+d/PUA9mbX3fa2WeJlOVzn7l62oHs7f984oabio9+cvrRT07zHJPxyBjz27+68w+fvSB0riiboZ6kEDtW8tHIzgs3nXJjKrvraMu2eYPiSi4u48m/sfMr35gfPSbnn51lWcW5N26Yjvv38ilPWt04bq659uAPryu3pvzU5zbvda9VKbq2FG8cjARTUgYnVSLLKmBelVVVuRYkbV0NGzUlRE3YG+iSjg4Rz59Ba0GNSaeOIkorF8s4ZGhUBUI/8lYl5BEBI5Fx2GwBSlJfrND7+mYsLspznrm6tOic8Mgx+4rXHv3u1XOTZdfe4L73X3NYIWkMf/1XV//57075m7/c//vP2P2Yn1k65+xR5aqz75Y/48m7xTlXwZ8IbJaXTJ4LxExnsr7ZdNJ78zkgUsr9Lxrf7cz8mmvn19/iWkq7g4KcCB3hprK00/z0w5bKilmWffeqgvNWktPPDzKe8aHye/NRzx4GtbbM7LxyrPU+EtR2bf+HEor42LffPeOzLQy0WmhwjiHKHEznNuwxWl+sGDbMBQOd+kMEOTGJTViiE4tBOV6/pZvzkvtmL37+zuUlABiNLCALE3n0IyYPvNhwVjvBws2KXTuqn7osf87v7fzb1x/4sQeubGyWD3mQWdk5p7Z8bHvMF5YwmRgRFgW3tvrJFvSf0I4dOO2AWT/hDt1ZiGmabBq4pl4fjayxOu9sm1mIcG29rCoHxO+HbmqXN1gjBAUaQNKiyrJZq0FvyHsJByX6ym5RvfKeybDxuuXDhij4INiQlyT97AHbzimVYIGKalXQGoCMunvFnyuWEs+Hem0356MftXL/ixeKgkVRnXO2/cc373vdS3bt3dnIb2vgyDm6mePUuam59rrpKOdFFxipCvrLon7vpQWztAjnXFnJ2nrRTWHr0OfmtUYWFwzECoyMLZpWevQwTauqPHZ0XlUkuWMZNjMMRVS4KxAhmFJNGJfnM1d/LrbkrTehDXFPdIB2McmKJSxv2VH2muWArxNGYKPg9d0ymBBWdzPAU0p6Mz7rxNMCy30PfHCyIFS8xzcOBuvHq5tunhsj86L62Z8e3fNeVlC3Snt0Xb3/inmxsVmMRmbPaiaupWT7O0lSRrlbmDT45okNNWRL9CxZKWZy6E6X5/bVbzjypr/ZOnRkYsZWQDGg7gty2Ze+VlBYVe7cu42QdUReb8Pru1dwKJQq+ox5NquVYLXkp3Zk6OWGaQGHUgDQl3wE6yYi0UzkbR1Ed2/as/RCk6SWpDN5auQaCJdOfZ2GWAloW6+RiKkEu/vVAgAnTlTHjlcAxyNccH4m8677tJNP1fgHSORZOZmwqnBi2jR9+vNnCTIfYXnZ1lOetrb88ryb5zQ2X/ra9KrvFxR+9RuzP3/lkd/4nTu+/o3KLGbG9J5EZjL67OeLz35+OhrZ0QgPvGRBnA6PRtEK2G7aUkNRdCAZR/mMdK6vZGO/ClWltHOtOqqHHT0LnYrGtAtUI1NXxhiPl2PYpiDBJHY/BnpytG4os4Ce3Xr9aMyKiBAmmgylYOEw9VEcierFBWQy9mxue7UpAGPMZLy+iaUlUxTmO1cVkhnxXWrqz2Wt7N6ZCeHIjQ0n/uA+Y42Z2JturF7x+sPrJ6rH/9zS29900ktfuDvD/JnPufUvX7125xFrxsbkMJPJl78sL/zzO2ZzlKXc996j+1+cN7WuEmxIYHOdiBe99rdTG+fZXEjF2m/X2N73S1FDC6p+Djw5/MO97XjrT1T4Vg5Ioq8+fIJtrOv7iKe6ZwEQKxTj+RNLaMJN+mNflB0qK9m5ak/an915pHQVv/bN2QMuXZDCT7gpxmBjmr39bWv/9N6DdxzC4mL+gY9s/MJjF085kNdUfjfCiRQYru6ozXV4bK3SLJPJ7NEj8tkvbfztWw5fefXsnLNHz37a6smnVoLsQfe3j3/i7a/568NXXr31rKetrh3j57+y+b5/O75+whljduwwf/CsXQsTcYUH2sDXSNAr9LX7Twh6j/IZpGKXjdZtCjSBSSfi2jUel5k0jfXL1iz9fCG++VPcqaUtJhGC5G0vEvXoaK0KM0vimSsy0aGt1ZA+WOKIhcXsAfdb+M6Va6PcvOcDm4991PKpp45c0XxmR8lynDiB573ojg9/fP1uZ9p7nJddf6O79vrqD1905EXP33f22bmAMq+qsk9xVnea+leurZe1Vo0Qk+FTn52+9NWHr7txPptV550z/ss/P/Xkk+GmDixOO4B7XzD6xBVbn//S1te+Pi9KFiXHI0NBllV/9Ps773ORdTNHT7gfjCpT9Z3259CqCzZ3PstmtWGhawpatmY2nh+reLGCEN9bT3cnEVFXpSjEsc9XVO3EHmIJ5VA6DrLTfCQAMAkE1dqUEIsi1qu+mGwK1siHOmApUrrHPWppdVWcuBtv5h//+dptt4sZG5PBWJON7bevLJ71vNu/+Z3N17907/vfuv/df3fSi5+/e2XZfPYLs197ys3P/aM73/K249ffVBp1ku5atfVf19fYZAmkGHzk42vfvnJrPJbH/9zq29544OILxc2ruoV6lOMvXrj7f/zMoohUDtZYYzCduXPPHr3h5fse+6hJNXX6gAx6NzycpEOx/GyRru8IymxpTOkobFvf2EoXGZSEAwYNUSJADw7zNXmZT9T35rfKcFpjYghbjFLjcpW+R4tAocwKFwW5cJ6kf9UJpNyMPDaKruI9zs9+4xeWXvvmteXF0Re+Uv7602775Z/f8aBLV1d3mDvvLJ/3okNXXrX5kAeNHvPIkVSg8LGPXl5ZMn/68tuvv5nvef+0ctWHP7b59jfuXRib+jRZWnBCB4ONTSeuGcXIwj39t3fd/dyF+9xr4X4X5WIqN6soNAANnJNTTrNP/c2dn7zioAhszvtfuPDQh4wf96iFPXvE1dqwLiNMzK8R33JCPGIskkxYW1pTsGftuxRNjy6SwEnd8z0fWixgxNJ1Xfb0z30gQej1/hL+R2Eakki4kLAT0S2I5CIzD25lUkQfFsUdhemK6hlP2XX4KP7pfRujXG6+1b3idcdX3rIxHsvmZjGbS57LfS4c04AVALjZ/Kd+Ir/nOSd/4D/mn//K7Nobin17leeok337zCizjjy6xrI0tm7bqHi3M8yTn7giJTkvGmlRN+vNQGDuOFw5Z0ne/Xy89fU7JwsihavmHVoYmMX6fISqiTyHDSQYrBokdc5VvXkcyWQLk1cEIBHdPVMOL+UDokZqDjxaxB4f8MJRPFmcQdYCT0JEEYwoo3pQlV9iB6sqMF3XpLDQydjyT563a3UH3/LOtXlpJiM7m8l0RhJ5Xj3nf+36zV/aIVVdvlIcqzlPOTn7nadMnvJr7vAxt7yIce6qtjFzz06b51KW5uBBt7bO3at1wyycI7bK3g6idipyJMVYI5J97JPH6nFx9zx/YbIIN6sUn4xo7FnkUK0APir7FB+sqUOvy7LZrJKmY5auHyHRy4ZEM+e66PSXKAaLpHZYi5EEdgKfke+nCWGgQVY8pgQp6FTZfIAiucgkqu451GCcUEkKBKgcM5TP/V873vbaPT//qIVTTrLZqGm/yjI87CGj8cQ11iTt0e8oblpCyv27uTBxbdMfRGQ6dWXpjJE7D8v3rplpIVQjGUM/ahrGQGBG9tOfnn3sU5tZDmP58MsW2+kyTQfUMF/U9ZOgf4aUzhyf+r73AlzJsplzNdhRF7WVj4N5pzuTbUvbCn71c8+GGLvAmth7GwSzhbd5qExPU0BGWWhNKwimDyePFNSjy6A8jiko+cBLJg+8ZOnoUXfN9e73//jQoTvlxLpc8eXybucvSUnFZfQfrHLtrLH6Pxl+eH0xnbnFBTObyb+8d+NHH7AA09phNKkijRHJjQCAlbl85KNrL37F4dnMVE7udYF9wMWWBVvltgkztmHIvMVpA2w4dEyBSG5nzlW9BZSTeqJUh0To+xVadbHxpUmIBREXU8zC4yBhABe9BanWqAn4tigSMEHqIBcsdlhXJ3YYnMONWOjq/b0qxYjbtSqX3N888L75+z40zTK86/KNn/np3fv2Vm5WK0ibvNA510/krZefRVWOPvuFwhhQmI/w8U8Xb/mHrSf/5hJK5xp3brEWmxvyic9tFiXXT5ivfG3zM58/MS9EwMVFPO/Zu5eW6IrYIykqChIhWO8ix8g4rls2WTZlGzToXO9p3NrhdFkvdM7GDhGLpBaecMabspTFGdJgThuofvqp8ArC8VGQTt/NfnRZGx+x0NmKhvhMkmMY3nidDwEdjZMnPGbpw5/Ycg4/+GH13D+647m/u/ue541sbsS5rY1iPnerO40ryW46A2DH9vL3blzxxa3JOCsrR2Ge2Ve/8eitt27+zpP27T85FzipcP0N7s9fddsnPrNhjREYA+R5RrrFRffi5+++9JK8LU98KIsBO6HlbtDTalqFtRmOL8hs0RwqdeRg00GJdhC2RqKRmOMa6cypOiIJT4XWz3jzhMHbzkignj3ra81Fua8Dnt26+uMqyMY7surjIjklUhYyqnEwtEbobwSKCDK88vXH/+Zt64uTrCzcygouutfi6admZVVe9b3NEyfcU39712MftTQaN46a5Uz++f1rr3r9kenUlhUf+dMr05l8+jMnRiMpCznzjPF9LxqftN/cdHPx1W9s3XawGOWmqkARV7k8x0UXjp7zjJVL7pu5eVcxmu1maGqcCghN1oLpd9oQlmKMO3z0wPU3P3hxeWl5ZcfC8vJosmizkbW5sRbGwBvFHTftMNCJ+RfokWsAUKzfkso57mqARuLESFlRgkpw2n/TOSMb783KD4jkNZbW24QJI4WixBOFAksPKDzEGBQlXvqaY++8fAOQPDNVhaosHZ0xMMZYuIvuPfqpH18647TJbXcUn/7ciS9/bUpB5WTfHvzT/ztleWX07Ofd9oWvzifjTMiiqKsPZpk40lrc7z6Lk7EcOMlc9qCFS+9vFxbpik6djwE+OYgkqeFCIuln1kYBY3h8bd81N/z4wtLK8srKwtLyeGHJ5mNrM9jMGNMWwAiRIW/N9PEankrQEwgHi4PeoONglSDsq/TdR+Pxb4lJgF2J65yVzX/PinfVi8M3i6I31x53faw0Y77UnDRjQMo/v3/j//3D8ZtuEaFxrCjMLAQms1IUjoSBK52zxmQZZnPu22te+af7H3ypkapaX5e3/vP8X/71xG23F8bAWkuyqIp9e8wznrLr156wlMGJFXFk4Ri44ygQmZ5VVmLQazD/13O5bw4ZPe9eNjZ2fv/ah0wWdywtrywur4wWlvJ8bLMcNjNAbxCO3hYnFAETkjytgxwH8I8VL73A9vOgU792gHaO83Jn3dYV+fwtqnEGoaag83XtuGvE9rz9bHf0LYBs2h4z3Hmw+PLXi2uuL4+vl7tWcfdzx1/4yvzyD25sTGWcN8l4WTpj3Y89cOEP/tfuC+5p3LQUOmMgeX7TTdWnrjhx5X+5o8cwGfHu59lHPWxy9tmWRe3Khc50ttVkcbifM1rmiOo8imc924PVreWAwebm0veu+Yl8smt5ZXlxecd4YSkfTUyWm2ZxIGw2o6QNB6lAEa0hbYduAf1c2cCfUNM/XeppBkaKIpV8E4HUXZvz0rqtr+ezv04NC2vhXkqTZUVBQ1WmVI6MYQ3cqItyJQcQkRJf/cbsg/8xvfL7bnOLkwnOP8f+9E+Of+LScT6u6VPVf2lrlM5IBQHFihTOVUF7FwZEvIFbb2q6qgYqh4Ak/fQMZrPx1df8hM339otjPLHZqFscAP5bbUiBjBsBKQJA4klNCYdChAUFvRUQOk6gGxeaEK73nVW1/1PpdcFQ3Qv0HrakGg0IX4yAuFWiZ4HJ1uWRfcJ1yf0nl1wymW5yVsgok4VFEZAlq3k3C7O5WleRVc2OkCJ1A5Wv9xzQiofNNxgWbHTrI3mnAtc9MagsyoaMdU46vWBaJd4R3khpEOHHjY7BbW5BllrvEbmXYpglnFPty90YoRHK+xKkYIGSQYrwUPZEAWrQA2SgiaYxDvM+c2yOqB5V7RU5HslkXPccSGf468FGYC06idzdkErOU1HhLv5ECJNv9oq+1YkdqWVMZW1R9UME6mrWkWRqyH3Qfitx76rAb13pF5TZdvqShBYMAwE+SBfU+vQVtdA+cmMi9z30OzoroYyNKG6FQAMhaodtA2nNVzm6SpwLHA8j0zbNDPSDz2JPIwxOCPdOSw4nZ4GtG9TG7o09DJjZqhnH3HGznSkDY2Edh5gIRqPsBd6NNiJRXwFabZ/v2MOQdgkOk8hbojc06r6g5YYjkYk/eMw3OuybXejPNA3WjZInMAnvKs1Jc/0g4ML54MknBo3Za6Wxp773FYoDC0VLgP8bozaZGNdTn5Z5Vjay1lbr0/0/g8EZXtT3xeHb9E95Y7yo/WUZW7aACdA1XBOe6Bu+yAj+rMz6XTKRcWs07jHYvmkMU9ZCgSMqvdmq3maGj92hHbDuU+iI9o9e/6EMh0zoI6JhQmE7YKym3qaqS4ElrWNQlrmO0mPfo+CUGJzpWfbtaMNEskaJ8Ytgxlv830gF62kHQzu5eJqMV6OqYADkrP2fGDhgInRs7U8cRqIg+A538VQOhFmXkrK27bm98EKdfKEtZMDbxTaHKQIzRU4lFKIY7EtIxaGsjRykHswB/+DCttJjhcAOT+8ziI/adOYh/a0Lg5VEU6shXpusfwcb7UEmWEw08MQGoP6Q4uhMjlOfyPG1S83Q6da72anNHB3UTH+ore/iGYdx4sRvEfGa6ijGM5PwgpveckgM2OpaftpOI5uVnXNvGzkau59YZiaU4R5THeoYVyOZYoW0azoTTXkJETB72iaReEMle9DgT+2mRln2u1qSjUyMPMG3p77VaiM8uZo/rAJMLIFol/po1DZAt9eRjF553Y3M092ISGW9sf4Ggc6PAGazha3pLoNg/AhVkqLGG3WlIFI0KuOJ5RpnlgzeO4a1YgtERU8wBmLpN/Az4HIYjO0EjJhlqXoixdeIIK07xDZyRAwiUr2zUlCKBuWuAt58Yj26sNQcOo/0Uo17jI3T4C88hDFRQ5K17qw0G5s7jhw/+cTGmWL25GPXXUifkPbT63vpWJixIZ1eeNlh589BEQ4ZRemd7HFhkW+GQIx39snQaDjoDbxU272xt5zpNkn01Jni4RBz/UgKUe+qYvfwOyS1k2xlQUKBQVIZDT/UJcmUcLI8QgfARqgnEBZltrm5uLa2e239pOl8N7E4ym1m+ia81nKPzfB20sNMqEzZvFnvOsKnjhwSwF3aPimDul7DQs/VzcO4EHVmJCApiDjUg3nQ9WUAgSpfQmfdKAnqBfK1vUGi9otbK5niNri9lC7El+OfG3RI8ZFDPVSvQ/17V1lSWJV2Ol08sbG8sbF6YmPn1myHyMRmNrNibG3Qatq5t11vMEknYqRWhjULWfc9Kp9k0nfAhsIQNN3BLMb6/ZyeUe82EjxSZ4enGkz92TwJ+RZlkWK0pU8N7SAdC3xbJPosM2KFVVQHdmkovYyKlHbsTxDYW2cUQq0OpmYrp65W197wiIPejrQuOBzKMptOx5ubS+snVjc3V6fzpaqaGJMZiyyHMWIMYIw11hgDGBjA9NCGI40jDUmKc6i7cWjUjDyfO0tz3AiSwyyRviKKyWlgVDuhRqJT5XemQ1fb/ElAiEURW89hQjjozXPijIzuVO0KeKIfcjsxm3r2qj+nY1b9Xh2gO0v6CIcYJu86DxhWp6oIZjvkhJSysmWZzefjrenC5uby5ubydLZclguOucAaA2OYZzAwpimm0PxLszyMWqnd8ASSjp2hDDUFlNJdJKiScBtnEpC1SXQ8alvqZX9hRFEAf0CnIWrpMouCEWUaQJJhRYvoSqilxkikiaQqUpDgjpQFQuvmCcArZsLBZL2Bu+rdQmPa0Yj0Wj4ELf7gnClLUxT5bDaZzRams8XpdDKbL5TlpKxGlBGlmQNkc8maVdAagxigE/CgXhzNH7Tzypty1pGmRZ/pausZJvKvzrUL2EYj0yJDWYgWsVYzY6BDWrlOMakaQFhZMMRJO0JJzCIxAregMJFQfLIdMx6JTAW+WBcptZ7vYsV+cCcCXo1Brt9kBp5nbqtwcA6Vs1WZzct8Ph/P5uPZbDKbj+fzhaKcVNWIHFEyEVPPqDQWedZ2JXTG/oCBESMt8tJZ8oq0saNeI/VL65/yG5fCrKIrT6A4UaQHRtLfirWDcTBM0JuzwZB7QFoa6floIpX9hWo1ioyEo5b0RKIqHAL4kKoPVQOvJvmDGrJR5/vLhRrG7Q1V2/S+tkulc0RVmaqyVWnLMpsX49l8PJuPi2JSFJOiGrtqXLoRmdV+WgYQI9aYbIROiNMWqAYtYoZ6O9bPvh9dZYxROG6dhZp+fRhY1CEEpgsVrZ+g18rmd8T3j7/1dPbbqZV7ZebPhYRnBq3UZpLIbrepbzrswj/WGDziTLAgtU84/foUMqCOGfq7hD/vnxL9z6B1O23NoxtKnOLEsELlTFXZqjJVaasqL8qsKEZFkRfFeF5OqnJcVrlj5pgLbe2BWvdIGgPkMqp1fWivoIkK6i99GdtmE004arKL+jOYRh0ovTIUAEydkqDOP4xtUtNmCQG+1qSdgibeI1EHOEXNqg4b83RC6lW8wQgVDIh7A3kx020Z6GfUd2wtRURyYgGdCZMEI5siciGW0yVSIipfgMYtkgRpnIOrjHO2qmzlbFlmZZUVZVYUeVnkZZmXVV6WeeXGlcucsxQLMU3jGrq8ECYT24YBGKNJ2ubpdt0hzVwN24IjRrlJ1UNZjNQ7n+2PC9T8MzSTlLuvwKA9XLooAvRJawgc6BDJpCWkJFKR9sZmA4wth/Usqf4c3xuV+hl3g4W7FYS2sxC2nSRqvMTVU0F2IBl6kWE3iYJCJ46gs86ZypmqtGWVlWVWlqOyHBXluKzyqho5l1Uuq6rMucw5Q7FCQzZTXer737IiyG07UacbUddFgfb/u93cfbU/Lhi0YkHFLKhmn6YI6bMGSLA4gvEbMLbLNgwMbLtKOvuuUFSW0g+DQgx2rvfAAbIEb8AoS08gB/CjNb35DaJNsVU2qsU/FMAKlkRK0rRTkEBaiqEzjobOOtrK2arKqqr/p3O2cu3fq6xi7lxOWuesoyVrtSf6LYWmmwQWWdYWJt3zbR9F2xYE7SnV6wy6sK1s31pa1yioLOBH0I6VaXsvVVbQHSvaQ847FkXVQS3yZZozDDCmXiC9ZWXQu8qUJTS3K1+1p0sWAv4kkbBobwd2QBT9MEDIMQGIMFCX1idLVdkHz+Z7ylLKOYuC8zmLQooSZQnnQAc64wQkRAw7jxp0CjDWzKqxgNBKI+SX3hEDgIW3WWsq1heZBJAeelJf4GF0NXDePc125QAISzZ2r+r1BehG5PUYC3orWIhuIIE/m7qPXSIK+oCBgRgjbfSDXqHdxGogJIOQ8pz2q/1M0A6HbukiJAIN+weKWOWCtgeYUXwKeb/uMTUllz2Vo31Ops7NHGd0M2FhpMhM5eoZiF3DExjoNDqBjzE60VOro3+63Wbsg0Eno1XDTSl6ucCL7V0e4WUYKvNlm+q3f9WnBJXWCfDlK4AZAuqDXpIm+2kXR1sQ1eCIqGy0X4U1M6EfRziuLprYwObSa/jcBCqevrHBd8QIPL4UwKzZNkQ9XEyUSV0ObAxtVidxFpIZw8qKc4aVdYzGzETrUgz0pKZ2SZh+GSjTTwPjsfb1fupyBupER8L/Y598NMUt1LT5ZKUf7CRP6aLyMcWjRqlivyW6cqa9bGnOzQZFrYMHYt8N+AcNopaS4MN3L8wiaWv0KNTTj0jQoD5mPyQ2YeXiJZRNgmqssblhY7fa0HnG1mab9JxffKamP/Q9Ekdlh3X6LmiTtd5OtO16YJczwOPtgNQWhiacOlUQQld5TTsHkHOPR3kobTRKtz/aGJz6zbnWp1H94hBIm9si1sgzGMHlyezZBZl+injdtxKOfExKiaCGDwZNOL6GDJRoUDrEI4fbITttKmestZmQtvm2MY0bmqPHqUGFJnZPtYv/pPQHQXOe274BrDuIfZi8y1/En0vimxhp4g1BU8ZQE1HigO9zdm2FgERTmnhmKh4Q0Z9NHY7aHiJIiibhFQ3NXg869QLHlWbFZC21kB4GmiBZCD+dGWbuQkiuL4KoKbka2rHN6GtjjFPm3t18nkipAa+E7DBBKEl/VwuosNLHa51WA9FD9B5mfd+9Qs/f4pFIgD4rr1ZF4MCgDxT67KCoXnx/2LTKD+sDRa/xEBhMGaSEbvktGgZNcmQDwhd9uQpfZ7AI4pQ31dkXLD4E80DFGTH1czUWJjOun36olOWxFjfAQ7obbVRa1qcJgNKnIVYPsZ8WlADym1qYodhcVyQUpOlweIOgYbpeDWguoJvL3U2KjDUl6Nhu9lCLHxqjT4eEpQ57AzGGv6qrP7M0sw2Jja7po2wIJSueyjYlFIibQ+qmZ2MoTnIrFWFgrDjn6DSzo3oBNEZuVGTs1b3hpGJI1Pik1hb7EZESWvjpHB7ih+xBSUfP93qUUXfxBv0+NUFKAN1l6z/RVgTdmoDSxJmR7vLAECUffRHe+OdgjJcMa0SDKIEhPINBaRPqrxjKRFrgBA20bwxII0JjSRoHNdZVo2YhEawIJr/O9jJ1hAB82EahR2CFGTfa4NkDBu1i73RJPqGlcxUEM3HU++sKR984RbebFnHusDmYtlJRGgsnLeITHMCx42ekT0OYcao7mKksndGcNp2ZB2cFuV1j6EDDj8SoXIuLAaCtE43GLUpPItpWvdOfyKRaDYk14KezgRad0kpl+rlY7Pu5AWgtGoSEaXAmIowh9bcT7GB0uPqiA5OQ7zYlex/v2irONMHGdoGZynkAg+I0RU4pT+JQjSN1tTIkuxxU5A7Ro9u+DZJm6j3bht6NzvQvZdji6I19o1+bmwHaH+H0QgTiVIiGheGltj06wW4ZU9oUhDWbrrIjKGKlX06NILE+SXzyxcMO0cQC7agZZH864VKO0rHmAYHFhz7NQ+g61Xbu2z4llb3pXp6uZo1w2VBTydiYJa1hVkTzwMpksst+e/0AlMVeKLEWgPFhGKrm+6Z7YuC19PsdKMNKTR3tGsgHKePA0KJaS3olyYyGUvKE/wUG9m/ssyWAyRKiWQx4+mhCXw0fT/Su6MHbxPDT7CAFD5/RgGTzTozNF6F13fF1dPJ4DliAMujv78t9hHkTEik9PIo7aG1t1ZCxY6uvi1aQCxECyoEUTRFi/R1jWspFNWKKQTbJ9IEAxsVmltjBzaeKc8le1BrEzJRoL1qMiJtL4VnpJz0BoBCKqAFHwpovGOKuy1wO9NJJQpvkVVcI/QTisI0hb63E+ac7K7on99+29VDtUnDRxGCEGInWaBp6jUUy9Hz7G2rSAU93XWLI8ouDLkUx9UeqDLTJruiVMPQVxZJwtI6hNWhjA637RWJUrt/l6+FJXiu5P7iOFBcMiUQCFvJm4CmlVQdNAt6CDRqZ/KAxMOkXHFBa9XlDN2QtESAQzRClv5L0Z+4XR+Lxs7cU7v44dZsR5IIKXxc9WY/CoXojpg/8HtdtPRi5ffpCxNNfvPEiyUFyvudHeKwHj5ZRIRC1etPnHbW4k+IPz4wmAQ631IVXKOH7J1Kszggosa5cGp3Qo0Pj1v/ICM4MwEEpHbhKsLv0PrECG4Y7nPQXL5h+TTOyPyDSjYfb6tURX4sMSdXROLwmXQzC6WiB4YDfhQx/HI+3Xj1/P2/kV0LvjcT9wdAA2DZNMX4/RxgmERjgeB2O0U1jugIBty10GYKRWkCaEK9Dj+f0fzic99TDpHH7XHycE4nnntBLq6gcOycNBfkQagtGIEYGOkjhTh7nqvE6dtF74BBRO6L38kIwe74/+JuRWow5YtX8FGiQYQbqLM9S0hsgLDFEzoSgKCyJ47n23Smrlibo1x2MG6p9RA2ByVo/LBvpylo9CX8DKTlPArXzlxkTc1m1nYb/lUR0CQr2WLiHlCyT+vIQW1ZSnVOBp4nnycVevcXATk3fN5ptY0ADYYdyRCZ1pdQfPGLY/B0fwgO+dU+XunazRdttx8R2ZCiGYKiCEE8PnuR9YtWGmjIfgjRKPOZN/qSWfTOOcMF7mDi7Tkam4PaH3Hov22nDQ2Cb5fuiJvoX20fjzXiRlEE/w5xRKce9MxLRyO3QoDOy6vJywZYOUAK8Tqyg1rHnR4K7rPfot856OzgS3FLZjhF6nKfC45hiAOhH2MDkid4MX/AuajqJ3hYSocnaoyfKhRlsRabOxGQnonIGDI04+tULDvMjCC+U/aDyIFuU4behz2sl/NGifDaYGRnzjEykRtTPHgxCpbLLTuWXUcmAdHIL7yKUbaL/vv1xSSSpJel9ELX7GXV+59vkaYFuokiKvbl8h7fgGAESh21HIKeeTmo9IzWZHMkCAJ6P21Ayxy72eHWxf+MRf5q7vF7vBGlMUFKgQXrxBqkSOtsdyrBtUHC3uiHO1Oo5hE+OiYaPGJSJnIDpRbgBb7pE2iW+q6I3wAT9BasFY1LjOcKTCUMkAf0Kn1HEZgxk0KsAqawl+zqKXokVuKGCKQxgYKpcD5Ey0TMRNwOHTsj0M3EJK9F+mDe9aM9or5PeiQMwPJd5V5kBvXq+Rel7GNBHtwblFaB0uJ73hqEazfi4U/QYglIScaIhUXhgM1Mz3bHY3+Eo9OmJT4hBbo+CQJRmh7ePqUIFnmfVYOTR03GguU+EOArC+JF4LtFURqZIue6uMKjglA9dZwqgMU2mcxZJkLUcNqJMILYmsWZTqXWKrQqWqXrAiFyV/a4+r95PxnVNayL2akX8IRFNRfcs/D1rW0ThJzFTIjSMCBNMJLxcUvmyd1SgL3wQoiHQHh/e9VAGbV470X8wqbFPM6NEh0jkDIhBYWrzFhcQeeH7Ikn1bg/PwS9SgjjB7W4rxUMMY5MhwJcyIspbk6cx/ZchAbFTYUrBORzU/4w+1HBe7zHInckwPWl4N4oo5LopAxRpLf4IBrFx24F5jCz84NfJCKuV0GwlOEF8R2gKh4alqqwOaUvhPmbFKim92nSG7wfYEEVlX9+LADG8QFXKa/R/CEOPDHYZsSoxKjgYO6IopscdwWco0/UeU+mDqvz1jyLyrgzvGDzNJhOJTcDKJn691w7rb319hIRhP1mmD42MDQEr7b6e5iskpM8icC1hdQyPiEEKSu8OW8QHExDeOSbZvnb9NVmz5zatu0kI/0uJlIEJMpnJxg+viWooJWVU8SoxbJxvNQ7Gg5GQgX944FYa+y215CvjqURqckjAoSfp71AUwuBCtO+Snyt4EBYD5CtonwvLYa/NXHrLGyTOV6QWaJjTE0kGtXPO8jcAw4sLg1rUfpy8+b70DilwoL3zCerUT0fMEDSqFi2216EwXJn+2dYPvwymfDCRhYJ+77H4LOI2FwLf29+nwzgQ48FURZ6gjkXQVn/w9QlkiHohOb5lMBGJ0Z1UVcAIKEx0FgRAJxDyYkgvgvDwbZGFLMy2/JoQg+bAIbsvnigvlasiOkS7CW5kxKwibfzLu1RLKW2W1+xCT2OXONShS4lU9E4d5PS6JBXyyrvWCtQHT4SdJgcoIB6Zpc/CQLHLpBNrmDqTfkihBO5fxivpQ4STaTEF2LRxqPku9FLxFNEbYHeaTIZaLvHjQep83x6vDNljlSsEDC/gz/uI8hqvl5NhEYRtkBL4uT5DvCGsS3pSv+PiGXzkgA7012FKqD8AD1IFm0Tu0do+NWp3RBEkPIc6h4lg+nbjOtY3GyK0dk8wVb6Pur8EjZeFEYmBZLpggz8gDTqTD3xpJJQN+O2M7UWayNoqRawHLrkSFb39ffUVozFN6vktmr4hUutwY1MUL0K0fU8Mp9DhLs+1buaOWtl1tpp1vozR3kRY4qUtQRMuQPrzhrMykhccmBUPljmIzzP/71H3VTLqDI7mUCcLUgGJQfiJXhdoDzF4DPv96NHrAd3Rl67aoMeqIjmcNOw0SiCTMc9d/24DSGYM6Aw8BqYBQgE/J+sbOj1fAoqI87rB03C1P8HNr87jNqMgMnefDaopgN4TDUDYwM24e3OjfhKd4B99uQ7dKNEFdkCjbYyOuIbncF2jDIlWnonYyUExz4iqxG0cdiNELqwL2fTuhTqVPvKLKG+lZGLVNmj//xjdTy2f51jJAAAAAElFTkSuQmCC";
