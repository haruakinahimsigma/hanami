const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const rnd = (a, b) => a + Math.random() * (b - a);

/* ---------- Icons (line style, no emoji) ---------- */
const ICONS = {
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  play: '<polygon points="7 4 20 12 7 20 7 4" fill="currentColor"/>',
  pause: '<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>',
  prev: '<polygon points="19 20 9 12 19 4 19 20" fill="currentColor"/><line x1="5" y1="19" x2="5" y2="5"/>',
  next: '<polygon points="5 4 15 12 5 20 5 4" fill="currentColor"/><line x1="19" y1="5" x2="19" y2="19"/>',
  left: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
  right: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  reload: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  camera: '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
};
const ic = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg>`;
$$("[data-i]").forEach((e) => (e.innerHTML = ic(e.dataset.i)));

/* ---------- Themes ---------- */
const THEMES = {
  sakura:   { name: "Sakura",   accent: "#ff9ec7", bg1: "#44204a", bg2: "#150f1b", glow: "#ff7eb6", glow2: "#b57bff", petals: ["#ffb7d5", "#ff9ec7", "#ffd9e8"], bark: "#4a2c2a", bloom: ["#ffb7d5", "#ff9ec7", "#ffd1e3", "#ffc2dc"], particles: "petals", lights: false, treeStyle: "theme" },
  midnight: { name: "Midnight", accent: "#8ab4ff", bg1: "#1a2b5c", bg2: "#080b17", glow: "#5b8cff", glow2: "#8a5bff", petals: ["#b9d0ff", "#8ab4ff", "#dbe7ff"], bark: "#1d2442", bloom: ["#a9c2ff", "#86a8ff", "#cddcff"], particles: "petals", lights: false, treeStyle: "theme" },
  aurora:   { name: "Aurora",   accent: "#6ef3c5", bg1: "#0d4a4a", bg2: "#061214", glow: "#2dffc0", glow2: "#7b5bff", petals: ["#b6ffe6", "#6ef3c5", "#c9b8ff"], bark: "#16363a", bloom: ["#8ffbd6", "#6ef3c5", "#b79bff"], particles: "petals", lights: false, treeStyle: "theme" },
  sunset:   { name: "Sunset",   accent: "#ffa36b", bg1: "#64303f", bg2: "#1a0f14", glow: "#ff7a45", glow2: "#ff4f8b", petals: ["#ffd0a8", "#ffa36b", "#ffb4c4"], bark: "#3d2420", bloom: ["#ffb98a", "#ff9a6b", "#ffc7b0"], particles: "petals", lights: false, treeStyle: "theme" },
  matcha:   { name: "Matcha",   accent: "#a8d98a", bg1: "#2d4a30", bg2: "#0e1610", glow: "#8fe06a", glow2: "#e8f58a", petals: ["#d7f2c0", "#a8d98a", "#f0f7d0"], bark: "#3b2f22", bloom: ["#c5e8a8", "#a8d98a", "#e4f5c8"], particles: "petals", lights: false, treeStyle: "theme" },
  lavender: { name: "Lavender", accent: "#c4a1ff", bg1: "#43306e", bg2: "#130f20", glow: "#a77bff", glow2: "#ff8fd0", petals: ["#e3d2ff", "#c4a1ff", "#f1e8ff"], bark: "#33243f", bloom: ["#d9c2ff", "#c4a1ff", "#eadbff"], particles: "petals", lights: false, treeStyle: "theme" },
  cocoa:    { name: "Cocoa",    accent: "#e8b27a", bg1: "#5a3624", bg2: "#17100c", glow: "#ffb15c", glow2: "#ff7a5c", petals: ["#f3d5b0", "#e8b27a", "#ffe6c8"], bark: "#3a2418", bloom: ["#f1c797", "#e8b27a", "#ffd9b0"], particles: "petals", lights: false, treeStyle: "theme" },
  winter:   { name: "Winter",   accent: "#9fd4ff", bg1: "#1d3a5e", bg2: "#0a111c", glow: "#7fc4ff", glow2: "#c0a8ff", petals: ["#fff"], bark: "#5b5666", bloom: ["#fff"], particles: "snow", lights: false, treeStyle: "white" },
  christmas:{ name: "Christmas",accent: "#ff5c6c", bg1: "#14402a", bg2: "#0b1510", glow: "#ff4d5e", glow2: "#ffd24d", petals: ["#fff"], bark: "#5b5666", bloom: ["#fff"], particles: "snow", lights: true, treeStyle: "white", greet: "Happy holidays" },
};

/* ---------- Settings ---------- */
const DEFAULTS = { theme: "sakura", accent: "", particles: "petals", amount: 45, speed: 1, size: 1, wind: 1, trees: 2, treeStyle: "theme", treeSize: 1, glow: 60, ambient: true, lights: false, engine: "https://duckduckgo.com/?q=", title: "", cloak: "off" };
let S = { ...DEFAULTS, ...JSON.parse(localStorage.getItem("hanami") || "{}") };
if (!THEMES[S.theme]) S.theme = "sakura";
const save = () => localStorage.setItem("hanami", JSON.stringify(S));
const T = () => THEMES[S.theme];

const CLOAKS = { off: null, google: ["Google", "google.com"], docs: ["Untitled document - Google Docs", "docs.google.com"], drive: ["My Drive - Google Drive", "drive.google.com"], wiki: ["Wikipedia", "wikipedia.org"] };
function applyTheme() {
  const t = T(), r = document.documentElement.style;
  r.setProperty("--accent", S.accent || t.accent);
  r.setProperty("--bg1", t.bg1); r.setProperty("--bg2", t.bg2);
  r.setProperty("--glow", t.glow); r.setProperty("--glow2", t.glow2);
  r.setProperty("--g", S.glow / 100);
  document.body.classList.toggle("noambient", !S.ambient);
  document.body.classList.toggle("lights", !!S.lights);
  const c = CLOAKS[S.cloak];
  document.title = c ? c[0] : S.title || "Hanami";
  $("#fav").href = c ? `https://www.google.com/s2/favicons?domain=${c[1]}&sz=64`
    : "data:image/svg+xml," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><circle cx='16' cy='16' r='12' fill='${S.accent || t.accent}'/></svg>`);
  tick();
}

const SCHEMA = [
  { t: "Theme", themes: true },
  { t: "Scene", items: [
    { k: "particles", l: "Falling", type: "select", o: [["petals", "Petals"], ["snow", "Snow"], ["both", "Petals and snow"], ["off", "Off"]] },
    { k: "amount", l: "Amount", type: "range", min: 0, max: 250, step: 1 },
    { k: "speed", l: "Speed", type: "range", min: 0.2, max: 4, step: 0.1, u: "x" },
    { k: "size", l: "Size", type: "range", min: 0.5, max: 2.5, step: 0.1, u: "x" },
    { k: "wind", l: "Sway and wind", type: "range", min: 0, max: 4, step: 0.1, u: "x" } ] },
  { t: "Trees", items: [
    { k: "trees", l: "Number of trees", type: "range", min: 0, max: 4, step: 1 },
    { k: "treeStyle", l: "Hanamis", type: "select", o: [["theme", "Theme colors"], ["white", "White sakura (snowy)"]] },
    { k: "treeSize", l: "Tree size", type: "range", min: 0.6, max: 1.8, step: 0.1, u: "x" } ] },
  { t: "Atmosphere", items: [
    { k: "glow", l: "Glow", type: "range", min: 0, max: 100, step: 1, u: "%" },
    { k: "ambient", l: "Ambient light", type: "toggle" },
    { k: "lights", l: "Fairy lights", type: "toggle" },
    { k: "accent", l: "Accent color", type: "color" } ] },
  { t: "Browser", items: [
    { k: "engine", l: "Search engine", type: "select", o: [["https://duckduckgo.com/?q=", "DuckDuckGo"], ["https://www.google.com/search?q=", "Google"], ["https://www.bing.com/search?q=", "Bing"], ["https://search.brave.com/search?q=", "Brave"]] },
    { k: "cloak", l: "Tab cloak (title and icon)", type: "select", o: [["off", "Off"], ["google", "Google"], ["docs", "Google Docs"], ["drive", "Google Drive"], ["wiki", "Wikipedia"]] },
    { k: "title", l: "Custom tab title (when cloak is off)", type: "text" } ] },
];

function onChange(k) {
  applyTheme();
  if (["trees", "treeStyle", "treeSize"].includes(k)) buildTrees();
  if (["particles", "amount"].includes(k)) initParticles();
  if (k === "lights") buildLights();
}

function renderSettings() {
  const root = $("#settingsBody"); root.innerHTML = "";
  SCHEMA.forEach((sec) => {
    const box = document.createElement("div"); box.className = "sec"; box.innerHTML = `<h3>${sec.t}</h3>`;
    if (sec.themes) {
      const g = document.createElement("div"); g.className = "themes";
      Object.entries(THEMES).forEach(([id, t]) => {
        const b = document.createElement("button"); b.className = "theme"; b.dataset.id = id;
        b.style.setProperty("--a", t.accent); b.style.background = `linear-gradient(135deg,${t.bg1},${t.bg2})`;
        b.innerHTML = `<i></i>${t.name}`; b.onclick = () => pickTheme(id); g.append(b);
      });
      box.append(g);
    } else sec.items.forEach((it) => {
      const row = document.createElement("label"); row.className = "set"; row.innerHTML = `<span>${it.l}</span>`;
      const wrap = document.createElement("div"); wrap.className = "ctl";
      let c;
      if (it.type === "select") {
        c = document.createElement("select");
        it.o.forEach(([v, n]) => c.append(new Option(n, v)));
      } else {
        c = document.createElement("input");
        c.type = it.type === "toggle" ? "checkbox" : it.type;
        if (it.type === "toggle") c.className = "sw";
        if (it.type === "range") { c.min = it.min; c.max = it.max; c.step = it.step; }
        if (it.type === "text") c.placeholder = "Hanami";
      }
      c.dataset.k = it.k; c.dataset.u = it.u || "";
      let out;
      if (it.type === "range") { out = document.createElement("output"); wrap.append(c, out); } else wrap.append(c);
      if (it.type === "color") {
        const auto = document.createElement("button"); auto.type = "button"; auto.className = "mini"; auto.textContent = "Theme";
        auto.onclick = () => { S.accent = ""; save(); onChange("accent"); syncControls(); }; wrap.append(auto);
      }
      c.oninput = () => {
        S[it.k] = it.type === "toggle" ? c.checked : it.type === "range" ? +c.value : c.value;
        save(); onChange(it.k); if (out) out.textContent = fmt(c);
      };
      row.append(wrap); box.append(row);
    });
    root.append(box);
  });
  const reset = document.createElement("button"); reset.className = "danger"; reset.textContent = "Reset to defaults";
  reset.onclick = () => { S = { ...DEFAULTS }; save(); fullRefresh(); }; root.append(reset);
  syncControls();
}
const fmt = (c) => (+c.value).toFixed(c.step < 1 ? 1 : 0) + (c.dataset.u === "%" ? "%" : c.dataset.u === "x" ? "x" : "");
function syncControls() {
  $$("[data-k]").forEach((c) => {
    const v = S[c.dataset.k];
    if (c.type === "checkbox") c.checked = !!v;
    else if (c.type === "color") c.value = v || T().accent;
    else c.value = v;
    if (c.type === "range" && c.nextElementSibling) c.nextElementSibling.textContent = fmt(c);
  });
  $$(".theme").forEach((b) => b.classList.toggle("on", b.dataset.id === S.theme));
}
function pickTheme(id) {
  const t = THEMES[id]; S.theme = id; S.accent = ""; S.particles = t.particles; S.lights = t.lights; S.treeStyle = t.treeStyle;
  save(); fullRefresh();
}
function fullRefresh() { applyTheme(); buildTrees(); buildLights(); initParticles(); syncControls(); }

/* ---------- Navigation ---------- */
let view = "home";
function show(v) {
  view = v;
  $$(".view").forEach((s) => s.classList.toggle("active", s.id === v));
  $$("nav button").forEach((b) => b.classList.toggle("active", b.dataset.view === v));
  document.body.classList.toggle("inbrowser", v === "browser");
  initParticles();
}
$$("nav button").forEach((b) => (b.onclick = () => show(b.dataset.view)));

/* ---------- Home ---------- */
function tick() {
  const d = new Date(), h = d.getHours();
  $("#clock").textContent = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const hello = T().greet || (h < 5 ? "Still up" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening");
  $("#greet").textContent = hello + "   /   " + d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
}
setInterval(tick, 10000);

[["YouTube", "https://www.youtube.com", "play"], ["Instagram", "https://www.instagram.com", "camera"], ["Reddit", "https://www.reddit.com", "chat"],
 ["Wikipedia", "https://www.wikipedia.org", "book"], ["GitHub", "https://github.com", "code"]].forEach(([n, u, i]) => {
  const b = document.createElement("button"); b.className = "tile";
  b.innerHTML = `<span class="ic">${ic(i)}</span>${n}`; b.onclick = () => go(u); $("#tiles").append(b);
});

/* ---------- Proxy (Scramjet v2 + service worker + Wisp) ---------- */
const frameReady = initBootstrap().then((controller) =>
  controller.createFrame($("#sj-frame"), {
    plugins: [
      new $scramjetUtils.HttpCachePlugin(),
      new $scramjetUtils.UrlWatcherPlugin((url) => { $("#url").value = url; }),
      new $scramjetUtils.CatchEscapedLinksPlugin((url) => new URL(`/?goto=${encodeURIComponent(url.href)}`, location.origin)),
    ],
  })
);
frameReady.catch((e) => console.error("Proxy failed to start:", e));

function toUrl(input) {
  input = input.trim();
  if (/^https?:\/\//i.test(input)) return input;
  if (/^[^\s]+\.[a-z]{2,}(\/.*)?$/i.test(input)) return "https://" + input;
  return S.engine + encodeURIComponent(input);
}
function go(input) { if (!input.trim()) return; show("browser"); frameReady.then((f) => f.go(toUrl(input))); }
$("#homeSearch").onsubmit = (e) => { e.preventDefault(); go($("#homeInput").value); };
$("#bar").onsubmit = (e) => { e.preventDefault(); go($("#url").value); };
const nav = (fn) => frameReady.then((f) => (f[fn] ? f[fn]() : $("#sj-frame").contentWindow.history[fn === "reload" ? "go" : fn](0)));
$("#back").onclick = () => nav("back"); $("#fwd").onclick = () => nav("forward"); $("#reload").onclick = () => nav("reload");
const gotoParam = new URLSearchParams(location.search).get("goto");
if (gotoParam) go(gotoParam);

/* ---------- Trees (procedural, any number, blossom or white sakura) ---------- */
const mulberry = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
function genTree(seed, white) {
  const rng = mulberry(seed), ns = "http://www.w3.org/2000/svg", t = T();
  const bark = white ? "#5b4f58" : t.bark;
  const colors = white ? ["#ffffff", "#f4f7ff", "#e9f0ff", "#fff3f8"] : t.bloom;
  const svg = document.createElementNS(ns, "svg"); svg.setAttribute("viewBox", "0 0 400 300");
  const branches = [];
  (function br(x, y, a, len, w, d) {
    if (d < 0 || len < 14) return;
    const pts = [[x, y]]; let cx = x, cy = y, ang = a;
    for (let i = 0; i < Math.ceil(len / 13); i++) {
      ang += (rng() - 0.5) * 0.45 + (Math.PI / 2 - ang) * 0.03;
      cx += Math.cos(ang) * 13; cy += Math.sin(ang) * 13; pts.push([cx, cy]);
    }
    branches.push({ pts, w, d });
    for (let k = 0; k < (d > 1 ? 3 : 2); k++) {
      const p = pts[Math.floor(pts.length * (0.3 + rng() * 0.65))];
      br(p[0], p[1], ang + (rng() < 0.5 ? -1 : 1) * (0.5 + rng() * 0.8), len * (0.5 + rng() * 0.2), w * 0.62, d - 1);
    }
  })(410, 18 + rng() * 30, Math.PI * (0.86 + rng() * 0.06), 220, 7, 3);
  const smooth = (p) => {
    let s = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
    for (let i = 1; i < p.length - 1; i++) s += `Q${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${((p[i][0] + p[i + 1][0]) / 2).toFixed(1)} ${((p[i][1] + p[i + 1][1]) / 2).toFixed(1)}`;
    const l = p[p.length - 1]; return s + `L${l[0].toFixed(1)} ${l[1].toFixed(1)}`;
  };
  let html = "", snow = "", bloom = "";
  branches.forEach(({ pts, w, d }) => {
    const dd = smooth(pts);
    html += `<path d="${dd}" fill="none" stroke="${bark}" stroke-width="${w}" stroke-linecap="round"/>`;
    if (white) snow += `<path d="${dd}" fill="none" stroke="#fff" stroke-width="${(w * 0.55).toFixed(1)}" stroke-linecap="round" stroke-dasharray="${(8 + w * 2).toFixed(0)} 7" transform="translate(0 ${(-w * 0.42).toFixed(1)})" opacity=".92"/>`;
    if (d === 3 && rng() > 0.25) return;
    pts.forEach((p, i) => {
      if (!i) return;
      for (let n = 0; n < (d <= 1 ? 2 : 1); n++) {
        bloom += `<use href="#fl" transform="translate(${(p[0] + rng() * 24 - 12).toFixed(1)} ${(p[1] + rng() * 24 - 12).toFixed(1)}) rotate(${(rng() * 72) | 0}) scale(${(0.6 + rng() * 0.7).toFixed(2)})" style="color:${colors[(rng() * colors.length) | 0]}" opacity=".92"/>`;
      }
    });
  });
  svg.innerHTML = html + snow + bloom;
  return svg;
}
function buildTrees() {
  const box = $("#trees"); box.innerHTML = "";
  for (let i = 0; i < S.trees; i++) {
    const d = document.createElement("div"), back = i >= 2, left = i % 2 === 1;
    d.className = "tree";
    d.style.cssText = `width:${(back ? 380 : 560) * S.treeSize}px;${left ? "left" : "right"}:${back ? "13%" : "0"};top:${back ? "-2%" : "0"};opacity:${back ? 0.8 : 1};transform:${left ? "scaleX(-1)" : "none"}`;
    d.append(genTree(11 + i * 37, S.treeStyle === "white")); box.append(d);
  }
}

/* ---------- Fairy lights ---------- */
function buildLights() {
  const el = $("#lights"); el.innerHTML = ""; document.body.classList.toggle("lights", !!S.lights);
  if (!S.lights) return;
  const W = innerWidth, n = Math.max(2, Math.ceil(W / 170)), sw = W / n, cols = ["#ff4d5e", "#ffd24d", "#4dd2ff", "#6dff8a", "#ff9ec7"];
  let s = `<svg width="${W}" height="72">`, k = 0;
  for (let i = 0; i < n; i++) {
    const x0 = i * sw, x1 = x0 + sw, cx = (x0 + x1) / 2;
    s += `<path d="M${x0} 4Q${cx} 56 ${x1} 4" fill="none" stroke="#2a3a2e" stroke-width="1.6"/>`;
    const m = Math.max(3, Math.round(sw / 38));
    for (let j = 0; j < m; j++) {
      const t = (j + 0.5) / m, u = 1 - t, bx = u * u * x0 + 2 * u * t * cx + t * t * x1, by = u * u * 4 + 2 * u * t * 56 + t * t * 4, c = cols[k++ % cols.length];
      s += `<g class="bulb" style="animation-delay:${(Math.random() * 2.6).toFixed(2)}s"><rect x="${bx - 2}" y="${by - 1}" width="4" height="5" fill="#2a3a2e"/><ellipse cx="${bx}" cy="${by + 9}" rx="4.5" ry="6.5" fill="${c}" style="filter:drop-shadow(0 0 7px ${c})"/></g>`;
    }
  }
  el.innerHTML = s + "</svg>";
}
let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(buildLights, 200); });

/* ---------- Falling petals and snow ---------- */
const cv = $("#petals"), ctx = cv.getContext("2d");
let parts = [], raf = 0, last = 0;
function resize() { cv.width = innerWidth; cv.height = innerHeight; }
addEventListener("resize", resize); resize();
function mk(kind, top) {
  const p = { k: kind, x: rnd(0, cv.width), y: top ? -20 : rnd(0, cv.height), ph: rnd(0, 6.28), a: rnd(0.55, 0.95) };
  if (kind === "p") Object.assign(p, { s: rnd(6, 14), vy: rnd(0.5, 1.6), sw: rnd(0.5, 1.5), rot: rnd(0, 6.28), vr: rnd(-0.02, 0.02), c: T().petals[(Math.random() * T().petals.length) | 0] });
  else Object.assign(p, { s: rnd(1.2, 4.2), vy: rnd(0.5, 1.5), sw: rnd(0.3, 1) });
  return p;
}
function loop(now) {
  const dt = Math.min(3, (now - last) / 16.67); last = now;
  ctx.clearRect(0, 0, cv.width, cv.height);
  const sz = S.size, sp = S.speed, wd = S.wind;
  ctx.shadowBlur = 0;
  parts.forEach((p, i) => {
    p.ph += 0.02 * dt;
    p.x += (Math.sin(p.ph) * p.sw * wd + 0.3 * wd) * dt;
    p.y += p.vy * sp * dt;
    if (p.k === "p") p.rot += p.vr * sp * dt;
    if (p.y > cv.height + 20 || p.x > cv.width + 30) { parts[i] = mk(p.k, true); parts[i].x = rnd(-30, cv.width); return; }
    ctx.globalAlpha = p.a;
    if (p.k === "p") {
      const s = p.s * sz;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c; ctx.beginPath(); ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s, -s, s, s * 0.6, 0, s); ctx.bezierCurveTo(-s, s * 0.6, -s, -s, 0, -s); ctx.fill(); ctx.restore();
    } else {
      ctx.fillStyle = "#fff"; ctx.shadowColor = "#fff"; ctx.shadowBlur = S.glow * 0.1;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.s * sz, 0, 6.283); ctx.fill(); ctx.shadowBlur = 0;
    }
  });
  raf = requestAnimationFrame(loop);
}
function initParticles() {
  cancelAnimationFrame(raf);
  const on = S.particles !== "off" && S.amount > 0 && view !== "browser";
  cv.style.display = on ? "block" : "none";
  if (!on) return;
  const kinds = S.particles === "both" ? ["p", "s"] : [S.particles === "snow" ? "s" : "p"];
  parts = Array.from({ length: S.amount }, (_, i) => mk(kinds[i % kinds.length], false));
  last = performance.now(); raf = requestAnimationFrame(loop);
}

/* ---------- Music (SoundCloud / YouTube via yt-dlp, Spotify-style UI) ---------- */
const audio = $("#audio");
let src = "sc", tracks = [], cur = -1;
const mfmt = (s) => (isFinite(s) && s > 0 ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00");
$$(".tabs button").forEach((b) => (b.onclick = () => {
  src = b.dataset.src; $$(".tabs button").forEach((x) => x.classList.toggle("active", x === b));
  if ($("#musicInput").value.trim()) searchMusic();
}));
$("#musicSearch").onsubmit = (e) => { e.preventDefault(); searchMusic(); };
async function searchMusic() {
  const q = $("#musicInput").value.trim(); if (!q) return;
  $("#results").textContent = "Searching...";
  try {
    const j = await (await fetch(`/api/search?src=${src}&q=${encodeURIComponent(q)}`)).json();
    if (j.error) throw new Error(j.error);
    tracks = j; renderTracks();
  } catch (e) { $("#results").textContent = e.message; }
}
function renderTracks() {
  $("#results").innerHTML = "";
  if (!tracks.length) return ($("#results").textContent = "No results.");
  tracks.forEach((t, i) => {
    const r = document.createElement("div"); r.className = "row" + (i === cur ? " on" : "");
    r.innerHTML = `<img src="${t.thumb || ""}" alt=""><div><b></b><small></small></div><small>${mfmt(t.duration)}</small>`;
    r.querySelector("b").textContent = t.title; r.querySelectorAll("small")[0].textContent = t.artist;
    r.onclick = () => playTrack(i); $("#results").append(r);
  });
}
function playTrack(i) {
  if (!tracks[i]) return;
  cur = i; const t = tracks[i];
  audio.src = "/api/stream?url=" + encodeURIComponent(t.url); audio.play();
  $("#player").hidden = false; $("#pTitle").textContent = t.title; $("#pArtist").textContent = t.artist;
  $("#pArt").src = t.thumb || ""; $("#tDur").textContent = mfmt(t.duration); renderTracks();
}
$("#play").onclick = () => (audio.paused ? audio.play() : audio.pause());
$("#next").onclick = () => playTrack((cur + 1) % tracks.length);
$("#prev").onclick = () => playTrack((cur - 1 + tracks.length) % tracks.length);
$("#vol").oninput = (e) => (audio.volume = e.target.value); audio.volume = 0.8;
audio.onplay = () => ($("#play").innerHTML = ic("pause")); audio.onpause = () => ($("#play").innerHTML = ic("play"));
audio.onended = () => $("#next").click();
audio.ontimeupdate = () => {
  const d = tracks[cur]?.duration || audio.duration || 1;
  $("#prog").value = audio.currentTime / d; $("#tCur").textContent = mfmt(audio.currentTime);
};

/* ---------- Start ---------- */
renderSettings();
fullRefresh();
