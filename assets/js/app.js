/*
 * Switches between the character list (#/characters) and a sheet (#/sheet/<id>),
 * runs the characters-folder controls, and makes sure changes are written
 * before the tab closes.
 */
(function () {
  "use strict";

  function $(id) { return document.getElementById(id); }
  function inRoster() { return document.body.classList.contains("view-roster"); }

  function show(view) {
    document.body.classList.toggle("view-sheet", view === "sheet");
    document.body.classList.toggle("view-roster", view === "roster");
    window.scrollTo(0, 0);
  }

  function route() {
    Sheet.flush();
    var h = location.hash;
    var m = h.match(/^#\/sheet\/(.+)$/);
    if (m && Sheet.open(decodeURIComponent(m[1]))) { show("sheet"); return; }
    if (h === "#/characters" || m) { Roster.render(); show("roster"); return; }
    // No route: reopen the last character, or show the list.
    var last = Store.getLast();
    if (last && Store.get(last)) location.replace("#/sheet/" + encodeURIComponent(last));
    else location.replace("#/characters");
  }

  /* ---------- characters folder controls ---------- */
  var FOLDER_TEXT = {
    connected: {
      button: "📁 Saving to folder",
      title: "Characters Folder — connected",
      desc: "Every change is saved automatically as a file in the “characters” folder. " +
        "To use your characters on another computer, copy the whole Beyonder File folder (or just the characters folder) over and choose it there."
    },
    disconnected: {
      button: "📁 Choose Folder",
      title: "Characters Folder",
      desc: "Choose your Beyonder File folder. The app will make a “characters” folder inside it and save every character there automatically, " +
        "so you can copy them to another computer."
    },
    "needs-permission": {
      button: "📁 Reconnect Folder",
      title: "Characters Folder — needs permission",
      desc: "Your browser needs your OK again before it can use the characters folder. Click Reconnect."
    },
    unsupported: {
      button: "📁 Open Characters Folder",
      title: "Characters Folder",
      desc: "This browser can't save straight into a folder (Chrome and Edge can). Instead: Open Characters Folder loads every character file in it, " +
        "and Save File on a character sheet saves that character back into it. Tip: in Firefox, go to Settings → General → Downloads and choose " +
        "“Always ask you where to save files,” so Save File lets you pick the characters folder and replace the old file."
    }
  };

  function folderAction(fn) {
    return function () {
      Promise.resolve().then(fn).catch(function (e) {
        if (e && e.name === "AbortError") return; // player closed the picker
        Store.warn("Couldn't open that folder: " + (e && e.message ? e.message : e));
      });
    };
  }
  var connect = folderAction(function () { return Folder.connect(); });
  var reconnect = folderAction(function () { return Folder.reconnect(); });
  var resync = folderAction(function () { return Folder.sync(); });
  function openPicker() { $("folder-input").click(); }

  function button(text, onClick, cls) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = text;
    if (cls) b.className = cls;
    b.addEventListener("click", onClick);
    return b;
  }

  function updateFolderUI() {
    var st = Folder.state(), t = FOLDER_TEXT[st];
    var top = $("btn-folder");
    top.textContent = t.button;
    top.className = "folder-btn " + st;
    top.title = st === "connected" ? "Reload characters from the folder" : t.title;

    $("folder-title").textContent = t.title;
    $("folder-desc").textContent = t.desc;
    $("folder-panel").className = "folder-panel " + st;
    var actions = $("folder-actions");
    actions.innerHTML = "";
    if (st === "connected") {
      actions.appendChild(button("Reload from Folder", resync));
      actions.appendChild(button("Disconnect", function () { Folder.disconnect(); }));
    } else if (st === "disconnected") {
      actions.appendChild(button("Choose Beyonder File Folder", connect, "primary"));
    } else if (st === "needs-permission") {
      actions.appendChild(button("Reconnect", reconnect, "primary"));
      actions.appendChild(button("Choose a Different Folder", connect));
    } else {
      actions.appendChild(button("Open Characters Folder", openPicker, "primary"));
    }

    $("roster-foot").textContent = st === "connected"
      ? "Characters are saved in your characters folder and in this browser."
      : (Store.isBroken()
        ? "This browser isn't keeping characters between visits. Use Save File to keep your changes."
        : "Characters are saved in this browser. Use Save File to keep a copy you can move to another computer.");
  }

  function onTopButton() {
    var st = Folder.state();
    if (st === "connected") resync();
    else if (st === "disconnected") connect();
    else if (st === "needs-permission") reconnect();
    else openPicker();
  }

  function afterSync(report) {
    if (inRoster()) Roster.render();
    else Sheet.reloadIfChanged();
    if (report && (report.added || report.updated)) {
      Roster.flash("Loaded from folder: " + report.added + " new, " + report.updated + " updated.");
    }
  }

  /* ---------- storage checks ---------- */
  if (!Store.available()) {
    Store.warn(Folder.supported
      ? "This browser is blocking storage for this page. Click “Choose Folder” at the top so your characters are saved to your folder instead."
      : "This browser isn't keeping characters between visits. Use “Open Characters Folder” to load them and “Save File” to save them.");
  } else if (!Store.claimVersion()) {
    Store.warn("These files are older than a version of Beyonder File you've already used, so this copy won't save " +
      "(to protect your characters). Open the newest files instead.");
  }

  window.addEventListener("storage", function (e) {
    if (e.key === Store.VERSION_KEY && Number(e.newValue) > Store.VERSION) {
      Store.lock();
      Store.warn("A newer version of Beyonder File was opened in another tab, so this tab can no longer save. Close this tab.");
    }
    if (e.key === Store.KEY && inRoster()) Roster.render();
  });

  /* Write any unsaved change before the page goes away; warn if it can't be kept. */
  window.addEventListener("pagehide", Sheet.flush);
  window.addEventListener("beforeunload", function (e) {
    Sheet.flush();
    if (Sheet.hasUnsaved()) { e.preventDefault(); e.returnValue = ""; }
  });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") Sheet.flush();
  });

  /* ---------- start ---------- */
  $("btn-folder").addEventListener("click", onTopButton);
  $("btn-dismiss-warning").addEventListener("click", Store.dismissWarning);
  $("folder-input").addEventListener("change", function (e) {
    var files = e.target.files;
    if (!files || !files.length) return;
    Folder.importFiles(files).then(function (r) {
      e.target.value = "";
      if (!r.added && !r.updated && !r.skipped) Store.warn("No character files were found in that folder.");
      else if (!inRoster() && !Store.get((location.hash.match(/^#\/sheet\/(.+)$/) || [])[1])) location.hash = "#/characters";
    });
  });
  Folder.onChange(updateFolderUI);
  Folder.onSync(afterSync);
  updateFolderUI();

  Roster.init();
  window.addEventListener("hashchange", route);
  route();
  Folder.init().catch(function () { /* folder not available: browser storage only */ });
})();
