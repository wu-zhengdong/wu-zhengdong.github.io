/* Home page only: the interactive research cycle. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ── research cycle ── */
  var STAGES = [
    { n: "01", name: "Phenotype",
      desc: "Characterize behavior and risk from everyday data: wearables, app diaries, social media.",
      hku: "Social listening on public perspectives toward mRNA vaccines and health AI.",
      cuhk: "SmartSleep for a 6,000-adolescent cohort; Actigraph, Huawei, and Samsung wearables for sleep–wake and sleep-stage classification." },
    { n: "02", name: "Intervene",
      desc: "Build theory-grounded, increasingly AI-enabled interventions.",
      hku: "Multilingual vaccine chatbots and an in-situ AI fact-checking extension.",
      cuhk: "乐眠无忧 (CBT-I app), wearable-enabled motivational interviewing, and AI agents for imagery rehearsal therapy and CBT-I." },
    { n: "GATE", name: "Audit",
      desc: "Check accuracy, clinical reasoning, and safety before AI reaches people.",
      hku: "VaxEval, a benchmark of large language models on multilingual vaccine knowledge.",
      cuhk: "Systematic review of AI agents for mental health; ClinMPO for psychiatric reasoning in small language models." },
    { n: "03", name: "Validate",
      desc: "Randomized trials of real-world effectiveness.",
      hku: "Trials in China (Nature Medicine), Japan (JAMA Network Open), and Thailand, Hong Kong, and Singapore (npj Digital Medicine); a randomized experiment of the fact-checking extension.",
      cuhk: "School-based randomized trial of the motivational interviewing intervention; trials of the sleep AI agents to follow." },
    { n: "04", name: "Optimize",
      desc: "Predict adherence and response, and adapt the next round.",
      hku: "RE-AIM implementation evaluation; durability of vaccine literacy versus uptake.",
      cuhk: "Machine learning models of adherence and remission in self-help digital CBT-I." }
  ];
  // Position on the loop (0 = top, clockwise) at which each stage becomes the active one. Audit sits between Intervene and Validate.
  var STARTS = [0, 0.25, 0.375, 0.5, 0.75];

  var wrap = $("#cycle"), svg = $(".cycle", wrap), nodes = $$(".node", svg);
  var trail = $("#trail"), head = $("#head");
  var stage = $("#stage"), els = {
    n: $("#stage-num"), name: $("#stage-name"), desc: $("#stage-desc"), hku: $("#stage-hku"), cuhk: $("#stage-cuhk")
  };
  var CX = 280, CY = 280, R = 190, LOOP = 22000;
  var current = -1, holdUntil = 0, swapTimer;

  function show(i, instant) {
    if (i === current) return;
    current = i;
    nodes.forEach(function (nd, k) { nd.classList.toggle("is-active", k === i); });
    function fill() {
      var s = STAGES[i];
      els.n.textContent = s.n; els.name.textContent = s.name; els.desc.textContent = s.desc;
      els.hku.textContent = s.hku; els.cuhk.textContent = s.cuhk;
      stage.classList.remove("is-swap");
    }
    clearTimeout(swapTimer);
    if (instant || reduce) { fill(); return; }
    stage.classList.add("is-swap");
    swapTimer = setTimeout(fill, 180);
  }

  nodes.forEach(function (nd, i) {
    var pick = function () { holdUntil = performance.now() + 9000; show(i); };
    nd.addEventListener("mouseenter", pick);
    nd.addEventListener("focus", pick);
    nd.addEventListener("click", pick);
    nd.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
  });
  wrap.addEventListener("mouseleave", function () { holdUntil = performance.now() + 1200; });

  var visible = true;
  new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0.05 }).observe(wrap);

  function frame(now) {
    if (visible) {
      var t = (now % LOOP) / LOOP;                       // 0..1 around the loop, starting at the top node
      var a = -Math.PI / 2 + t * Math.PI * 2;
      head.setAttribute("cx", (CX + R * Math.cos(a)).toFixed(2));
      head.setAttribute("cy", (CY + R * Math.sin(a)).toFixed(2));
      trail.setAttribute("stroke-dashoffset", (15 - t * 100).toFixed(2));
      if (now > holdUntil) {
        var k = STARTS.length - 1;
        while (k > 0 && t < STARTS[k]) k--;
        show(k);
      }
    }
    requestAnimationFrame(frame);
  }

  show(0, true);
  if (reduce) {
    head.setAttribute("cx", CX); head.setAttribute("cy", CY - R);
    trail.setAttribute("stroke-dasharray", "0 100");
  } else {
    requestAnimationFrame(frame);
  }
})();
