/*
 * Characters folder.
 *
 * Chrome / Edge: the player picks the Beyonder File folder once. The app makes a
 * "characters" folder inside it, keeps one .json file per character there, and
 * saves to it automatically. The folder is remembered; the browser may ask for
 * permission again on a later visit (one click).
 *
 * Firefox / Safari: browsers without folder access can still load every file in
 * the folder at once (Open Characters Folder) and save a character with Save File.
 */
window.Folder = (function () {
  "use strict";

  var supported = typeof window.showDirectoryPicker === "function";
  var dir = null;      // handle to the characters folder
  var state = supported ? "disconnected" : "unsupported"; // connected | needs-permission
  var names = {};      // character id -> file name in the folder
  var changeListeners = [], savedListeners = [], syncListeners = [];
  var queue = Promise.resolve();

  function emit(list, a, b) { list.forEach(function (fn) { try { fn(a, b); } catch (e) { /* ignore */ } }); }
  function setState(s) { state = s; emit(changeListeners, s); }

  /* ---------- remember the folder between visits (IndexedDB) ---------- */
  function idb(mode, fn) {
    return new Promise(function (resolve, reject) {
      var req;
      try { req = indexedDB.open("beyonder-file", 1); } catch (e) { reject(e); return; }
      req.onupgradeneeded = function () { req.result.createObjectStore("handles"); };
      req.onerror = function () { reject(req.error); };
      req.onsuccess = function () {
        var db = req.result, tx = db.transaction("handles", mode);
        var r = fn(tx.objectStore("handles"));
        tx.oncomplete = function () { resolve(r && r.result); db.close(); };
        tx.onerror = function () { reject(tx.error); db.close(); };
      };
    });
  }
  function remember(h) { return idb("readwrite", function (s) { return s.put(h, "characters"); }).catch(function () {}); }
  function recall() { return idb("readonly", function (s) { return s.get("characters"); }).catch(function () { return null; }); }
  function forget() { return idb("readwrite", function (s) { return s.delete("characters"); }).catch(function () {}); }

  /* ---------- connecting ---------- */
  async function connect() {           // must run from a click
    var picked = await window.showDirectoryPicker({ id: "beyonder-file", mode: "readwrite" });
    dir = picked.name.toLowerCase() === "characters"
      ? picked
      : await picked.getDirectoryHandle("characters", { create: true });
    await remember(dir);
    setState("connected");
    return sync();
  }
  async function reconnect() {         // must run from a click
    if (!dir) return connect();
    var p = dir.requestPermission ? await dir.requestPermission({ mode: "readwrite" }) : "granted";
    if (p !== "granted") return null;
    setState("connected");
    return sync();
  }
  async function init() {
    if (!supported) return;
    var h = await recall();
    if (!h) return;
    dir = h;
    var p = h.queryPermission ? await h.queryPermission({ mode: "readwrite" }) : "granted";
    if (p === "granted") { setState("connected"); await sync(); }
    else setState("needs-permission");
  }
  function disconnect() {
    dir = null; names = {};
    forget();
    setState(supported ? "disconnected" : "unsupported");
  }

  /* ---------- reading & writing ---------- */
  async function readJson(fileHandle) {
    var f = await fileHandle.getFile();
    return JSON.parse(await f.text());
  }

  /* Load every file, keep whichever copy is newer, and write back anything
     the folder is missing or has an older copy of. */
  async function sync() {
    if (state !== "connected") return null;
    var report = { added: 0, updated: 0, written: 0 }, seen = {}, toWrite = [];
    names = {};
    try {
      for await (var entry of dir.entries()) {
        var name = entry[0], h = entry[1];
        if (h.kind !== "file" || !/\.json$/i.test(name)) continue;
        try {
          var data = await readJson(h);
          var r = Store.upsert(data);
          names[r.char.id] = name;
          seen[r.char.id] = true;
          if (r.action === "added") report.added++;
          if (r.action === "updated") report.updated++;
          if (r.action === "local-newer" || !data.id) toWrite.push(r.char);
        } catch (e) { /* not a character file: skip */ }
      }
      Store.list().forEach(function (c) { if (!seen[c.id]) toWrite.push(c); });
      for (var i = 0; i < toWrite.length; i++) { await writeChar(toWrite[i]); report.written++; }
    } catch (e) {
      lost(e);
      return null;
    }
    emit(syncListeners, report);
    return report;
  }

  function pickName(c) {
    var base = Store.fileName(c), want = base + ".json";
    var taken = Object.keys(names).some(function (id) {
      return id !== c.id && names[id].toLowerCase() === want.toLowerCase();
    });
    return taken ? base + " (" + c.id.slice(-4) + ").json" : want;
  }

  async function writeChar(c) {
    var name = pickName(c), old = names[c.id];
    var fh = await dir.getFileHandle(name, { create: true });
    var w = await fh.createWritable();
    await w.write(JSON.stringify(c, null, 2));
    await w.close();
    names[c.id] = name;
    if (old && old !== name) { try { await dir.removeEntry(old); } catch (e) { /* already gone */ } }
  }

  function lost(e) {
    // Permission revoked or folder moved.
    if (state === "connected") setState(e && e.name === "NotFoundError" ? "disconnected" : "needs-permission");
  }

  /* Save one character (queued so writes never overlap). */
  function save(c) {
    if (state !== "connected") return Promise.resolve(false);
    var copy = JSON.parse(JSON.stringify(c));
    queue = queue.then(function () {
      return writeChar(copy).then(function () {
        emit(savedListeners, copy.id, true); return true;
      }, function (e) {
        lost(e); emit(savedListeners, copy.id, false); return false;
      });
    });
    return queue;
  }

  function remove(c) {
    if (state !== "connected") return;
    var n = names[c.id];
    if (!n) return;
    delete names[c.id];
    queue = queue.then(function () { return dir.removeEntry(n).catch(function () {}); });
  }

  /* Browsers without folder access: read the files picked with
     <input type="file" webkitdirectory>. */
  async function importFiles(fileList) {
    var report = { added: 0, updated: 0, skipped: 0 };
    for (var i = 0; i < fileList.length; i++) {
      var f = fileList[i];
      if (!/\.json$/i.test(f.name)) continue;
      try {
        var r = Store.upsert(JSON.parse(await f.text()));
        if (r.action === "added") report.added++;
        else if (r.action === "updated") report.updated++;
        else report.skipped++;
      } catch (e) { /* not a character file */ }
    }
    emit(syncListeners, report);
    return report;
  }

  // Save automatically whenever the app saves or deletes a character.
  Store.on("saved", function (c) { if (state === "connected") save(c); });
  Store.on("removed", function (c) { remove(c); });

  return {
    supported: supported,
    state: function () { return state; },
    folderName: function () { return dir ? dir.name : ""; },
    connect: connect, reconnect: reconnect, init: init, disconnect: disconnect,
    sync: sync, importFiles: importFiles,
    onChange: function (fn) { changeListeners.push(fn); },
    onSaved: function (fn) { savedListeners.push(fn); },
    onSync: function (fn) { syncListeners.push(fn); }
  };
})();
