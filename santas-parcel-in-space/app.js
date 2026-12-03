(function () {
  "use strict";
  const D = window.SP;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const STORE = D.STORAGE;

  const fresh = () => ({
    done: { 0: false, 1: false, 2: false, 3: false, 4: false, 5: false },
    vocab: [], kIdx: 0, rIdx: 0, tf: {}, report: 0, build: {},
    reflect: { surprise: "", room: "", can: [] },
    hw: { hw1: "", hw2: {}, hw3: {}, hw4: {} }
  });
  const state = deepMerge(fresh(), load());

  function deepMerge(base, extra) {
    if (!extra || typeof extra !== "object") return base;
    Object.keys(extra).forEach((k) => {
      if (base[k] && typeof base[k] === "object" && !Array.isArray(base[k]) && extra[k] && typeof extra[k] === "object" && !Array.isArray(extra[k])) {
        base[k] = deepMerge(base[k], extra[k]);
      } else base[k] = extra[k];
    });
    return base;
  }
  function load() { try { return JSON.parse(localStorage.getItem(STORE) || "{}") || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} }

  /* timers + audio (reset stops both) */
  const timers = new Set();
  function later(fn, ms) { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); return id; }
  function stopAudio() { try { if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) {} }
  function speak(text) {
    try {
      if (!("speechSynthesis" in window)) { toast("В этом браузере нет озвучки."); return; }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB"; u.rate = 0.86; u.pitch = 1.05;
      const v = speechSynthesis.getVoices().find((x) => /en-GB/i.test(x.lang));
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function listenBtn(text, label) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn btn-ghost btn-sm listen";
    b.textContent = label || "🔊 Слушать";
    b.setAttribute("aria-label", "Послушать: " + text);
    b.addEventListener("click", (e) => { e.stopPropagation(); speak(text); });
    return b;
  }

  let toastTimer;
  function toast(msg) {
    const t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 3000);
  }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  /* shuffle so the original first element is not first (arena put the right answer first) */
  function shuffleNotFirst(a) { if (a.length < 2) return a.slice(); let s; do { s = shuffle(a); } while (s[0] === a[0]); return s; }
  function norm(s) { return String(s || "").toLowerCase().replace(/[’]/g, "'").replace(/[.,!?]/g, "").replace(/\s+/g, " ").trim(); }
  function fb(el, kind, html) { if (!el) return; el.className = "feedback" + (kind ? " " + kind : ""); el.innerHTML = html; }
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  /* ---------- progress, rooms, tag ---------- */
  function doneCount() { return [0, 1, 2, 3, 4, 5].filter((n) => state.done[n]).length; }
  function complete(n, msg) {
    if (!state.done[n]) { state.done[n] = true; save(); if (msg) toast(msg); }
    refreshMeta();
  }
  function refreshMeta() {
    const c = doneCount();
    $("#progressFill").style.width = Math.round(c / 6 * 100) + "%";
    $("#progressLabel").textContent = c + " / 6";
    $("#progressBar").setAttribute("aria-valuenow", c);
    $$("#railList li").forEach((li) => {
      const k = li.dataset.rail;
      li.classList.toggle("done", k in state.done ? !!state.done[k] : (k === "end" && c === 6));
    });
    $$("[data-next]").forEach((b) => { b.hidden = !state.done[b.dataset.next]; });
    const lit = { kitchen: state.done[2], living: state.done[3], bedroom: state.done[3], bathroom: state.done[4] };
    $$(".room").forEach((r) => r.classList.toggle("lit", !!lit[r.dataset.room]));
    const lines = [];
    if (state.done[2]) lines.push("Monday: kitchen — soup & cookies 🍳🍪");
    if (state.done[3]) { lines.push("Wednesday: living room — Christmas tree 🎄"); lines.push("Friday: bedroom — beds on the wall, stars ⭐"); }
    if (state.done[4]) lines.push("Bathroom: no shower — wet towels 🚿");
    if (state.done[5]) lines.push("Hope was very happy in space! 😊");
    $("#tagLines").innerHTML = lines.length ? lines.map((l) => "<li>✅ " + esc(l) + "</li>").join("") : '<li class="empty">Пройди миссии, чтобы заполнить бирку 🔓</li>';
    const all = c === 6;
    $("#endingBox").hidden = !all; $("#endingHint").hidden = all;
    if (all) $("#endingCode").textContent = D.CODE;
  }

  /* ---------- M0 vocabulary ---------- */
  let vSel = null;
  function renderVocab() {
    const words = $("#vocabWords"), pics = $("#vocabPics");
    words.innerHTML = ""; pics.innerHTML = "";
    shuffle(D.VOCAB).forEach((v) => {
      const row = el("div", "word-row");
      const b = el("button", "chip-btn word", '<b class="en">' + esc(v.word) + '</b><small>' + esc(v.ru) + "</small>");
      b.type = "button"; b.dataset.word = v.word;
      b.addEventListener("click", () => pickVocab("word", v.word, b));
      row.append(b, listenBtn(v.word, "🔊"));
      words.append(row);
    });
    const picItems = D.VOCAB.map((v) => ({ e: v.emoji, word: v.word })).concat(D.VOCAB_DISTRACTORS.map((e) => ({ e, word: null })));
    shuffle(picItems).forEach((p) => {
      const b = el("button", "chip-btn pic", p.e);
      b.type = "button"; b.dataset.pic = p.word || "";
      b.setAttribute("aria-label", "Картинка " + p.e);
      b.addEventListener("click", () => pickVocab("pic", p.word, b));
      pics.append(b);
    });
    state.vocab.forEach((w) => {
      $$("[data-word]", words).forEach((b) => { if (b.dataset.word === w) b.classList.add("matched"); });
      $$("[data-pic]", pics).forEach((b) => { if (b.dataset.pic === w) b.classList.add("matched"); });
    });
    if (state.done[0]) fb($("#vocabFb"), "ok", "✅ Все слова на месте! Можно идти дальше.");
  }
  function pickVocab(type, word, btn) {
    if (btn.classList.contains("matched")) return;
    const f = $("#vocabFb");
    if (!vSel || vSel.type === type) {
      $$(".chip-btn.selected").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected"); vSel = { type, word, btn };
      return;
    }
    const wordName = type === "word" ? word : vSel.word;
    const picWord = type === "pic" ? word : vSel.word;
    const picBtn = type === "pic" ? btn : vSel.btn;
    const wordBtn = type === "word" ? btn : vSel.btn;
    $$(".chip-btn.selected").forEach((b) => b.classList.remove("selected"));
    vSel = null;
    if (picWord && picWord === wordName) {
      wordBtn.classList.add("matched"); picBtn.classList.add("matched");
      if (!state.vocab.includes(wordName)) state.vocab.push(wordName);
      save();
      fb(f, "ok", "✅ <b class='en'>" + esc(wordName) + "</b> — отлично!");
      if (state.vocab.length >= D.VOCAB.length) complete(0, "🌟 Слова станции собраны!");
    } else {
      const v = D.VOCAB.find((x) => x.word === wordName);
      wordBtn.classList.add("wrong"); picBtn.classList.add("wrong");
      later(() => { wordBtn.classList.remove("wrong"); picBtn.classList.remove("wrong"); }, 700);
      fb(f, "bad", "Не подходит. <b class='en'>" + esc(wordName) + "</b> — это «" + esc(v ? v.ru : "") + "». " + (picWord ? "Эта картинка — для другого слова." : "Эта картинка лишняя — она ни к чему не подходит."));
    }
  }

  /* ---------- M1 story + gist ---------- */
  function renderStory() {
    const box = $("#story");
    box.innerHTML = '<h3 class="story-title en-title">📖 ' + esc(D.STORY.title) + "</h3>";
    const row0 = el("div", "row"); row0.append(listenBtn(D.STORY.parts.map((p) => p.text).join(" "), "🔊 Слушать весь текст")); box.append(row0);
    D.STORY.parts.forEach((p) => {
      const part = el("div", "story-part");
      if (p.id !== "intro") part.append(el("p", "story-day", esc(p.label)));
      const t = el("p", "en-text", esc(p.text));
      part.append(t, listenBtn(p.text));
      box.append(part);
    });
    $$(".excerpt").forEach((x) => {
      const p = D.STORY.parts.find((pp) => pp.id === x.dataset.part);
      x.innerHTML = '<p class="story-day">' + esc(p.label) + '</p><p class="en-text">' + esc(p.text) + "</p>";
      x.append(listenBtn(p.text));
    });
  }
  function renderGist() {
    $("#gistQ").textContent = D.GIST.q;
    const box = $("#gistOpts"); box.innerHTML = "";
    shuffleNotFirst(D.GIST.options).forEach((o) => {
      const b = el("button", "opt en", esc(o)); b.type = "button";
      if (state.done[1] && o === D.GIST.answer) b.classList.add("correct");
      b.addEventListener("click", () => {
        if (state.done[1]) return;
        if (o === D.GIST.answer) {
          b.classList.add("correct");
          fb($("#gistFb"), "ok", "✅ Yes! Hope was in space at Christmas. 🎄");
          complete(1, "📖 Миссия 1 пройдена!");
        } else {
          b.classList.add("wrong"); later(() => b.classList.remove("wrong"), 800);
          fb($("#gistFb"), "bad", "Не совсем. " + D.GIST.why);
        }
      });
      box.append(b);
    });
    if (state.done[1]) fb($("#gistFb"), "ok", "✅ Yes! Hope was in space at Christmas. 🎄");
  }

  /* ---------- M2 / M3 question runners ---------- */
  function runner(cfg) {
    let locked = false;
    function render() {
      locked = false;
      const idx = state[cfg.key];
      $(cfg.total).textContent = cfg.items.length;
      if (idx >= cfg.items.length) {
        $(cfg.idx).textContent = cfg.items.length;
        $(cfg.q).textContent = cfg.doneText;
        $(cfg.opts).innerHTML = "";
        fb($(cfg.fb), "ok", "✅ " + cfg.doneFb);
        complete(cfg.mission);
        return;
      }
      const it = cfg.items[idx];
      $(cfg.idx).textContent = idx + 1;
      $(cfg.q).innerHTML = '<span class="en">' + esc(it.q) + "</span>";
      $(cfg.q).append(" ", listenBtn(it.q, "🔊"));
      const box = $(cfg.opts); box.innerHTML = "";
      const opts = it.options ? shuffleNotFirst(it.options) : ["Yes", "No"];
      opts.forEach((o) => {
        const b = el("button", "opt en", esc(o)); b.type = "button";
        b.addEventListener("click", () => {
          if (locked) return;
          if (o === it.answer) {
            locked = true; b.classList.add("correct");
            fb($(cfg.fb), "ok", "✅ Right! " + esc(it.why));
            later(() => { locked = false; state[cfg.key] = idx + 1; save(); render(); }, 1300);
          } else {
            b.classList.add("wrong"); b.disabled = true;
            fb($(cfg.fb), "bad", "Попробуй ещё раз. " + cfg.hint(it));
          }
        });
        box.append(b);
      });
      fb($(cfg.fb), "", "Выбери ответ.");
    }
    return render;
  }
  const renderKitchen = runner({
    key: "kIdx", items: D.KITCHEN, mission: 2, idx: "#kIdx", total: "#kTotal", q: "#kQ", opts: "#kOpts", fb: "#kFb",
    doneText: "Kitchen unlocked! 🍳✨", doneFb: "Кухня горит на карте станции! Миссия 2 пройдена.",
    hint: () => "Найди ответ в отрывке про понедельник и проверь was / were: I / he / she / it → was, we / you / they → were. There was — одна вещь, there were — много."
  });
  const renderRooms = runner({
    key: "rIdx", items: D.ROOMS, mission: 3, idx: "#rIdx", total: "#rTotal", q: "#rQ", opts: "#rOpts", fb: "#rFb",
    doneText: "Two rooms lit up! 🎄⭐", doneFb: "Гостиная и спальня горят! Миссия 3 пройдена.",
    hint: (it) => /Friday|beds|stars|asleep|dark/i.test(it.q) ? "Ответ в отрывке про пятницу (Friday)." : "Ответ в отрывке про среду (Wednesday)."
  });

  /* ---------- M4 true / false ---------- */
  function renderTF() {
    const list = $("#tfList"); list.innerHTML = "";
    D.TF.forEach((it, i) => {
      const row = el("div", "tf-item" + (state.tf[i] ? " solved" : ""));
      row.innerHTML = '<span class="tf-n num">' + (i + 1) + '</span><p class="en tf-s">“' + esc(it.s) + '”</p>';
      const btns = el("div", "tf-btns");
      [["True", true], ["False", false]].forEach(([label, val]) => {
        const b = el("button", "opt opt-sm", (val ? "✅ " : "❌ ") + label); b.type = "button";
        if (state.tf[i] && val === it.answer) b.classList.add("correct");
        b.disabled = !!state.tf[i];
        b.addEventListener("click", () => {
          if (state.tf[i]) return;
          if (val === it.answer) {
            state.tf[i] = true; save();
            row.classList.add("solved"); b.classList.add("correct");
            $$("button", btns).forEach((x) => (x.disabled = true));
            why.className = "tf-why ok"; why.textContent = "✅ " + it.why;
            const n = Object.keys(state.tf).length;
            fb($("#tfFb"), "ok", "Проверено бирок: " + n + " из " + D.TF.length + ".");
            if (n >= D.TF.length) { fb($("#tfFb"), "ok", "✅ Все бирки проверены! Ванная загорелась на карте."); complete(4, "🏷️ Миссия 4 пройдена!"); }
          } else {
            row.classList.add("shake"); later(() => row.classList.remove("shake"), 600);
            why.className = "tf-why bad"; why.textContent = "Ещё раз! Найди это предложение в дневнике и сравни каждое слово.";
          }
        });
        btns.append(b);
      });
      const why = el("p", "tf-why"); if (state.tf[i]) { why.className = "tf-why ok"; why.textContent = "✅ " + it.why; }
      row.append(btns, why);
      list.append(row);
    });
    if (state.done[4]) fb($("#tfFb"), "ok", "✅ Все бирки проверены! Ванная загорелась на карте.");
  }

  /* ---------- M5 report order + builder ---------- */
  const reportHints = ["Начни с понедельника: где была Хоуп?", "Что было на кухне в понедельник?", "Теперь среда: где была Хоуп?", "Что было в гостиной?", "Теперь пятница: где были астронавты?", "Что было в спальне?", "Теперь ванная.", "Остался счастливый конец!"];
  function renderReport() {
    const box = $("#reportItems"), placed = $("#reportPlaced");
    box.innerHTML = ""; placed.innerHTML = "";
    const order = shuffleNotFirst(D.REPORT.map((s, i) => i));
    order.forEach((i) => {
      const b = el("button", "sort-item", '<span aria-hidden="true">' + D.REPORT_EMOJI[i] + '</span> <span class="en">' + esc(D.REPORT[i]) + "</span>");
      b.type = "button"; b.dataset.i = i;
      if (i < state.report) b.classList.add("used");
      b.addEventListener("click", () => {
        if (i < state.report) return;
        if (i === state.report) {
          state.report++; save(); b.classList.add("used"); addPlaced(i);
          if (state.report >= D.REPORT.length) fb($("#reportFb"), "ok", "✅ Отчёт готов! Теперь шаг Б — подпиши бирку.");
          else fb($("#reportFb"), "ok", "✅ " + state.report + " / " + D.REPORT.length + ". " + reportHints[state.report]);
          checkM5();
        } else {
          b.classList.add("wrong"); later(() => b.classList.remove("wrong"), 700);
          fb($("#reportFb"), "bad", "Пока рано. " + reportHints[state.report]);
        }
      });
      box.append(b);
    });
    for (let i = 0; i < state.report; i++) addPlaced(i);
    if (state.report >= D.REPORT.length) fb($("#reportFb"), "ok", "✅ Отчёт готов! Теперь шаг Б — подпиши бирку.");
    else fb($("#reportFb"), "", reportHints[state.report]);
  }
  function addPlaced(i) {
    const li = el("li", "", '<span class="en">' + esc(D.REPORT[i]) + "</span> ");
    li.append(listenBtn(D.REPORT[i], "🔊"));
    $("#reportPlaced").append(li);
  }
  const buildWhy = ["Хоуп — одна (she), поэтому <b>was</b>. Лишние слова оставь в банке.", "Душа не было — <b>there wasn't</b> (душ один).", "Астронавтов много (they), поэтому <b>were</b>."];
  function renderBuild() {
    const panel = $("#buildPanel"); panel.innerHTML = "";
    D.BUILD.forEach((it, i) => {
      const card = el("div", "build");
      card.innerHTML = '<p class="build-ru">' + (i + 1) + ". " + esc(it.ru) + "</p>";
      const line = el("div", "build-line"); line.setAttribute("aria-label", "Твоё предложение");
      const bank = el("div", "build-bank");
      const f = el("div", "feedback", state.build[i] ? "✅ " + esc(it.answer) : "Нажимай на слова по порядку.");
      if (state.build[i]) f.className = "feedback ok";
      const tiles = shuffle(it.words.concat(it.traps));
      function addTile(w) {
        const t = el("button", "tile en", esc(w)); t.type = "button";
        t.addEventListener("click", () => {
          if (state.build[i]) return;
          if (t.parentNode === bank) line.append(t); else bank.append(t);
        });
        bank.append(t);
      }
      if (state.build[i]) {
        it.answer.split(" ").forEach((w) => line.append(el("span", "tile en placed", esc(w))));
      } else tiles.forEach(addTile);
      const row = el("div", "row");
      const check = el("button", "btn btn-gold btn-sm", "Проверить"); check.type = "button";
      const clear = el("button", "btn btn-ghost btn-sm", "Очистить"); clear.type = "button";
      check.addEventListener("click", () => {
        if (state.build[i]) return;
        const said = $$(".tile", line).map((t) => t.textContent).join(" ");
        if (norm(said) === norm(it.answer)) {
          state.build[i] = true; save();
          $$(".tile", card).forEach((t) => (t.disabled = true));
          fb(f, "ok", "✅ " + esc(it.answer));
          checkM5();
        } else if (!said) {
          fb(f, "bad", "Сначала собери предложение из слов.");
        } else fb(f, "bad", "Почти! " + buildWhy[i]);
      });
      clear.addEventListener("click", () => { if (state.build[i]) return; $$(".tile", line).forEach((t) => bank.append(t)); fb(f, "", "Нажимай на слова по порядку."); });
      row.append(check, clear, listenBtn(it.answer, "🔊 Послушать после проверки"));
      row.lastChild.hidden = !state.build[i];
      check.addEventListener("click", () => { row.lastChild.hidden = !state.build[i]; });
      card.append(line, bank, row, f);
      panel.append(card);
    });
  }
  function checkM5() {
    if (state.report >= D.REPORT.length && D.BUILD.every((_, i) => state.build[i])) complete(5, "🎁 Посылка доставлена!");
  }

  /* ---------- reflection ---------- */
  function renderReflect() {
    const box = $("#reflectBox"); box.innerHTML = "";
    [["surprise", D.REFLECT.surprise], ["room", D.REFLECT.room]].forEach(([key, g]) => {
      const wrap = el("div", "reflect-q");
      wrap.append(el("p", "q en", esc(g.q)));
      const opts = el("div", "opts");
      g.options.forEach((o) => {
        const b = el("button", "opt en" + (state.reflect[key] === o ? " picked" : ""), esc(o)); b.type = "button";
        b.addEventListener("click", () => {
          state.reflect[key] = o; save();
          $$(".opt", opts).forEach((x) => x.classList.remove("picked")); b.classList.add("picked");
          fb($("#reflectFb"), "ok", "🌟 Great choice! Спасибо, ответ сохранён.");
        });
        opts.append(b);
      });
      wrap.append(opts); box.append(wrap);
    });
    const can = el("div", "reflect-q");
    can.append(el("p", "q", "Что у меня получилось? Отметь:"));
    D.REFLECT.can.forEach((t, i) => {
      const lab = el("label", "check");
      const cb = document.createElement("input"); cb.type = "checkbox"; cb.checked = state.reflect.can.includes(i);
      cb.addEventListener("change", () => {
        state.reflect.can = state.reflect.can.filter((x) => x !== i); if (cb.checked) state.reflect.can.push(i); save();
      });
      lab.append(cb, document.createTextNode(" " + t)); can.append(lab);
    });
    box.append(can);
  }

  /* ---------- homework ---------- */
  function renderHW() {
    const ta = $("#hw1"); ta.value = state.hw.hw1 || "";
    ta.addEventListener("input", () => { state.hw.hw1 = ta.value; save(); });
    const bank = $("#hw1Bank"); bank.innerHTML = "";
    shuffle(D.HW1_BANK).forEach((p) => {
      const c = el("button", "chip en", esc(p)); c.type = "button";
      c.addEventListener("click", () => { ta.value = (ta.value.trim() ? ta.value.trim() + " " : "") + p; state.hw.hw1 = ta.value; save(); ta.focus(); });
      bank.append(c);
    });
    $("#hw1Check").onclick = () => {
      const v = ta.value.trim();
      const n = v.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.split(/\s+/).length >= 3).length;
      const used = /\b(was|were|wasn't|weren't)\b/i.test(v);
      if (n < 6) fb($("#hw1Fb"), "bad", "Пока предложений: " + n + ". Нужно 6–8. Добавь ещё о своей неделе на станции.");
      else if (!used) fb($("#hw1Fb"), "bad", "Используй was / were / there was / there wasn't.");
      else fb($("#hw1Fb"), "ok", "✅ Great work! " + n + " предложений с was / were. Покажи текст учителю.");
    };

    const l2 = $("#hw2List"); l2.innerHTML = "";
    D.HW2.forEach((it, i) => {
      const row = el("div", "hw-row");
      const shown = esc(it.sentence).replace(esc(it.wrong), '<s class="wrong-word">' + esc(it.wrong) + "</s>");
      row.innerHTML = '<p><span class="num">' + (i + 1) + '.</span> <span class="en">' + shown + "</span></p>";
      const sel = document.createElement("select"); sel.setAttribute("aria-label", "Правильное слово для предложения " + (i + 1));
      sel.innerHTML = '<option value="">choose…</option>' + shuffle(it.options).map((o) => '<option value="' + esc(o) + '">' + esc(o) + "</option>").join("");
      sel.value = state.hw.hw2[i] || "";
      sel.addEventListener("change", () => { state.hw.hw2[i] = sel.value; save(); row.classList.remove("ok", "bad"); });
      row.append(sel); l2.append(row);
    });
    $("#hw2Check").onclick = () => {
      let ok = 0;
      $$(".hw-row", l2).forEach((row, i) => {
        const v = state.hw.hw2[i]; row.classList.remove("ok", "bad");
        if (!v) return; if (v === D.HW2[i].answer) { ok++; row.classList.add("ok"); } else row.classList.add("bad");
      });
      fb($("#hw2Fb"), ok === D.HW2.length ? "ok" : "bad", ok === D.HW2.length ? "✅ All correct! Все 8 исправлены." : "Верно: " + ok + " из " + D.HW2.length + ". Красные — перечитай эту часть дневника.");
    };

    const l3 = $("#hw3List"); l3.innerHTML = "";
    D.HW3.forEach((it, i) => {
      const saved = state.hw.hw3[i] || {};
      const row = el("div", "hw-row hw3");
      row.innerHTML = '<p><span class="num">' + (i + 1) + '.</span> <span class="en">' + esc(it.q) + "</span></p>";
      const opts = el("div", "opts");
      shuffle(it.ok.concat(it.bad)).forEach((o) => {
        const b = el("button", "opt opt-sm en" + (saved.choice === o ? " picked" : ""), esc(o)); b.type = "button";
        b.addEventListener("click", () => {
          state.hw.hw3[i] = Object.assign({}, state.hw.hw3[i], { choice: o }); save();
          $$(".opt", opts).forEach((x) => x.classList.remove("picked")); b.classList.add("picked"); row.classList.remove("ok", "bad");
        });
        opts.append(b);
      });
      const extra = document.createElement("input"); extra.type = "text"; extra.placeholder = "One more sentence (e.g. There was a big dinner.)";
      extra.value = saved.extra || "";
      extra.addEventListener("input", () => { state.hw.hw3[i] = Object.assign({}, state.hw.hw3[i], { extra: extra.value }); save(); });
      row.append(opts, extra); l3.append(row);
    });
    $("#hw3Check").onclick = () => {
      let ok = 0, chosen = 0;
      $$(".hw3", l3).forEach((row, i) => {
        const c = (state.hw.hw3[i] || {}).choice; row.classList.remove("ok", "bad");
        if (!c) return; chosen++;
        if (D.HW3[i].ok.includes(c)) { ok++; row.classList.add("ok"); } else row.classList.add("bad");
      });
      if (chosen < D.HW3.length) fb($("#hw3Fb"), "bad", "Ответь на все 5 вопросов.");
      else fb($("#hw3Fb"), ok === D.HW3.length ? "ok" : "bad", ok === D.HW3.length ? "✅ Grammar is correct! Все ответы без ошибок." : "Без ошибок: " + ok + " из 5. В красных ответах проверь: I → was, there was (одна вещь).");
    };

    const l4 = $("#hw4List"); l4.innerHTML = "";
    shuffleNotFirst(D.HW4.map((s, i) => i)).forEach((i) => {
      const row = el("div", "hw-row hw4");
      const sel = document.createElement("select"); sel.setAttribute("aria-label", "Номер предложения");
      sel.innerHTML = '<option value="">№</option>' + D.HW4.map((_, n) => '<option value="' + (n + 1) + '">' + (n + 1) + "</option>").join("");
      sel.value = state.hw.hw4[i] || "";
      sel.addEventListener("change", () => { state.hw.hw4[i] = sel.value; save(); row.classList.remove("ok", "bad"); });
      row.dataset.i = i;
      row.append(sel, el("span", "en", esc(D.HW4[i])));
      l4.append(row);
    });
    $("#hw4Check").onclick = () => {
      let ok = 0, filled = 0;
      $$(".hw4", l4).forEach((row) => {
        const i = +row.dataset.i, v = state.hw.hw4[i]; row.classList.remove("ok", "bad");
        if (!v) return; filled++;
        if (+v === i + 1) { ok++; row.classList.add("ok"); } else row.classList.add("bad");
      });
      if (filled < D.HW4.length) fb($("#hw4Fb"), "bad", "Поставь номер каждому предложению.");
      else fb($("#hw4Fb"), ok === D.HW4.length ? "ok" : "bad", ok === D.HW4.length ? "🎊 Perfect order!" : "На месте: " + ok + " из 6. Подсказка: Monday → Wednesday → Friday.");
    };

    $("#hwPrint").onclick = () => { document.body.classList.add("print-hw"); window.print(); };
    window.addEventListener("afterprint", () => document.body.classList.remove("print-hw"));
    $("#hwDownload").onclick = () => {
      const L = ["Santa's Parcel in Space — Homework", ""];
      L.push("Task 1. My Christmas in Space", state.hw.hw1 || "—", "");
      L.push("Task 2. Fix the mistakes");
      D.HW2.forEach((it, i) => L.push((i + 1) + ". " + it.sentence + "  →  " + (state.hw.hw2[i] || "—")));
      L.push("", "Task 3. About you");
      D.HW3.forEach((it, i) => { const a = state.hw.hw3[i] || {}; L.push((i + 1) + ". " + it.q + "  " + (a.choice || "—") + " " + (a.extra || "")); });
      L.push("", "Task 4. Number the report");
      D.HW4.forEach((s, i) => L.push((state.hw.hw4[i] || "?") + " — " + s));
      const blob = new Blob([L.join("\n")], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "santas-parcel-homework.txt";
      document.body.append(a); a.click(); a.remove();
    };
  }

  /* ---------- cards modal ---------- */
  const modal = $("#cardsModal");
  function openCards() { modal.hidden = false; document.body.classList.add("modal-open"); $("[data-close-cards]").focus(); }
  function closeCards() { modal.hidden = true; document.body.classList.remove("modal-open"); }
  $$("[data-open-cards]").forEach((b) => b.addEventListener("click", openCards));
  $$("[data-close-cards]").forEach((b) => b.addEventListener("click", closeCards));
  modal.addEventListener("click", (e) => { if (e.target === modal) closeCards(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeCards(); });

  /* static listen buttons */
  $$("[data-say]").forEach((b) => b.addEventListener("click", () => speak(b.dataset.say)));

  /* ---------- reset ---------- */
  $("#resetBtn").addEventListener("click", () => {
    if (!confirm("Начать заново? Все ответы и прогресс урока будут удалены.")) return;
    stopAudio();
    timers.forEach((id) => clearTimeout(id)); timers.clear();
    try { localStorage.removeItem(STORE); } catch (e) {}
    Object.assign(state, fresh());
    vSel = null;
    renderAll();
    window.scrollTo({ top: 0, behavior: "auto" });
    toast("Урок начат заново. Задания перемешаны.");
  });

  /* stars */
  (function () {
    const s = $("#stars"); if (!s) return;
    for (let i = 0; i < 90; i++) {
      const d = el("i"); const z = (Math.random() * 2.2 + 0.6).toFixed(1);
      d.style.cssText = "left:" + (Math.random() * 100).toFixed(1) + "%;top:" + (Math.random() * 100).toFixed(1) + "%;width:" + z + "px;height:" + z + "px;animation-delay:" + (Math.random() * 4).toFixed(1) + "s";
      s.append(d);
    }
  })();

  function renderAll() {
    renderVocab(); renderStory(); renderGist(); renderKitchen(); renderRooms(); renderTF(); renderReport(); renderBuild(); renderReflect(); renderHW(); refreshMeta();
  }
  renderAll();
  window.addEventListener("pagehide", stopAudio);
})();
