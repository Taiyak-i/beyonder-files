/*
 * Retractable, reorderable tabs. Every .card[data-card] gets a collapse
 * button; cards that sit directly in a [data-column] also get up/down
 * buttons. Order and collapsed state are remembered in this browser.
 */
window.Layout = (function () {
  "use strict";

  var KEY = "beyonder-file-layout";
  var st = { order: {}, collapsed: {} };
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) {
      var p = JSON.parse(raw);
      st.order = p.order || {};
      st.collapsed = p.collapsed || {};
    }
  } catch (e) { /* ignore */ }

  function persist() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignore */ } }

  function cardsIn(col) {
    return Array.prototype.filter.call(col.children, function (c) { return c.classList.contains("card"); });
  }

  function applyOrder(col) {
    var saved = st.order[col.dataset.column];
    if (!saved) return;
    var cards = cardsIn(col);
    var byId = {};
    cards.forEach(function (c) { byId[c.dataset.card] = c; });
    var ordered = [];
    saved.forEach(function (id) { if (byId[id]) { ordered.push(byId[id]); delete byId[id]; } });
    // Cards the saved order doesn't know (new, or moved here in an update) go right
    // after the card that comes before them on the page.
    cards.forEach(function (c, i) {
      if (!byId[c.dataset.card]) return;
      var prev = i > 0 ? cards[i - 1] : null;
      var at = prev ? ordered.indexOf(prev) + 1 : 0;
      ordered.splice(at, 0, c);
    });
    ordered.forEach(function (c) { col.appendChild(c); });
  }

  function saveOrder(col) {
    st.order[col.dataset.column] = cardsIn(col).map(function (c) { return c.dataset.card; });
    persist();
  }

  function updateButtons(col) {
    var cards = cardsIn(col);
    cards.forEach(function (c, i) {
      var up = c.querySelector(":scope > .card-head .move-up");
      var down = c.querySelector(":scope > .card-head .move-down");
      if (up) up.disabled = i === 0;
      if (down) down.disabled = i === cards.length - 1;
    });
  }

  function move(card, dir) {
    var col = card.parentElement;
    var cards = cardsIn(col);
    var i = cards.indexOf(card), j = i + dir;
    if (j < 0 || j >= cards.length) return;
    if (dir < 0) col.insertBefore(card, cards[j]);
    else col.insertBefore(cards[j], card);
    saveOrder(col);
    updateButtons(col);
    card.classList.remove("moved"); void card.offsetWidth; card.classList.add("moved");
  }

  function setCollapsed(card, collapsed) {
    card.classList.toggle("collapsed", collapsed);
    var btn = card.querySelector(":scope > .card-head .collapse-btn");
    if (btn) {
      btn.setAttribute("aria-expanded", String(!collapsed));
      btn.title = collapsed ? "Expand" : "Collapse";
    }
  }

  function button(cls, label, title) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "icon-btn " + cls; b.innerHTML = label; b.title = title;
    b.setAttribute("aria-label", title);
    return b;
  }

  function enhance(card) {
    var head = card.querySelector(":scope > .card-head");
    if (!head) return;
    var id = card.dataset.card;
    var movable = card.parentElement && card.parentElement.hasAttribute("data-column");
    var controls = document.createElement("div");
    controls.className = "card-controls";

    if (movable) {
      var up = button("move-up", "&#9650;", "Move up");
      var down = button("move-down", "&#9660;", "Move down");
      up.addEventListener("click", function (e) { e.stopPropagation(); move(card, -1); });
      down.addEventListener("click", function (e) { e.stopPropagation(); move(card, 1); });
      controls.appendChild(up); controls.appendChild(down);
    }
    var toggle = button("collapse-btn", "&#9662;", "Collapse");
    controls.appendChild(toggle);
    head.appendChild(controls);

    function flip(e) {
      e.stopPropagation();
      var now = !card.classList.contains("collapsed");
      setCollapsed(card, now);
      st.collapsed[id] = now; persist();
    }
    toggle.addEventListener("click", flip);
    head.querySelector("h3").addEventListener("click", flip);

    setCollapsed(card, !!st.collapsed[id]);
  }

  function init(root) {
    root.querySelectorAll("[data-column]").forEach(applyOrder);
    root.querySelectorAll(".card[data-card]").forEach(enhance);
    root.querySelectorAll("[data-column]").forEach(updateButtons);
  }

  /* Collapse or open every tab and sub-tab at once. */
  function setAll(root, collapsed) {
    root.querySelectorAll(".card[data-card]").forEach(function (card) {
      setCollapsed(card, collapsed);
      st.collapsed[card.dataset.card] = collapsed;
    });
    persist();
  }

  function reset() {
    st = { order: {}, collapsed: {} }; persist();
  }

  return { init: init, reset: reset, setAll: setAll };
})();
