// Builds assets/js/abilities.js from the source files in tools/abilities/<pathway>.js.
// Run from anywhere:  node tools/build-abilities.js
// Each entry: { n: name, a: action, sp: SP cost, d: duration, u?: uses, up?: true (upgrade of an earlier power), t: description }
// For upgrades, the Sequence the original power came from is filled in automatically (see origin-map.js).
const fs = require("fs"), path = require("path");
global.window = {};
const ROOT = path.join(__dirname, "..");
eval(fs.readFileSync(path.join(ROOT, "assets/js/pathways.js"), "utf8"));
const order = window.PATHWAYS.map(p => p.id), out = {}, missing = [];
let count = 0;
const ORIGIN = require("./origin-map.js");
for (const id of order) {
  const f = path.join(__dirname, "abilities", id + ".js");
  if (!fs.existsSync(f)) { missing.push(id); continue; }
  const o = eval(fs.readFileSync(f, "utf8"));
  for (let s = 0; s <= 9; s++) {
    if (!Array.isArray(o[s]) || !o[s].length) throw new Error(id + " missing sequence " + s);
    o[s].forEach((e, i) => {
      const where = id + " seq " + s + " #" + i;
      if (!e.n || !e.a || !e.t || typeof e.d !== "string") throw new Error(where + " missing field " + JSON.stringify(e).slice(0, 80));
      if (typeof e.sp !== "number") throw new Error(where + " sp not a number");
      if (/ & |,/.test(e.n) && !e.ok) console.warn("combined name? " + where + ": " + e.n);
      count++;
    });
  }
  // Origin Sequence for strengthened powers
  for (let s = 0; s <= 9; s++) o[s].forEach(e => {
    if (!e.up) return;
    const key = id + " " + s + " " + e.n;
    let src = e.n;
    if (Object.prototype.hasOwnProperty.call(ORIGIN, key)) {
      if (ORIGIN[key] === "") { delete e.up; return; }
      src = ORIGIN[key];
    }
    for (let t = 9; t > s; t--) if (o[t].some(x => x.n === src && !x.up)) { e.f = t; if (src !== e.n) e.fn = src; break; }
    if (e.f === undefined) { console.warn("no origin: " + key); }
  });
  out[id] = o;
}
if (missing.length) { console.log("missing:", missing.join(", ")); process.exit(1); }
let js = "/* Beyonder abilities by pathway and Sequence, written from the Lord of the Mysteries wiki\n" +
  "   (https://lordofthemysteries.fandom.com/wiki/Pathways) with game rules added.\n" +
  "   Each entry: n name, a action, sp Spirituality cost, d duration, u uses, up upgrade of an earlier power, f Sequence it came from, fn name of the original power, t description. */\n" +
  "window.SEQUENCE_ABILITIES = " + JSON.stringify(out, null, 1) + ";\n";
fs.writeFileSync(path.join(ROOT, "assets/js/abilities.js"), js);
console.log("abilities:", count);
