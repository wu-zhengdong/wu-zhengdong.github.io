/* Shared behavior for every page that uses the "shell" layout. */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ── theme toggle (the initial theme is set by an inline script in <head>) ── */
  var toggle = $("#theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = doc.dataset.theme === "light" ? "dark" : "light";
      doc.dataset.theme = next;
      try { localStorage.setItem("next-theme", next); } catch (e) {}
      var m = document.querySelector('meta[name="theme-color"]');
      if (m) m.content = next === "light" ? "#faf9f5" : "#101621";
    });
  }

  /* ── bibliography: Abs / Bib toggles, info tooltips ── */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".bibliography .links a.abstract, .bibliography .links a.bibtex");
    if (!btn) return;
    e.preventDefault();
    var kind = btn.classList.contains("abstract") ? "abstract" : "bibtex";
    var li = btn.closest("li");
    var block = li && li.querySelector("div." + kind);
    if (!block) return;
    var open = block.classList.toggle("hidden") === false;
    btn.classList.toggle("is-on", open);
  });
  $$('[data-toggle="popover"]').forEach(function (el) {
    el.textContent = "ⓘ";
    el.classList.add("info");
    el.title = el.getAttribute("data-content") || "";
    el.setAttribute("tabindex", "0");
  });
})();

/* Case studies have their own controls. Without JS all examples remain readable. */
(function () {
  const controls = document.querySelector(".stage-controls");
  if (!controls) return;
  const study = controls.closest(".study");
  const panels = Array.from(study.querySelectorAll("ol > li"));
  const [prev, next] = controls.querySelectorAll("button");
  const progress = controls.querySelector(".progress");
  let current;

  function display(index) {
    current = index;
    panels.forEach((panel, i) => { panel.hidden = i !== current; });
    progress.textContent = (current + 1) + " / " + panels.length;
  }
  function navigate(offset) {
    const index = (current + offset + panels.length) % panels.length;
    history.pushState(null, "", "#" + panels[index].id);
    display(index);
    study.scrollIntoView({ block: "nearest" });
  }
  function restore() {
    const index = panels.findIndex(panel => "#" + panel.id === location.hash);
    display(Math.max(0, index));
    if (index >= 0) study.scrollIntoView({ block: "nearest", behavior: "instant" });
  }
  prev.addEventListener("click", () => navigate(-1));
  next.addEventListener("click", () => navigate(1));
  controls.hidden = false;
  window.addEventListener("hashchange", restore);
  restore();
})();
