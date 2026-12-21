/*
 * The character list view.
 */
window.Roster = (function () {
  "use strict";

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function pathwayOf(c) {
    return window.PATHWAYS.find(function (p) { return p.id === c.pathway; }) || window.PATHWAYS[0];
  }

  function newCharacter() {
    var c = Store.create();
    location.hash = "#/sheet/" + c.id;
  }

  function render() {
    document.documentElement.style.removeProperty("--accent");
    document.title = "Characters — Beyonder File";
    var list = $("roster-list");
    var all = Store.list();
    list.innerHTML = "";
    $("roster-count").textContent = all.length + (all.length === 1 ? " character" : " characters");

    if (!all.length) {
      var empty = el("div", "roster-empty");
      empty.appendChild(el("p", null, "No characters yet."));
      var b = el("button", "primary", "+ Create your first character");
      b.type = "button";
      b.addEventListener("click", newCharacter);
      empty.appendChild(b);
      list.appendChild(empty);
      return;
    }

    all.forEach(function (c) {
      var p = pathwayOf(c), n = Number(c.sequence);
      var card = el("article", "roster-card");
      card.style.setProperty("--pc", p.color);

      var open = el("a", "roster-main");
      open.href = "#/sheet/" + encodeURIComponent(c.id);
      open.appendChild(el("h3", null, c.charName || "Unnamed Beyonder"));
      if (c.codeName) open.appendChild(el("p", "code", "“" + c.codeName + "”"));
      open.appendChild(el("p", "meta", p.name + " Pathway · Sequence " + n + " — " + window.potionName(p, n)));
      var orgs = c.organizations.filter(function (o) { return o.name; })
        .map(function (o) { return o.name + (o.role ? " (" + o.role + ")" : ""); });
      if (orgs.length) open.appendChild(el("p", "orgs", orgs.join(" · ")));
      open.appendChild(el("p", "edited", "Edited " + new Date(c.updated).toLocaleString()));
      card.appendChild(open);

      var actions = el("div", "roster-actions");
      var dup = el("button", null, "Duplicate"); dup.type = "button";
      dup.addEventListener("click", function () {
        var copy = JSON.parse(JSON.stringify(c));
        copy.charName = (c.charName || "Unnamed Beyonder") + " (copy)";
        Store.create(copy); render();
      });
      var exp = el("button", null, "Save File"); exp.type = "button";
      exp.addEventListener("click", function () { Store.download(c); });
      var del = el("button", "danger", "Delete"); del.type = "button";
      del.addEventListener("click", function () {
        var where = Folder.state() === "connected"
          ? " Its file in the characters folder will be deleted too."
          : " If it's in your characters folder, delete its file there as well or it will come back next time you open the folder.";
        if (confirm("Delete " + (c.charName || "this character") + "?" + where + " This can't be undone.")) {
          Store.remove(c.id); render();
        }
      });
      actions.appendChild(dup); actions.appendChild(exp); actions.appendChild(del);
      card.appendChild(actions);
      list.appendChild(card);
    });
  }

  function init() {
    $("btn-new").addEventListener("click", newCharacter);
    $("file-import").addEventListener("change", function (e) {
      var f = e.target.files[0]; if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var c = Store.create(JSON.parse(reader.result)); // imports always get a fresh id
          location.hash = "#/sheet/" + c.id;
        } catch (err) { alert("That file couldn't be read as a character."); }
        e.target.value = "";
      };
      reader.readAsText(f);
    });
  }

  /* Short message at the top of the list. */
  var flashTimer;
  function flash(text) {
    var f = $("roster-flash");
    if (!f) return;
    f.textContent = text; f.hidden = false;
    clearTimeout(flashTimer);
    flashTimer = setTimeout(function () { f.hidden = true; }, 5000);
  }

  return { init: init, render: render, flash: flash };
})();
