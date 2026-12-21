/*
 * The character sheet view: binds the page to one character at a time.
 */
window.Sheet = (function () {
  "use strict";

  var PATHWAYS = window.PATHWAYS, ABILITIES = window.ABILITIES;
  var CONDITIONS = window.CONDITIONS, EXHAUSTION = window.EXHAUSTION;
  var PROF = window.PROFICIENCY_BY_SEQUENCE;
  var ch = null;         // the character currently open
  var built = false;
  var saveTimer;
  var attackEls = [];    // live elements for Hit Bonus / Save DC entries

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function input(type, cls, placeholder, label) {
    var i = document.createElement("input");
    i.type = type;
    if (cls) i.className = cls;
    if (placeholder) i.placeholder = placeholder;
    if (label) i.setAttribute("aria-label", label);
    return i;
  }
  function iconBtn(cls, html, title) {
    var b = el("button", "icon-btn " + cls); b.type = "button";
    b.innerHTML = html; b.title = title; b.setAttribute("aria-label", title);
    return b;
  }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function fmt(n) { return (n >= 0 ? "+" : "") + n; }
  function pathway() { return PATHWAYS.find(function (p) { return p.id === ch.pathway; }) || PATHWAYS[0]; }
  function seqNum() { return Number(ch.sequence); }
  function profBonus() { var p = PROF[seqNum()]; return p != null ? p : 2; }
  function abil(id) { return num(ch.mods[id]); }   // ability modifier, -10 to +10
  function saveMod(id) { return abil(id) + (ch.saveProf[id] ? profBonus() : 0); }
  function attackHit(a) { return abil(a.ability) + (a.prof ? profBonus() : 0); }
  function attackDC(a) { return 8 + attackHit(a); }
  function level() { return window.LEVEL_BY_SEQUENCE[seqNum()]; }
  /* Max Spirituality = 5 + Magic modifier × character level (+50% from Sequence 4); Infinity at Sequence 0. */
  function spMax() { var l = level(); return l == null ? Infinity : l === 0 ? 0 : demigodBoost(window.BASE_SPIRITUALITY + Math.max(0, abil("magic") * l)); }
  /* From Sequence 4 onward, final max Spirituality and max HP are 50% higher (rounded down). */
  /* Angels and gods act more often: Sequence 3 gets 2 of each, Sequence 2 gets 3, Sequence 1 gets 4, Sequence 0 gets 5. */
  function actionsPerTurn() { var s = seqNum(); return s >= 0 && s <= 3 ? 5 - s : 1; }
  function isDemigod() { var s = seqNum(); return s >= 0 && s <= 4; }
  function demigodBoost(n) { return isDemigod() ? Math.floor(n * 1.5) : n; }
  /* Max HP from the hit dice of every Sequence reached (see hitDiceFor in pathways.js). */
  function hpMax() {
    var con = abil("con"), total = 0;
    window.hitDiceFor(ch.pathway, seqNum()).forEach(function (d) {
      var per = d.max ? d.die : Math.floor(d.die / 2) + 1;
      total += d.n * Math.max(1, per + con);
    });
    return demigodBoost(total);
  }
  function hitDiceText() {
    var counts = {};
    window.hitDiceFor(ch.pathway, seqNum()).forEach(function (d) { counts[d.die] = (counts[d.die] || 0) + d.n; });
    return Object.keys(counts).map(Number).sort(function (a, b) { return a - b; })
      .map(function (k) { return counts[k] + "d" + k; }).join(" · ");
  }
  function armorDef() { return window.ARMOR.find(function (a) { return a.id === ch.armor.type; }) || window.ARMOR[0]; }
  function armorParts() {
    var a = ch.armor, def = armorDef(), custom = def.id === "custom";
    var base = custom ? num(a.base) : def.base, rule = custom ? a.dex : def.dex, dex = abil("dex");
    var dexPart = rule === "none" ? 0 : rule === "max2" ? Math.min(dex, 2) : dex;
    return { def: def, base: base, dex: dexPart, rule: rule, shield: a.shield ? 2 : 0, bonus: num(a.bonus) };
  }
  function armorClass() { var p = armorParts(); return p.base + p.dex + p.shield + p.bonus; }
  function setPill(id, n) { var p = $(id); p.textContent = n ? String(n) : ""; p.hidden = !n; }

  var pending = false;
  function save() {
    pending = true;
    $("save-status").textContent = "Saving…";
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flush, 150);
  }
  /* Write any unsaved change now (also called when the tab closes or the view changes). */
  var fileDirty = false; // changes not yet in any lasting place (browser won't keep them, no folder)
  function setStatus(text, error) {
    var status = $("save-status");
    status.textContent = text;
    status.classList.toggle("error", !!error);
  }
  function flush() {
    clearTimeout(saveTimer);
    if (!pending || !ch) return;
    pending = false;
    var ok = Store.put(ch);          // also writes to the characters folder when connected
    if (Store.isLocked()) {
      setStatus("NOT SAVED", true);
      Store.warn("A newer version of Beyonder File is in use, so this tab can no longer save. Close this tab and use the newest files.");
    } else if (Folder.state() === "connected") {
      setStatus("Saving to folder…");
    } else if (ok) {
      setStatus("Saved in browser");
    } else {
      fileDirty = true;
      setStatus("Unsaved — use Save File", true);
    }
  }
  function onFolderSaved(id, ok) {
    if (!ch || id !== ch.id || pending) return;
    if (ok) { fileDirty = false; setStatus("Saved to folder"); }
    else {
      setStatus("NOT SAVED", true);
      Store.warn("Couldn't write to the characters folder. Reconnect it with the folder button at the top, or use Save File.");
    }
  }
  /* After the folder is reloaded, show the newest copy of this character. */
  function reloadIfChanged() {
    if (!ch || pending) return;
    var fresh = Store.get(ch.id);
    if (fresh && fresh.updated !== ch.updated) { ch = fresh; fill(); refresh(); }
  }

  /* Another tab changed saved data. */
  function onStorage(e) {
    if (e.key !== Store.KEY || !ch || !document.body.classList.contains("view-sheet")) return;
    var r = Store.raw(ch.id);
    if (!r) {
      Store.warn("This character was deleted in another tab. Use Export if you want to keep it.");
      return;
    }
    if (!(r.appVersion >= Store.VERSION)) {
      // An older copy of the app overwrote this character: put ours back.
      Store.put(ch);
      Store.warn("An older copy of Beyonder File open in another tab tried to overwrite this character. Your changes were kept. Close the other Beyonder File tabs.");
      return;
    }
    if (r.updated > ch.updated && !pending) {
      ch = Store.get(ch.id);
      fill(); refresh();
      $("save-status").textContent = "Updated from another tab";
    }
  }
  function note(id, text) {
    var n = $(id); n.textContent = text;
    n.classList.remove("flash"); void n.offsetWidth; n.classList.add("flash");
  }

  /* ---------- pathway ---------- */
  function buildPathwaySelect() {
    var sel = $("pathway"), groups = {};
    PATHWAYS.forEach(function (p) {
      if (!groups[p.group]) {
        groups[p.group] = document.createElement("optgroup");
        groups[p.group].label = p.group;
        sel.appendChild(groups[p.group]);
      }
      var o = document.createElement("option");
      o.value = p.id; o.textContent = p.sequences[0];  // shown by its Sequence 9 name
      groups[p.group].appendChild(o);
    });
  }

  /* ---------- abilities & saves ---------- */
  function buildAbilities() {
    var wrap = $("abilities"), saves = $("saves");
    ABILITIES.forEach(function (a) {
      var box = el("div", "ability");
      box.appendChild(el("span", "ability-name", a.name));
      var row = el("div", "mod-row");
      var down = iconBtn("mod-arrow", "&#9664;", "Lower " + a.name);
      down.id = "moddown-" + a.id;
      var m = el("button", "ability-mod", "+0");
      m.type = "button"; m.id = "mod-" + a.id; m.title = "Roll " + a.name + " check";
      m.addEventListener("click", function () { rollD20(a.name + " check", abil(a.id)); });
      var up = iconBtn("mod-arrow", "&#9654;", "Raise " + a.name);
      up.id = "modup-" + a.id;
      function step(d) {
        ch.mods[a.id] = Math.max(window.MOD_MIN, Math.min(window.MOD_MAX, abil(a.id) + d));
        refresh(); save();
      }
      down.addEventListener("click", function () { step(-1); });
      up.addEventListener("click", function () { step(1); });
      row.appendChild(down); row.appendChild(m); row.appendChild(up);
      box.appendChild(row);
      wrap.appendChild(box);

      var li = el("li", "save");
      var cb = input("checkbox"); cb.id = "saveprof-" + a.id; cb.title = "Proficient";
      cb.addEventListener("change", function () { ch.saveProf[a.id] = cb.checked; refresh(); save(); });
      var b = el("button", "save-mod", "+0"); b.type = "button"; b.id = "savemod-" + a.id;
      b.title = "Roll " + a.name + " save";
      b.addEventListener("click", function () { rollD20(a.name + " save", saveMod(a.id)); });
      var lbl = el("label", null, a.name); lbl.htmlFor = cb.id;
      li.appendChild(cb); li.appendChild(b); li.appendChild(lbl);
      saves.appendChild(li);
    });
  }

  /* ---------- skill check ---------- */
  function sc() { return ch.skillCheck; }
  /* Parse "+2, 1d4, -1d6+1" into flat bonus and dice. Returns null if it can't be read. */
  function parseExtra(text) {
    var out = { flat: 0, dice: [] };
    // Spaces and commas separate terms; a term without a sign counts as "+".
    var t = String(text || "").toLowerCase().split(/[\s,]+/).filter(Boolean)
      .map(function (tok) { return /^[+-]/.test(tok) ? tok : "+" + tok; }).join("");
    if (!t) return out;
    var re = /([+-])(?:(\d*)d(\d+)|(\d+))/g, m, used = 0;
    while ((m = re.exec(t))) {
      if (m.index !== used) return null;
      used = re.lastIndex;
      var sign = m[1] === "-" ? -1 : 1;
      if (m[3]) {
        var n = Math.max(1, Math.min(Number(m[2] || 1), 100)), sides = Number(m[3]);
        if (sides < 1) return null;
        out.dice.push({ sign: sign, n: n, sides: sides });
      } else out.flat += sign * Number(m[4]);
    }
    return used === t.length ? out : null;
  }
  function checkBonus() {
    var c = sc();
    return abil(c.ability) + (c.exp ? 2 * profBonus() : c.prof ? profBonus() : 0);
  }
  function diceText(dice) {
    return dice.map(function (d) { return (d.sign < 0 ? "-" : "+") + d.n + "d" + d.sides; }).join(" ");
  }
  function renderCheckTotal() {
    var x = parseExtra(sc().extra), total = $("sc-total");
    $("sc-extra").classList.toggle("invalid", !x);
    if (!x) { total.textContent = fmt(checkBonus()); $("sc-note").textContent = "Couldn't read the extra bonus. Use numbers and dice like +2 or 1d4."; return; }
    $("sc-note").textContent = "";
    total.textContent = fmt(checkBonus() + x.flat) + (x.dice.length ? " " + diceText(x.dice) : "");
  }
  function rollCheck() {
    var c = sc(), x = parseExtra(c.extra);
    if (!x) { renderCheckTotal(); return; }
    var ab = ABILITIES.find(function (a) { return a.id === c.ability; }) || ABILITIES[0];
    var mode = advMode(), a = rand(20), b = rand(20), kept = a, detail;
    if (mode === "adv") { kept = Math.max(a, b); detail = "d20 (" + a + ", " + b + ") keep high"; }
    else if (mode === "dis") { kept = Math.min(a, b); detail = "d20 (" + a + ", " + b + ") keep low"; }
    else detail = "d20 (" + a + ")";
    var total = kept + checkBonus() + x.flat;
    detail += " " + fmt(checkBonus()) + (x.flat ? " " + fmt(x.flat) : "");
    x.dice.forEach(function (d) {
      var rolls = [];
      for (var i = 0; i < d.n; i++) { var r = rand(d.sides); rolls.push(r); total += d.sign * r; }
      detail += " " + (d.sign < 0 ? "-" : "+") + d.n + "d" + d.sides + " (" + rolls.join(", ") + ")";
    });
    var tag = kept === 20 ? " — Natural 20!" : kept === 1 ? " — Natural 1" : "";
    var label = ab.name + " check" + (c.exp ? " (expertise)" : c.prof ? " (proficient)" : "");
    show(label, total, detail + tag, kept === 20 ? "crit" : kept === 1 ? "fumble" : "");
  }
  function buildSkillCheck() {
    var sel = $("sc-ability");
    ABILITIES.forEach(function (a) {
      var o = document.createElement("option"); o.value = a.id; o.textContent = a.name;
      sel.appendChild(o);
    });
    sel.addEventListener("change", function () { sc().ability = sel.value; renderCheckTotal(); save(); });
    $("sc-prof").addEventListener("change", function () {
      sc().prof = this.checked;
      if (!this.checked) { sc().exp = false; $("sc-exp").checked = false; }
      renderCheckTotal(); save();
    });
    $("sc-exp").addEventListener("change", function () {
      sc().exp = this.checked;
      if (this.checked) { sc().prof = true; $("sc-prof").checked = true; }
      renderCheckTotal(); save();
    });
    $("sc-extra").addEventListener("input", function () { sc().extra = this.value; renderCheckTotal(); save(); });
    $("sc-extra").addEventListener("keydown", function (e) { if (e.key === "Enter") rollCheck(); });
    $("sc-roll").addEventListener("click", rollCheck);
  }
  function fillSkillCheck() {
    var c = sc();
    $("sc-ability").value = c.ability;
    if ($("sc-ability").value !== c.ability) { c.ability = ABILITIES[0].id; $("sc-ability").value = c.ability; }
    $("sc-prof").checked = !!c.prof;
    $("sc-exp").checked = !!c.exp;
    $("sc-extra").value = c.extra || "";
  }

  /* ---------- rests ---------- */
  var restUndo = null;
  function restNote(text, undoable) {
    var n = $("rest-note");
    n.innerHTML = "";
    n.appendChild(document.createTextNode(text));
    if (undoable) {
      var u = el("button", "link-btn", "Undo"); u.type = "button";
      u.addEventListener("click", function () {
        if (!restUndo || restUndo.id !== ch.id) return;
        Object.keys(restUndo.state).forEach(function (k) { ch[k] = restUndo.state[k]; });
        restUndo = null;
        restNote("Rest undone.");
        afterRest();
      });
      n.appendChild(document.createTextNode(" "));
      n.appendChild(u);
    }
    n.classList.remove("flash"); void n.offsetWidth; n.classList.add("flash");
  }
  function afterRest() {
    ["hpCur", "hpTemp", "spCur"].forEach(function (k) { $(k).value = ch[k]; });
    renderDeathSaves(); renderConditions(); refresh(); save();
  }
  function rest(long) {
    restUndo = { id: ch.id, state: JSON.parse(JSON.stringify({
      hpCur: ch.hpCur, hpTemp: ch.hpTemp, spCur: ch.spCur, deathSaves: ch.deathSaves, exhaustion: ch.exhaustion })) };
    var hpM = hpMax(), spM = spMax(), infSp = spM === Infinity;
    var hp0 = num(ch.hpCur), sp0 = num(ch.spCur), parts = [];
    if (long) {
      ch.hpCur = Math.max(hp0, hpM);
      if (!infSp) ch.spCur = Math.max(sp0, spM);
      ch.hpTemp = 0;
    } else {
      ch.hpCur = Math.max(hp0, Math.min(hpM, hp0 + Math.floor(hpM / 2)));
      if (!infSp) ch.spCur = Math.max(sp0, Math.min(spM, sp0 + Math.floor(spM / 2)));
    }
    parts.push("+" + (ch.hpCur - hp0) + " HP", infSp ? "Spirituality is infinite" : "+" + (ch.spCur - sp0) + " Spirituality");
    if (ch.hpCur > 0 && (ch.deathSaves.success || ch.deathSaves.fail)) {
      ch.deathSaves = { success: 0, fail: 0 }; parts.push("death saves reset");
    }
    if (long && num(ch.exhaustion) > 0) { ch.exhaustion = num(ch.exhaustion) - 1; parts.push("exhaustion −1"); }
    restNote((long ? "Long rest: " : "Short rest: ") + parts.join(", ") + ".", true);
    afterRest();
  }

  /* ---------- collapse / open all ---------- */
  function setAllCollapsed(collapsed) {
    Layout.setAll(document.getElementById("view-sheet"), collapsed);
    if (!ch) return;
    document.querySelectorAll("#potion-abilities .pa-item, #potion-abilities .pa-stronger").forEach(function (d) { d.open = !collapsed; });
    if (collapsed) ch.abOpen = {};
    ch.attacks.forEach(function (a) { a.collapsed = collapsed; });
    renderAttacks(); save();
  }

  /* ---------- death saves ---------- */
  function buildDeathSaves() {
    ["success", "fail"].forEach(function (kind) {
      var wrap = $("ds-" + kind);
      for (var i = 0; i < 3; i++) {
        var cb = input("checkbox", null, null, (kind === "success" ? "Success " : "Failure ") + (i + 1));
        cb.dataset.i = String(i);
        cb.addEventListener("change", function () {
          var idx = Number(this.dataset.i);
          ch.deathSaves[kind] = this.checked ? idx + 1 : idx;
          renderDeathSaves(); save();
        });
        wrap.appendChild(cb);
      }
    });
    $("ds-roll").addEventListener("click", rollDeathSave);
    $("ds-reset").addEventListener("click", function () {
      ch.deathSaves = { success: 0, fail: 0 };
      note("ds-note", "Death saves reset.");
      renderDeathSaves(); save();
    });
  }
  function renderDeathSaves() {
    ["success", "fail"].forEach(function (kind) {
      var n = ch.deathSaves[kind] || 0;
      $("ds-" + kind).querySelectorAll("input").forEach(function (cb, i) { cb.checked = i < n; });
    });
  }
  function rollDeathSave() {
    var ds = ch.deathSaves;
    if (ds.success >= 3 || ds.fail >= 3) { note("ds-note", "Already " + (ds.fail >= 3 ? "dead" : "stable") + ". Reset to roll again."); return; }
    var r = rand(20), msg;
    if (r === 20) {
      ch.deathSaves = { success: 0, fail: 0 };
      ch.hpCur = Math.max(1, num(ch.hpCur)); $("hpCur").value = ch.hpCur;
      msg = "Natural 20! You regain 1 HP and wake up.";
    } else if (r === 1) {
      ds.fail = Math.min(3, ds.fail + 2); msg = "Natural 1: two failures.";
    } else if (r >= 10) {
      ds.success = Math.min(3, ds.success + 1); msg = "Success.";
    } else {
      ds.fail = Math.min(3, ds.fail + 1); msg = "Failure.";
    }
    if (ch.deathSaves.success >= 3) msg += " You are stable.";
    if (ch.deathSaves.fail >= 3) msg += " You have died.";
    note("ds-note", msg);
    show("Death save", r, "d20 (" + r + ") — " + msg, r === 20 ? "crit" : r === 1 ? "fumble" : "");
    renderDeathSaves(); refresh(); save();
  }

  /* ---------- conditions & exhaustion ---------- */
  function buildConditions() {
    var wrap = $("conditions");
    CONDITIONS.forEach(function (c) {
      var lbl = el("label", "condition");
      lbl.title = c.desc;
      var cb = input("checkbox"); cb.id = "cond-" + c.id;
      cb.addEventListener("change", function () { ch.conditions[c.id] = cb.checked; renderConditions(); save(); });
      lbl.appendChild(cb); lbl.appendChild(document.createTextNode(" " + c.name));
      wrap.appendChild(lbl);
    });
    var list = $("exhaustion");
    EXHAUSTION.forEach(function (desc, lvl) {
      var li = el("li", "exh-level");
      var b = el("button", "exh-btn"); b.type = "button";
      b.appendChild(el("span", "exh-num", String(lvl)));
      b.appendChild(el("span", "exh-desc", desc));
      b.dataset.lvl = String(lvl);
      b.title = lvl ? "Set exhaustion to level " + lvl : "Clear exhaustion";
      b.addEventListener("click", function () { ch.exhaustion = lvl; renderConditions(); save(); });
      li.appendChild(b);
      list.appendChild(li);
    });
  }
  function renderConditions() {
    var effects = $("condition-effects"), active = 0;
    effects.innerHTML = "";
    CONDITIONS.forEach(function (c) {
      var on = !!ch.conditions[c.id];
      $("cond-" + c.id).checked = on;
      $("cond-" + c.id).parentElement.classList.toggle("on", on);
      if (on) {
        active++;
        var li = el("li");
        li.appendChild(el("strong", null, c.name + ": "));
        li.appendChild(document.createTextNode(c.desc));
        effects.appendChild(li);
      }
    });
    var lvl = num(ch.exhaustion);
    $("exhaustion").querySelectorAll(".exh-btn").forEach(function (b) {
      var l = Number(b.dataset.lvl);
      b.classList.toggle("active", l > 0 && l <= lvl);
      b.classList.toggle("current", l === lvl);
    });
    setPill("exh-level", lvl ? "Level " + lvl : "");
    setPill("cond-count", active + (lvl ? 1 : 0));
  }

  /* ---------- Hit Bonus & Save DC entries ---------- */
  function renderAttacks() {
    var list = $("attack-list");
    list.innerHTML = "";
    attackEls = [];
    if (!ch.attacks.length) list.appendChild(el("p", "empty", "No Hit Bonus / Save DC entries."));
    ch.attacks.forEach(function (a, i) {
      var box = el("div", "card subcard attack" + (a.collapsed ? " collapsed" : ""));
      var head = el("header", "card-head");
      var name = input("text", "attack-name", "Hit Bonus & Save DC", "Entry name");
      name.value = a.name || "";
      name.addEventListener("input", function () { a.name = name.value; save(); });
      var controls = el("div", "card-controls");
      var toggle = iconBtn("collapse-btn", "&#9662;", a.collapsed ? "Expand" : "Collapse");
      toggle.addEventListener("click", function () {
        a.collapsed = !a.collapsed;
        box.classList.toggle("collapsed", a.collapsed);
        toggle.title = a.collapsed ? "Expand" : "Collapse";
        save();
      });
      var rm = iconBtn("remove", "×", "Remove entry");
      rm.addEventListener("click", function () { ch.attacks.splice(i, 1); renderAttacks(); save(); });
      controls.appendChild(toggle); controls.appendChild(rm);
      head.appendChild(name); head.appendChild(controls);

      var body = el("div", "card-body attack-body");
      var abilField = el("div", "field");
      var abilLbl = el("label", null, "Ability");
      var sel = document.createElement("select");
      sel.id = "atk-abil-" + i; abilLbl.htmlFor = sel.id;
      ABILITIES.forEach(function (ab) {
        var o = document.createElement("option"); o.value = ab.id; o.textContent = ab.name;
        sel.appendChild(o);
      });
      sel.value = a.ability;
      sel.addEventListener("change", function () { a.ability = sel.value; refresh(); save(); });
      abilField.appendChild(abilLbl); abilField.appendChild(sel);

      var profLbl = el("label", "check");
      var prof = input("checkbox"); prof.checked = !!a.prof;
      prof.addEventListener("change", function () { a.prof = prof.checked; refresh(); save(); });
      profLbl.appendChild(prof); profLbl.appendChild(document.createTextNode(" Proficient"));

      var hitBox = el("div", "attack-stat");
      hitBox.appendChild(el("span", "label", "Hit Bonus"));
      var hit = el("button", "roll-stat", "+0"); hit.type = "button";
      hit.title = "Roll to hit";
      hit.addEventListener("click", function () { rollD20((a.name || "Attack") + " to hit", attackHit(a)); });
      hitBox.appendChild(hit);

      var dcBox = el("div", "attack-stat");
      dcBox.appendChild(el("span", "label", "Save DC"));
      var dc = el("span", "big", "10");
      dcBox.appendChild(dc);

      body.appendChild(abilField); body.appendChild(profLbl); body.appendChild(hitBox); body.appendChild(dcBox);
      box.appendChild(head); box.appendChild(body);
      list.appendChild(box);
      attackEls.push({ a: a, hit: hit, dc: dc });
    });
    refreshAttacks();
  }
  function refreshAttacks() {
    attackEls.forEach(function (x) {
      x.hit.textContent = fmt(attackHit(x.a));
      x.dc.textContent = String(attackDC(x.a));
    });
  }

  /* ---------- inventory & artifacts ---------- */
  var ITEM_LISTS = {
    inventoryItems: { name: "Item name", desc: "Description" },
    artifacts: { name: "Artifact name", desc: "Description, abilities, negative effects…" }
  };
  function renderItems(key) {
    var list = $("list-" + key), items = ch[key];
    list.innerHTML = "";
    if (!items.length) list.appendChild(el("li", "empty", "Nothing here yet."));
    items.forEach(function (it, i) {
      var li = el("li", "item");
      var top = el("div", "item-top");
      var name = input("text", "item-name", ITEM_LISTS[key].name, "Name");
      name.value = it.name || "";
      name.addEventListener("input", function () { it.name = name.value; save(); });
      var rm = iconBtn("remove", "×", "Remove");
      rm.addEventListener("click", function () { items.splice(i, 1); renderItems(key); save(); });
      top.appendChild(name); top.appendChild(rm);
      var desc = document.createElement("textarea");
      desc.className = "item-desc"; desc.rows = 2;
      desc.placeholder = ITEM_LISTS[key].desc;
      desc.setAttribute("aria-label", "Description");
      desc.value = it.desc || "";
      desc.addEventListener("input", function () { it.desc = desc.value; save(); });
      li.appendChild(top); li.appendChild(desc);
      list.appendChild(li);
    });
    setPill("count-" + key, items.length);
  }

  /* ---------- organizations ---------- */
  function renderOrgs() {
    var list = $("org-list");
    list.innerHTML = "";
    if (!ch.organizations.length) list.appendChild(el("li", "empty", "No organizations yet."));
    ch.organizations.forEach(function (o, i) {
      var li = el("li", "org-row");
      var name = input("text", null, "Nighthawks", "Organization name"); name.value = o.name || "";
      name.addEventListener("input", function () { o.name = name.value; save(); });
      var role = input("text", null, "Captain", "Role"); role.value = o.role || "";
      role.addEventListener("input", function () { o.role = role.value; save(); });
      var rm = iconBtn("remove", "×", "Remove organization");
      rm.addEventListener("click", function () { ch.organizations.splice(i, 1); renderOrgs(); save(); });
      li.appendChild(name); li.appendChild(role); li.appendChild(rm); li.appendChild(reputationBox(o));
      list.appendChild(li);
    });
  }

  /* ---------- organization reputation: -100 to +100, word and emoji change every 10 points ---------- */
  var REP_TIERS = {
    "100": ["Revered", "😇"], "90": ["Exalted", "🤩"], "80": ["Honored", "🥰"], "70": ["Admired", "😍"],
    "60": ["Respected", "😎"], "50": ["Trusted", "🤗"], "40": ["Liked", "😁"], "30": ["Friendly", "😄"],
    "20": ["Welcomed", "😊"], "10": ["Known", "🙂"], "0": ["Neutral", "😐"],
    "-10": ["Doubted", "🤨"], "-20": ["Disliked", "😒"], "-30": ["Distrusted", "😕"], "-40": ["Unwelcome", "🙁"],
    "-50": ["Scorned", "😤"], "-60": ["Shunned", "😠"], "-70": ["Hated", "😡"], "-80": ["Despised", "🤬"],
    "-90": ["Reviled", "👿"], "-100": ["Hunted", "💀"]
  };
  function repValue(o) { return Math.max(-100, Math.min(100, Math.round(num(o.rep)))); }
  /* -9..+9 is Neutral; +10..+19 Known ... +90..+99 Exalted; +100 Revered (and the same going down). */
  function repTier(v) { var t = (v < 0 ? -1 : 1) * Math.floor(Math.abs(v) / 10) * 10; return REP_TIERS[String(t)]; }
  function reputationBox(o) {
    var box = el("div", "rep");
    var label = el("span", "rep-label");
    label.appendChild(document.createTextNode("Reputation"));
    var face = el("span", "rep-emoji");
    label.appendChild(face);
    var row = el("div", "mod-row");
    var down = iconBtn("mod-arrow", "&#9664;", "Lower reputation by 1");
    var val = el("span", "rep-val");
    var up = iconBtn("mod-arrow", "&#9654;", "Raise reputation by 1");
    row.appendChild(down); row.appendChild(val); row.appendChild(up);
    var word = el("span", "rep-word");
    var adj = el("div", "rep-adjust");
    var amt = input("number", null, "Amount", "Reputation amount"); amt.min = "0"; amt.step = "1";
    var sub = el("button", null, "Reduce"); sub.type = "button";
    var add = el("button", null, "Add"); add.type = "button";
    adj.appendChild(amt); adj.appendChild(sub); adj.appendChild(add);
    function show() {
      var v = repValue(o), t = repTier(v);
      face.textContent = t[1]; face.title = t[0];
      val.textContent = (v > 0 ? "+" : "") + v;
      word.textContent = t[0];
      box.classList.toggle("good", v >= 10);
      box.classList.toggle("bad", v <= -10);
      down.disabled = v <= -100; up.disabled = v >= 100;
    }
    function change(d) { o.rep = Math.max(-100, Math.min(100, repValue(o) + d)); show(); save(); }
    function fromBox(sign) {
      var n = Math.floor(Math.abs(num(amt.value)));
      if (!n) return;
      change(sign * n); amt.value = "";
    }
    down.addEventListener("click", function () { change(-1); });
    up.addEventListener("click", function () { change(1); });
    sub.addEventListener("click", function () { fromBox(-1); });
    add.addEventListener("click", function () { fromBox(1); });
    amt.addEventListener("keydown", function (e) { if (e.key === "Enter") fromBox(1); });
    box.appendChild(label); box.appendChild(row); box.appendChild(word); box.appendChild(adj);
    show();
    return box;
  }

  /* ---------- simple bound fields ---------- */
  function bindFields() {
    document.querySelectorAll("#view-sheet [data-bind]").forEach(function (field) {
      var key = field.getAttribute("data-bind");
      var evt = field.tagName === "SELECT" ? "change" : "input";
      field.addEventListener(evt, function () {
        ch[key] = (field.type === "number" || field.type === "range") ? num(field.value) : field.value;
        if (key === "charName") setTitle();
        refresh(); save();
      });
    });
  }

  /* ---------- HP & Spirituality adjustments ---------- */
  function amount(id) { var v = Math.floor(num($(id).value)); return v > 0 ? v : 0; }
  function afterAdjust(amountId, keys) {
    $(amountId).value = "";
    keys.forEach(function (k) { $(k).value = ch[k]; });
    refresh(); save();
  }
  function buildAdjusters() {
    $("hp-damage").addEventListener("click", function () {
      var n = amount("hp-amount"); if (!n) return;
      var wasDown = num(ch.hpCur) <= 0;
      var absorbed = Math.min(num(ch.hpTemp), n);
      ch.hpTemp = num(ch.hpTemp) - absorbed;
      ch.hpCur = Math.max(0, num(ch.hpCur) - (n - absorbed));
      var msg = "Took " + n + " damage" + (absorbed ? " (" + absorbed + " absorbed by temp HP)" : "") + ".";
      if (wasDown && n > absorbed) {
        ch.deathSaves.fail = Math.min(3, ch.deathSaves.fail + 1);
        renderDeathSaves();
        msg += " Damage at 0 HP adds a death save failure.";
      }
      note("hp-note", msg);
      afterAdjust("hp-amount", ["hpCur", "hpTemp"]);
    });
    $("hp-heal").addEventListener("click", function () {
      var n = amount("hp-amount"); if (!n) return;
      var before = num(ch.hpCur);
      ch.hpCur = Math.min(hpMax(), before + n);
      var msg = "Healed " + (ch.hpCur - before) + " HP.";
      if (before <= 0 && ch.hpCur > 0) {
        ch.deathSaves = { success: 0, fail: 0 }; renderDeathSaves();
        msg += " Death saves reset.";
      }
      note("hp-note", msg);
      afterAdjust("hp-amount", ["hpCur"]);
    });
    $("hp-settemp").addEventListener("click", function () {
      if ($("hp-amount").value === "") return;
      ch.hpTemp = amount("hp-amount");
      note("hp-note", "Temp HP set to " + ch.hpTemp + ".");
      afterAdjust("hp-amount", ["hpTemp"]);
    });
    $("sp-spend").addEventListener("click", function () {
      var n = amount("sp-amount"); if (!n) return;
      var before = num(ch.spCur);
      ch.spCur = Math.max(0, before - n);
      note("sp-note", "Spent " + (before - ch.spCur) + " Spirituality" + (n > before ? " (not enough remained)" : "") + ".");
      afterAdjust("sp-amount", ["spCur"]);
    });
    $("sp-restore").addEventListener("click", function () {
      var n = amount("sp-amount"); if (!n) return;
      var before = num(ch.spCur);
      ch.spCur = Math.min(spMax(), before + n);
      note("sp-note", "Restored " + (ch.spCur - before) + " Spirituality.");
      afterAdjust("sp-amount", ["spCur"]);
    });
    ["hp-amount", "sp-amount"].forEach(function (id) {
      $(id).addEventListener("keydown", function (e) {
        if (e.key === "Enter") $(id === "hp-amount" ? "hp-damage" : "sp-spend").click();
      });
    });
  }

  /* ---------- sanity & digestion amounts ---------- */
  function buildMeters() {
    ["sanity", "digestion"].forEach(function (k) {
      var label = k === "sanity" ? "Sanity" : "Digestion";
      function apply(sign) {
        var n = amount(k + "-amount"); if (!n) return;
        var before = num(ch[k]);
        ch[k] = Math.max(0, Math.min(100, before + sign * n));
        $(k).value = ch[k];
        $(k + "-amount").value = "";
        refresh(); save();
      }
      $(k + "-sub").addEventListener("click", function () { apply(-1); });
      $(k + "-add").addEventListener("click", function () { apply(1); });
      $(k + "-amount").addEventListener("keydown", function (e) { if (e.key === "Enter") apply(1); });
      $(k + "-amount").title = "Amount of " + label + " to add or reduce";
    });
  }

  /* ---------- armor ---------- */
  function buildArmor() {
    var sel = $("armor-type"), groups = {};
    window.ARMOR.forEach(function (a) {
      var parent = sel;
      if (a.group) {
        if (!groups[a.group]) {
          groups[a.group] = document.createElement("optgroup");
          groups[a.group].label = a.group === "Other" ? "Other" : a.group + " Armor";
          sel.appendChild(groups[a.group]);
        }
        parent = groups[a.group];
      }
      var o = document.createElement("option");
      o.value = a.id;
      o.textContent = a.id === "custom" ? a.name : a.name + " (" + a.base + (a.dex === "full" ? " + Dex" : a.dex === "max2" ? " + Dex, max 2" : "") + ")";
      parent.appendChild(o);
    });
    sel.addEventListener("change", function () {
      ch.armor.type = sel.value;
      $("armor-custom").hidden = sel.value !== "custom";
      refresh(); save();
    });
    $("armor-shield").addEventListener("change", function () { ch.armor.shield = this.checked; refresh(); save(); });
    $("armor-bonus").addEventListener("input", function () { ch.armor.bonus = num(this.value); refresh(); save(); });
    $("armor-base").addEventListener("input", function () { ch.armor.base = num(this.value); refresh(); save(); });
    $("armor-dex").addEventListener("change", function () { ch.armor.dex = this.value; refresh(); save(); });
  }
  function fillArmor() {
    var a = ch.armor;
    $("armor-type").value = a.type;
    $("armor-custom").hidden = a.type !== "custom";
    $("armor-shield").checked = !!a.shield;
    $("armor-bonus").value = num(a.bonus) ? a.bonus : "";
    $("armor-base").value = a.base != null ? a.base : 10;
    $("armor-dex").value = a.dex || "full";
  }
  function renderArmor() {
    var p = armorParts(), out = $("armor-breakdown");
    $("ac-val").textContent = String(armorClass());
    out.innerHTML = "";
    var bits = [p.def.name + " " + p.base];
    if (p.rule !== "none") bits.push("Dex " + fmt(p.dex) + (p.rule === "max2" && abil("dex") > 2 ? " (max 2)" : ""));
    if (p.shield) bits.push("Shield +2");
    if (p.bonus) bits.push("Bonus " + fmt(p.bonus));
    out.appendChild(document.createTextNode(bits.join(" · ") + " = "));
    out.appendChild(el("strong", null, "AC " + armorClass()));
    if (p.def.note) out.appendChild(document.createTextNode(". " + p.def.note));
  }

  /* ---------- money ---------- */
  function round2(n) { return Math.round(n * 100) / 100; }
  function renderMoney() {
    var list = $("money-list");
    list.innerHTML = "";
    if (!ch.money.length) list.appendChild(el("li", "empty", "No currencies yet. Add one, like Pounds, Soli or Pence."));
    ch.money.forEach(function (m, i) {
      var li = el("li", "money-row");
      var top = el("div", "money-top");
      var name = input("text", "money-name", "Currency name", "Currency name");
      name.value = m.name || "";
      name.addEventListener("input", function () { m.name = name.value; save(); });
      var amt = input("number", "money-amount", "0", "Amount held");
      amt.step = "any"; amt.value = num(m.amount);
      amt.addEventListener("input", function () { m.amount = round2(num(amt.value)); save(); });
      var rm = iconBtn("remove", "×", "Remove currency");
      rm.addEventListener("click", function () { ch.money.splice(i, 1); renderMoney(); save(); });
      top.appendChild(name); top.appendChild(amt); top.appendChild(rm);

      var adj = el("div", "money-adjust");
      var by = input("number", null, "Amount", "Amount to add or subtract");
      by.min = "0"; by.step = "any";
      var sub = el("button", "dmg", "Subtract"); sub.type = "button";
      var add = el("button", "heal", "Add"); add.type = "button";
      var msg = el("p", "tracker-note");
      function change(sign) {
        var n = round2(Math.abs(num(by.value))); if (!n) return;
        var label = m.name || "currency";
        if (sign < 0 && n > num(m.amount)) { msg.textContent = "Not enough " + label + ": you have " + num(m.amount) + "."; return; }
        m.amount = round2(num(m.amount) + sign * n);
        amt.value = m.amount; by.value = "";
        msg.textContent = (sign < 0 ? "Spent " : "Added ") + n + " " + label + ".";
        save();
      }
      sub.addEventListener("click", function () { change(-1); });
      add.addEventListener("click", function () { change(1); });
      by.addEventListener("keydown", function (e) { if (e.key === "Enter") change(1); });
      adj.appendChild(by); adj.appendChild(sub); adj.appendChild(add);
      li.appendChild(top); li.appendChild(adj); li.appendChild(msg);
      list.appendChild(li);
    });
  }

  /* ---------- dice ---------- */
  function rand(sides) {
    if (window.crypto && crypto.getRandomValues) {
      var a = new Uint32Array(1); crypto.getRandomValues(a);
      return (a[0] % sides) + 1;
    }
    return Math.floor(Math.random() * sides) + 1;
  }
  function advMode() {
    var r = document.querySelector('input[name="advmode"]:checked');
    return r ? r.value : "normal";
  }
  function rollD20(label, bonus) {
    var mode = advMode(), a = rand(20), b = rand(20), kept = a, detail;
    if (mode === "adv") { kept = Math.max(a, b); detail = "d20 (" + a + ", " + b + ") keep high"; }
    else if (mode === "dis") { kept = Math.min(a, b); detail = "d20 (" + a + ", " + b + ") keep low"; }
    else { detail = "d20 (" + a + ")"; }
    var tag = kept === 20 ? " — Natural 20!" : kept === 1 ? " — Natural 1" : "";
    show(label, kept + bonus, detail + " " + fmt(bonus) + tag, kept === 20 ? "crit" : kept === 1 ? "fumble" : "");
  }
  function rollExpr(expr) {
    var m = String(expr).replace(/\s+/g, "").toLowerCase().match(/^(\d*)d(\d+)([+-]\d+)?$/);
    if (!m || Number(m[2]) < 1) { show("Invalid roll", "?", "Use a format like 2d6+3", "fumble"); return; }
    var count = Math.max(1, Math.min(Number(m[1] || 1), 100)), sides = Number(m[2]), bonus = Number(m[3] || 0);
    if (sides === 20 && count === 1) { rollD20("d20", bonus); return; }
    var rolls = [], total = bonus;
    for (var i = 0; i < count; i++) { var r = rand(sides); rolls.push(r); total += r; }
    show(count + "d" + sides + (bonus ? fmt(bonus) : ""), total,
      "(" + rolls.join(", ") + ")" + (bonus ? " " + fmt(bonus) : ""), "");
  }
  function show(label, total, detail, cls) {
    var res = $("roll-result");
    res.className = "roll-result " + (cls || "");
    res.querySelector(".roll-total").textContent = total;
    res.querySelector(".roll-detail").textContent = label + ": " + detail;
    res.classList.remove("pop"); void res.offsetWidth; res.classList.add("pop");
    var log = $("roll-log");
    log.insertBefore(el("li", null, label + " → " + total), log.firstChild);
    while (log.children.length > 12) log.removeChild(log.lastChild);
  }
  function clearRolls() {
    $("roll-log").innerHTML = "";
    var res = $("roll-result");
    res.className = "roll-result";
    res.querySelector(".roll-total").textContent = "—";
    res.querySelector(".roll-detail").textContent = "Click an ability, save, check or die to roll.";
  }
  function buildDice() {
    var wrap = $("dice-buttons");
    [4, 6, 8, 10, 12, 20, 100].forEach(function (s) {
      var b = el("button", "die", "d" + s); b.type = "button";
      b.addEventListener("click", function () { if (s === 20) rollD20("d20", 0); else rollExpr("1d" + s); });
      wrap.appendChild(b);
    });
    var box = $("custom-roll");
    $("btn-custom-roll").addEventListener("click", function () { rollExpr(box.value); });
    box.addEventListener("keydown", function (e) { if (e.key === "Enter") rollExpr(box.value); });
    $("initiative").addEventListener("click", function () { rollD20("Initiative", abil("dex")); });
    $("btn-clear-rolls").addEventListener("click", clearRolls);
  }

  /* ---------- build once ---------- */
  function build() {
    buildPathwaySelect();
    buildAbilities();
    buildSkillCheck();
    buildArmor();
    buildMeters();
    $("btn-add-money").addEventListener("click", function () {
      ch.money.push({ name: "", amount: 0 });
      renderMoney(); save();
      var names = $("money-list").querySelectorAll(".money-name");
      names[names.length - 1].focus();
    });
    $("btn-short-rest").addEventListener("click", function () { rest(false); });
    $("btn-random-name").addEventListener("click", function () {
      var list = window.NAME_LIST || [], f = $("charName");
      if (!list.length) return;
      var pick;
      do { pick = list[Math.floor(Math.random() * list.length)]; } while (list.length > 1 && pick === f.value);
      f.value = pick;
      f.dispatchEvent(new Event("input", { bubbles: true }));
    });
    $("btn-long-rest").addEventListener("click", function () { rest(true); });
    $("btn-collapse-all").addEventListener("click", function () { setAllCollapsed(true); });
    $("btn-expand-all").addEventListener("click", function () { setAllCollapsed(false); });
    buildDeathSaves();
    buildConditions();
    bindFields();
    buildAdjusters();
    buildDice();
    $("btn-add-org").addEventListener("click", function () {
      ch.organizations.push({ name: "", role: "", rep: 0 });
      renderOrgs(); save();
      var rows = $("org-list").querySelectorAll(".org-row");
      rows[rows.length - 1].querySelector("input").focus();
    });
    $("btn-add-attack").addEventListener("click", function () {
      ch.attacks.push({ name: "", ability: "str", prof: true, collapsed: false });
      renderAttacks(); save();
      var names = $("attack-list").querySelectorAll(".attack-name");
      names[names.length - 1].focus();
    });
    document.querySelectorAll("[data-add]").forEach(function (b) {
      var key = b.getAttribute("data-add");
      b.addEventListener("click", function () {
        ch[key].push({ name: "", desc: "" });
        renderItems(key); save();
        var names = $("list-" + key).querySelectorAll(".item-name");
        names[names.length - 1].focus();
      });
    });
    $("btn-export").addEventListener("click", function () {
      if (!ch) return;
      flush();
      Store.download(ch);
      if (Folder.state() !== "connected") { fileDirty = false; setStatus("File saved"); }
    });
    Folder.onSaved(onFolderSaved);
    $("btn-print").addEventListener("click", function () { window.print(); });
    window.addEventListener("storage", onStorage);
    Layout.init(document.getElementById("view-sheet"));
    built = true;
  }

  /* ---------- load a character into the page ---------- */
  function fill() {
    shownAbilities = "";
    shownFormulas = "";
    selectedFormula = null;
    document.querySelectorAll("#view-sheet [data-bind]").forEach(function (field) {
      var key = field.getAttribute("data-bind");
      field.value = ch[key] != null ? ch[key] : "";
    });
    ABILITIES.forEach(function (a) {
      $("saveprof-" + a.id).checked = !!ch.saveProf[a.id];
    });
    fillSkillCheck();
    fillArmor();
    renderMoney();
    $("rest-note").textContent = "";
    renderOrgs();
    renderAttacks();
    renderItems("inventoryItems");
    renderItems("artifacts");
    renderDeathSaves();
    renderConditions();
    ["hp-note", "sp-note", "ds-note"].forEach(function (id) { $(id).textContent = ""; });
    clearRolls();
    setTitle();
  }
  function setTitle() {
    document.title = (ch.charName ? ch.charName + " — " : "") + "Beyonder File";
  }

  /* ---------- abilities from the potions ---------- */
  var shownAbilities = "";  // pathway+sequence currently listed (so open sections stay open while typing)
  function abilityOpen() { if (!ch.abOpen || typeof ch.abOpen !== "object") ch.abOpen = {}; return ch.abOpen; }
  /* Remember which abilities and Stronger sub-tabs are open, per character. */
  function trackOpen(det, key) {
    det.open = !!abilityOpen()[key];
    det.dataset.key = key;
    det.addEventListener("toggle", function () {
      if (det.open) abilityOpen()[key] = true; else delete abilityOpen()[key];
      save();
    });
  }
  function abilityItem(ab, key) {
    var det = document.createElement("details");
    det.className = "pa-item" + (ab.up ? " boost" : "");
    var sum = document.createElement("summary");
    var head = el("div", "pa-head");
    head.appendChild(el("strong", "pa-title", ab.n));
    if (ab.up && ab.f != null) {
      var from = window.potionName(pathway(), ab.f);
      head.appendChild(el("span", "pa-origin", "From Sequence " + ab.f + (from ? " " + from : "") + (ab.fn ? " · " + ab.fn : "")));
    }
    sum.appendChild(head);
    var chips = el("div", "pa-chips");
    chips.appendChild(el("span", "chip chip-action", ab.a));
    if (ab.a !== "Passive") chips.appendChild(el("span", "chip chip-sp", ab.sp ? ab.sp + " SP" : "No SP"));
    if (ab.d) chips.appendChild(el("span", "chip", ab.d));
    if (ab.u) chips.appendChild(el("span", "chip chip-uses", ab.u));
    sum.appendChild(chips);
    det.appendChild(sum);
    det.appendChild(el("p", "pa-desc", ab.t));
    trackOpen(det, key);
    return det;
  }
  function renderPotionAbilities() {
    var p = pathway(), n = seqNum(), key = ch.id + ":" + p.id + ":" + n;
    if (key === shownAbilities) return;
    shownAbilities = key;
    var box = $("potion-abilities");
    box.innerHTML = "";
    var data = (window.SEQUENCE_ABILITIES || {})[p.id];
    if (n >= window.HUMAN_SEQUENCE) {
      box.appendChild(el("p", "empty", "Sequence 10 is an ordinary human who hasn't drunk a potion yet: no Beyonder abilities. Pick Sequence 9 to begin the " + p.name + " Pathway."));
      return;
    }
    if (!data) {
      box.appendChild(el("p", "empty", "Abilities for the " + p.name + " Pathway haven't been added yet."));
      return;
    }
    // Current Sequence first (open), then earlier Sequences (collapsed). Higher Sequences stay hidden.
    for (var i = n; i <= 9; i++) {
      var group = document.createElement("details");
      group.className = "pa-group" + (i === n ? " current" : "");
      if (i === n) group.open = true;
      var sum = document.createElement("summary");
      sum.appendChild(el("span", "pa-seq", "Sequence " + i));
      sum.appendChild(el("span", "pa-name", window.potionName(p, i)));
      if (i === n) sum.appendChild(el("span", "pill", "Current"));
      group.appendChild(sum);
      var list = data[i] || [], fresh = list.filter(function (x) { return !x.up; }), boosts = list.filter(function (x) { return x.up; });
      var base = p.id + ":" + i + ":";
      var ul = el("div", "pa-list");
      fresh.forEach(function (ab) { ul.appendChild(abilityItem(ab, base + ab.n)); });
      if (!fresh.length) ul.appendChild(el("p", "empty", "No new abilities; this potion strengthens earlier ones."));
      group.appendChild(ul);
      if (boosts.length) {
        var sub = document.createElement("details");
        sub.className = "pa-stronger";
        var ss = document.createElement("summary");
        ss.appendChild(el("span", null, "Stronger Powers"));
        ss.appendChild(el("span", "pill", String(boosts.length)));
        sub.appendChild(ss);
        var bl = el("div", "pa-list");
        boosts.forEach(function (ab) { bl.appendChild(abilityItem(ab, base + "+" + ab.n)); });
        sub.appendChild(bl);
        trackOpen(sub, base + "stronger");
        group.appendChild(sub);
      }
      box.appendChild(group);
    }
  }

  /* ---------- potion formulas ---------- */
  var shownFormulas = "";
  function formulaState(seq) {
    var pid = ch.pathway;
    if (!ch.formulas[pid]) ch.formulas[pid] = {};
    if (!ch.formulas[pid][seq]) ch.formulas[pid][seq] = { revealed: false, got: {} };
    if (!ch.formulas[pid][seq].got) ch.formulas[pid][seq].got = {};
    return ch.formulas[pid][seq];
  }
  function peekFormula(seq) {
    var f = ch.formulas[ch.pathway];
    return f && f[seq] ? f[seq] : { revealed: false, got: {} };
  }
  /* Progress counts only one option where a list says "or": whichever option
     has the most boxes ticked (the first one if none are). */
  function formulaTotals(f, st) {
    var done = 0, total = 0;
    [["m", f.main], ["s", f.supp]].forEach(function (pair) {
      var groups = [[]];
      pair[1].forEach(function (x, i) {
        if (x === "OR") groups.push([]);
        else groups[groups.length - 1].push(pair[0] + i);
      });
      var best = null;
      groups.forEach(function (g) {
        if (!g.length) return;
        var d = g.filter(function (k) { return st.got[k]; }).length;
        if (!best || d / g.length > best.d / best.n) best = { d: d, n: g.length };
      });
      if (best) { done += best.d; total += best.n; }
    });
    if (f.ritual) { total++; if (st.got.r) done++; }
    return { done: done, total: total };
  }
  function placeholder(lines) {
    var box = el("div", "formula-hidden");
    box.setAttribute("aria-hidden", "true");
    for (var i = 0; i < lines; i++) {
      var bar = el("span", "blur-bar");
      bar.style.width = (45 + ((i * 37) % 50)) + "%";
      box.appendChild(bar);
    }
    return box;
  }

  var selectedFormula = null;   // Sequence shown on the left
  function defaultFormulaSeq() {
    var cur = seqNum();
    return cur >= 10 ? 9 : Math.max(0, cur - 1);   // the next potion to work toward
  }

  function renderFormulas(force) {
    var p = pathway(), key = p.id + ":" + seqNum();
    if (key === shownFormulas && !force) return;
    var samePathway = shownFormulas.split(":")[0] === p.id;
    shownFormulas = key;
    // A new pathway or Sequence jumps to the next potion to work toward.
    if (!force || !samePathway || selectedFormula === null) selectedFormula = defaultFormulaSeq();
    var box = $("formula-list");
    box.innerHTML = "";
    var data = (window.SEQUENCE_FORMULAS || {})[p.id];
    if (!data) {
      box.appendChild(el("p", "empty", "Formulas for the " + p.name + " Pathway haven't been added yet."));
      return;
    }
    var cur = seqNum();
    var detail = el("div", "formula-detail");
    var index = el("ul", "formula-index");
    index.setAttribute("aria-label", "Sequences");
    for (var s = 9; s >= 0; s--) index.appendChild(formulaRow(p, data[s], s, cur));
    detail.appendChild(formulaDetail(p, data[selectedFormula], selectedFormula, cur));
    box.appendChild(detail);
    box.appendChild(index);
  }

  function knownName(p, s, cur) {
    var known = peekFormula(s).revealed || s >= cur;
    return { known: known, text: known ? window.potionName(p, s) : "???" };
  }
  function progressText(f, s) {
    var st = peekFormula(s);
    if (!st.revealed) return "Hidden";
    var t = formulaTotals(f, st);
    return t.done + " / " + t.total;
  }
  function toggleReveal(s) {
    var state = formulaState(s);
    state.revealed = !state.revealed;
    selectedFormula = s;
    save();
    renderFormulas(true);
  }

  /* Right side: one row per Sequence. */
  function formulaRow(p, f, s, cur) {
    var st = peekFormula(s), nm = knownName(p, s, cur);
    var next = s === defaultFormulaSeq() && cur > 0;
    var li = el("li", "formula-row" + (st.revealed ? " revealed" : " locked") +
      (s === selectedFormula ? " selected" : "") + (next ? " next" : ""));
    var pick = el("button", "formula-pick");
    pick.type = "button";
    pick.setAttribute("aria-pressed", String(s === selectedFormula));
    pick.appendChild(el("span", "pa-seq", "Seq " + s));
    pick.appendChild(el("span", "pa-name" + (nm.known ? "" : " unknown"), nm.text));
    var pill = el("span", "pill formula-pill", progressText(f, s));
    pill.id = "formula-pill-" + s;
    pick.appendChild(pill);
    pick.addEventListener("click", function () { selectedFormula = s; renderFormulas(true); });
    var toggle = el("button", "reveal-btn", st.revealed ? "Hide" : "Reveal");
    toggle.type = "button";
    toggle.title = st.revealed ? "Hide this formula again" : "Reveal this formula (your character has obtained it)";
    toggle.addEventListener("click", function () { toggleReveal(s); });
    li.appendChild(pick); li.appendChild(toggle);
    return li;
  }

  /* Left side: the selected Sequence's ingredients and ritual. */
  function formulaDetail(p, f, s, cur) {
    var st = peekFormula(s), nm = knownName(p, s, cur);
    var wrap = el("div", "formula-sheet" + (st.revealed ? " revealed" : " locked"));
    var head = el("div", "formula-head");
    var title = el("div");
    title.appendChild(el("span", "pa-seq", "Sequence " + s));
    title.appendChild(el("h4", "formula-title" + (nm.known ? "" : " unknown"), nm.text));
    head.appendChild(title);
    wrap.appendChild(head);

    if (!st.revealed) {
      wrap.appendChild(placeholder(7));
      var reveal = el("button", "reveal-btn big", "Reveal Formula");
      reveal.type = "button";
      reveal.addEventListener("click", function () { toggleReveal(s); });
      var cta = el("div", "formula-cta");
      cta.appendChild(el("p", "hint", "Hidden until your character obtains this formula."));
      cta.appendChild(reveal);
      wrap.appendChild(cta);
      return wrap;
    }
    // The progress pill lives in the row on the right; update it when a box is ticked.
    var livePill = { set textContent(v) { var e = $("formula-pill-" + s); if (e) e.textContent = v; } };
    wrap.appendChild(ingredientList("Main Ingredients", f.main, "m", s, livePill, f));
    wrap.appendChild(ingredientList("Supplementary Ingredients", f.supp, "s", s, livePill, f));
    // Sequences 9–6 need no ritual, so the section only appears when there is one.
    if (f.ritual) {
      var rit = el("div", "formula-section");
      rit.appendChild(el("h5", null, "Advancement Ritual"));
      var rl = el("ul", "ingredients");
      rl.appendChild(checkItem(f.ritual, null, "r", s, livePill, f, "ritual-item"));
      rit.appendChild(rl);
      wrap.appendChild(rit);
    }
    return wrap;
  }

  function ingredientList(title, items, prefix, s, pill, f) {
    var sec = el("div", "formula-section");
    sec.appendChild(el("h5", null, title));
    if (!items.length) { sec.appendChild(el("p", "empty", "Not revealed in the novel.")); return sec; }
    var ul = el("ul", "ingredients");
    items.forEach(function (it, i) {
      if (it === "OR") { ul.appendChild(el("li", "or", "— or —")); return; }
      ul.appendChild(checkItem(it.t, it.d, prefix + i, s, pill, f));
    });
    sec.appendChild(ul);
    return sec;
  }

  function checkItem(text, detail, key, s, pill, f, cls) {
    var li = el("li", "ingredient" + (cls ? " " + cls : ""));
    var label = el("label");
    var cb = input("checkbox");
    cb.checked = !!peekFormula(s).got[key];
    cb.addEventListener("change", function () {
      var st = formulaState(s);
      if (cb.checked) st.got[key] = true; else delete st.got[key];
      li.classList.toggle("got", cb.checked);
      var t = formulaTotals(f, st);
      pill.textContent = t.done + " / " + t.total;
      save();
    });
    li.classList.toggle("got", cb.checked);
    label.appendChild(cb);
    label.appendChild(el("span", null, text));
    if (detail) { label.title = detail; label.appendChild(el("span", "info", "ⓘ")); }
    li.appendChild(label);
    return li;
  }

  /* ---------- computed values ---------- */
  function refresh() {
    var p = pathway(), n = seqNum();
    document.documentElement.style.setProperty("--accent", p.color);

    $("banner-name").textContent = window.potionName(p, n);
    renderPotionAbilities();
    renderFormulas();
    $("banner-path").textContent = p.name + " Pathway · Sequence " + n + " · " + p.group;

    // Ladder shows numbers only; the current potion's name is revealed.
    var ladder = $("sequence-ladder");
    ladder.innerHTML = "";
    for (var i = window.HUMAN_SEQUENCE; i >= 0; i--) {
      var li = el("li", (i === n ? "current" : (i > n ? "passed" : "")) + (i === window.HUMAN_SEQUENCE ? " human" : ""));
      li.appendChild(el("span", "seq-num", String(i)));
      if (i === n) li.appendChild(el("span", "seq-name", window.potionName(p, i)));
      li.dataset.seq = String(i);
      li.title = "Set to Sequence " + i;
      li.addEventListener("click", function () {
        ch.sequence = this.dataset.seq;
        refresh(); save();
      });
      ladder.appendChild(li);
    }

    ABILITIES.forEach(function (a) {
      $("mod-" + a.id).textContent = fmt(abil(a.id));
      $("moddown-" + a.id).disabled = abil(a.id) <= window.MOD_MIN;
      $("modup-" + a.id).disabled = abil(a.id) >= window.MOD_MAX;
      $("savemod-" + a.id).textContent = fmt(saveMod(a.id));
    });
    renderCheckTotal();
    $("prof").textContent = fmt(profBonus());
    $("initiative").textContent = fmt(abil("dex"));
    refreshAttacks();

    var hpM = hpMax(), hpCur = num(ch.hpCur), temp = num(ch.hpTemp);
    $("hpMax-val").textContent = String(hpM);
    var scale = Math.max(hpM, hpCur + temp, 1);
    $("hp-bar").style.width = Math.max(0, Math.min(100, hpCur / scale * 100)) + "%";
    $("hp-temp-bar").style.width = Math.max(0, Math.min(100, temp / scale * 100)) + "%";
    renderArmor();
    var turns = actionsPerTurn();
    ["te-action", "te-bonus", "te-reaction"].forEach(function (id) { $(id).textContent = String(turns); });
    $("turn-economy").classList.toggle("boosted", turns > 1);
    var spM = spMax(), inf = spM === Infinity;
    $("spMax-val").textContent = inf ? "∞" : String(spM);
    $("spCur").disabled = inf;
    if (inf) { $("spCur").value = ""; $("spCur").placeholder = "∞"; }
    else if (document.activeElement !== $("spCur")) { $("spCur").value = num(ch.spCur); $("spCur").placeholder = ""; }
    ["sp-amount", "sp-spend", "sp-restore"].forEach(function (id) { $(id).disabled = inf; });
    $("sp-bar").style.width = (inf ? 100 : spM > 0 ? Math.max(0, Math.min(100, num(ch.spCur) / spM * 100)) : 0) + "%";

    var s = num(ch.sanity), stEl = $("sanity-state");
    $("sanity-val").textContent = s;
    stEl.textContent = sanityState(s);
    stEl.className = "state " + (s < 30 ? "danger" : s < 60 ? "warn" : "");
    $("digestion-val").textContent = num(ch.digestion);
  }

  /* One word for every 10 points of Sanity. */
  var SANITY_STATES = ["Unraveling", "Frenzied", "Unhinged", "Fractured", "Delusional", "Haunted", "Paranoid", "Anxious", "Uneasy", "Stable"];
  function sanityState(s) {
    if (s <= 0) return "Lost Control";
    return SANITY_STATES[Math.min(9, Math.floor(s / 10))];
  }

  function open(id) {
    flush();
    var c = Store.get(id);
    if (!c) return false;
    ch = c;
    pending = false;
    if (!built) build();
    Store.setLast(id);
    fill();
    refresh();
    fileDirty = false;
    setStatus(Store.isLocked() ? "Read only" : (Folder.state() === "connected" ? "Saved to folder" : "Saved"), Store.isLocked());
    return true;
  }

  return {
    open: open, flush: flush, reloadIfChanged: reloadIfChanged,
    hasUnsaved: function () { return fileDirty; }
  };
})();
