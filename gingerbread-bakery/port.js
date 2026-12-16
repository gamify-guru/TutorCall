(function () {
  "use strict";
  var KEY = "tutorcall-gingerbread-bakery-v1";
  var CODE = "GINGER-BAKE-Z1";
  var S = {};
  try { S = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { S = {}; }
  function tc() {
    if (!S.tc) S.tc = {};
    var t = S.tc;
    t.orders = t.orders || {};
    t.ans = t.ans || {};
    t.ok = t.ok || {};
    t.bad = t.bad || {};
    t.hw = t.hw || {};
    t.hwOk = t.hwOk || {};
    t.refl = t.refl || {};
    return t;
  }
  function save() {
    try {
      var cur = JSON.parse(localStorage.getItem(KEY) || "{}") || {};
      cur.tc = tc();
      S = cur;
      localStorage.setItem(KEY, JSON.stringify(cur));
    } catch (e) {}
  }
  function arena() {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; }
  }
  tc();

  /* ---------------- data ---------------- */
  // extra gap sentences: parts alternate text / gap; gap = [correct, distractors...]
  function G(opts) { return opts; }
  var GAP = {
    "l1-task1": [
      { p: ["If it ", G(["snows", "will snow", "snowed"]), " outside, the kitchen window ", G(["gets", "will get", "get"]), " cold."] },
      { p: ["If Biscuit ", G(["smells", "will smell", "smelled"]), " ginger, he ", G(["sneezes", "will sneeze", "sneeze"]), "."] },
      { p: ["If you ", G(["add", "will add", "added"]), " too much water, the dough ", G(["gets", "will get", "get"]), " sticky."] },
      { p: ["If you ", G(["open", "will open", "opened"]), " the oven too early, the cake ", G(["falls", "will fall", "fell"]), "."] },
      { p: ["If Clara ", G(["chills", "will chill", "chilled"]), " the dough, it ", G(["becomes", "will become", "become"]), " firm."] }
    ],
    "l2-task1": [
      { p: ["If Nora ", G(["reads", "will read", "read"]), " the recipe, she ", G(["will find", "finds", "found"]), " the secret step."] },
      { p: ["If it ", G(["snows", "will snow", "snowed"]), " tomorrow, we ", G(["will stay", "stay", "stayed"]), " in the kitchen."] },
      { p: ["If Biscuit ", G(["barks", "will bark", "barked"]), " at the timer, Alex ", G(["will laugh", "laughs", "laughed"]), "."] },
      { p: ["If we ", G(["forget", "will forget", "forgot"]), " the timer, the cookies ", G(["will burn", "burn", "burned"]), "."] },
      { p: ["If you ", G(["help", "will help", "helped"]), " Clara, she ", G(["will be", "is", "was"]), " happy."] },
    ],
    "l3-task1": [
      { p: ["If you ", G(["put", "will put", "puts"]), " ice in milk, it ", G(["gets", "will get", "got"]), " cold. (always true)"] },
      { p: ["If Alex ", G(["decorates", "will decorate", "decorated"]), " the stars tonight, Clara ", G(["will smile", "smiles", "smiled"]), ". (future)"] },
      { p: ["If you ", G(["mix", "will mix", "mixed"]), " cinnamon and sugar, it ", G(["smells", "will smell", "smelled"]), " lovely. (always true)"] },
      { p: ["If Nora ", G(["calls", "will call", "called"]), " her friends tomorrow, they ", G(["will come", "come", "came"]), " for tea. (future)"] },
    ]
  };
  // choice sets: items [sentence, correct?] ; mode pick = choose all correct ones; one = one correct option
  var CHOICE = {
    "l1-task2": { pick: "zero", items: [
      ["If you heat butter, it melts.", true],
      ["If we put the tray in now, the cookies will bake in ten minutes.", false],
      ["If you mix flour and water, the dough gets sticky.", true],
      ["If Alex sets the timer, the cookies will bake perfectly.", false],
      ["If it snows, the roads get white.", true],
      ["If we share the gingerbread now, everyone will get a star.", false],
      ["If Biscuit smells ginger, he sneezes.", true]
    ] },
  };
  // fix tasks: wrong sentence + chips (answer + distractors), answer text
  var FIX = {
    "l2-task2": [
      { wrong: "If Nora will read the recipe, she finds the secret step.", accept: ["If Nora reads the recipe, she will find the secret step."], bank: ["If", "Nora", "reads", "will read", "the recipe,", "she", "will find", "finds", "the secret step."] },
      { wrong: "If it will snow tomorrow, we stay inside.", accept: ["If it snows tomorrow, we will stay inside."], bank: ["If", "it", "snows", "will snow", "tomorrow,", "we", "will stay", "stay", "inside."] },
      { wrong: "If Biscuit will bark at the timer, Alex laughs.", accept: ["If Biscuit barks at the timer, Alex will laugh."], bank: ["If", "Biscuit", "barks", "will bark", "at the timer,", "Alex", "will laugh", "laughs"] },
      { wrong: "If you help Clara, she is happy tomorrow.", accept: ["If you help Clara, she will be happy tomorrow.", "If you help Clara, she will be happy."], bank: ["If", "you", "help", "will help", "Clara,", "she", "will be", "is", "happy", "tomorrow."] },
      { wrong: "If the oven will get too hot, the gingerbread burns.", accept: ["If the oven gets too hot, the gingerbread will burn."], bank: ["If", "the oven", "gets", "will get", "too hot,", "the gingerbread", "will burn", "burns"] }
    ]
  };
  var WRITE = {
    "l3-task2": [
      { kind: "zero", label: "ZERO / a rule", ph: "If you add ginger, the kitchen smells wonderful.", bank: ["If", "you", "heat", "chocolate,", "it", "melts.", "will melt", "will heat"] },
      { kind: "first", label: "FIRST / a real future result", ph: "If Alex helps Clara, she will be happy.", bank: ["If", "Alex", "helps", "will help", "Clara,", "she", "will be", "is", "happy."] },
      { kind: "zero", label: "ZERO / a rule", ph: "If you touch snow, your hands get cold.", bank: ["If", "you", "touch", "snow,", "your hands", "get", "will get", "cold."] },
      { kind: "first", label: "FIRST / a real future result", ph: "If it snows tomorrow, we will make a snowman.", bank: ["If", "it", "snows", "tomorrow,", "we", "will make", "make", "will snow", "a snowman."] }
    ]
  };
  var WHY = {
    gapZero: "В Zero Conditional обе части — Present Simple: это правило, которое верно всегда. will здесь не нужен.",
    gapFirstIf: "В First Conditional после if стоит Present Simple, без will.",
    gapFirstRes: "Во второй части First Conditional — будущий результат: will + глагол.",
    pickZero: "Zero Conditional — правило, верное всегда: обе части в Present Simple. Если во второй части есть will, это будущее, а не правило.",
    pickFirst: "Правильный First Conditional: после if — Present Simple (без will), во второй части — will + глагол.",
    fix: "Посмотри, о чём фраза: если это правило навсегда — обе части в Present Simple; если это будущее — после if Present Simple, а потом will + глагол."
  };

  var HW = {
    sort: [
      ["If you heat sugar, it melts.", "zero"],
      ["If we set the timer, the cookies will be perfect.", "first"],
      ["If you mix flour and water, the dough gets sticky.", "zero"],
      ["If Alex forgets the timer, the cookies will burn.", "first"],
      ["If Biscuit smells ginger, he sneezes.", "zero"],
      ["If it snows tomorrow, we will stay in the kitchen.", "first"],
      ["If you open the oven too early, the cake falls.", "zero"],
      ["If Nora calls her friends, they will come for tea.", "first"]
    ],
    build: [
      { chips: ["If", "you", "heat", "ice,", "it", "melts."], ans: "If you heat ice, it melts." },
      { chips: ["If", "it", "rains,", "the", "ground", "gets", "wet."], ans: "If it rains, the ground gets wet." },
      { chips: ["If", "we", "set", "the", "timer,", "the", "cookies", "will", "bake", "well."], ans: "If we set the timer, the cookies will bake well." },
      { chips: ["If", "Biscuit", "is", "hungry,", "he", "will", "bark."], ans: "If Biscuit is hungry, he will bark." },
      { chips: ["If", "you", "add", "sugar,", "the", "tea", "gets", "sweet."], ans: "If you add sugar, the tea gets sweet." },
      { chips: ["If", "Clara", "opens", "the", "oven,", "we", "will", "see", "the", "gingerbread."], ans: "If Clara opens the oven, we will see the gingerbread." }
    ],
    questions: [
      { prompt: "you / heat / sugar", chips: ["What", "happens", "if", "you", "heat", "sugar?"], ans: "What happens if you heat sugar?", hint: "will" },
      { prompt: "Biscuit / smell / ginger", chips: ["What", "happens", "if", "Biscuit", "smells", "ginger?"], ans: "What happens if Biscuit smells ginger?", hint: "will" },
      { prompt: "we / forget / the timer (future)", chips: ["What", "will", "happen", "if", "we", "forget", "the", "timer?"], ans: "What will happen if we forget the timer?", hint: "happens" },
      { prompt: "it / snow / tomorrow", chips: ["What", "will", "happen", "if", "it", "snows", "tomorrow?"], ans: "What will happen if it snows tomorrow?", hint: "happens" },
      { prompt: "you / mix / flour and water", chips: ["What", "happens", "if", "you", "mix", "flour", "and", "water?"], ans: "What happens if you mix flour and water?", hint: "will" },
      { prompt: "Alex / share / the gingerbread (future)", chips: ["What", "will", "happen", "if", "Alex", "shares", "the", "gingerbread?"], ans: "What will happen if Alex shares the gingerbread?", hint: "happens" }
    ],
    write: [
      { label: "ZERO · a rule", kind: "zero", bank: ["If", "you", "heat", "chocolate,", "it", "melts.", "will melt", "If", "Biscuit", "sees", "cookies,", "he", "barks.", "will bark"] },
      { label: "ZERO · a rule", kind: "zero", bank: ["If", "you", "touch", "snow,", "your", "hands", "get", "cold.", "will get", "If", "water", "boils,", "it", "becomes", "steam.", "became"] },
      { label: "ZERO · a rule", kind: "zero", bank: ["If", "you", "add", "honey,", "the", "tea", "gets", "sweet.", "will get", "If", "I", "am", "tired,", "I", "drink", "cocoa.", "will drink"] },
      { label: "FIRST · a future result", kind: "first", bank: ["If", "we", "bake", "today,", "we", "will", "eat", "gingerbread.", "eat", "If", "it", "snows", "tomorrow,", "we", "will", "make", "a", "snowman.", "make"] },
      { label: "FIRST · a future result", kind: "first", bank: ["If", "Alex", "helps", "Clara,", "she", "will", "be", "happy.", "is", "will helps", "If", "Nora", "finds", "the", "recipe,", "she", "will", "read", "it.", "reads"] },
      { label: "FIRST · a future result", kind: "first", bank: ["If", "Biscuit", "waits,", "he", "will", "get", "a", "cookie.", "gets", "If", "you", "come", "to", "the", "bakery,", "you", "will", "see", "Clara.", "see"] }
    ]
  };
  var REFL = [
    { q: "How do you feel after the bakery quest?", opts: ["It was easy for me.", "It was OK, I made some mistakes.", "It was difficult for me."] },
    { q: "What can you do now?", opts: ["I can use Zero Conditional for rules.", "I can use First Conditional for the future.", "I can use both conditionals."] },
    { q: "What will you practise at home?", opts: ["Zero Conditional sentences.", "First Conditional sentences.", "Questions with if."] }
  ];

  /* ---------------- helpers ---------------- */
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function shuffled(arr, seed) { var r = rng(seed), a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // order of option indices, saved; correct index never first
  function order(id, n, correctIdx) {
    var t = tc();
    var o = t.orders[id];
    if (!o || o.length !== n) {
      o = shuffled(Array.from({ length: n }, function (_, i) { return i; }), hash(id + KEY));
      if (correctIdx != null && o[0] === correctIdx && n > 1) { var k = 1 + (hash(id) % (n - 1)); var tmp = o[0]; o[0] = o[k]; o[k] = tmp; }
      t.orders[id] = o; save();
    }
    return o;
  }
  function orderNoSolved(id, arr, isSolved) {
    var t = tc();
    var o = t.orders[id];
    if (!o || o.length !== arr.length) {
      o = shuffled(arr.map(function (_, i) { return i; }), hash(id + "x"));
      var guard = 0;
      while (isSolved(o) && guard++ < 20) o = shuffled(arr.map(function (_, i) { return i; }), hash(id + "x" + guard));
      t.orders[id] = o; save();
    }
    return o;
  }
  function norm(s) { return String(s || "").toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim(); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function level() {
    var a = arena();
    return a.activeLevel || 1;
  }
  function arenaDone(id) { var a = arena(); return !!(a.completedTasks && a.completedTasks[id]); }

  /* ---------------- rendering extras ---------------- */
  var rendering = false;

  function whyBox(text) {
    var d = el("div", "tc-why");
    d.appendChild(el("strong", null, "Почему? "));
    d.appendChild(document.createTextNode(text));
    return d;
  }
  function statusLine(ok, text) { return el("p", "tc-status " + (ok ? "is-ok" : "is-bad"), text); }

  function itemHead(n) { return el("span", "tc-num", String(n).padStart(2, "0")); }

  // gap sentence
  function renderGapItem(taskId, idx, item, num) {
    var t = tc();
    var id = taskId + "-x" + idx;
    var row = el("div", "tc-item");
    row.setAttribute("data-tc-item", id);
    row.appendChild(itemHead(num));
    var p = el("p", "fill-sentence tc-sentence");
    var gaps = [];
    item.p.forEach(function (part) {
      if (typeof part === "string") { p.appendChild(document.createTextNode(part)); return; }
      var gi = gaps.length; gaps.push(part);
      var sel = document.createElement("select");
      sel.setAttribute("aria-label", "Выберите форму глагола");
      var blank = document.createElement("option"); blank.value = ""; blank.textContent = "choose"; sel.appendChild(blank);
      var ord = order(id + "-g" + gi, part.length, 0);
      ord.forEach(function (oi) { var o = document.createElement("option"); o.value = part[oi]; o.textContent = part[oi]; sel.appendChild(o); });
      var saved = (t.ans[id] || [])[gi] || "";
      sel.value = saved;
      var done = !!t.ok[id];
      sel.disabled = done;
      sel.addEventListener("change", function () {
        var a = t.ans[id] || []; a[gi] = sel.value; t.ans[id] = a; delete t.bad[id]; save(); refreshSoon();
      });
      p.appendChild(sel);
    });
    row.appendChild(p);
    var allFilled = gaps.every(function (_, gi) { return (t.ans[id] || [])[gi]; });
    if (t.ok[id]) {
      row.classList.add("is-done");
      row.appendChild(statusLine(true, "Верно!"));
    } else {
      var b = el("button", "tc-check", "Проверить"); b.type = "button"; b.disabled = !allFilled;
      b.addEventListener("click", function () {
        var a = t.ans[id] || [];
        var good = gaps.every(function (g, gi) { return a[gi] === g[0]; });
        if (good) { t.ok[id] = true; delete t.bad[id]; } else { t.bad[id] = true; }
        save(); refreshSoon();
      });
      row.appendChild(b);
      if (t.bad[id]) {
        row.appendChild(statusLine(false, "Пока не так. Попробуйте ещё раз."));
        var isZero = taskId === "l1-task1" || false;
        var why;
        if (taskId === "l1-task1") why = WHY.gapZero;
        else if (taskId === "l2-task1") {
          var a2 = t.ans[id] || [];
          why = a2[0] && a2[0] !== gaps[0][0] ? WHY.gapFirstIf : WHY.gapFirstRes;
        } else {
          var txt = item.p.filter(function (x) { return typeof x === "string"; }).join(" ");
          why = /always true/.test(txt) ? WHY.gapZero : (WHY.gapFirstIf + " " + WHY.gapFirstRes);
        }
        row.appendChild(whyBox(why));
      }
    }
    return row;
  }

  function renderChoice(taskId, card) {
    var t = tc();
    var def = CHOICE[taskId];
    var prompt = card.querySelector(".task-prompt");
    if (!prompt || prompt.querySelector(".tc-choice-set")) return;
    var fs = prompt.querySelector("fieldset");
    if (fs) fs.style.display = "none";
    var box = el("div", "tc-choice-set");
    box.appendChild(el("p", "tc-instr", def.pick === "zero" ? "Отметьте все предложения с общим правилом (Zero Conditional)." : "Верная фраза: «If he will forget the timer, the cookies burn.» Отметьте все предложения, где First Conditional написан правильно."));
    var ord = order(taskId + "-items", def.items.length, null);
    ord.forEach(function (ii, k) {
      var it = def.items[ii];
      var id = taskId + "-c" + ii;
      var lab = el("label", "choice-option tc-pick");
      var cb = document.createElement("input"); cb.type = "checkbox"; cb.checked = !!(t.ans[id]);
      cb.disabled = !!t.ok[taskId + "-choice"];
      cb.addEventListener("change", function () { t.ans[id] = cb.checked; delete t.bad[taskId + "-choice"]; save(); refreshSoon(); });
      lab.appendChild(cb);
      lab.appendChild(el("span", "choice-indicator"));
      lab.appendChild(el("span", null, it[0]));
      box.appendChild(lab);
    });
    prompt.appendChild(box);
    var msg = el("div", "tc-msg");
    if (t.ok[taskId + "-choice"]) msg.appendChild(statusLine(true, "Верно! Все нужные предложения отмечены."));
    else if (t.bad[taskId + "-choice"]) { msg.appendChild(statusLine(false, "Пока не так. Проверьте каждую фразу ещё раз.")); msg.appendChild(whyBox(def.pick === "zero" ? WHY.pickZero : WHY.pickFirst)); }
    prompt.appendChild(msg);
    card.setAttribute("data-tc-count", String(def.items.length));
  }
  function choiceCorrect(taskId) {
    var t = tc(), def = CHOICE[taskId];
    return def.items.every(function (it, ii) { return !!t.ans[taskId + "-c" + ii] === it[1]; });
  }
  function choiceAny(taskId) {
    var t = tc(), def = CHOICE[taskId];
    return def.items.some(function (it, ii) { return !!t.ans[taskId + "-c" + ii]; });
  }

  function renderFix(taskId, card) {
    var t = tc();
    var prompt = card.querySelector(".task-prompt");
    if (!prompt || prompt.querySelector(".tc-fix-set")) return;
    var box = el("div", "tc-fix-set");
    FIX[taskId].forEach(function (it, i) {
      var id = taskId + "-f" + i;
      var row = el("div", "tc-item tc-fix rewrite-prompt");
      row.setAttribute("data-tc-item", id);
      row.appendChild(itemHead(i + 2));
      row.appendChild(el("span", "wrong-sentence", it.wrong));
      var lab = el("label", "tc-label", "Исправленное предложение");
      row.appendChild(lab);
      var inp = document.createElement("input");
      inp.type = "text"; inp.className = "answer-input"; inp.maxLength = 140; inp.placeholder = "If ...";
      inp.value = t.ans[id] || "";
      inp.disabled = !!t.ok[id];
      inp.addEventListener("input", function () { t.ans[id] = inp.value; });
      inp.addEventListener("change", function () { t.ans[id] = inp.value; save(); });
      row.appendChild(inp);
      var chips = el("div", "tc-chips tc-bank");
      var ord = order(id + "-bank", it.bank.length, null);
      ord.forEach(function (ci) {
        var c = el("button", "tc-chip", it.bank[ci]);
        c.type = "button"; c.disabled = !!t.ok[id];
        c.addEventListener("click", function () {
          var v = inp.value; var w = it.bank[ci];
          inp.value = (v && !/\s$/.test(v) ? v + " " : v) + w;
          t.ans[id] = inp.value; save(); inp.focus();
        });
        chips.appendChild(c);
      });
      row.appendChild(chips);
      if (t.ok[id]) { row.classList.add("is-done"); row.appendChild(statusLine(true, "Верно!")); }
      else {
        var b = el("button", "tc-check", "Проверить"); b.type = "button";
        b.addEventListener("click", function () {
          t.ans[id] = inp.value;
          var n = norm(inp.value);
          var good = it.accept.some(function (a) { return norm(a) === n; });
          if (good) { t.ok[id] = true; delete t.bad[id]; } else t.bad[id] = true;
          save(); refreshSoon();
        });
        row.appendChild(b);
        if (t.bad[id]) { row.appendChild(statusLine(false, "Пока не так. Проверьте обе части.")); row.appendChild(whyBox(WHY.fix)); }
      }
      box.appendChild(row);
    });
    prompt.appendChild(box);
  }

  function renderWrite(taskId, card) {
    var t = tc();
    var prompt = card.querySelector(".task-prompt");
    if (!prompt || prompt.querySelector(".tc-write-set")) return;
    var box = el("div", "tc-write-set production-fields");
    WRITE[taskId].forEach(function (it, i) {
      var id = taskId + "-w" + i;
      var row = el("label", "tc-item tc-write");
      row.setAttribute("data-tc-item", id);
      var sp = el("span", null, it.label);
      sp.insertBefore(itemHead(i + 3), sp.firstChild);
      row.appendChild(sp);
      var ta = document.createElement("textarea");
      ta.rows = 2; ta.maxLength = 180; ta.placeholder = it.ph;
      ta.value = t.ans[id] || "";
      ta.disabled = !!t.ok[id];
      ta.addEventListener("input", function () { t.ans[id] = ta.value; });
      ta.addEventListener("change", function () { t.ans[id] = ta.value; save(); });
      row.appendChild(ta);
      var chips = el("div", "tc-chips tc-bank");
      order(id + "-bank", it.bank.length, null).forEach(function (ci) {
        var c = el("button", "tc-chip", it.bank[ci]); c.type = "button"; c.disabled = !!t.ok[id];
        c.addEventListener("click", function (e) {
          e.preventDefault();
          var v = ta.value; var w = it.bank[ci];
          ta.value = (v && !/\s$/.test(v) ? v + " " : v) + w;
          t.ans[id] = ta.value; save(); ta.focus();
        });
        chips.appendChild(c);
      });
      row.appendChild(chips);
      if (t.ok[id]) { row.classList.add("is-done"); row.appendChild(statusLine(true, "Верно!")); }
      else {
        var b = el("button", "tc-check", "Проверить"); b.type = "button";
        b.addEventListener("click", function (e) {
          e.preventDefault();
          t.ans[id] = ta.value;
          if (checkWrite(ta.value, it.kind)) { t.ok[id] = true; delete t.bad[id]; } else t.bad[id] = true;
          save(); refreshSoon();
        });
        row.appendChild(b);
        if (t.bad[id]) { row.appendChild(statusLine(false, "Пока не так. Проверьте форму.")); row.appendChild(whyBox(it.kind === "zero" ? WHY.gapZero + " Начните с If и поставьте запятую." : WHY.gapFirstIf + " " + WHY.gapFirstRes + " Начните с If и поставьте запятую.")); }
      }
      box.appendChild(row);
    });
    prompt.appendChild(box);
  }

  function addBankToArenaTextareas(taskId, card) {
    var tas = card.querySelectorAll(".production-fields > label > textarea");
    var banks = [
      ["If", "you", "add", "honey,", "the", "tea", "gets", "sweet.", "will get", "will add"],
      ["If", "we", "finish", "the", "batch,", "Clara", "will", "smile.", "smiles", "will finish"]
    ];
    tas.forEach(function (ta, i) {
      var lab = ta.parentNode;
      if (lab.querySelector(".tc-bank")) return;
      var chips = el("div", "tc-chips tc-bank");
      var bank = banks[i] || banks[0];
      order(taskId + "-orig-bank" + i, bank.length, null).forEach(function (ci) {
        var c = el("button", "tc-chip", bank[ci]); c.type = "button"; c.disabled = ta.disabled;
        c.addEventListener("click", function (e) {
          e.preventDefault();
          var v = ta.value; var w = bank[ci];
          var nv = (v && !/\s$/.test(v) ? v + " " : v) + w;
          var setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value").set;
          setter.call(ta, nv);
          ta.dispatchEvent(new Event("input", { bubbles: true }));
        });
        chips.appendChild(c);
      });
      lab.appendChild(chips);
    });
  }
  function addBankToRewrite(card) {
    var inp = card.querySelector("#rewrite-answer");
    if (!inp || inp.parentNode.querySelector(".tc-bank")) return;
    var bank = ["If", "he", "forgets", "will forget", "the timer,", "the cookies", "will burn", "burn", "burned"];
    var chips = el("div", "tc-chips tc-bank");
    order("l2-task2-orig-bank", bank.length, null).forEach(function (ci) {
      var c = el("button", "tc-chip", bank[ci]); c.type = "button"; c.disabled = inp.disabled;
      c.addEventListener("click", function () {
        var v = inp.value; var w = bank[ci];
        var nv = (v && !/\s$/.test(v) ? v + " " : v) + w;
        var setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
        setter.call(inp, nv);
        inp.dispatchEvent(new Event("input", { bubbles: true }));
      });
      chips.appendChild(c);
    });
    inp.parentNode.appendChild(chips);
  }

  function extrasDone(taskId) {
    var t = tc();
    if (GAP[taskId]) return GAP[taskId].every(function (_, i) { return !!t.ok[taskId + "-x" + i]; });
    if (CHOICE[taskId]) return choiceAny(taskId) || !!t.ok[taskId + "-choice"];
    if (FIX[taskId]) return FIX[taskId].every(function (_, i) { return !!t.ok[taskId + "-f" + i]; });
    if (WRITE[taskId]) return WRITE[taskId].every(function (_, i) { return !!t.ok[taskId + "-w" + i]; });
    return true;
  }

  function taskIdOf(card) {
    var h = card.querySelector("h4");
    var lid = h && h.id || "";
    var lv = level();
    if (/-task-one-title$/.test(lid)) return "l" + lv + "-task1";
    if (/-task-two-title$/.test(lid)) return "l" + lv + "-task2";
    return null;
  }

  function refreshCards() {
    var t = tc();
    var cards = document.querySelectorAll(".tasks-grid .task-card");
    cards.forEach(function (card) {
      var taskId = taskIdOf(card);
      if (!taskId) return;
      card.setAttribute("data-tc-task", taskId);
      var prompt = card.querySelector(".task-prompt");
      if (GAP[taskId] && prompt) {
        // original sentence counts as item 1; shuffle its selects once
        Array.prototype.filter.call(prompt.querySelectorAll("select"), function (x) { return !x.closest(".tc-gap-set"); }).forEach(function (sel, si) {
          shuffleArenaSelect(sel, taskId + "-orig-s" + si);
        });
        if (!prompt.querySelector(".tc-gap-set")) {
          var first = prompt.querySelector(".fill-sentence, .mixed-prompts");
          if (first && !first.querySelector(".tc-num")) first.insertBefore(itemHead(1), first.firstChild);
          var box = el("div", "tc-gap-set");
          GAP[taskId].forEach(function (item, i) { box.appendChild(renderGapItem(taskId, i, item, i + 2)); });
          prompt.appendChild(box);
        } else {
          // update state of extra rows in place by rebuilding if signature changed
          var sig = GAP[taskId].map(function (_, i) { var id = taskId + "-x" + i; return (t.ok[id] ? 1 : 0) + "" + (t.bad[id] ? 1 : 0) + (t.ans[id] || []).join("/"); }).join("|");
          var box2 = prompt.querySelector(".tc-gap-set");
          if (box2.getAttribute("data-sig") !== sig) {
            var nb = el("div", "tc-gap-set");
            GAP[taskId].forEach(function (item, i) { nb.appendChild(renderGapItem(taskId, i, item, i + 2)); });
            nb.setAttribute("data-sig", sig);
            box2.replaceWith(nb);
          }
        }
        var g = prompt.querySelector(".tc-gap-set");
        if (g && !g.getAttribute("data-sig")) g.setAttribute("data-sig", GAP[taskId].map(function (_, i) { var id = taskId + "-x" + i; return (t.ok[id] ? 1 : 0) + "" + (t.bad[id] ? 1 : 0) + (t.ans[id] || []).join("/"); }).join("|"));
        card.setAttribute("data-tc-count", String(GAP[taskId].length + (taskId === "l3-task1" ? 2 : 1)));
      }
      if (CHOICE[taskId]) {
        var sigC = (t.ok[taskId + "-choice"] ? 1 : 0) + "" + (t.bad[taskId + "-choice"] ? 1 : 0);
        var ex = prompt.querySelector(".tc-choice-set");
        if (ex && prompt.getAttribute("data-sigc") !== sigC) {
          ex.remove(); var m = prompt.querySelector(".tc-msg"); if (m) m.remove();
        }
        renderChoice(taskId, card);
        prompt.setAttribute("data-sigc", sigC);
      }
      if (WRITE[taskId]) {
        var sigW = WRITE[taskId].map(function (_, i) { var id = taskId + "-w" + i; return (t.ok[id] ? 1 : 0) + "" + (t.bad[id] ? 1 : 0); }).join("|");
        var wx = prompt.querySelector(".tc-write-set");
        if (wx && wx.getAttribute("data-sig") !== sigW) wx.remove();
        renderWrite(taskId, card);
        wx = prompt.querySelector(".tc-write-set"); if (wx) wx.setAttribute("data-sig", sigW);
        card.setAttribute("data-tc-count", String(WRITE[taskId].length + 2));
        addBankToArenaTextareas(taskId, card);
      }
      if (FIX[taskId]) {
        addBankToRewrite(card);
        var sigF = FIX[taskId].map(function (_, i) { var id = taskId + "-f" + i; return (t.ok[id] ? 1 : 0) + "" + (t.bad[id] ? 1 : 0); }).join("|");
        var fx = prompt.querySelector(".tc-fix-set");
        if (fx && fx.getAttribute("data-sig") !== sigF) fx.remove();
        renderFix(taskId, card);
        fx = prompt.querySelector(".tc-fix-set"); if (fx) fx.setAttribute("data-sig", sigF);
        // keep arena textareas? they are hidden; count
        card.setAttribute("data-tc-count", String(FIX[taskId].length + 1));
      }
      // gate the arena check button
      var btn = card.querySelector(".check-button");
      if (btn && !arenaDone(taskId)) {
        var ready = extrasDone(taskId) && (CHOICE[taskId] ? true : true);
        if (!extrasDone(taskId)) {
          if (!btn.disabled) btn.disabled = true;
          btn.setAttribute("data-tc-gated", "1");
        } else {
          btn.removeAttribute("data-tc-gated");
          // extras are done: the button follows whether the original answer is filled in,
          // whatever state arena left the button in (after reload, hidden controls, etc.)
          var want = !origAnswered(taskId, card);
          if (btn.disabled !== want) btn.disabled = want;
        }
        var note = card.querySelector(".tc-gate-note");
        if (!extrasDone(taskId)) {
          if (!note) { note = el("p", "tc-gate-note", "Сначала выполните все предложения в этом замке."); btn.parentNode.insertBefore(note, btn); }
        } else if (note) note.remove();
      }
      // lock card visually done only if arena done
    });
  }
  function origAnswered(taskId, card) {
    if (FIX[taskId]) {
      var ri = card.querySelector("#rewrite-answer");
      return !!ri && ri.value.trim().length > 0;
    }
    if (CHOICE[taskId]) return choiceAny(taskId);
    if (WRITE[taskId]) {
      var tas = Array.prototype.filter.call(card.querySelectorAll(".production-fields > label > textarea"), function (x) { return !x.closest(".tc-write-set"); });
      return tas.length >= 2 && tas.every(function (x) { return x.value.trim().length > 0; });
    }
    var sels = card.querySelectorAll(".task-prompt > * select, .task-prompt select");
    var ok = true, n = 0;
    sels.forEach(function (s) { if (s.closest(".tc-gap-set")) return; n++; if (!s.value) ok = false; });
    return n > 0 && ok;
  }

  // intercept check for choice tasks: arena checks its own hidden radio; we decide by our set
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".check-button");
    if (!btn) return;
    var card = btn.closest(".task-card");
    var taskId = card && card.getAttribute("data-tc-task");
    if (!taskId) return;
    var t = tc();
    if (!extrasDone(taskId)) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    if (CHOICE[taskId]) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (arenaDone(taskId)) return;
      if (choiceCorrect(taskId)) {
        t.ok[taskId + "-choice"] = true; delete t.bad[taskId + "-choice"]; save();
        // make arena accept: select its correct radio then click
        markArenaDone(taskId);
      } else {
        t.bad[taskId + "-choice"] = true; save(); refreshSoon();
      }
    } else if (FIX[taskId] || WRITE[taskId]) {
      // l2-task2 / l3-task2: if our extras are done and the original answer is right (normalised),
      // complete the lock ourselves so arena's own attempt rules can never block a correct answer
      if (arenaDone(taskId)) return;
      if (origCorrect(taskId, card)) {
        e.preventDefault(); e.stopImmediatePropagation();
        markArenaDone(taskId);
      }
    }
  }, true);

  function origCorrect(taskId, card) {
    if (FIX[taskId]) {
      var ri = card.querySelector("#rewrite-answer");
      if (!ri) return false;
      var n = norm(ri.value);
      return n === "if he forgets the timer the cookies will burn" || n === "if alex forgets the timer the cookies will burn";
    }
    if (WRITE[taskId]) {
      var tas = Array.prototype.filter.call(card.querySelectorAll(".production-fields > label > textarea"), function (x) { return !x.closest(".tc-write-set"); });
      if (tas.length < 2) return false;
      return checkWrite(tas[0].value, "zero") && checkWrite(tas[1].value, "first");
    }
    return false;
  }

  function markArenaDone(taskId) {
    // l2-task2 rewrite: arena expects typed text; set completion in storage and reload-free update via React state is not exposed,
    // so write completion and reload, keeping scroll.
    var cur = arena();
    cur.completedTasks = cur.completedTasks || {};
    cur.completedTasks[taskId] = true;
    cur.answers = cur.answers || {};
    if (taskId === "l1-task2") cur.answers[taskId] = "fact";
    cur.tc = tc();
    localStorage.setItem(KEY, JSON.stringify(cur));
    sessionStorage.setItem("tc-scroll", String(window.scrollY));
    location.reload();
  }

  function shuffleArenaSelect(sel, id) {
    if (sel.getAttribute("data-tc-shuf")) return;
    var opts = Array.prototype.slice.call(sel.options);
    var blank = opts.filter(function (o) { return o.value === ""; });
    var rest = opts.filter(function (o) { return o.value !== ""; });
    if (rest.length < 2) return;
    var correct = rest[0]; // arena lists correct first
    var ord = order(id, rest.length, 0);
    var val = sel.value;
    rest = ord.map(function (i) { return rest[i]; });
    blank.concat(rest).forEach(function (o) { sel.appendChild(o); });
    sel.value = val;
    sel.setAttribute("data-tc-shuf", "1");
  }

  /* ---------------- dividers ---------------- */
  function divider(n) {
    var f = el("figure", "tc-divider");
    f.setAttribute("data-divider", "d" + n);
    var img = document.createElement("img");
    img.src = "images/d" + n + ".webp"; img.alt = ""; img.loading = "lazy";
    f.appendChild(img);
    return f;
  }
  function placeDividers() {
    var intro = document.querySelector(".lesson-intro");
    if (intro && !document.querySelector('[data-divider="d1"]')) intro.parentNode.insertBefore(divider(1), intro.nextSibling);
    var story = document.querySelector(".story-layout");
    if (story && !document.querySelector('[data-divider="d2"]')) story.parentNode.insertBefore(divider(2), story.nextSibling);
    var ch = document.querySelector(".challenge-section");
    if (ch && !document.querySelector('[data-divider="d3"]')) ch.parentNode.insertBefore(divider(3), ch.nextSibling);
    var d3 = document.querySelector('[data-divider="d3"]');
    if (d3) d3.style.display = document.querySelector(".chapter-unlocked") ? "" : "none";
    var hw = document.getElementById("tcHomework");
    if (hw && !document.querySelector('[data-divider="d4"]')) hw.parentNode.insertBefore(divider(4), hw);
    var fin = document.getElementById("tcFinal");
    if (fin && !document.querySelector('[data-divider="d5"]')) fin.parentNode.insertBefore(divider(5), fin);
  }

  /* ---------------- homework, reflection, code ---------------- */
  function hwItem(kind, i) { return kind + "-" + i; }

  function buildHomework() {
    var sec = el("section", "tc-section tc-homework");
    sec.id = "tcHomework";
    sec.innerHTML =
      '<div class="challenge-heading"><div><p class="eyebrow">AFTER CLASS</p><h3>Домашняя миссия</h3></div><p class="challenge-note">Homework mission · your answers are saved on this device.</p></div>' +
      '<div class="tc-hw-grid"></div>';
    return sec;
  }
  function hwCard(num, title, desc) {
    var c = el("article", "task-card tc-hw-card");
    var top = el("div", "task-card-topline");
    top.appendChild(el("span", "task-number", num));
    top.appendChild(el("span", "task-type", "HOMEWORK"));
    c.appendChild(top);
    c.appendChild(el("h4", null, title));
    c.appendChild(el("p", "task-description", desc));
    return c;
  }
  function renderHomework() {
    var sec = document.getElementById("tcHomework");
    var lesson = document.querySelector(".lesson-wrap");
    if (!lesson) return;
    if (!sec) { sec = buildHomework(); lesson.appendChild(sec); }
    var grid = sec.querySelector(".tc-hw-grid");
    var t = tc();
    var sig = JSON.stringify([t.hw, t.hwOk, t.orders && 0]);
    if (grid.getAttribute("data-sig") === sig) return;
    grid.setAttribute("data-sig", sig);
    grid.innerHTML = "";

    // 1 sort
    var c1 = hwCard("01", "Sort the recipe cards", "Read each sentence. Tap Zero for a rule that is always true. Tap First for a real future result.");
    HW.sort.forEach(function (it, i) {
      var id = hwItem("sort", i);
      var row = el("div", "tc-item tc-sort");
      row.setAttribute("data-tc-item", id);
      row.appendChild(itemHead(i + 1));
      row.appendChild(el("p", "tc-sentence-plain", it[0]));
      var btns = el("div", "tc-chips");
      ["zero", "first"].forEach(function (k) {
        var b = el("button", "tc-chip" + (t.hw[id] === k ? " is-selected" : "") + (t.hwOk[id] && t.hw[id] === k ? " is-right" : ""), k === "zero" ? "Zero" : "First");
        b.type = "button"; b.disabled = !!t.hwOk[id];
        b.addEventListener("click", function () {
          t.hw[id] = k;
          if (k === it[1]) { t.hwOk[id] = true; delete t.hw["bad-" + id]; } else t.hw["bad-" + id] = true;
          save(); renderHomework();
        });
        btns.appendChild(b);
      });
      row.appendChild(btns);
      if (t.hwOk[id]) row.classList.add("is-done");
      else if (t.hw["bad-" + id]) { row.appendChild(statusLine(false, "Try again.")); row.appendChild(whyBox(it[1] === "zero" ? WHY.pickZero : WHY.pickFirst)); }
      c1.appendChild(row);
    });
    grid.appendChild(c1);

    // 2 build sentences from shuffled tiles
    var c2 = hwCard("02", "Build the sentence", "Tap the word tiles in the right order. Tap a word in your sentence to take it back.");
    HW.build.forEach(function (it, i) {
      var id = hwItem("build", i);
      var row = el("div", "tc-item");
      row.setAttribute("data-tc-item", id);
      row.appendChild(itemHead(i + 1));
      var chosen = t.hw[id] || [];
      var line = el("div", "tc-build-line");
      if (!chosen.length) line.appendChild(el("span", "tc-placeholder", "…"));
      chosen.forEach(function (tileIdx, pos) {
        var b = el("button", "tc-chip is-selected", it.chips[tileIdx]); b.type = "button"; b.disabled = !!t.hwOk[id];
        b.addEventListener("click", function () { chosen.splice(pos, 1); t.hw[id] = chosen; delete t.hw["bad-" + id]; save(); renderHomework(); });
        line.appendChild(b);
      });
      row.appendChild(line);
      var bank = el("div", "tc-chips");
      var ord = orderNoSolved(id + "-tiles", it.chips, function (o) { return norm(o.map(function (k) { return it.chips[k]; }).join(" ")) === norm(it.ans); });
      ord.forEach(function (k) {
        if (chosen.indexOf(k) >= 0) return;
        var b = el("button", "tc-chip", it.chips[k]); b.type = "button"; b.disabled = !!t.hwOk[id];
        b.addEventListener("click", function () { chosen.push(k); t.hw[id] = chosen; save(); renderHomework(); });
        bank.appendChild(b);
      });
      row.appendChild(bank);
      if (t.hwOk[id]) { row.classList.add("is-done"); row.appendChild(statusLine(true, "Correct!")); }
      else {
        var ck = el("button", "tc-check", "Check"); ck.type = "button"; ck.disabled = chosen.length !== it.chips.length;
        ck.addEventListener("click", function () {
          var s = chosen.map(function (k) { return it.chips[k]; }).join(" ");
          if (norm(s) === norm(it.ans)) { t.hwOk[id] = true; delete t.hw["bad-" + id]; } else t.hw["bad-" + id] = true;
          save(); renderHomework();
        });
        row.appendChild(ck);
        if (t.hw["bad-" + id]) { row.appendChild(statusLine(false, "Not yet. Try again.")); row.appendChild(whyBox("Начни с If и поставь слова по порядку: условие, запятая, результат. Проверь, нужен ли will.")); }
      }
      c2.appendChild(row);
    });
    grid.appendChild(c2);

    // 3 compose questions
    var c3 = hwCard("03", "Make a question", "Make a question with these words. Tap the tiles in order. Start with What …");
    HW.questions.forEach(function (it, i) {
      var id = hwItem("q", i);
      var row = el("div", "tc-item");
      row.setAttribute("data-tc-item", id);
      row.appendChild(itemHead(i + 1));
      row.appendChild(el("p", "tc-prompt-small", it.prompt));
      var chosen = t.hw[id] || [];
      var line = el("div", "tc-build-line");
      if (!chosen.length) line.appendChild(el("span", "tc-placeholder", "…"));
      chosen.forEach(function (tileIdx, pos) {
        var b = el("button", "tc-chip is-selected", it.chips[tileIdx]); b.type = "button"; b.disabled = !!t.hwOk[id];
        b.addEventListener("click", function () { chosen.splice(pos, 1); t.hw[id] = chosen; delete t.hw["bad-" + id]; save(); renderHomework(); });
        line.appendChild(b);
      });
      row.appendChild(line);
      var bank = el("div", "tc-chips");
      var ord = orderNoSolved(id + "-tiles", it.chips, function (o) { return norm(o.map(function (k) { return it.chips[k]; }).join(" ")) === norm(it.ans); });
      ord.forEach(function (k) {
        if (chosen.indexOf(k) >= 0) return;
        var b = el("button", "tc-chip", it.chips[k]); b.type = "button";
        b.addEventListener("click", function () { chosen.push(k); t.hw[id] = chosen; save(); renderHomework(); });
        bank.appendChild(b);
      });
      if (it.hint) { var hb = el("button", "tc-chip tc-distractor", it.hint); hb.type = "button"; hb.addEventListener("click", function () { /* distractor: allow placing? keep simple, insert as extra token */ chosen.push(100 + 0); t.hw[id] = chosen; save(); renderHomework(); }); bank.appendChild(hb); }
      row.appendChild(bank);
      if (t.hwOk[id]) { row.classList.add("is-done"); row.appendChild(statusLine(true, "Correct! " + it.ans)); }
      else {
        var ck = el("button", "tc-check", "Check"); ck.type = "button"; ck.disabled = !chosen.length;
        ck.addEventListener("click", function () {
          var s = chosen.map(function (k) { return k >= 100 ? it.hint : it.chips[k]; }).join(" ");
          if (norm(s) === norm(it.ans)) { t.hwOk[id] = true; delete t.hw["bad-" + id]; } else t.hw["bad-" + id] = true;
          save(); renderHomework();
        });
        row.appendChild(ck);
        if (t.hw["bad-" + id]) { row.appendChild(statusLine(false, "Not yet. Try again.")); row.appendChild(whyBox("Вопрос начинается с What: для правила — What happens if…?, для будущего — What will happen if…? После if — Present Simple.")); }
      }
      c3.appendChild(row);
    });
    grid.appendChild(c3);

    // 4 write with bank
    var c4 = hwCard("04", "Write your own lines", "Write 6 sentences: 3 rules (Zero Conditional) and 3 future results (First Conditional). Start with If and use a comma. Tap a word in the bank to add it.");
    HW.write.forEach(function (it, i) {
      var id = hwItem("w", i);
      var row = el("div", "tc-item");
      row.setAttribute("data-tc-item", id);
      row.appendChild(itemHead(i + 1));
      row.appendChild(el("p", "tc-prompt-small", it.label));
      var ta = document.createElement("textarea");
      ta.rows = 2; ta.className = "tc-textarea"; ta.maxLength = 180;
      ta.placeholder = it.kind === "zero" ? "If ..., ...." : "If ..., ... will ...";
      ta.value = t.hw[id] || "";
      ta.disabled = !!t.hwOk[id];
      ta.addEventListener("input", function () { t.hw[id] = ta.value; });
      ta.addEventListener("change", function () { t.hw[id] = ta.value; save(); });
      row.appendChild(ta);
      var bank = el("div", "tc-chips tc-bank");
      var ord = order(id + "-bank", it.bank.length, null);
      ord.forEach(function (k) {
        var b = el("button", "tc-chip", it.bank[k]); b.type = "button"; b.disabled = !!t.hwOk[id];
        b.addEventListener("click", function () {
          var v = ta.value; var w = it.bank[k];
          ta.value = (v && !/\s$/.test(v) ? v + " " : v) + w;
          t.hw[id] = ta.value; save(); ta.focus();
        });
        bank.appendChild(b);
      });
      row.appendChild(bank);
      if (t.hwOk[id]) { row.classList.add("is-done"); row.appendChild(statusLine(true, "Good sentence!")); }
      else {
        var ck = el("button", "tc-check", "Check"); ck.type = "button";
        ck.addEventListener("click", function () {
          t.hw[id] = ta.value;
          if (checkWrite(ta.value, it.kind)) { t.hwOk[id] = true; delete t.hw["bad-" + id]; } else t.hw["bad-" + id] = true;
          save(); renderHomework();
        });
        row.appendChild(ck);
        if (t.hw["bad-" + id]) { row.appendChild(statusLine(false, "Check your sentence.")); row.appendChild(whyBox(it.kind === "zero" ? "Правило: If + Present Simple, Present Simple. Без will. Не забудь запятую." : "Будущее: If + Present Simple, will + глагол. will не ставим после if. Не забудь запятую.")); }
      }
      c4.appendChild(row);
    });
    grid.appendChild(c4);
  }
  function checkWrite(v, kind) {
    var s = String(v || "").trim();
    if (!/^if\b/i.test(s)) return false;
    var parts = s.split(",");
    if (parts.length < 2 || parts[1].trim().length < 3) return false;
    if (s.split(/\s+/).length < 6) return false;
    if (/\bwill\b/i.test(parts[0])) return false;
    var res = parts.slice(1).join(",");
    if (kind === "zero") return !/\bwill\b/i.test(res);
    return /\bwill\b/i.test(res);
  }

  function renderFinal() {
    var lesson = document.querySelector(".lesson-wrap");
    if (!lesson) return;
    var sec = document.getElementById("tcFinal");
    if (!sec) {
      sec = el("section", "tc-section tc-final");
      sec.id = "tcFinal";
      lesson.appendChild(sec);
    }
    var t = tc();
    var sig = JSON.stringify([t.refl, allDone()]);
    if (sec.getAttribute("data-sig") === sig) return;
    sec.setAttribute("data-sig", sig);
    sec.innerHTML = '<div class="challenge-heading"><div><p class="eyebrow">THE LAST PAGE</p><h3>Рефлексия</h3></div><p class="challenge-note">Выберите ответ в каждой строке.</p></div>';
    var card = el("article", "task-card");
    REFL.forEach(function (r, i) {
      var row = el("div", "tc-item");
      row.appendChild(itemHead(i + 1));
      row.appendChild(el("p", "tc-sentence-plain", r.q));
      var chips = el("div", "tc-chips");
      r.opts.forEach(function (o) {
        var b = el("button", "tc-chip" + (t.refl[i] === o ? " is-selected" : ""), o); b.type = "button";
        b.addEventListener("click", function () { t.refl[i] = o; save(); renderFinal(); });
        chips.appendChild(b);
      });
      row.appendChild(chips);
      card.appendChild(row);
    });
    var reflDone = REFL.every(function (_, i) { return !!t.refl[i]; });
    var btn = el("button", "check-button tc-code-btn", "Показать код"); btn.type = "button";
    btn.disabled = !(reflDone && allDone());
    var out = el("div", "tc-code");
    btn.addEventListener("click", function () { t.codeShown = true; save(); out.textContent = CODE; out.classList.add("is-shown"); });
    if (t.codeShown && reflDone && allDone()) { out.textContent = CODE; out.classList.add("is-shown"); }
    if (!(reflDone && allDone())) card.appendChild(el("p", "tc-gate-note", "Код откроется, когда будут выполнены все замки, домашняя миссия и рефлексия."));
    card.appendChild(btn);
    card.appendChild(out);
    sec.appendChild(card);
  }
  function allDone() {
    var a = arena();
    var ct = a.completedTasks || {};
    var arenaAll = ["l1-task1", "l1-task2", "l2-task1", "l2-task2", "l3-task1", "l3-task2"].every(function (k) { return !!ct[k]; });
    var t = tc();
    var hwAll = ["sort", "build", "q", "w"].every(function (k) { var n = k === "sort" ? 8 : 6; for (var i = 0; i < n; i++) if (!t.hwOk[k + "-" + i]) return false; return true; });
    return arenaAll && hwAll;
  }

  /* ---------------- header reset label ---------------- */
  function relabelReset() {
    var b = document.querySelector('.header-actions button[aria-label="Start Over"]');
    if (b && !b.getAttribute("data-tc")) {
      b.setAttribute("data-tc", "1");
      var sp = b.querySelector("span");
      if (sp) sp.textContent = "↺ Начать заново";
      b.setAttribute("aria-label", "Начать заново");
    }
    var d = document.querySelector(".reset-dialog");
    if (d && !d.getAttribute("data-tc")) {
      d.setAttribute("data-tc", "1");
      var h = d.querySelector("h2"); if (h) h.textContent = "Начать заново?";
    }
  }

  var soon = false;
  function refreshSoon() { if (soon) return; soon = true; setTimeout(function () { soon = false; refresh(); }, 30); }
  function refresh() {
    if (rendering) return;
    rendering = true;
    try {
      tc();
      relabelReset();
      refreshCards();
      renderHomework();
      renderFinal();
      placeDividers();
    } catch (e) { console.error("tc", e); }
    rendering = false;
  }
  // recompute button states after every user input, selection, chip insert
  ["input", "change", "keyup"].forEach(function (ev) { document.addEventListener(ev, function () { refreshSoon(); }, true); });
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest(".tc-chip, .tc-check, .choice-option, .check-button")) refreshSoon();
  }, true);

  function start() {
    refresh();
    new MutationObserver(function () { refreshSoon(); }).observe(document.getElementById("root") || document.body, { childList: true, subtree: true });
    var y = sessionStorage.getItem("tc-scroll");
    if (y) { sessionStorage.removeItem("tc-scroll"); setTimeout(function () { window.scrollTo(0, Number(y)); }, 50); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
