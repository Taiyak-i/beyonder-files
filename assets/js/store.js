/*
 * Character storage. All characters live in the browser's localStorage
 * under one key, so they stay on this computer and work offline.
 */
window.Store = (function () {
  "use strict";

  var KEY = "beyonder-file-characters";
  var LAST_KEY = "beyonder-file-last";
  var OLD_KEY = "beyonder-sheet-v1"; // single-character format from the first version
  var VERSION_KEY = "beyonder-file-version";
  var VERSION = 6;   // bump whenever the saved data gains new fields
  var memory = {};   // fallback if storage is blocked
  var locked = false; // true when a newer copy of the app is in use

  function defaults() {
    var d = {
      id: "",
      charName: "", player: "", codeName: "",
      pathway: window.PATHWAYS[0].id, sequence: "10",
      organizations: [],
      speed: 30,
      armor: { type: "none", shield: false, bonus: 0, base: 10, dex: "full" },
      hpCur: 4, hpTemp: 0,
      resistances: "", immunities: "", vulnerabilities: "",
      spCur: 0,
      sanity: 100, digestion: 0,
      abilitiesText: "", acting: "", notes: "",
      inventoryItems: [], artifacts: [], money: [],
      attacks: [{ name: "", ability: "str", prof: true, collapsed: false }],
      deathSaves: { success: 0, fail: 0 },
      conditions: {}, exhaustion: 0,
      formulas: {},   // { pathwayId: { seq: { revealed: true, got: { m0: true, s2: true, r: true } } } }
      mods: {}, saveProf: {},
      skillCheck: { ability: "str", prof: false, exp: false, extra: "" },
      created: Date.now(), updated: Date.now()
    };
    window.ABILITIES.forEach(function (a) { d.mods[a.id] = 0; d.saveProf[a.id] = false; });
    return d;
  }

  function isObj(v) { return v && typeof v === "object" && !Array.isArray(v); }

  /* Fill in missing fields and convert older formats. */
  function normalize(data) {
    var d = defaults();
    data = isObj(data) ? data : {};
    Object.keys(data).forEach(function (k) {
      if (isObj(data[k]) && isObj(d[k])) d[k] = Object.assign(d[k], data[k]);
      else d[k] = data[k];
    });
    if (!Array.isArray(d.organizations)) d.organizations = [];
    if (typeof data.organization === "string" && data.organization.trim() && !Array.isArray(data.organizations)) {
      d.organizations = [{ name: data.organization.trim(), role: "" }];
    }
    if (data.honorific && !data.codeName) d.codeName = data.honorific;
    ["inventoryItems", "artifacts", "attacks", "money"].forEach(function (k) {
      if (!Array.isArray(d[k])) d[k] = [];
    });
    // Older versions kept inventory as one text box: keep it as a single item.
    if (typeof data.inventory === "string" && data.inventory.trim() && !Array.isArray(data.inventoryItems)) {
      d.inventoryItems = [{ name: "Inventory notes", desc: data.inventory.trim() }];
    }
    // Older versions stored ability scores (10, 14…): convert them to modifiers.
    if (isObj(data.scores) && !isObj(data.mods)) {
      Object.keys(data.scores).forEach(function (k) {
        var sc = Number(data.scores[k]);
        d.mods[k] = isFinite(sc) ? Math.floor((sc - 10) / 2) : 0;
      });
    }
    // Intelligence and Wisdom became Mind: keep the better modifier and either save proficiency.
    var MERGE = window.ABILITY_MERGE || {};
    var hadNew = isObj(data.mods) ? data.mods : {};
    Object.keys(MERGE).forEach(function (oldId) {
      var to = MERGE[oldId];
      if (oldId in d.mods && !(to in hadNew)) {
        var v = Number(d.mods[oldId]) || 0;
        if (!d.__merged || !d.__merged[to]) { d.mods[to] = v; d.__merged = d.__merged || {}; d.__merged[to] = true; }
        else d.mods[to] = Math.max(Number(d.mods[to]) || 0, v);
      }
      if (isObj(data.saveProf) && data.saveProf[oldId]) d.saveProf[to] = true;
      delete d.mods[oldId]; delete d.saveProf[oldId];
    });
    delete d.__merged;
    d.attacks.forEach(function (a) { if (a && MERGE[a.ability]) a.ability = MERGE[a.ability]; });
    if (!isObj(d.skillCheck)) d.skillCheck = defaults().skillCheck;
    if (MERGE[d.skillCheck.ability]) d.skillCheck.ability = MERGE[d.skillCheck.ability];
    delete d.skills;
    window.ABILITIES.forEach(function (a) {
      var m = Math.round(Number(d.mods[a.id]) || 0);
      d.mods[a.id] = Math.max(window.MOD_MIN, Math.min(window.MOD_MAX, m));
    });
    // Older versions typed AC by hand: keep that number as custom armor (no Dexterity) if it differs.
    if (!isObj(data.armor) && data.ac != null && data.ac !== "") {
      var oldAc = Number(data.ac);
      if (isFinite(oldAc) && oldAc !== 10 + d.mods.dex) d.armor = { type: "custom", shield: false, bonus: 0, base: oldAc, dex: "none" };
    }
    if (!window.ARMOR.some(function (a) { return a.id === d.armor.type; })) d.armor.type = "none";
    d.money = d.money.filter(isObj);
    delete d.ac;
    delete d.spMax;
    delete d.hpMax;
    delete d.scores;
    delete d.organization;
    delete d.honorific;
    delete d.inventory;
    d.sequence = String(d.sequence);
    if (!window.PATHWAYS.some(function (p) { return p.id === d.pathway; })) d.pathway = window.PATHWAYS[0].id;
    return d;
  }

  var broken = false;  // true once the browser refuses to keep our data
  var hooks = { saved: [], removed: [] };

  function readAll() {
    if (broken) return memory;
    try {
      var raw = localStorage.getItem(KEY);
      memory = raw ? JSON.parse(raw) : {};
    } catch (e) { broken = true; }
    return memory;
  }
  /* Write, then read back to make sure the browser really kept it. */
  function writeAll(all) {
    memory = all;
    if (locked) return false;
    try {
      var json = JSON.stringify(all);
      localStorage.setItem(KEY, json);
      if (localStorage.getItem(KEY) === json) return true;
    } catch (e) { /* fall through */ }
    broken = true;  // keep working from memory for this visit
    return false;
  }
  function fire(kind, c) {
    if (locked) return;
    hooks[kind].forEach(function (fn) { try { fn(c); } catch (e) { /* ignore */ } });
  }
  function on(kind, fn) { hooks[kind].push(fn); }

  /* Can this page use the browser's storage at all? */
  function available() {
    try {
      var k = "beyonder-file-test";
      localStorage.setItem(k, "1");
      var ok = localStorage.getItem(k) === "1";
      localStorage.removeItem(k);
      return ok;
    } catch (e) { return false; }
  }

  /* Record which version of the app is in use. Returns false (and stops
     saving) if a newer version has already been used in this browser. */
  function claimVersion() {
    try {
      var v = Number(localStorage.getItem(VERSION_KEY) || 0);
      if (v > VERSION) { locked = true; return false; }
      localStorage.setItem(VERSION_KEY, String(VERSION));
    } catch (e) { /* ignore */ }
    return true;
  }
  function lock() { locked = true; }

  /* The raw saved copy, without filling in defaults. */
  function raw(id) { return readAll()[id] || null; }

  /* Show or hide the red warning bar at the top of the page. */
  var dismissed = "";  // the warning the player closed (stays hidden until a different one appears)
  function warn(message) {
    var bar = document.getElementById("storage-warning");
    if (!bar) return;
    message = message || "";
    document.getElementById("storage-warning-text").textContent = message;
    bar.hidden = !message || message === dismissed;
  }
  function dismissWarning() {
    var bar = document.getElementById("storage-warning");
    dismissed = document.getElementById("storage-warning-text").textContent;
    bar.hidden = true;
  }
  function uid() { return "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  function create(data) {
    var c = normalize(data ? JSON.parse(JSON.stringify(data)) : {});
    c.id = uid();
    c.created = c.updated = Date.now();
    c.appVersion = VERSION;
    var all = readAll(); all[c.id] = c; writeAll(all);
    fire("saved", c);
    return c;
  }

  /* Merge a character read from a file. Keeps its id so the same character
     from another computer updates instead of duplicating.
     Returns { char, action: "added" | "updated" | "local-newer" | "same" }. */
  function upsert(data) {
    if (!isObj(data)) throw new Error("Not a character");
    if (!data.id) return { char: create(data), action: "added" };
    var all = readAll(), existing = all[data.id], action;
    var incoming = normalize(JSON.parse(JSON.stringify(data)));
    incoming.updated = Number(data.updated) || 0;
    if (!existing) action = "added";
    else if (incoming.updated > (existing.updated || 0)) action = "updated";
    else return { char: normalize(existing), action: existing.updated > incoming.updated ? "local-newer" : "same" };
    all[incoming.id] = incoming; writeAll(all);
    return { char: incoming, action: action };
  }
  function get(id) {
    var c = readAll()[id];
    return c ? normalize(c) : null;
  }
  function put(c) {
    c.updated = Date.now();
    c.appVersion = VERSION;
    var all = readAll(); all[c.id] = c;
    var ok = writeAll(all);
    fire("saved", c);
    return ok;
  }
  function remove(id) {
    var all = readAll(), c = all[id];
    delete all[id]; writeAll(all);
    if (c) fire("removed", c);
    if (getLast() === id) setLast("");
  }
  function list() {
    var all = readAll();
    return Object.keys(all).map(function (k) { return normalize(all[k]); })
      .sort(function (a, b) { return b.updated - a.updated; });
  }
  function getLast() { try { return localStorage.getItem(LAST_KEY) || ""; } catch (e) { return ""; } }
  function setLast(id) { try { localStorage.setItem(LAST_KEY, id); } catch (e) { /* ignore */ } }

  /* File name for a character (without .json): its name, letters/digits/spaces only. */
  function fileName(c) {
    var n = String(c.charName || "").replace(/[^\w\- ]+/g, "").replace(/\s+/g, " ").trim();
    return n || "Unnamed Beyonder";
  }

  function download(c) {
    var blob = new Blob([JSON.stringify(c, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = fileName(c) + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  /* Bring over a character saved by the first version of the sheet. */
  (function migrate() {
    try {
      var old = localStorage.getItem(OLD_KEY);
      if (old && Object.keys(readAll()).length === 0) {
        var c = create(JSON.parse(old));
        setLast(c.id);
      }
    } catch (e) { /* ignore */ }
  })();

  return {
    KEY: KEY, VERSION_KEY: VERSION_KEY, VERSION: VERSION,
    available: available, claimVersion: claimVersion, lock: lock, raw: raw, warn: warn, dismissWarning: dismissWarning,
    isLocked: function () { return locked; },
    isBroken: function () { return broken; },
    on: on, upsert: upsert, fileName: fileName,
    defaults: defaults, normalize: normalize, create: create, get: get, put: put,
    remove: remove, list: list, getLast: getLast, setLast: setLast, download: download
  };
})();
