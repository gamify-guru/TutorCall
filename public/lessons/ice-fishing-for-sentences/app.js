/* Ice Fishing for Sentences — lesson engine */
(function () {
  "use strict";
  const D = window.IF;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MISSIONS = ["m1", "m2", "m3", "m4", "m5"];
  const timers = new Set();
  function later(fn, ms) { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); return id; }
  function clearTimers() { timers.forEach((id) => clearTimeout(id)); timers.clear(); }

  /* ---------- shuffling ---------- */
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function range(n) { return Array.from({ length: n }, (_, i) => i); }
  /* shuffled order that differs from the original order */
  function mixed(n) {
    if (n < 2) return range(n);
    let o;
    do { o = shuffle(range(n)); } while (o.every((v, i) => v === i));
    return o;
  }
  /* option list where the correct answer is not first */
  function optsNotFirst(opts, ok) {
    let o;
    let guard = 0;
    do { o = shuffle(opts); guard++; } while (o[0] === ok && guard < 50);
    return o;
  }
  function tilesFor(answer, traps) {
    const words = answer.split(" ");
    const all = words.concat(traps || []);
    let o;
    let guard = 0;
    do { o = shuffle(all); guard++; } while ((o[0] === words[0] || o.slice(0, words.length).join(" ") === answer) && guard < 60);
    return o;
  }

  /* ---------- state ---------- */
  function freshState() {
    const s = { done: {}, holes: {}, cal: {}, build: {}, refl: { q1: "", q2: "", rating: 0, can: [] }, hw1: {}, hw2: {}, hw3: {} };
    D.HOLES.forEach((h) => {
      s.holes[h.id] = { rod: false, caught: [], order: mixed(h.fish.length), rodOrder: shuffle(["blue", "gold"]) };
    });
    s.cal = { order: mixed(D.CAL.length), placed: {} };
    s.build = { items: D.BUILD.map((b) => ({ tiles: tilesFor(b.answer, b.traps), picked: [], ok: false, lit: false })) };
    s.hw1 = { opts: D.HW1.map((r) => r.gaps.map((g) => g.opts ? (g.ok ? optsNotFirst(g.opts, g.ok) : shuffle(g.opts)) : null)), ans: {}, checked: false };
    s.hw2 = { opts: D.HW2.map((q) => optsNotFirst([q.ok].concat(q.bad), q.ok)), ans: {}, checked: false };
    s.hw3 = { items: D.HW3.map((p) => ({ tiles: tilesFor(p.answer, p.traps), picked: [] })), checked: false };
    return s;
  }
  let S = load();
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(D.STORAGE) || "null");
      if (raw && raw.holes && raw.build && raw.hw1) return raw;
    } catch (e) {}
    return freshState();
  }
  function save() { try { localStorage.setItem(D.STORAGE, JSON.stringify(S)); } catch (e) {} updateProgress(); }

  /* ---------- audio ---------- */
  function stopAudio() { try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} }
  function speak(text) {
    if (!text || !window.speechSynthesis) return;
    stopAudio();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB";
    u.rate = 0.88;
    const v = (speechSynthesis.getVoices() || []);
    const gb = v.find((x) => /en[-_]GB/i.test(x.lang)) || v.find((x) => /^en/i.test(x.lang));
    if (gb) u.voice = gb;
    speechSynthesis.speak(u);
  }
  let actx = null;
  function chime(ok) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const now = actx.currentTime;
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = ok ? "sine" : "triangle";
      o.frequency.setValueAtTime(ok ? 660 : 260, now);
      o.frequency.exponentialRampToValueAtTime(ok ? 1320 : 110, now + 0.25);
      g.gain.setValueAtTime(0.12, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      o.connect(g); g.connect(actx.destination); o.start(now); o.stop(now + 0.36);
    } catch (e) {}
  }
  function sayBtn(text, label) {
    return '<button class="btn btn-ice btn-sm listen" type="button" data-say="' + esc(text) + '">🔊' + (label ? " " + label : "") + "</button>";
  }

  /* ---------- progress / rail ---------- */
  const RAIL = [
    { id: "m1", icon: "❄️", t: "Прорубь 1: утверждения", s: "I / we / they + play" },
    { id: "m2", icon: "🧊", t: "Прорубь 1: отрицания", s: "don't + verb" },
    { id: "m3", icon: "🌟", t: "Золотая прорубь", s: "he / she / it: -s, doesn't" },
    { id: "m4", icon: "📅", t: "Снежный календарь", s: "MON — SUN" },
    { id: "m5", icon: "🕯️", t: "Отчёт детектива", s: "составь и скажи" },
    { id: "homework", icon: "📝", t: "Домашнее задание", s: "3 задания" }
  ];
  function renderRail() {
    $("#rail").innerHTML = RAIL.map((r, i) => {
      const done = r.id === "homework" ? hwDone() : !!S.done[r.id];
      return '<li class="station' + (done ? " is-done" : "") + '"><a href="#' + r.id + '"><span class="st-icon" aria-hidden="true">' + (done ? "✅" : r.icon) +
        '</span><span class="st-text"><b>' + (r.id === "homework" ? "ДЗ" : (i + 1) + ".") + " " + esc(r.t) + '</b><small lang="en">' + esc(r.s) + "</small></span></a></li>";
    }).join("");
  }
  function updateProgress() {
    const n = MISSIONS.filter((m) => S.done[m]).length;
    $("#progressFill").style.width = (n / 5 * 100) + "%";
    $("#progressLabel").textContent = n + " / 5";
    $("#progressBar").setAttribute("aria-valuenow", String(n));
    renderRail();
  }
  function complete(id) {
    if (S.done[id]) return;
    S.done[id] = true;
    save();
    renderEnding();
  }

  /* ---------- missions 1–3: holes ---------- */
  const HOLE_TEXT = {
    m1: { n: 1, title: "Прорубь 1: лови утверждения", rule: "I / We / They + глагол <b>без</b> хвостика -s", sub: "Найди 6 верных рыбок. Ошибочные растают.", say: "Captain Frost: Catch the true sentences! I play. We go. They swim." },
    m2: { n: 2, title: "Прорубь 1: лови отрицания", rule: "I / We / They + <b>don't</b> + глагол", sub: "Найди 6 верных отрицаний. doesn't сюда не подходит!", say: "Olivia: Look carefully! We don't go to school on Saturday." },
    m3: { n: 3, title: "Золотая прорубь: he / she / it", rule: "He / She / It + глагол<b>-s</b> или <b>doesn't</b> + глагол", sub: "Найди все 8 верных рыбок. Осторожно, ловушка «He don't skate»!", say: "Captain Frost: Watch out for the trap! He doesn't skate. She plays." }
  };
  function renderHole(h) {
    const st = S.holes[h.id];
    const tx = HOLE_TEXT[h.id];
    const sec = $("#" + h.id);
    const caughtOk = st.caught.filter((i) => h.fish[i].ok).length;
    let html = '<div class="mission-head"><span class="badge">Миссия ' + tx.n + ' из 5</span><h2 id="' + h.id + '-title">' + tx.title + "</h2>" +
      '<p class="rule-line" lang="en">' + tx.rule + "</p><p>" + tx.sub + "</p></div>";
    html += '<div class="owl-tip"><span aria-hidden="true">' + (h.id === "m2" ? "🦉" : "🎅") + '</span><p lang="en">' + esc(tx.say.split(": ")[1]) + "</p>" + sayBtn(tx.say.split(": ")[1]) + "</div>";
    if (!st.rod) {
      html += '<div class="rod-step"><p class="q">Шаг 1. Какой удочкой ловить в этой проруби?</p><div class="choice-row">' +
        st.rodOrder.map((r) => '<button class="btn rod rod-' + r + '" type="button" data-rod="' + r + '" data-hole="' + h.id + '">' + esc(D.RODS[r].label) + "</button>").join("") +
        "</div></div>";
    } else {
      html += '<p class="rod-chosen">Удочка: <b>' + esc(D.RODS[h.rod].label) + "</b></p>";
      html += '<div class="hole hole-' + h.rod + '"><div class="ice-rim" aria-hidden="true"></div><div class="fish-grid" role="list">' +
        st.order.map((i) => {
          const f = h.fish[i];
          const caught = st.caught.indexOf(i) !== -1;
          return '<button class="fish' + (caught ? " is-caught" : "") + '" type="button" role="listitem" data-hole="' + h.id + '" data-fish="' + i + '"' + (caught ? " disabled" : "") +
            '><span class="fish-ico" aria-hidden="true">' + (caught ? "💎" : (h.rod === "gold" ? "🐠" : "🐟")) + '</span><span class="fish-t" lang="en">' + esc(f.t) + "</span></button>";
        }).join("") + "</div></div>";
    }
    html += '<p class="catch-count">Поймано верных: <b>' + caughtOk + " / " + h.need + "</b></p>";
    html += '<div class="fb" id="fb-' + h.id + '" aria-live="polite">' + (S.done[h.id] ? doneMsg(h.id) : "") + "</div>";
    sec.innerHTML = html;
  }
  function doneMsg(id) {
    const m = {
      m1: "Отличный улов! Все утверждения пойманы. Дальше — отрицания с don't.",
      m2: "Первая прорубь очищена от ложных рыбок! Бери золотую удочку.",
      m3: "Золотая прорубь покорена, ловушка «He don't skate» не прошла! Теперь снежный календарь.",
      m4: "Ура! Все 7 дней календаря собраны.",
      m5: "Вся неделя светится! Отчёт готов — смотри код ниже."
    }[id];
    return '<div class="feedback is-ok">✅ ' + esc(m) + ' <a href="#' + (id === "m5" ? "ending" : MISSIONS[MISSIONS.indexOf(id) + 1]) + '">Дальше ↓</a></div>';
  }
  function pickRod(holeId, rod) {
    const h = D.HOLES.find((x) => x.id === holeId);
    const fb = $("#fb-" + holeId);
    if (rod === h.rod) {
      S.holes[holeId].rod = true;
      chime(true);
      save();
      renderHole(h);
    } else {
      chime(false);
      fb.innerHTML = '<div class="feedback is-bad">🦉 Не та удочка. ' + esc(h.rodWhy) + "</div>";
    }
  }
  function catchFish(holeId, i, btn) {
    const h = D.HOLES.find((x) => x.id === holeId);
    const st = S.holes[holeId];
    const f = h.fish[i];
    const fb = $("#fb-" + holeId);
    if (f.ok) {
      if (st.caught.indexOf(i) === -1) st.caught.push(i);
      chime(true);
      btn.classList.add("freeze");
      save();
      later(() => {
        const n = st.caught.filter((k) => h.fish[k].ok).length;
        if (n >= h.need) complete(holeId);
        renderHole(h);
        if (!S.done[holeId]) $("#fb-" + holeId).innerHTML = '<div class="feedback is-ok">💎 Верно! Рыбка замёрзла в кристалл.</div>';
      }, 450);
    } else {
      chime(false);
      btn.classList.add("melt");
      fb.innerHTML = '<div class="feedback is-bad">' + (f.superTrap ? "🚨 " : "💧 ") + "Рыбка растаяла! <span lang=\"en\">«" + esc(f.t) + "»</span> — " + esc(f.why) + "</div>";
      later(() => btn.classList.remove("melt"), 700);
    }
  }

  /* ---------- mission 4: calendar ---------- */
  let selChip = null;
  function renderCal() {
    const placedIdx = Object.values(S.cal.placed);
    const pool = S.cal.order.filter((i) => placedIdx.indexOf(i) === -1);
    $("#calPool").innerHTML = pool.length ? pool.map((i) => '<button class="chip' + (selChip === i ? " is-sel" : "") + '" type="button" draggable="true" data-chip="' + i + '" lang="en">🧊 ' + esc(D.CAL[i].t) + "</button>").join("") : '<p class="hint-ru">Все льдинки разложены.</p>';
    $("#calGrid").innerHTML = D.DAYS.map((d) => {
      const p = S.cal.placed[d.key];
      return '<div class="day' + (p !== undefined ? " is-filled" : "") + '" data-day="' + d.key + '" role="button" tabindex="0" aria-label="' + d.ru + '"><div class="day-h"><b lang="en">' + d.key + "</b><small>" + d.ru + "</small></div>" +
        (p !== undefined ? '<p class="day-s" lang="en">' + esc(D.CAL[p].t) + '</p><button class="mini" type="button" data-unplace="' + d.key + '">✕ Убрать</button>' : '<p class="day-empty">Опусти льдинку сюда…</p>') + "</div>";
    }).join("");
    if (S.done.m4) $("#fb-m4").innerHTML = doneMsg("m4");
  }
  function place(i, dayKey) {
    const c = D.CAL[i];
    const fb = $("#fb-m4");
    selChip = null;
    if (c.day === dayKey) {
      S.cal.placed[dayKey] = i;
      chime(true);
      save();
      if (Object.keys(S.cal.placed).length === 7) complete("m4");
      renderCal();
      if (!S.done.m4) fb.innerHTML = '<div class="feedback is-ok">✅ Верно! <span lang="en">' + esc(c.t) + "</span></div>";
    } else {
      chime(false);
      const day = D.DAYS.find((d) => d.key === dayKey);
      let why = c.why;
      if (!why) {
        const real = D.DAYS.find((d) => d.key === c.day);
        why = "Посмотри на конец фразы: <span lang=\"en\">on " + real.en + "</span> — это " + real.ru.toLowerCase() + ", а ты выбрал(а) " + day.ru.toLowerCase() + ".";
        fb.innerHTML = '<div class="feedback is-bad">❄️ Не тот день. ' + why + "</div>";
      } else fb.innerHTML = '<div class="feedback is-bad">💧 ' + esc(why) + "</div>";
      renderCal();
    }
  }

  /* ---------- mission 5: build + say ---------- */
  function renderBuild() {
    $("#buildList").innerHTML = D.BUILD.map((b, k) => {
      const it = S.build.items[k];
      const day = D.DAYS.find((d) => d.key === b.day);
      let h = '<article class="tile-card' + (it.lit ? " is-lit" : it.ok ? " is-ok" : "") + '" id="build-' + k + '">';
      h += '<div class="tc-head"><span class="badge" lang="en">' + day.key + " · " + day.en + '</span><span class="tc-glow" aria-hidden="true">' + (it.lit ? "🕯️" : "❄️") + "</span></div>";
      h += '<p class="tc-ru">' + esc(b.ru) + "</p>";
      if (it.ok) {
        h += '<p class="tc-en" lang="en">' + esc(b.answer) + "</p>";
        h += '<div class="tc-actions">' + sayBtn(b.answer, "Слушать") + (it.lit ? '<span class="lit-tag">✓ Горит!</span>' : '<button class="btn btn-gold btn-sm" type="button" data-lit="' + k + '">✨ Я сказал(а) вслух</button>') + "</div>";
      } else {
        h += '<div class="answer-line" aria-label="Твоё предложение">' + (it.picked.length ? it.picked.map((ti, pos) => '<button class="word is-picked" type="button" data-unpick="' + k + '" data-pos="' + pos + '" lang="en">' + esc(it.tiles[ti]) + "</button>").join("") : '<span class="placeholder">Нажимай на слова ниже…</span>') + "</div>";
        h += '<div class="bank">' + it.tiles.map((w, ti) => '<button class="word" type="button" data-pick="' + k + '" data-tile="' + ti + '" lang="en"' + (it.picked.indexOf(ti) !== -1 ? " disabled" : "") + ">" + esc(w) + "</button>").join("") + "</div>";
        h += '<div class="tc-actions"><button class="btn btn-ice btn-sm" type="button" data-bcheck="' + k + '">Проверить</button><button class="btn btn-ghost btn-sm" type="button" data-bclear="' + k + '">Очистить</button></div>';
        h += '<div class="fb" id="fb-build-' + k + '" aria-live="polite"></div>';
      }
      return h + "</article>";
    }).join("");
    const lit = S.build.items.filter((x) => x.lit).length;
    $("#litCount").textContent = lit + " / 7";
  }
  function checkBuild(k) {
    const b = D.BUILD[k];
    const it = S.build.items[k];
    const got = it.picked.map((ti) => it.tiles[ti]).join(" ");
    const fb = $("#fb-build-" + k);
    if (got === b.answer) {
      it.ok = true;
      chime(true);
      save();
      renderBuild();
      return;
    }
    chime(false);
    const need = b.answer.split(" ");
    const gw = got ? got.split(" ") : [];
    let msg;
    if (!gw.length) msg = "Сначала нажми на слова по порядку.";
    else {
      const trap = gw.find((w) => b.traps.indexOf(w) !== -1 && need.indexOf(w) === -1);
      let i = 0;
      while (i < gw.length && i < need.length && gw[i] === need[i]) i++;
      if (trap) msg = "Слово «" + trap + "» — ловушка. " + b.why;
      else if (gw.length < need.length && i === gw.length) msg = "Пока верно, но предложение не закончено.";
      else msg = "Проверь слово №" + (i + 1) + ". " + b.why;
    }
    fb.innerHTML = '<div class="feedback is-bad">🦉 ' + esc(msg) + "</div>";
  }

  /* ---------- ending + reflection ---------- */
  function renderEnding() {
    const left = MISSIONS.filter((m) => !S.done[m]);
    const box = $("#endingBox");
    if (!left.length) {
      box.innerHTML = '<div class="code-card"><p class="micro">Капитан Фрост, детектив и сова Оливия благодарят тебя! Вьюга отступила, календарь недели собран.</p><p class="code-label">Код рыбака</p><p class="code" lang="en">' + esc(D.CODE) + '</p><p class="hint-ru">Покажи этот код учителю.</p></div>';
    } else {
      const names = { m1: "1", m2: "2", m3: "3", m4: "4", m5: "5" };
      box.innerHTML = '<div class="code-card is-locked"><p class="code-label">Код пока заморожен ❄️</p><p class="hint-ru">Осталось пройти: ' + left.map((m) => '<a href="#' + m + '">миссия ' + names[m] + "</a>").join(", ") + ".</p></div>";
    }
  }
  function renderReflection() {
    $("#lblRefl1").textContent = D.REFLECT.q1;
    $("#lblRefl2").textContent = D.REFLECT.q2;
    $("#refl1").value = S.refl.q1 || "";
    $("#refl2").value = S.refl.q2 || "";
    $("#starsRate").innerHTML = [1, 2, 3, 4, 5].map((n) => '<button type="button" class="star' + (n <= S.refl.rating ? " on" : "") + '" role="radio" aria-checked="' + (n === S.refl.rating) + '" aria-label="' + n + ' из 5" data-star="' + n + '">★</button>').join("");
    $("#canList").innerHTML = D.REFLECT.can.map((c, i) => '<label class="can"><input type="checkbox" data-can="' + i + '"' + (S.refl.can.indexOf(i) !== -1 ? " checked" : "") + "> " + esc(c) + "</label>").join("");
  }
  function reflSaved() { const n = $("#reflSaved"); n.hidden = false; later(() => { n.hidden = true; }, 1600); }

  /* ---------- homework ---------- */
  function hwDone() { return !!(S.hw1.allOk && S.hw2.allOk && S.hw3.allOk); }
  function renderHw1() {
    let h = '<h3>Task 1. My detective week</h3><p class="hw-instr" lang="en">Choose the right words to make six correct sentences. You can choose any day you like.</p><p class="hint-ru">Выбери слова в каждой строке. День недели — любой.</p><ol class="hw1-list">';
    D.HW1.forEach((r, ri) => {
      h += '<li><span lang="en">' + esc(r.pre) + "</span> ";
      r.gaps.forEach((g, gi) => {
        if (g.fixed) { h += '<span lang="en">' + esc(g.fixed) + "</span> "; return; }
        const val = S.hw1.ans[ri + "_" + gi] || "";
        h += '<select data-hw1="' + ri + "_" + gi + '" lang="en" aria-label="Выбор ' + (gi + 1) + '"><option value="">—</option>' + S.hw1.opts[ri][gi].map((o) => "<option" + (o === val ? " selected" : "") + ">" + esc(o) + "</option>").join("") + "</select> ";
      });
      h += '<span class="hw-mark" id="hw1m-' + ri + '"></span></li>';
    });
    h += '</ol><button class="btn btn-gold btn-sm" type="button" id="hw1Check">Check</button><div class="fb" id="fb-hw1" aria-live="polite"></div>';
    $("#hw1").innerHTML = h;
    if (S.hw1.checked) checkHw1(true);
  }
  function checkHw1(silent) {
    let ok = 0;
    const tips = [];
    D.HW1.forEach((r, ri) => {
      let rowOk = true;
      r.gaps.forEach((g, gi) => {
        if (g.fixed) return;
        const v = S.hw1.ans[ri + "_" + gi] || "";
        if (!v) rowOk = false;
        else if (g.ok && v !== g.ok) rowOk = false;
      });
      const m = $("#hw1m-" + ri);
      if (m) m.textContent = rowOk ? "✅" : "❌";
      if (rowOk) ok++; else tips.push((ri + 1) + ". " + r.why + " " + r.ru);
    });
    S.hw1.checked = true;
    S.hw1.allOk = ok === D.HW1.length;
    if (!silent) save();
    $("#fb-hw1").innerHTML = '<div class="feedback ' + (S.hw1.allOk ? "is-ok" : "is-bad") + '">' + ok + " / " + D.HW1.length + (tips.length ? "<br>" + tips.map(esc).join("<br>") : " — great job!") + "</div>";
  }
  function renderHw2() {
    let h = '<h3>Task 2. Error hunt</h3><p class="hw-instr" lang="en">Each sentence has one mistake. Click the correct sentence.</p><p class="hint-ru">В каждом предложении ошибка. Выбери исправленный вариант.</p><div class="hw2-list">';
    D.HW2.forEach((q, qi) => {
      const a = S.hw2.ans[qi];
      h += '<div class="hw2-item"><p class="wrong" lang="en">' + (qi + 1) + ". <s>" + esc(q.wrong) + '</s></p><div class="choice-col">' +
        S.hw2.opts[qi].map((o) => '<button class="opt' + (a === o ? " is-sel" : "") + '" type="button" data-hw2="' + qi + '" data-opt="' + esc(o) + '" lang="en">' + esc(o) + "</button>").join("") +
        '</div><p class="hw-mark" id="hw2m-' + qi + '"></p></div>';
    });
    h += '</div><button class="btn btn-gold btn-sm" type="button" id="hw2Check">Check</button><div class="fb" id="fb-hw2" aria-live="polite"></div>';
    $("#hw2").innerHTML = h;
    if (S.hw2.checked) checkHw2(true);
  }
  function checkHw2(silent) {
    let ok = 0;
    D.HW2.forEach((q, qi) => {
      const a = S.hw2.ans[qi];
      const m = $("#hw2m-" + qi);
      if (a === q.ok) { ok++; if (m) m.textContent = "✅"; }
      else if (m) m.innerHTML = a ? "❌ " + esc(q.why) + " " + esc(q.ru) : "❌ Выбери вариант.";
    });
    S.hw2.checked = true;
    S.hw2.allOk = ok === D.HW2.length;
    if (!silent) save();
    $("#fb-hw2").innerHTML = '<div class="feedback ' + (S.hw2.allOk ? "is-ok" : "is-bad") + '">' + ok + " / " + D.HW2.length + "</div>";
  }
  function renderHw3() {
    let h = '<h3>Task 3. Snow sentence builder</h3><p class="hw-instr" lang="en">Click the ice words in the right order to build a sentence. Two words in each set are extra.</p><p class="hint-ru">Собери предложение. В каждом наборе два лишних слова.</p>';
    D.HW3.forEach((p, k) => {
      const it = S.hw3.items[k];
      h += '<div class="hw3-item"><p class="lbl">' + (k + 1) + '.</p><div class="answer-line">' + (it.picked.length ? it.picked.map((ti, pos) => '<button class="word is-picked" type="button" data-h3unpick="' + k + '" data-pos="' + pos + '" lang="en">' + esc(it.tiles[ti]) + "</button>").join("") : '<span class="placeholder">…</span>') +
        '</div><div class="bank">' + it.tiles.map((w, ti) => '<button class="word" type="button" data-h3pick="' + k + '" data-tile="' + ti + '" lang="en"' + (it.picked.indexOf(ti) !== -1 ? " disabled" : "") + ">" + esc(w) + "</button>").join("") +
        '<button class="btn btn-ghost btn-sm" type="button" data-h3clear="' + k + '">Clear</button></div><p class="hw-mark" id="hw3m-' + k + '"></p></div>';
    });
    h += '<button class="btn btn-gold btn-sm" type="button" id="hw3Check">Check</button><div class="fb" id="fb-hw3" aria-live="polite"></div>';
    $("#hw3").innerHTML = h;
    if (S.hw3.checked) checkHw3(true);
  }
  function checkHw3(silent) {
    let ok = 0;
    D.HW3.forEach((p, k) => {
      const it = S.hw3.items[k];
      const got = it.picked.map((ti) => it.tiles[ti]).join(" ");
      const m = $("#hw3m-" + k);
      if (got === p.answer) { ok++; if (m) m.textContent = "✅"; }
      else if (m) {
        const trap = it.picked.map((ti) => it.tiles[ti]).find((w) => p.traps.indexOf(w) !== -1 && p.answer.split(" ").indexOf(w) === -1);
        m.textContent = "❌ " + (trap ? "«" + trap + "» is an extra word. Слово «" + trap + "» лишнее." : "Check the word order: who + verb + what + on + day. Проверь порядок слов.");
      }
    });
    S.hw3.checked = true;
    S.hw3.allOk = ok === D.HW3.length;
    if (!silent) save();
    $("#fb-hw3").innerHTML = '<div class="feedback ' + (S.hw3.allOk ? "is-ok" : "is-bad") + '">' + ok + " / " + D.HW3.length + "</div>";
  }
  function hwText() {
    const L = ["Ice Fishing for Sentences — Homework", ""];
    L.push("Task 1:");
    D.HW1.forEach((r, ri) => {
      const parts = [r.pre];
      r.gaps.forEach((g, gi) => parts.push(g.fixed || S.hw1.ans[ri + "_" + gi] || "___"));
      L.push((ri + 1) + ". " + parts.join(" "));
    });
    L.push("", "Task 2:");
    D.HW2.forEach((q, qi) => L.push((qi + 1) + ". " + (S.hw2.ans[qi] || "—") + (S.hw2.ans[qi] === q.ok ? " ✓" : "")));
    L.push("", "Task 3:");
    D.HW3.forEach((p, k) => { const it = S.hw3.items[k]; const g = it.picked.map((ti) => it.tiles[ti]).join(" "); L.push((k + 1) + ". " + (g || "—") + (g === p.answer ? " ✓" : "")); });
    return L.join("\n");
  }

  /* ---------- figures ---------- */
  function renderFigs() {
    $$(".fig[data-fig]").forEach((el) => {
      const f = D.FIGS[el.dataset.fig];
      el.innerHTML = '<picture><source type="image/webp" srcset="' + f.webp + '"><img src="' + f.jpg + '" width="1280" height="720" loading="lazy" alt="' + esc(f.alt) + '"></picture>' +
        '<figcaption><b>' + esc(f.cap) + '</b> <span lang="en">“' + esc(f.say) + '”</span> ' + sayBtn(f.say) + ' <small>' + esc(f.ru) + "</small></figcaption>";
    });
  }

  /* ---------- rules ---------- */
  const RULES = [
    { t: "1. I / we / they", h: '<h3>❄️ Утверждение: I / We / You / They + глагол (без -s)</h3><ul><li><span lang="en"><b>I play</b> basketball on Wednesday.</span> ' + sayBtn("I play basketball on Wednesday.") + ' Я играю в баскетбол в среду.</li><li><span lang="en"><b>They do</b> gymnastics.</span> ' + sayBtn("They do gymnastics.") + ' Они занимаются гимнастикой.</li><li><span lang="en"><b>We go</b> to school.</span> ' + sayBtn("We go to school.") + ' Мы ходим в школу.</li></ul><h3>❄️ Отрицание: I / We / You / They + don\'t + глагол</h3><ul><li><span lang="en"><b>They don\'t play</b> basketball.</span> ' + sayBtn("They don't play basketball.") + ' Они не играют в баскетбол.</li><li><span lang="en"><b>We don\'t go</b> to school on Saturday.</span> ' + sayBtn("We don't go to school on Saturday.") + " Мы не ходим в школу в субботу.</li></ul>" },
    { t: "2. he / she / it", h: '<h3>🌟 Утверждение: He / She / It + глагол с -s / -es</h3><ul><li><span lang="en"><b>He skates</b> on Friday.</span> ' + sayBtn("He skates on Friday.") + ' Он катается на коньках в пятницу.</li><li><span lang="en"><b>She does</b> gymnastics on Thursday.</span> ' + sayBtn("She does gymnastics on Thursday.") + ' Она занимается гимнастикой в четверг.</li></ul><h3>🌟 Отрицание: He / She / It + doesn\'t + глагол без -s</h3><p>doesn\'t уже забрал -s себе, поэтому у глагола хвостика нет.</p><ul><li><span lang="en"><b>He doesn\'t play</b> football.</span> ' + sayBtn("He doesn't play football.") + ' Он не играет в футбол.</li><li><span lang="en"><b>She doesn\'t skate</b> on Tuesday.</span> ' + sayBtn("She doesn't skate on Tuesday.") + " Она не катается во вторник.</li></ul>" },
    { t: "🚨 Ловушка", h: '<h3>🚨 Главная ловушка вьюги</h3><p>❌ <s lang="en">He don\'t skate.</s> ❌ <s lang="en">She doesn\'t plays.</s></p><p>✅ <b lang="en">He doesn\'t skate.</b> ✅ <b lang="en">She doesn\'t play.</b></p><p>С he / she / it берём <b>doesn\'t</b>, а после doesn\'t глагол без -s.</p>' },
    { t: "3. -s, -es, -ies", h: '<h3>Окончания для he / she / it</h3><ul><li>Обычно +s: <span lang="en">skate → skates, play → plays, read → reads</span></li><li>После -ch, -sh, -s, -x и -o: +es: <span lang="en">watch → watches, do → does, go → goes</span></li><li>Согласная + y → -ies: <span lang="en">fly → flies, study → studies</span>. Но <span lang="en">play → plays</span> (перед y гласная).</li></ul>' },
    { t: "4. [s] [z] [ɪz]", h: '<h3>🔊 Как звучит окончание</h3><ul><li>[s] после глухих: <span lang="en">skates, likes</span> ' + sayBtn("skates, likes") + '</li><li>[z] после звонких и гласных: <span lang="en">plays, reads</span> ' + sayBtn("plays, reads") + '</li><li>[ɪz] после шипящих: <span lang="en">watches, catches</span> ' + sayBtn("watches, catches") + "</li></ul>" },
    { t: "5. Порядок слов", h: '<h3>📐 Порядок слов</h3><p>1. Кто? + (don\'t / doesn\'t) + 2. Что делает? + 3. Что? + 4. on + день недели</p><p><span lang="en"><b>I</b> + <b>play</b> + <b>basketball</b> + <b>on Wednesday</b>.</span> ' + sayBtn("I play basketball on Wednesday.") + "</p>" }
  ];
  let ruleTab = 0;
  function renderRules() {
    $("#ruleTabs").innerHTML = RULES.map((r, i) => '<button class="rtab' + (i === ruleTab ? " on" : "") + '" type="button" role="tab" aria-selected="' + (i === ruleTab) + '" data-rtab="' + i + '">' + esc(r.t) + "</button>").join("");
    $("#ruleBody").innerHTML = RULES[ruleTab].h;
  }
  function openRules() { renderRules(); $("#rulesModal").hidden = false; const b = $("#rulesModal [data-close-rules]"); if (b) b.focus(); }
  function closeRules() { $("#rulesModal").hidden = true; }

  /* ---------- reset ---------- */
  function resetAll() {
    if (!confirm("Начать урок заново? Весь прогресс, пойманные рыбки, календарь, отчёт, рефлексия и домашнее задание сбросятся, а задания перемешаются.")) return;
    stopAudio();
    clearTimers();
    try { localStorage.removeItem(D.STORAGE); } catch (e) {}
    S = freshState();
    selChip = null;
    save();
    renderAll();
    $$(".fb").forEach((f) => { f.innerHTML = ""; });
    closeRules();
    window.scrollTo(0, 0);
  }

  /* ---------- snow ---------- */
  function snow() {
    const c = $("#snow");
    if (!c || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    const ctx = c.getContext("2d");
    let flakes = [];
    function size() { c.width = innerWidth; c.height = innerHeight; flakes = range(Math.min(70, Math.round(innerWidth / 18))).map(() => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 2.2 + 0.8, v: Math.random() * 0.8 + 0.3, s: Math.random() * 6 })); }
    size();
    addEventListener("resize", size);
    (function tick() {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.fillStyle = "rgba(255,255,255,.7)";
      ctx.beginPath();
      flakes.forEach((f) => { ctx.moveTo(f.x, f.y); ctx.arc(f.x, f.y, f.r, 0, 6.283); f.y += f.v; f.s += 0.015; f.x += Math.sin(f.s) * 0.35; if (f.y > c.height) { f.y = -4; f.x = Math.random() * c.width; } });
      ctx.fill();
      requestAnimationFrame(tick);
    })();
  }

  /* ---------- bind ---------- */
  function renderAll() {
    D.HOLES.forEach(renderHole);
    renderCal();
    renderBuild();
    renderEnding();
    renderReflection();
    renderHw1(); renderHw2(); renderHw3();
    updateProgress();
  }
  function bind() {
    $("#introEn").textContent = D.INTRO_EN;
    $("#introListen").addEventListener("click", () => speak(D.INTRO_EN));
    $("#resetBtn").addEventListener("click", resetAll);
    $$("[data-open-rules]").forEach((b) => b.addEventListener("click", openRules));
    $$("[data-close-rules]").forEach((b) => b.addEventListener("click", closeRules));
    $("#rulesModal").addEventListener("click", (e) => { if (e.target.id === "rulesModal") closeRules(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#rulesModal").hidden) closeRules(); });
    document.addEventListener("click", (e) => {
      const t = e.target.closest("button, [data-day]");
      if (!t) return;
      const ds = t.dataset;
      if (ds.say) { speak(ds.say); return; }
      if (ds.rtab) { ruleTab = +ds.rtab; renderRules(); return; }
      if (ds.rod) { pickRod(ds.hole, ds.rod); return; }
      if (ds.fish !== undefined && ds.hole) { catchFish(ds.hole, +ds.fish, t); return; }
      if (ds.chip !== undefined) { selChip = selChip === +ds.chip ? null : +ds.chip; renderCal(); return; }
      if (ds.unplace) { delete S.cal.placed[ds.unplace]; save(); renderCal(); return; }
      if (ds.day) { if (selChip !== null) place(selChip, ds.day); else $("#fb-m4").innerHTML = '<div class="feedback is-bad">Сначала нажми на льдинку-предложение.</div>'; return; }
      if (ds.pick !== undefined) { const it = S.build.items[+ds.pick]; it.picked.push(+ds.tile); save(); renderBuild(); return; }
      if (ds.unpick !== undefined) { const it = S.build.items[+ds.unpick]; it.picked.splice(+ds.pos, 1); save(); renderBuild(); return; }
      if (ds.bclear !== undefined) { S.build.items[+ds.bclear].picked = []; save(); renderBuild(); return; }
      if (ds.bcheck !== undefined) { checkBuild(+ds.bcheck); return; }
      if (ds.lit !== undefined) {
        S.build.items[+ds.lit].lit = true; chime(true); save(); renderBuild();
        if (S.build.items.every((x) => x.lit)) { complete("m5"); }
        return;
      }
      if (ds.star) { S.refl.rating = +ds.star; save(); renderReflection(); reflSaved(); return; }
      if (ds.hw2 !== undefined) { S.hw2.ans[+ds.hw2] = ds.opt; save(); renderHw2(); return; }
      if (ds.h3pick !== undefined) { S.hw3.items[+ds.h3pick].picked.push(+ds.tile); save(); renderHw3(); return; }
      if (ds.h3unpick !== undefined) { S.hw3.items[+ds.h3unpick].picked.splice(+ds.pos, 1); save(); renderHw3(); return; }
      if (ds.h3clear !== undefined) { S.hw3.items[+ds.h3clear].picked = []; save(); renderHw3(); return; }
      if (t.id === "hw1Check") { checkHw1(); return; }
      if (t.id === "hw2Check") { checkHw2(); return; }
      if (t.id === "hw3Check") { checkHw3(); return; }
    });
    document.addEventListener("keydown", (e) => {
      const d = e.target.closest && e.target.closest("[data-day]");
      if (d && (e.key === "Enter" || e.key === " ") && e.target === d) { e.preventDefault(); d.click(); }
    });
    document.addEventListener("change", (e) => {
      const s = e.target.closest("[data-hw1]");
      if (s) { S.hw1.ans[s.dataset.hw1] = s.value; save(); }
      const c = e.target.closest("[data-can]");
      if (c) { const i = +c.dataset.can; S.refl.can = S.refl.can.filter((x) => x !== i); if (c.checked) S.refl.can.push(i); save(); reflSaved(); }
    });
    ["refl1", "refl2"].forEach((id, i) => $("#" + id).addEventListener("input", (e) => { S.refl[i ? "q2" : "q1"] = e.target.value; save(); }));
    /* drag and drop for the calendar */
    document.addEventListener("dragstart", (e) => { const c = e.target.closest && e.target.closest("[data-chip]"); if (c) e.dataTransfer.setData("text/plain", c.dataset.chip); });
    document.addEventListener("dragover", (e) => { if (e.target.closest && e.target.closest("[data-day]")) e.preventDefault(); });
    document.addEventListener("drop", (e) => { const d = e.target.closest && e.target.closest("[data-day]"); if (!d) return; e.preventDefault(); const v = e.dataTransfer.getData("text/plain"); if (v !== "") place(+v, d.dataset.day); });
    $("#hwCopy").addEventListener("click", async (e) => {
      const txt = hwText();
      try { await navigator.clipboard.writeText(txt); } catch (err) { const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
      e.target.textContent = "Скопировано"; later(() => { e.target.textContent = "Скопировать результаты"; }, 1600);
    });
    $("#hwPrint").addEventListener("click", () => window.print());
  }

  FDT();
  function FDT() {
    window.IFApp = { state: () => S, reset: () => { S = freshState(); save(); renderAll(); } };
  }
  function init() { renderFigs(); bind(); renderAll(); snow(); if (window.speechSynthesis) speechSynthesis.getVoices(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
