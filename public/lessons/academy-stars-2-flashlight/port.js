/* TutorCall port additions: storage, reset, shuffle, «Почему?», dividers, code, flashlight */
(function () {
  "use strict";
  var KEY = "tutorcall-academy-stars-2-flashlight-v1";
  var CODE = "FLASH-AS2-3S";
  var S = {};
  try { S = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { S = {}; }
  var resetting = false;
  function save() { if (resetting) return; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  window.TC = { KEY: KEY, S: S, save: save };

  /* ---------- storage key migration for arena homework ---------- */
  var OLD = "academyStars2HomeworkV1";

  /* ---------- dividers ---------- */
  var DIVS = [
    ["d1", "Мальчик-детектив светит фонариком на тёмную доску"],
    ["d2", "Мальчик-детектив с лупой и фонариком ищет улики у доски"],
    ["d3", "Мальчик-детектив пишет мелом на доске, стоя на табурете"],
    ["d4", "Мальчик-детектив пишет в тетради при свече"],
    ["d5", "Мальчик-детектив показывает большой палец у доски"],
    ["d6", "Мальчик-детектив машет рукой, за окном идёт снег"]
  ];
  function syncDividers() {
    // d3 sits between the reflection and the code; hide it while the reflection is hidden so dividers never touch
    var d3 = document.querySelector('[data-divider="d3"]');
    var refl = document.getElementById("reflectionPanel");
    if (d3) d3.style.display = "none";
    var d5 = document.querySelector('[data-divider="d5"]');
    if (d5 && refl) d5.style.display = refl.hidden ? "none" : "";
  }
  function divider(i) {
    var f = document.createElement("figure");
    f.className = "tc-divider"; f.setAttribute("data-divider", DIVS[i][0]);
    var img = document.createElement("img");
    img.src = "images/" + DIVS[i][0] + ".webp"; img.alt = DIVS[i][1]; img.loading = "lazy"; img.width = 1280; img.height = 720;
    f.appendChild(img);
    return f;
  }
  function insertBefore(sel, i) {
    var t = document.querySelector(sel);
    if (t && !document.querySelector('[data-divider="' + DIVS[i][0] + '"]')) t.parentNode.insertBefore(divider(i), t);
  }
  function insertAfter(sel, i) {
    var t = document.querySelector(sel);
    if (t && !document.querySelector('[data-divider="' + DIVS[i][0] + '"]')) t.parentNode.insertBefore(divider(i), t.nextSibling);
  }

  /* ---------- header buttons ---------- */
  function headerButtons() {
    var ha = document.querySelector(".header-actions");
    if (!ha || document.getElementById("tcFlashToggle")) return;
    var tg = document.createElement("button");
    tg.type = "button"; tg.id = "tcFlashToggle"; tg.className = "tc-hbtn";
    ha.appendChild(tg);
    var rs = document.createElement("button");
    rs.type = "button"; rs.id = "tcReset"; rs.className = "tc-hbtn"; rs.textContent = "↺ Начать заново";
    ha.appendChild(rs);
    tg.addEventListener("click", function () { setFlash(!flashOn); });
    rs.addEventListener("click", openReset);
    updateToggle();
  }
  function openReset() {
    if (document.getElementById("tcResetDlg")) return;
    var d = document.createElement("div");
    d.id = "tcResetDlg"; d.className = "tc-modal";
    d.innerHTML = '<div class="tc-dialog" role="dialog" aria-modal="true" aria-labelledby="tcResetTitle"><h2 id="tcResetTitle">Начать урок заново?</h2><p>Все ответы, прогресс, домашка и рефлексия будут стёрты.</p><div class="tc-dialog-actions"><button type="button" id="tcResetNo">Отмена</button><button type="button" id="tcResetYes">Да, начать заново</button></div></div>';
    document.body.appendChild(d);
    d.addEventListener("click", function (e) { if (e.target === d) d.remove(); });
    document.getElementById("tcResetNo").addEventListener("click", function () { d.remove(); });
    document.getElementById("tcResetYes").addEventListener("click", function () {
      try { localStorage.removeItem(KEY); localStorage.removeItem(OLD); } catch (e) {}
      resetting = true;
      location.reload();
    });
  }

  /* ---------- code ---------- */
  function codeBox() {
    var refl = document.getElementById("reflectionPanel");
    if (!refl || document.getElementById("tcCode")) return;
    var c = document.createElement("section");
    c.id = "tcCode"; c.className = "tc-code";
    refl.parentNode.insertBefore(c, refl.nextSibling);
    updateCode();
  }
  function updateCode() {
    var c = document.getElementById("tcCode"); if (!c) return;
    var ok = !!S.reflDone;
    c.innerHTML = ok
      ? '<p class="tc-code-label">Код сыщика с фонариком</p><p class="tc-code-value">' + CODE + '</p><p class="tc-code-note">Запиши этот код и покажи учителю.</p>'
      : '<p class="tc-code-label">Код сыщика с фонариком</p><p class="tc-code-note">Пройди все четыре этапа и правильно ответь на три вопроса рефлексии — тогда здесь появится код.</p>';
    c.classList.toggle("is-open", ok);
  }

  /* ---------- state persistence of arena state ---------- */
  function arr(set) { return Array.from(set); }
  function snapshot() {
    var st = window.__arenaState; if (!st) return;
    S.lesson = {
      stage: st.stage, unlocked: st.unlocked, completed: st.completed,
      solved1: arr(st.solved[1]), solved2: arr(st.solved[2]), endingPassed: arr(st.endingPassed),
      builder: st.builder, builderSolved: arr(st.builderSolved),
      reportAnswers: st.reportAnswers, reportSpoken: arr(st.reportSpoken),
      reflectionComplete: st.reflectionComplete
    };
    save();
  }
  function restore() {
    var st = window.__arenaState, L = S.lesson;
    if (!st || !L) return;
    try {
      st.unlocked = Math.min(4, Math.max(1, L.unlocked || 1));
      st.stage = Math.min(st.unlocked, Math.max(1, L.stage || 1));
      [1, 2, 3, 4].forEach(function (k) { st.completed[k] = !!(L.completed && L.completed[k]); });
      (L.solved1 || []).forEach(function (x) { st.solved[1].add(x); });
      (L.solved2 || []).forEach(function (x) { st.solved[2].add(x); });
      (L.endingPassed || []).forEach(function (x) { st.endingPassed.add(x); });
      if (Array.isArray(L.builder) && L.builder.length === 8) st.builder = L.builder.slice();
      (L.builderSolved || []).forEach(function (x) { st.builderSolved.add(x); });
      if (Array.isArray(L.reportAnswers) && L.reportAnswers.length === 8) st.reportAnswers = L.reportAnswers.slice();
      (L.reportSpoken || []).forEach(function (x) { st.reportSpoken.add(x); });
      st.reflectionComplete = !!L.reflectionComplete;
      if (st.completed[4]) { document.getElementById("reflectionPanel").hidden = false; }
      if (S.refl) {
        ["reflectY", "reflectEs", "reflectSound"].forEach(function (id) { if (S.refl[id] != null) document.getElementById(id).value = S.refl[id]; });
      }
      if (st.reflectionComplete) {
        var r = document.getElementById("reflectionResult"); r.textContent = "Все три ответа верны."; r.style.color = "#c2d6b9";
        document.getElementById("finalNote").hidden = false;
      }
    } catch (e) {}
  }

  /* ---------- shuffle helpers ---------- */
  function shuffleIdx(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); for (var j = n - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[k]; a[k] = t; } return a; }
  S.orders = S.orders || {};
  function order(id, n, isCorrectIdx) {
    var o = S.orders[id];
    if (Array.isArray(o) && o.length === n) return o;
    var a = shuffleIdx(n), guard = 0;
    while (guard++ < 40 && n > 1 && (isCorrectIdx(a[0]) || (id.indexOf("bank") === 0 && a.every(function (v, i) { return v === i; })))) a = shuffleIdx(n);
    S.orders[id] = a; save();
    return a;
  }
  function reorder(container, items, ord, keyFn) {
    var cur = Array.prototype.slice.call(items);
    cur.forEach(function (el, i) { if (!el.hasAttribute("data-tc-i")) el.setAttribute("data-tc-i", String(i)); });
    var byOrig = {};
    cur.forEach(function (el) { byOrig[el.getAttribute("data-tc-i")] = el; });
    var want = ord.map(function (i) { return byOrig[String(i)]; });
    if (want.some(function (x) { return !x; })) return;
    var same = want.every(function (el, i) { return el === cur[i]; });
    if (same) return;
    want.forEach(function (el) { container.appendChild(el); });
  }
  function applyShuffles() {
    var st = window.__arenaState; if (!st) return;
    // ending choices
    var eb = document.querySelectorAll("#interactionArea [data-ending-choice]");
    if (eb.length === 3 && st.activeTarget) {
      var w = null; try { w = window.__arenaWord && window.__arenaWord(); } catch (e) {}
      var correct = w ? w.ending : null;
      var o = order("end-" + st.stage + "-" + st.activeTarget, 3, function (i) { return ["s", "es", "ies"][i] === correct; });
      reorder(eb[0].parentNode, eb, o);
    }
    var sb = document.querySelectorAll("#interactionArea [data-sound-choice]");
    if (sb.length === 3 && st.activeTarget) {
      var w2 = null; try { w2 = window.__arenaWord && window.__arenaWord(); } catch (e) {}
      var cs = w2 ? w2.sound : null;
      var o2 = order("snd-" + st.stage + "-" + st.activeTarget, 3, function (i) { return ["s", "z", "iz"][i] === cs; });
      reorder(sb[0].parentNode, sb, o2);
    }
    // builder bank
    var chips = document.querySelectorAll("#interactionArea .word-bank [data-bank-word]");
    if (chips.length > 1) {
      var o3 = order("bank", chips.length, function () { return false; });
      reorder(chips[0].parentNode, chips, o3);
    }
    // true/false: if truth is true, True must not be first
    document.querySelectorAll("#interactionArea [data-report-item]").forEach(function (row) {
      var idx = Number(row.dataset.reportItem);
      var btns = row.querySelectorAll("[data-truth]");
      if (btns.length !== 2) return;
      var truth = window.__arenaReport ? window.__arenaReport(idx) : null;
      var o4 = order("tf-" + idx, 2, function (i) { return (i === 0) === truth; });
      reorder(btns[0].parentNode, btns, o4);
    });
    // reflection selects
    [["reflectY", "studies"], ["reflectEs", "special"], ["reflectSound", "iz"]].forEach(function (p) {
      var sel = document.getElementById(p[0]); if (!sel || sel.dataset.tcShuffled) return;
      var opts = Array.prototype.slice.call(sel.options).slice(1);
      var o5 = order("refl-" + p[0], opts.length, function (i) { return opts[i].value === p[1]; });
      var val = sel.value;
      o5.forEach(function (i) { sel.appendChild(opts[i]); });
      sel.value = val;
      sel.dataset.tcShuffled = "1";
    });
  }

  /* ---------- «Почему?» ---------- */
  var WHY_END = "Посмотри на конец глагола: обычно добавляем -s; после -ch, -sh, -s, -x, -o — -es; если перед y согласная, y меняется на -ies.";
  var WHY_SND = "Послушай последний звук глагола: после глухого — /s/, после звонкого или гласного — /z/, после шипящего — отдельный слог /ɪz/.";
  function addWhy(container, text) {
    if (!container || container.querySelector(".tc-why")) return;
    var p = document.createElement("p"); p.className = "tc-why";
    p.innerHTML = "<b>Почему?</b> "; p.appendChild(document.createTextNode(text));
    container.appendChild(p);
  }
  function applyWhy() {
    var fb = document.getElementById("feedback");
    if (fb && fb.classList.contains("is-hint")) {
      var t = fb.textContent;
      addWhy(fb, /звук|\/s\/|\/z\/|слог/.test(t) ? WHY_SND : WHY_END);
    }
    document.querySelectorAll("#interactionArea .report-feedback.is-error").forEach(function (x) {
      addWhy(x, "Проверь глагол после he / she / it: у него должно быть окончание -s, -es или -ies. Если фраза уже верная, выбирай True.");
    });
    var bf = document.getElementById("builderFeedback");
    if (bf && /Попробуй/.test(bf.textContent)) addWhy(bf.parentNode, "В каждом пропуске нужен глагол в форме для he / she / it. Проверь, кто выполняет действие и на что оканчивается глагол.");
    var rr = document.getElementById("reflectionResult");
    if (rr && /Проверь/.test(rr.textContent)) addWhy(rr.parentNode, "Вернись к карточкам «Правила»: там есть формы с y, окончания -es и три звука окончания.");
  }

  /* soften homework hints that reveal answers */
  function softenHomework() {
    document.querySelectorAll(".homework-task .field-meta span").forEach(function (s) {
      if (/he \/ she \+ verb-s/.test(s.textContent)) s.textContent = "Подсказка: he / she + verb";
    });
  }


  /* ---------- homework: English instructions + clickable banks ---------- */
  var HW_TEXT = {
    friendTaskTitle: ["Tell about a friend", "Write 6–8 sentences about a friend. Use he or she and different verbs. Tap a chip to put it in your text."],
    fixTaskTitle: ["Fix the endings", "Write the correct verb form for he / she / it. You can try as many times as you like. You can also tap a chip."],
    soundTaskTitle: ["Choose the sound", "Say each word aloud first. Then choose the sound of the ending."],
    ownTaskTitle: ["Write your own sentences", "Write 6–8 new sentences about what people or animals usually do. Remember he / she / it. Tap a chip to put it in your text."]
  };
  function insertInto(field, text) {
    var start = field.selectionStart, end = field.selectionEnd;
    if (typeof start !== "number") { field.value += (field.value && !/\s$/.test(field.value) ? " " : "") + text; }
    else {
      var before = field.value.slice(0, start), after = field.value.slice(end);
      var pre = before && !/\s$/.test(before) ? " " : "";
      field.value = before + pre + text + after;
      var pos = (before + pre + text).length;
      try { field.setSelectionRange(pos, pos); } catch (e) {}
    }
    field.dispatchEvent(new Event("input", { bubbles: true }));
    field.focus();
  }
  function makeBank(id, label, chips, onPick) {
    var box = document.createElement("div");
    box.className = "tc-bank"; box.setAttribute("data-bank", id);
    var lab = document.createElement("p"); lab.className = "tc-bank-label"; lab.textContent = label;
    box.appendChild(lab);
    var row = document.createElement("div"); row.className = "tc-bank-row";
    chips.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "tc-chip fl-t"; b.textContent = c;
      b.addEventListener("click", function () { onPick(c, b); });
      row.appendChild(b);
    });
    box.appendChild(row);
    return box;
  }
  function shuffledChips(id, list) {
    var o = order("hw-" + id, list.length, function () { return false; });
    return o.map(function (i) { return list[i]; });
  }
  var activeFix = null;
  function setupHomework() {
    var hw = document.getElementById("homework"); if (!hw || hw.dataset.tcReady === "1" && document.querySelector('[data-bank="friend"]')) { if (hw && document.querySelector('[data-bank="friend"]')) return; }
    if (!hw) return;
    Object.keys(HW_TEXT).forEach(function (id) {
      var h = document.getElementById(id); if (!h) return;
      if (h.textContent !== HW_TEXT[id][0]) h.textContent = HW_TEXT[id][0];
      var p = h.parentNode.querySelector("p"); if (p && p.textContent !== HW_TEXT[id][1]) p.textContent = HW_TEXT[id][1];
    });
    var hp = hw.querySelector(".homework-header > p");
    if (hp && hp.textContent !== "Do it here. Your draft is saved on this device.") hp.textContent = "Do it here. Your draft is saved on this device.";
    var eb = hw.querySelector(".section-eyebrow"); if (eb && eb.textContent !== "After class · homework mission") eb.textContent = "After class · homework mission";
    var ht = document.getElementById("homeworkTitle"); if (ht && ht.textContent !== "Your own examples") ht.textContent = "Your own examples";
    // 01 friend textarea
    var f1 = document.getElementById("friendSentences");
    if (f1 && !document.querySelector('[data-bank="friend"]')) {
      f1.placeholder = "My friend Alex plays basketball. He ...";
      var bank1 = makeBank("friend", "Word bank: tap a word to add it to your text", shuffledChips("friend", ["He", "She", "plays", "goes", "watches", "studies", "reads", "likes", "flies", "does", "every day", "after school", "play", "go", "watch"]), function (c) { insertInto(f1, c + (/\s$/.test(c) ? "" : "") ); });
      f1.parentNode.insertBefore(bank1, f1);
    }
    // 02 corrections
    var cl = document.getElementById("correctionList");
    if (cl && !document.querySelector('[data-bank="fix"]')) {
      var bank2 = makeBank("fix", "Word bank: tap a sentence, then tap the correct verb", shuffledChips("fix", ["plays", "goes", "watches", "studies", "does", "flies", "play", "gos", "studys", "flys", "do"]), function (c) {
        var inp = activeFix && document.contains(activeFix) ? activeFix : cl.querySelector("input[data-correction-id]");
        if (!inp) return;
        inp.value = c; inp.dispatchEvent(new Event("input", { bubbles: true }));
        cl.querySelectorAll(".correction-row").forEach(function (r) { r.classList.remove("tc-active-row"); });
      });
      cl.parentNode.insertBefore(bank2, cl);
      cl.addEventListener("focusin", function (e) {
        if (e.target.matches("input[data-correction-id]")) {
          activeFix = e.target;
          cl.querySelectorAll(".correction-row").forEach(function (r) { r.classList.remove("tc-active-row"); });
          e.target.closest(".correction-row").classList.add("tc-active-row");
        }
      });
      cl.addEventListener("click", function (e) {
        var row = e.target.closest(".correction-row"); if (!row) return;
        var inp = row.querySelector("input"); if (inp) { activeFix = inp; cl.querySelectorAll(".correction-row").forEach(function (r) { r.classList.remove("tc-active-row"); }); row.classList.add("tc-active-row"); }
      });
    }
    // 04 own textarea
    var f4 = document.getElementById("ownSentences");
    if (f4 && !document.querySelector('[data-bank="own"]')) {
      var bank4 = makeBank("own", "Word bank: tap a word to add it to your text", shuffledChips("own", ["My brother", "My sister", "My dog", "My cat", "Tom", "Anna", "runs", "swims", "eats", "drinks", "finishes", "carries", "cries", "helps", "every morning", "on Sunday", "run", "swim"]), function (c) { insertInto(f4, c); });
      f4.parentNode.insertBefore(bank4, f4);
    }
    // buttons to English? keep arena Russian buttons? instructions requested in English; buttons are controls, translate too for consistency
    document.querySelectorAll("#homework .field-meta span").forEach(function (x) {
      var t = x.textContent;
      if (/предложений/.test(t)) x.textContent = t.replace("предложений", "sentences").replace("цель", "goal");
      else if (/Не забудь/.test(t)) x.textContent = "Remember: he / she / it";
      else if (/Подсказка/.test(t)) x.textContent = "Tip: he / she + verb";
    });
    var sn = document.getElementById("homeworkSaveStatus");
    if (sn && /[А-Яа-я]/.test(sn.textContent)) sn.textContent = /Сохранено/.test(sn.textContent) ? "Saved on this device." : "Your draft is saved in this browser.";
    document.querySelectorAll('#homework label.sr-only').forEach(function (x) { if (/Свои/.test(x.textContent)) x.textContent = "Your own sentences"; });
    document.querySelectorAll('#homework select option[value=""]').forEach(function (o) { if (o.textContent.trim() === "звук") o.textContent = "sound"; });
    var l1 = document.querySelector('label[for="friendSentences"]'); if (l1 && l1.textContent !== "Sentences about a friend") l1.textContent = "Sentences about a friend";
    var bc = document.getElementById("checkCorrections"); if (bc && bc.textContent !== "Check the endings") bc.textContent = "Check the endings";
    var bp = document.getElementById("checkPronunciation"); if (bp && bp.textContent !== "Check the sounds") bp.textContent = "Check the sounds";
  }

  /* ---------- FLASHLIGHT ---------- */
  var flashOn = S.flash !== false;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  var R = 150;
  var px = -9999, py = -9999, tx = -9999, ty = -9999, hasPointer = false;
  var beam, glow;
  var tapLit = [];
  var SEL = [
    ".word-root", ".word-form",
    ".answer-heading strong", ".answer-instruction",
    ".choice-button", ".listen-button",
    ".complete-word strong",
    ".bank-chip", ".sentence-row > span", ".sentence-slot",
    ".report-prompt", ".report-feedback strong",
    ".rule-examples", ".sound-rule span", ".example-line span", ".phonology-note",
    ".correction-row > span:first-child", ".pron-row strong", ".correction-row input",
    ".reflection-question option", ".reflection-question select",
    ".pron-row select", ".sound-choice"
  ].join(",");
  function markTargets() {
    document.querySelectorAll(SEL).forEach(function (e) {
      if (e.closest(".site-header") || e.closest(".tc-modal")) return;
      if (!e.classList.contains("fl-t")) e.classList.add("fl-t");
    });
    // homework titles are Russian -> keep readable
    document.querySelectorAll(".homework-task h3").forEach(function (e) { e.classList.remove("fl-t"); });
    // sentence-row spans that are result marks
    document.querySelectorAll(".sentence-result").forEach(function (e) { e.classList.remove("fl-t"); });
  }
  function updateToggle() {
    var b = document.getElementById("tcFlashToggle");
    if (b) { b.textContent = flashOn ? "🔦 Фонарик вкл" : "🔦 Фонарик выкл"; b.setAttribute("aria-pressed", String(flashOn)); }
    document.documentElement.classList.toggle("fl-on", flashOn);
    document.documentElement.classList.toggle("fl-off", !flashOn);
    if (!flashOn) { if (beam) beam.style.opacity = "0"; }
    else if (beam && hasPointer) beam.style.opacity = "1";
    schedule();
  }
  function setFlash(v) { flashOn = !!v; S.flash = flashOn; save(); updateToggle(); }

  var rafPending = false;
  function schedule() { if (!rafPending) { rafPending = true; requestAnimationFrame(tick); } }
  function distToRect(x, y, r) {
    var dx = Math.max(r.left - x, 0, x - r.right);
    var dy = Math.max(r.top - y, 0, y - r.bottom);
    return Math.sqrt(dx * dx + dy * dy);
  }
  function tick() {
    rafPending = false;
    // smooth follow
    var ease = reduced ? 1 : 0.35;
    if (px < -9000) { px = tx; py = ty; } else { px += (tx - px) * ease; py += (ty - py) * ease; }
    if (beam) { beam.style.transform = "translate3d(" + px + "px," + py + "px,0)"; }
    var now = Date.now();
    tapLit = tapLit.filter(function (t) { return t.until > now; });
    var els = document.querySelectorAll(".fl-t");
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      var lit = 1;
      if (flashOn) {
        lit = 0;
        if (hasPointer) {
          var r = e.getBoundingClientRect();
          if (r.bottom > -50 && r.top < innerHeight + 50) {
            var d = distToRect(px, py, r);
            lit = d <= R * 0.55 ? 1 : d >= R ? 0 : 1 - (d - R * 0.55) / (R * 0.45);
          }
        }
        for (var k = 0; k < tapLit.length; k++) { if (tapLit[k].el === e || tapLit[k].el.contains(e) || e.contains(tapLit[k].el)) lit = 1; }
        var wt = e.closest && e.closest(".word-target");
        if (wt && (wt.classList.contains("is-solved") || wt.classList.contains("is-revealed") || wt.classList.contains("is-static"))) lit = 1;
      }
      var prev = e.__lit;
      if (prev === undefined || Math.abs(prev - lit) > 0.01) {
        e.__lit = lit;
        e.style.setProperty("--fl", lit.toFixed(3));
      }
    }
    var moving = Math.abs(tx - px) > 0.3 || Math.abs(ty - py) > 0.3;
    if (moving || tapLit.length) schedule();
    else if (tapLit.length === 0 && flashOn) { /* idle */ }
  }
  function setPointer(x, y) { tx = x; ty = y; hasPointer = true; if (beam && flashOn) beam.style.opacity = "1"; schedule(); }
  function setupFlashlight() {
    beam = document.createElement("div"); beam.id = "tcBeam"; beam.setAttribute("aria-hidden", "true");
    document.body.appendChild(beam);
    document.addEventListener("pointermove", function (e) { if (e.pointerType === "touch") return; setPointer(e.clientX, e.clientY); }, { passive: true });
    document.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "touch") return;
      setPointer(e.clientX, e.clientY);
      var t = e.target.closest && e.target.closest(".fl-t");
      if (t) { tapLit.push({ el: t, until: Date.now() + 2000 }); schedule(); setTimeout(schedule, 2050); }
    }, { passive: true });
    document.addEventListener("touchmove", function (e) { var t = e.touches[0]; if (t) setPointer(t.clientX, t.clientY); }, { passive: true });
    document.addEventListener("pointerleave", function () { if (beam) beam.style.opacity = "0"; });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // keyboard focus reveals
    document.addEventListener("focusin", function (e) { var t = e.target.closest && e.target.closest(".fl-t"); if (t) { tapLit.push({ el: t, until: Date.now() + 6000 }); schedule(); } });
  }

  /* ---------- observer ---------- */
  var pending = false;
  function refresh() {
    pending = false;
    markTargets();
    syncDividers();
    setupHomework();
    applyShuffles();
    applyWhy();
    schedule();
  }
  function start() {
    headerButtons();
    codeBox();
    insertAfter(".progress-section", 0);
    insertAfter("#lesson", 1);
    insertBefore("#tcCode", 4);
    insertBefore("#homework", 2);
    insertAfter("#homework", 5);
    syncDividers();
    softenHomework();
    setupFlashlight();
    restore();
    if (window.__arenaRender) window.__arenaRender();
    updateCode();
    refresh();
    new MutationObserver(function () { if (!pending) { pending = true; requestAnimationFrame(refresh); } }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });
    document.addEventListener("click", function () { setTimeout(function () { snapshot(); updateCode(); }, 0); });
    document.addEventListener("change", function (e) {
      if (e.target && /^reflect/.test(e.target.id)) { S.refl = S.refl || {}; S.refl[e.target.id] = e.target.value; save(); }
      setTimeout(snapshot, 0);
    });
    document.addEventListener("input", function () { setTimeout(snapshot, 0); });
    var form = document.getElementById("reflectionForm");
    form.addEventListener("submit", function () { setTimeout(function () {
      var st = window.__arenaState;
      if (st && st.reflectionComplete) { S.reflDone = true; save(); }
      snapshot(); updateCode();
    }, 0); });
    
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
