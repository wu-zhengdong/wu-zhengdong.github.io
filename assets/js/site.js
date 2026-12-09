/* Shared behavior for every page that uses the "shell" layout. */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
      if (m) m.content = next === "light" ? "#f5f6f8" : "#06080d";
    });
  }

  /* ── pointer-following glow ── */
  var spot = $("#bg-spot");
  if (spot) {
    window.addEventListener("pointermove", function (e) {
      spot.style.setProperty("--x", e.clientX + "px");
      spot.style.setProperty("--y", e.clientY + "px");
    }, { passive: true });
  }

  /* ── spotlight cards ── */
  $$(".spot").forEach(function (el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", e.clientX - r.left + "px");
      el.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  /* ── scroll reveal (staggered within each parent) ── */
  var revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    revealEls.forEach(function (el) {
      var sibs = $$(".reveal", el.parentElement).filter(function (s) { return s.parentElement === el.parentElement; });
      el.style.setProperty("--d", Math.min(sibs.indexOf(el), 5) * 90 + "ms");
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ── count-up stats ── */
  var fmt = new Intl.NumberFormat("en-US");
  var counters = $$("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        var el = en.target, to = +el.dataset.count, t0 = performance.now(), dur = 1500;
        if (reduce) { el.textContent = fmt.format(to); return; }
        (function tick(now) {
          var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 4);
          el.textContent = fmt.format(Math.round(to * e));
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ── project filter ── */
  var filters = $$(".filter"), projs = $$(".proj");
  filters.forEach(function (b) {
    b.addEventListener("click", function () {
      filters.forEach(function (x) { x.classList.toggle("is-on", x === b); });
      projs.forEach(function (p) { p.classList.toggle("is-hidden", b.dataset.f !== "all" && (" " + p.dataset.stages + " ").indexOf(" " + b.dataset.f + " ") < 0); });
    });
  });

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

  /* ── active nav link (home page anchors) ── */
  var anchorLinks = $$('.nav-links a[href*="#"]').filter(function (a) { return a.pathname === location.pathname; });
  if (anchorLinks.length && "IntersectionObserver" in window) {
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          anchorLinks.forEach(function (a) { a.classList.toggle("is-on", a.hash === "#" + en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { sio.observe(s); });
  }
})();
