/* The Frozen Library Pages — lesson engine */
(function () {
  "use strict";
  const D = window.FL;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MISSIONS = ["m1", "m2", "m3", "m4", "m5"];
  const BR = {}; D.BRANCHES.forEach((b) => { BR[b.id] = b; });
  const timers = new Set();
  function later(fn, ms) { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); return id; }
  function clearTimers() { timers.forEach((id) => clearTimeout(id)); timers.clear(); }

  /* ---------- shuffling ---------- */
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function range(n) { return Array.from({ length: n }, (_, i) => i); }
  function mixed(n) { if (n < 2) return range(n); let o; do { o = shuffle(range(n)); } while (o.every((v, i) => v === i)); return o; }
  function optsNotFirst(opts, ok) { let o, g = 0; do { o = shuffle(opts); g++; } while (o[0] === ok && g < 50); return o; }
  function tilesFor(answer, traps) {
    const words = answer.split(" "); const all = words.concat(traps || []); let o, g = 0;
    do { o = shuffle(all); g++; } while ((o[0] === words[0] || o.slice(0, words.length).join(" ") === answer) && g < 60);
    return o;
  }

  /* ---------- state ---------- */
  function freshState() {
    return {
      done: {},
      m1: { order: mixed(D.CLUES.length), placed: {}, bOrder: shuffle(["beginning", "middle", "end"]).concat(["none"]) },
      m2: {
        orders: { hero: mixed(D.PLAN.hero.length - 1).concat([D.PLAN.hero.length - 1]), place: mixed(D.PLAN.place.length), problem: mixed(D.PLAN.problem.length), solution: mixed(D.PLAN.solution.length) },
        hero: null, heroOwn: "", ownN: 0, place: null, problem: null, solution: null, goal: "", ending: "",
        form: "", formOpts: shuffle(["was", "were"]), notes: { beginning: "", middle: "", end: "" }
      },
      m3: { opts: D.WW.map((w) => optsNotFirst(["was", "were"], w.ok)), ans: {}, build: D.BUILD.map((b) => ({ tiles: tilesFor(b.answer, b.traps), picked: [], ok: false })), beginning: "", begOk: false },
      m4: { order: mixed(D.EVENTS.length), orderOk: false, wordOpts: D.EVENTS.map(() => shuffle(D.SEQ_WORDS.concat(D.SEQ_TRAPS.map((t) => t.w)))), words: {}, wordsOk: false, me: "", meOk: false },
      m5: { final: "", finalOk: false, qopts: D.QUIZ.map((q) => optsNotFirst([q.ok].concat(q.bad), q.ok)), qans: {}, read: false },
      refl: { q1: "", q2: "", rating: 0, can: [] },
      hwA: { order: mixed(D.HWA.length), bopts: D.HWA.map((r) => optsNotFirst(["beginning", "middle", "end"], r.b)), ans: {}, checked: false, ok: false },
      hwB: { order: mixed(D.HWB.length), opts: D.HWB.map((q) => optsNotFirst([q.ok].concat(q.bad), q.ok)), ans: {}, checked: false, ok: false },
      hwC: { text: "", checked: false, ok: false }
    };
  }
  let S = load();
  function load() {
    try { const raw = JSON.parse(localStorage.getItem(D.STORAGE) || "null"); if (raw && raw.m1 && raw.m5 && raw.hwC) return raw; } catch (e) {}
    return freshState();
  }
  function save() { try { localStorage.setItem(D.STORAGE, JSON.stringify(S)); } catch (e) {} updateProgress(); }
  const FB = {}; /* transient feedback, not saved */
  function fb(key, ok, html) { FB[key] = { ok: ok, html: html }; }
  function fbHtml(key) { const f = FB[key]; return '<div class="fb" id="fb-' + key + '" aria-live="polite">' + (f ? '<div class="feedback ' + (f.ok ? "is-ok" : "is-bad") + '">' + f.html + "</div>" : "") + "</div>"; }

  /* ---------- audio ---------- */
  function stopAudio() { try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} }
  function speak(text) {
    if (!text || !window.speechSynthesis) return;
    stopAudio();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB"; u.rate = 0.9;
    const v = speechSynthesis.getVoices() || [];
    const gb = v.find((x) => /en[-_]GB/i.test(x.lang)) || v.find((x) => /^en/i.test(x.lang));
    if (gb) u.voice = gb;
    speechSynthesis.speak(u);
  }
  let actx = null;
  function chime(ok) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const now = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
      o.type = ok ? "sine" : "triangle";
      o.frequency.setValueAtTime(ok ? 784 : 240, now);
      o.frequency.exponentialRampToValueAtTime(ok ? 1568 : 120, now + 0.25);
      g.gain.setValueAtTime(0.1, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      o.connect(g); g.connect(actx.destination); o.start(now); o.stop(now + 0.36);
    } catch (e) {}
  }
  function sayBtn(text, label) { return '<button class="btn btn-frost btn-sm listen" type="button" data-say="' + esc(text) + '" aria-label="Послушать: ' + esc(text) + '">🔊' + (label ? " " + label : "") + "</button>"; }

  /* ---------- writing checker ---------- */
  const SEQ = ["first", "then", "after that", "finally"];
  function sentences(text) { const t = text.trim(); if (!t) return []; return (t.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || []).map((s) => s.trim()).filter(Boolean); }
  function seqCount(text) { return SEQ.filter((w) => new RegExp("\\b" + w.replace(" ", "\\s+") + "\\b", "i").test(text)).length; }
  function checkText(text, o) {
    const p = [], tips = [];
    const t = (text || "").trim();
    if (!t) return { ok: false, p: ["Пока пусто. Напиши свои предложения по-английски."], tips: tips };
    if (/[А-Яа-яЁё]/.test(t)) p.push("Пиши по-английски: в тексте есть русские буквы.");
    const ss = sentences(t);
    if (ss.length < o.min || ss.length > o.max) p.push("Нужно " + o.min + "–" + o.max + " предложений, а сейчас " + ss.length + ". Каждое предложение заканчивай точкой.");
    const short = ss.filter((s) => s.split(/\s+/).filter((w) => /[a-z]/i.test(w)).length < 3);
    if (short.length) p.push("Предложение должно быть хотя бы из 3 слов: «" + esc(short[0]) + "».");
    if (o.ww && !/\b(was|were)\b/i.test(t)) p.push("Добавь was или were — история рассказывает о прошлом.");
    if (/\b(I|he|she|it)\s+were\b/i.test(t)) p.push("Ошибка: «" + esc(t.match(/\b(I|he|she|it)\s+were\b/i)[0]) + "». Для одного (I, he, she, it) нужно was.");
    if (/\b(we|they|you)\s+was\b/i.test(t)) p.push("Ошибка: «" + esc(t.match(/\b(we|they|you)\s+was\b/i)[0]) + "». Для нескольких (we, you, they) нужно were.");
    const pl = t.match(/\b(twins|pages|children|friends|windows|letters|books|people|parents|cousins|kids|boys|girls|lights)\s+was\b/i);
    if (pl) p.push("Ошибка: «" + esc(pl[0]) + "». Это много, значит were.");
    const two = t.match(/\b[A-Za-z]+\s+and\s+[A-Za-z]+\s+was\b/);
    if (two && !/\b(that|it|there|this)\s+was\b/i.test(two[0])) p.push("Ошибка: «" + esc(two[0]) + "». Двое через and — это «они», нужен were.");
    if (o.seq && seqCount(t) < o.seq) p.push("Нужно хотя бы " + o.seq + " разных слова-подсказки: First, Then, After that, Finally. Сейчас: " + seqCount(t) + ".");
    if (ss.some((s) => /^[a-z]/.test(s))) tips.push("Совет: начинай каждое предложение с большой буквы.");
    return { ok: p.length === 0, p: p, tips: tips };
  }
  function checkHtml(r, okText) {
    if (r.ok) return "✅ " + okText + (r.tips.length ? '<br><small>' + r.tips.join(" ") + "</small>" : "");
    return "<b>Почти! Исправь:</b><ul>" + r.p.map((x) => "<li>" + x + "</li>").join("") + "</ul>" + (r.tips.length ? "<small>" + r.tips.join(" ") + "</small>" : "");
  }

  /* ---------- progress / rail ---------- */
  const RAIL = [
    { id: "m1", icon: "🗺️", t: "Карта истории", s: "Beginning · Middle · End" },
    { id: "m2", icon: "🎄", t: "Мой план", s: "hero · place · problem" },
    { id: "m3", icon: "🏮", t: "Отогрей слова", s: "was / were · Beginning" },
    { id: "m4", icon: "❄️", t: "По порядку", s: "First, Then, Finally" },
    { id: "m5", icon: "🕕", t: "Час чтения", s: "my whole story" },
    { id: "homework", icon: "📝", t: "Домашнее задание", s: "3 challenges" }
  ];
  function hwDone() { return !!(S.hwA.ok && S.hwB.ok && S.hwC.ok); }
  function renderRail() {
    $("#rail").innerHTML = RAIL.map((r, i) => {
      const done = r.id === "homework" ? hwDone() : !!S.done[r.id];
      return '<li class="station' + (done ? " is-done" : "") + '"><a href="#' + r.id + '"><span class="st-icon" aria-hidden="true">' + (done ? "✅" : r.icon) + '</span><span class="st-text"><b>' + (r.id === "homework" ? "ДЗ" : (i + 1) + ".") + " " + esc(r.t) + '</b><small lang="en">' + esc(r.s) + "</small></span></a></li>";
    }).join("");
  }
  function updateProgress() {
    const n = MISSIONS.filter((m) => S.done[m]).length;
    $("#progressFill").style.width = (n / 5 * 100) + "%";
    $("#progressLabel").textContent = n + " / 5";
    $("#progressBar").setAttribute("aria-valuenow", String(n));
    document.documentElement.style.setProperty("--thaw", String(n / 5));
    renderRail();
  }
  function complete(id) { if (S.done[id]) return; S.done[id] = true; chime(true); save(); renderEnding(); }
  function head(n, title, sub) { return '<div class="mission-head"><span class="badge">Миссия ' + n + ' из 5</span><h2 id="m' + n + '-title">' + title + "</h2><p>" + sub + "</p></div>"; }
  function doneLine(id, next) { return S.done[id] ? '<div class="feedback is-ok done-line">✅ Миссия пройдена! <a href="#' + next + '">Дальше ↓</a></div>' : ""; }

  /* ---------- mission 1: sort the clues ---------- */
  let sel1 = null;
  function renderM1() {
    const st = S.m1;
    let h = head(1, "Карта истории: три ветки", "Нажми на вопрос-подсказку, потом на ветку, куда он относится (можно перетащить мышкой). Осторожно: два вопроса вообще не нужны для истории — для них есть корзинка «Не для карты».");
    h += '<div class="tip-card"><span aria-hidden="true">🐭</span><p lang="en">A story has three parts: a Beginning, a Middle and an End.</p>' + sayBtn("A story has three parts: a Beginning, a Middle and an End.") + "</div>";
    const left = st.order.filter((i) => !(i in st.placed));
    h += '<div class="chip-bank" aria-label="Вопросы-подсказки">' + (left.length ? left.map((i) => '<button type="button" draggable="true" class="chip' + (sel1 === i ? " on" : "") + '" data-c1="' + i + '" aria-pressed="' + (sel1 === i) + '" lang="en">❄ ' + esc(D.CLUES[i].t) + "</button>").join("") : '<p class="micro">Все подсказки разложены.</p>') + "</div>";
    h += '<div class="branches">' + st.bOrder.map((b) => {
      const items = Object.keys(st.placed).filter((k) => st.placed[k] === b).map((k) => '<li lang="en">' + esc(D.CLUES[+k].t) + "</li>").join("");
      return '<div class="branch b-' + b + '" role="button" tabindex="0" data-b1="' + b + '"><p class="br-name"><b lang="en">' + esc(BR[b].en) + "</b> · " + esc(BR[b].ru) + '</p><p class="br-job" lang="en">' + esc(BR[b].job) + "</p><ul>" + items + "</ul></div>";
    }).join("") + "</div>";
    h += fbHtml("m1") + doneLine("m1", "fig-afterM1");
    $("#m1").innerHTML = h;
  }
  function place1(i, b) {
    const c = D.CLUES[i];
    if (c.b === b) {
      S.m1.placed[i] = b; sel1 = null; chime(true);
      fb("m1", true, "✅ <span lang=\"en\">" + esc(c.t) + "</span> → " + esc(BR[b].ru) + ". " + esc(c.why));
      save();
      if (Object.keys(S.m1.placed).length === D.CLUES.length) { fb("m1", true, "✅ Карта готова: три ветки и ни одного лишнего вопроса!"); complete("m1"); }
    } else {
      chime(false); sel1 = null;
      fb("m1", false, "❄️ Не та ветка. " + esc(c.why));
    }
    renderM1();
  }

  /* ---------- mission 2: plan ---------- */
  function heroInfo() { const h = D.PLAN.hero[S.m2.hero]; if (!h) return null; return h.v === "own" ? { v: S.m2.heroOwn.trim() || "My hero", n: S.m2.ownN } : h; }
  function renderM2() {
    const st = S.m2;
    let h = head(2, "Мой план истории", "Выбери героя, место, проблему и решение — правильных и неправильных вариантов тут нет, это твоя история. Потом проверь форму was / were для своего героя и запиши короткие заметки в три ветки карты.");
    const grp = (key, title, list, label) => '<div class="choice-group"><p class="lbl">' + title + '</p><div class="choice-row">' + st.orders[key].map((i) => {
      const v = list[i]; const text = typeof v === "string" ? v : (v.label || v.v);
      return '<button type="button" class="choice' + (st[key] === i ? " on" : "") + '" data-plan="' + key + '" data-i="' + i + '" aria-pressed="' + (st[key] === i) + '" lang="en">' + esc(text) + "</button>";
    }).join("") + "</div></div>";
    h += '<div class="plan-grid">' + grp("hero", "1. Герой <span lang=\"en\">(My hero)</span>", D.PLAN.hero) + grp("place", "2. Место <span lang=\"en\">(The place)</span>", D.PLAN.place) + grp("problem", "3. Проблема <span lang=\"en\">(The problem)</span>", D.PLAN.problem) + grp("solution", "4. Решение <span lang=\"en\">(The solution)</span>", D.PLAN.solution) + "</div>";
    if (st.hero !== null && D.PLAN.hero[st.hero].v === "own") {
      h += '<div class="own"><label class="lbl" for="heroOwn">Как зовут твоего героя? (по-английски)</label><input class="field" id="heroOwn" lang="en" data-m2f="heroOwn" value="' + esc(st.heroOwn) + '" placeholder="For example: Sam the librarian">' +
        '<p class="lbl">Твой герой — это…</p><div class="choice-row"><button type="button" class="choice' + (st.ownN === 1 ? " on" : "") + '" data-own="1">один человек</button><button type="button" class="choice' + (st.ownN === 2 ? " on" : "") + '" data-own="2">несколько героев</button></div></div>';
    }
    h += '<div class="two-col"><div><label class="lbl" for="heroGoal">5. Чего хочет герой? <span lang="en">(The hero wants…)</span></label><input class="field" id="heroGoal" lang="en" data-m2f="goal" value="' + esc(st.goal) + '" placeholder="to open the story hour"></div>' +
      '<div><label class="lbl" for="heroEnding">6. Что изменится в конце? <span lang="en">(At the end…)</span></label><input class="field" id="heroEnding" lang="en" data-m2f="ending" value="' + esc(st.ending) + '" placeholder="everyone reads together"></div></div>';
    const hi = heroInfo();
    const place = st.place !== null ? D.PLAN.place[st.place] : "the …";
    h += '<div class="form-check"><p class="lbl">7. Проверь форму для своего героя:</p><p class="ex" lang="en"><b>' + esc(hi ? hi.v : "My hero") + "</b> ___ at " + esc(place) + ".</p><div class=\"choice-row\">" + st.formOpts.map((w) => '<button type="button" class="choice' + (st.form === w ? " on" : "") + '" data-form="' + w + '" lang="en">' + w + "</button>").join("") + "</div></div>";
    h += '<p class="lbl">8. Заметки в ветки карты — коротко, по-английски, не целые предложения:</p><div class="notes">' + ["beginning", "middle", "end"].map((b) => '<div class="note b-' + b + '"><label for="note-' + b + '"><b lang="en">' + BR[b].en + "</b> · " + BR[b].ru + ' <small lang="en">(' + BR[b].job + ')</small></label><textarea class="field" rows="2" id="note-' + b + '" lang="en" data-note="' + b + '" placeholder="' + ({ beginning: "Aunt Daisy, café, Christmas Eve", middle: "hot chocolate cold, she looks for…", end: "warm lamp, happy" })[b] + '">' + esc(st.notes[b]) + "</textarea></div>").join("") + "</div>";
    h += '<div class="actions"><button class="btn btn-gold" type="button" id="m2Check">Сохранить план</button></div>' + fbHtml("m2") + doneLine("m2", "fig-afterM2");
    $("#m2").innerHTML = h;
  }
  function words(s) { return (s || "").trim().split(/\s+/).filter((w) => /[a-z]/i.test(w)).length; }
  function checkM2() {
    const st = S.m2, p = [];
    ["hero", "place", "problem", "solution"].forEach((k, i) => { if (st[k] === null) p.push("Выбери " + ["героя", "место", "проблему", "решение"][i] + "."); });
    const own = st.hero !== null && D.PLAN.hero[st.hero].v === "own";
    if (own && words(st.heroOwn) < 1) p.push("Напиши имя своего героя по-английски.");
    if (own && !st.ownN) p.push("Отметь, один у тебя герой или несколько.");
    [["goal", "чего хочет герой"], ["ending", "что изменится в конце"]].forEach(([k, ru]) => { if (words(st[k]) < 2) p.push("Допиши, " + ru + ": хотя бы 2 английских слова."); });
    ["beginning", "middle", "end"].forEach((b) => { if (words(st.notes[b]) < 2) p.push("В ветке " + BR[b].en + " нужна заметка хотя бы из 2 английских слов."); });
    const all = [st.heroOwn, st.goal, st.ending, st.notes.beginning, st.notes.middle, st.notes.end].join(" ");
    if (/[А-Яа-яЁё]/.test(all)) p.push("Заметки пишем по-английски: в них есть русские буквы.");
    const hi = heroInfo();
    if (hi && hi.n) {
      const need = hi.n === 1 ? "was" : "were";
      if (!st.form) p.push("Выбери was или were для своего героя.");
      else if (st.form !== need) p.push(hi.n === 1 ? "Твой герой — один (he / she), поэтому <b>was</b>, а не were." : "Твоих героев несколько (they), поэтому <b>were</b>, а не was.");
    }
    if (p.length) { chime(false); fb("m2", false, "<b>Почти готово:</b><ul>" + p.map((x) => "<li>" + x + "</li>").join("") + "</ul>"); renderM2(); return; }
    fb("m2", true, "✅ План готов: <span lang=\"en\">" + esc(hi.v) + " " + st.form + " at " + esc(D.PLAN.place[st.place]) + ". Problem: " + esc(D.PLAN.problem[st.problem]) + ". Solution: " + esc(D.PLAN.solution[st.solution]) + ".</span>");
    complete("m2"); renderM2();
  }

  /* ---------- mission 3: was / were + Beginning ---------- */
  function renderM3() {
    const st = S.m3;
    let h = head(3, "Отогрей слова: <span lang=\"en\">was / were</span>", "Сначала выбери was или were в каждой фразе, потом собери из слов два предложения-образца и напиши начало своей истории.");
    h += '<div class="rule-line" lang="en"><b>was</b> — one: I, he, she, it, Aunt Daisy · <b>were</b> — many: we, you, they, the twins</div>';
    h += '<h3 class="part">А. <span lang="en">Was or were?</span></h3><ol class="ww-list">' + D.WW.map((w, i) => {
      const a = st.ans[i]; const ok = a === w.ok;
      return '<li class="ww' + (a ? (ok ? " is-ok" : " is-bad") : "") + '"><span class="ww-t" lang="en">' + esc(w.t).replace("___", '<span class="gap">' + (ok ? a : "___") + "</span>") + '</span><span class="ww-btns">' + st.opts[i].map((o) => '<button type="button" class="choice sm' + (a === o ? " on" : "") + '" data-ww="' + i + '" data-opt="' + o + '" lang="en"' + (ok ? " disabled" : "") + ">" + o + "</button>").join("") + "</span>" + (a && !ok ? '<span class="why">❄️ ' + esc(w.why) + "</span>" : "") + (ok ? '<span class="why ok">✓ ' + esc(w.why) + "</span>" : "") + "</li>";
    }).join("") + "</ol>";
    h += '<h3 class="part">Б. Собери предложение-образец</h3><p>Нажимай на слова по порядку. Два слова в каждом наборе — лишние ловушки.</p><div class="build-list">' + D.BUILD.map((b, k) => {
      const it = st.build[k];
      const line = it.picked.map((ti, pos) => '<button type="button" class="tile on" data-unpick="' + k + '" data-pos="' + pos + '" lang="en"' + (it.ok ? " disabled" : "") + ">" + esc(it.tiles[ti]) + "</button>").join("");
      const bank = it.tiles.map((w, ti) => it.picked.indexOf(ti) !== -1 ? "" : '<button type="button" class="tile" data-pick="' + k + '" data-tile="' + ti + '" lang="en"' + (it.ok ? " disabled" : "") + ">" + esc(w) + "</button>").join("");
      return '<div class="build' + (it.ok ? " is-ok" : "") + '"><p class="ru">' + esc(b.ru) + '</p><div class="line" aria-label="Твоё предложение">' + (line || '<span class="placeholder">нажимай на слова…</span>') + '</div><div class="bank">' + bank + '</div><div class="actions">' + (it.ok ? '<span class="feedback is-ok inline">✅ <span lang="en">' + esc(b.answer) + "</span></span> " + sayBtn(b.answer) : '<button class="btn btn-gold btn-sm" type="button" data-bcheck="' + k + '">Проверить</button><button class="btn btn-ghost btn-sm" type="button" data-bclear="' + k + '">Очистить</button>') + "</div>" + fbHtml("b" + k) + "</div>";
    }).join("") + "</div>";
    const hi = heroInfo();
    h += '<h3 class="part">В. Напиши начало своей истории <span lang="en">(Beginning)</span></h3><p>2–3 предложения по-английски. Назови героя и место, покажи, что случилось сначала. Используй was / were.' + (hi && S.m2.place !== null ? ' Твой план: <span lang="en"><b>' + esc(hi.v) + "</b>, " + esc(D.PLAN.place[S.m2.place]) + ", " + esc(D.PLAN.problem[S.m2.problem]) + "</span>." : "") + "</p>";
    h += '<textarea class="field writing" id="beginning" rows="3" lang="en" data-txt="m3.beginning" placeholder="Aunt Daisy was at the little café. It was Christmas Eve.">' + esc(st.beginning) + '</textarea><div class="actions"><button class="btn btn-gold" type="button" id="begCheck">Проверить начало</button>' + sayBtn(st.beginning || "", "Послушать мой текст").replace('data-say="', 'data-saytxt="m3.beginning" data-say="') + "</div>" + fbHtml("beg");
    h += doneLine("m3", "fig-afterM3");
    $("#m3").innerHTML = h;
  }
  function m3Check() {
    const st = S.m3;
    if (D.WW.every((w, i) => st.ans[i] === w.ok) && st.build.every((b) => b.ok) && st.begOk) complete("m3");
  }
  function checkBuild(k) {
    const it = S.m3.build[k], b = D.BUILD[k];
    const got = it.picked.map((i) => it.tiles[i]).join(" ");
    if (got === b.answer) { it.ok = true; chime(true); fb("b" + k, true, "✅ Верно!"); save(); m3Check(); }
    else {
      chime(false);
      const trap = it.picked.map((i) => it.tiles[i]).find((w) => b.traps.indexOf(w) !== -1);
      fb("b" + k, false, trap ? "❄️ Слово «" + esc(trap) + "» — ловушка. " + esc(b.why) : (it.picked.length < b.answer.split(" ").length ? "❄️ Не хватает слов. Начни с героя: кто? → was / were → где?" : "❄️ Порядок слов не тот. Кто? → was / were → где / какой?"));
    }
    renderM3();
  }

  /* ---------- mission 4: sequence ---------- */
  function renderM4() {
    const st = S.m4;
    let h = head(4, "По порядку: <span lang=\"en\">First, Then, After that, Finally</span>", "Расставь события истории мисс Айви по порядку, подбери к каждому слово-подсказку, а потом напиши середину и конец своей истории.");
    h += '<h3 class="part">А. Что было сначала?</h3><p>Перемещай события кнопками ↑ и ↓, пока история не станет логичной.</p><ol class="order-list">' + st.order.map((ei, pos) => '<li class="ord' + (st.orderOk ? " is-ok" : "") + '"><span class="ord-n">' + (pos + 1) + '</span><span lang="en">… ' + esc(D.EVENTS[ei]) + '</span><span class="ord-btns">' + (st.orderOk ? "" : '<button type="button" class="btn btn-frost btn-sm" data-up="' + pos + '" aria-label="Выше"' + (pos === 0 ? " disabled" : "") + '>↑</button><button type="button" class="btn btn-frost btn-sm" data-down="' + pos + '" aria-label="Ниже"' + (pos === st.order.length - 1 ? " disabled" : "") + ">↓</button>") + "</span></li>").join("") + "</ol>";
    if (!st.orderOk) h += '<div class="actions"><button class="btn btn-gold" type="button" id="ordCheck">Проверить порядок</button></div>';
    h += fbHtml("ord");
    if (st.orderOk) {
      h += '<h3 class="part">Б. Подбери слово-подсказку</h3><p>Для каждого события выбери слово. Осторожно: <span lang="en">Because</span> и <span lang="en">But</span> — ловушки, они не показывают порядок.</p><ol class="seq-list">' + D.EVENTS.map((ev, i) => {
        const w = st.words[i];
        return '<li class="seq"><p lang="en"><span class="gap">' + (w ? esc(w) : "___") + "</span>, " + esc(ev) + '</p><div class="choice-row">' + st.wordOpts[i].map((o) => '<button type="button" class="choice sm' + (w === o ? " on" : "") + '" data-seq="' + i + '" data-opt="' + esc(o) + '" lang="en"' + (st.wordsOk ? " disabled" : "") + ">" + esc(o) + "</button>").join("") + "</div></li>";
      }).join("") + "</ol>";
      if (!st.wordsOk) h += '<div class="actions"><button class="btn btn-gold" type="button" id="seqCheck">Проверить слова</button></div>';
      else h += '<div class="actions">' + sayBtn(D.EVENTS.map((e, i) => st.words[i] + ", " + e).join(" "), "Послушать историю мисс Айви") + "</div>";
      h += fbHtml("seq");
    }
    if (st.wordsOk) {
      h += '<h3 class="part">В. Напиши середину и конец своей истории <span lang="en">(Middle and End)</span></h3><p>3–5 предложений по-английски: проблема, что делает герой, чем всё закончилось. Используй минимум 3 разных слова-подсказки — их можно вставить кнопками.</p>';
      h += '<div class="wordbank">' + D.SEQ_WORDS.map((w) => '<button type="button" class="tile" data-ins="' + esc(w) + ', " lang="en">' + esc(w) + "</button>").join("") + "</div>";
      h += '<textarea class="field writing" id="middleEnd" rows="5" lang="en" data-txt="m4.me" placeholder="First, the hot chocolate was cold. Then, …">' + esc(st.me) + '</textarea><div class="actions"><button class="btn btn-gold" type="button" id="meCheck">Проверить середину и конец</button>' + sayBtn(st.me || "", "Послушать мой текст").replace('data-say="', 'data-saytxt="m4.me" data-say="') + "</div>" + fbHtml("me");
    }
    h += doneLine("m4", "fig-afterM4");
    $("#m4").innerHTML = h;
  }
  function checkOrder() {
    const o = S.m4.order;
    if (o.every((v, i) => v === i)) { S.m4.orderOk = true; chime(true); fb("ord", true, "✅ Теперь история идёт по порядку!"); save(); }
    else {
      chime(false);
      const pos = o.findIndex((v, i) => v !== i);
      const hints = ["Подумай: с чего всё началось? Сначала нашли недописанную историю.", "Что сделали, когда нашли книгу? Мисс Айви поднесла тёплую лампу.", "Что случилось от тепла лампы? Ледяные буквы засияли.", "Что было в самом конце? Все вместе прочитали последнюю страницу."];
      fb("ord", false, "❄️ Место " + (pos + 1) + " пока не то. " + hints[pos]);
    }
    renderM4();
  }
  function checkSeq() {
    const st = S.m4, p = [];
    D.EVENTS.forEach((e, i) => {
      const w = st.words[i];
      if (!w) { p.push("Строка " + (i + 1) + ": выбери слово."); return; }
      const trap = D.SEQ_TRAPS.find((t) => t.w === w);
      if (trap) { p.push("Строка " + (i + 1) + ": " + esc(trap.why)); return; }
      if (D.SEQ_OK[i].indexOf(w) === -1) p.push("Строка " + (i + 1) + ": «" + esc(w) + "» не подходит. " + esc(D.SEQ_WHY[i]));
    });
    if (!p.length && st.words[1] === st.words[2]) p.push("Строки 2 и 3: не повторяй одно слово — возьми Then и After that.");
    if (p.length) { chime(false); fb("seq", false, "<ul>" + p.map((x) => "<li>" + x + "</li>").join("") + "</ul>"); }
    else { st.wordsOk = true; chime(true); fb("seq", true, "✅ Слова-подсказки ведут читателя: First → Then → After that → Finally."); save(); }
    renderM4();
  }

  /* ---------- mission 5: whole story + branches quiz ---------- */
  function renderM5() {
    const st = S.m5;
    let h = head(5, "Час чтения: вся история целиком", "Собери черновик из своих частей, перечитай и поправь. Потом назови работу каждой ветки, послушай историю и прочитай её вслух.");
    h += '<h3 class="part">А. Моя история · 6–8 предложений</h3><div class="actions"><button class="btn btn-frost" type="button" id="assemble">Собрать мой черновик</button><span class="micro">Возьмёт твоё начало и середину с концом — потом можно править.</span></div>';
    h += '<textarea class="field writing final" id="finalStory" rows="8" lang="en" data-txt="m5.final" placeholder="Write your whole story here: Beginning, Middle and End.">' + esc(st.final) + '</textarea><div class="actions"><button class="btn btn-gold" type="button" id="finalCheck">Проверить всю историю</button>' + sayBtn(st.final || "", "Послушать мою историю").replace('data-say="', 'data-saytxt="m5.final" data-say="') + "</div>" + fbHtml("final");
    h += '<h3 class="part">Б. Назови работу каждой ветки</h3><ol class="quiz">' + D.QUIZ.map((q, i) => {
      const a = st.qans[i], ok = a === q.ok;
      return '<li class="qz' + (a ? (ok ? " is-ok" : " is-bad") : "") + '"><p lang="en"><b>' + esc(q.q) + '</b></p><div class="choice-row">' + st.qopts[i].map((o) => '<button type="button" class="choice sm' + (a === o ? " on" : "") + '" data-qz="' + i + '" data-opt="' + esc(o) + '" lang="en"' + (ok ? " disabled" : "") + ">" + esc(o) + "</button>").join("") + "</div>" + (a ? '<p class="why' + (ok ? " ok" : "") + '">' + (ok ? "✓ " : "❄️ ") + esc(q.why) + "</p>" : "") + "</li>";
    }).join("") + "</ol>";
    const quizOk = D.QUIZ.every((q, i) => st.qans[i] === q.ok);
    const ready = st.finalOk && quizOk && MISSIONS.slice(0, 4).every((m) => S.done[m]);
    h += '<h3 class="part">В. Прочитай вслух</h3><label class="read-check' + (ready ? "" : " is-locked") + '"><input type="checkbox" id="readAloud"' + (st.read ? " checked" : "") + (ready || st.read ? "" : " disabled") + '> <span>Я прочитал(а) всю историю вслух и проверил(а), что в ней есть <span lang="en">Beginning, Middle и End</span>.</span></label>';
    if (!ready) {
      const left = [];
      MISSIONS.slice(0, 4).forEach((m, i) => { if (!S.done[m]) left.push('<a href="#' + m + '">миссия ' + (i + 1) + "</a>"); });
      if (!st.finalOk) left.push("проверка всей истории");
      if (!quizOk) left.push("6 вопросов о ветках");
      h += '<p class="micro">Галочка откроется, когда будут готовы: ' + left.join(", ") + ".</p>";
    }
    h += doneLine("m5", "ending");
    $("#m5").innerHTML = h;
  }
  function checkFinal() {
    const r = checkText(S.m5.final, { min: 6, max: 8, ww: true, seq: 2 });
    if (!S.done.m2) r.p.push('Сначала сохрани план и заметки в ветках (<a href="#m2">миссия 2</a>).'), r.ok = false;
    S.m5.finalOk = r.ok; chime(r.ok);
    fb("final", r.ok, checkHtml(r, "История готова: 6–8 предложений, was / were и слова-подсказки. Теперь назови ветки ниже."));
    save(); renderM5();
  }

  /* ---------- ending + reflection ---------- */
  function renderEnding() {
    const left = MISSIONS.filter((m) => !S.done[m]);
    const box = $("#endingBox");
    if (!left.length) {
      box.innerHTML = '<div class="code-card"><p class="micro">Шесть часов! Окно оттаяло, и мисс Айви открывает час чтения твоей историей. Мышка в красной шапке аплодирует.</p><p class="code-label">Код Story Builder</p><p class="code" lang="en">' + esc(D.CODE) + '</p><p class="hint-ru">Покажи этот код учителю и прочитай свою историю.</p></div>' +
        (S.m5.final ? '<div class="story-card"><p class="lbl">Моя история:</p><p lang="en" class="story-text">' + esc(S.m5.final).replace(/\n/g, "<br>") + "</p>" + sayBtn(S.m5.final, "Послушать") + "</div>" : "");
    } else {
      box.innerHTML = '<div class="code-card is-locked"><p class="code-label">Код пока заморожен ❄️</p><p class="hint-ru">Осталось пройти: ' + left.map((m) => '<a href="#' + m + '">миссия ' + m.slice(1) + "</a>").join(", ") + ".</p></div>";
    }
  }
  function renderReflection() {
    $("#refl1Label").textContent = D.REFLECT.q1;
    $("#refl2Label").textContent = D.REFLECT.q2;
    $("#refl1").value = S.refl.q1 || ""; $("#refl2").value = S.refl.q2 || "";
    $("#starsRate").innerHTML = [1, 2, 3, 4, 5].map((n) => '<button type="button" class="star' + (n <= S.refl.rating ? " on" : "") + '" role="radio" aria-checked="' + (n === S.refl.rating) + '" aria-label="' + n + ' из 5" data-star="' + n + '">★</button>').join("");
    $("#canList").innerHTML = D.REFLECT.can.map((c, i) => '<label class="can"><input type="checkbox" data-can="' + i + '"' + (S.refl.can.indexOf(i) !== -1 ? " checked" : "") + "> " + esc(c) + "</label>").join("");
  }
  function reflSaved() { const n = $("#reflSaved"); n.textContent = "Сохранено ✓"; later(() => { n.textContent = ""; }, 1600); }

  /* ---------- homework ---------- */
  function renderHwA() {
    const st = S.hwA;
    let h = '<h3><span lang="en">A. Map detective</span></h3><p class="hw-instr" lang="en">Read the story. Is each sentence part of the Beginning, the Middle or the End? Click the right part for every sentence.</p><p class="hint-ru">Прочитай историю и отметь для каждого предложения его ветку.</p>';
    h += '<blockquote class="excerpt" lang="en">' + esc(D.HW_STORY) + " " + sayBtn(D.HW_STORY) + "</blockquote><ol class=\"hw-rows\">";
    st.order.forEach((ri) => {
      const r = D.HWA[ri], a = st.ans[ri], show = st.checked && a;
      h += '<li class="hw-row' + (show ? (a === r.b ? " is-ok" : " is-bad") : "") + '"><span lang="en">' + esc(r.t) + '</span><span class="choice-row">' + st.bopts[ri].map((b) => '<button type="button" class="choice sm' + (a === b ? " on" : "") + '" data-hwa="' + ri + '" data-opt="' + b + '" lang="en">' + BR[b].en + "</button>").join("") + "</span>" + (show && a !== r.b ? '<span class="why"><span lang="en">' + esc(r.why) + "</span></span>" : "") + "</li>";
    });
    h += '</ol><div class="actions"><button class="btn btn-gold btn-sm" type="button" id="hwACheck">Check</button></div>' + fbHtml("hwA");
    $("#hwA").innerHTML = h;
  }
  function checkHwA() {
    const st = S.hwA; st.checked = true;
    const n = D.HWA.filter((r, i) => st.ans[i] === r.b).length;
    st.ok = n === D.HWA.length; chime(st.ok);
    fb("hwA", st.ok, st.ok ? "✅ 6 / 6 — great detective work!" : n + " / 6. <span lang=\"en\">Read the hints and try again.</span> Подсказки под строками.");
    save(); renderHwA();
  }
  function renderHwB() {
    const st = S.hwB;
    let h = '<h3><span lang="en">B. Unfreeze the sentences</span></h3><p class="hw-instr" lang="en">Each sentence has one mistake. Click the correct sentence.</p><p class="hint-ru">В каждом предложении одна ошибка (was / were или слово-подсказка). Выбери исправленный вариант.</p><div class="hwb-list">';
    st.order.forEach((qi, n) => {
      const q = D.HWB[qi], a = st.ans[qi], show = st.checked && a;
      h += '<div class="hwb' + (show ? (a === q.ok ? " is-ok" : " is-bad") : "") + '"><p class="wrong" lang="en">' + (n + 1) + ". <s>" + esc(q.wrong) + '</s></p><div class="opt-col">' + st.opts[qi].map((o) => '<button type="button" class="choice' + (a === o ? " on" : "") + '" data-hwb="' + qi + '" data-opt="' + esc(o) + '" lang="en">' + esc(o) + "</button>").join("") + "</div>" + (show && a !== q.ok ? '<p class="why"><span lang="en">' + esc(q.why) + "</span> " + esc(q.ru) + "</p>" : "") + "</div>";
    });
    h += '</div><div class="actions"><button class="btn btn-gold btn-sm" type="button" id="hwBCheck">Check</button></div>' + fbHtml("hwB");
    $("#hwB").innerHTML = h;
  }
  function checkHwB() {
    const st = S.hwB; st.checked = true;
    const n = D.HWB.filter((q, i) => st.ans[i] === q.ok).length;
    st.ok = n === D.HWB.length; chime(st.ok);
    fb("hwB", st.ok, st.ok ? "✅ 6 / 6 — all the sentences are warm again!" : n + " / 6. <span lang=\"en\">Look at the hints and try again.</span>");
    save(); renderHwB();
  }
  function renderHwC() {
    const st = S.hwC;
    let h = '<h3><span lang="en">C. A family story in the city</span></h3><p class="hw-instr" lang="en">Write a story about someone in your family in a city. Plan first: who and where, the problem, the solution. Write 6–8 sentences. Use was / were and at least two sequence words (First, Then, After that, Finally).</p><p class="hint-ru">Напиши историю о родственнике в городе: 6–8 предложений, was / were и минимум два слова-подсказки.</p>';
    h += '<ul class="checklist" lang="en"><li>☐ Beginning: who? where?</li><li>☐ Middle: the problem and the actions</li><li>☐ End: how it finished</li><li>☐ was / were</li><li>☐ First, Then, After that, Finally</li></ul>';
    h += '<textarea class="field writing" id="hwStory" rows="7" lang="en" data-txt="hwC.text" placeholder="My uncle was at the city market. First, …">' + esc(st.text) + '</textarea><div class="actions"><button class="btn btn-gold btn-sm" type="button" id="hwCCheck">Check</button>' + sayBtn(st.text || "", "Listen").replace('data-say="', 'data-saytxt="hwC.text" data-say="') + "</div>" + fbHtml("hwC");
    $("#hwC").innerHTML = h;
  }
  function checkHwC() {
    const st = S.hwC; st.checked = true;
    const r = checkText(st.text, { min: 6, max: 8, ww: true, seq: 2 });
    st.ok = r.ok; chime(r.ok);
    fb("hwC", r.ok, checkHtml(r, "<span lang=\"en\">Your family story is ready. Read it aloud to a friend!</span>"));
    save(); renderHwC();
  }
  function hwText() {
    const L = ["The Frozen Library Pages — homework", ""];
    L.push("A. Map detective: " + D.HWA.filter((r, i) => S.hwA.ans[i] === r.b).length + " / 6");
    L.push("B. Unfreeze the sentences: " + D.HWB.filter((q, i) => S.hwB.ans[i] === q.ok).length + " / 6");
    L.push("C. My family story" + (S.hwC.ok ? " (checked ✓)" : "") + ":", S.hwC.text || "—", "");
    if (S.m5.final) L.push("My lesson story:", S.m5.final);
    return L.join("\n");
  }

  /* ---------- figures ---------- */
  function renderFigs() {
    Object.keys(D.FIGS).forEach((k) => {
      const f = D.FIGS[k], el = $("#fig-" + k);
      if (!el) return;
      el.innerHTML = '<div class="fig-frame"><picture><source type="image/webp" srcset="images/' + f.img + '.webp"><img src="images/' + f.img + '.jpg" width="1280" height="720" loading="lazy" alt="' + esc(f.alt) + '"></picture></div>' +
        '<figcaption><b>' + esc(f.cap) + '</b> <span lang="en">“' + esc(f.say) + '”</span> ' + sayBtn(f.say) + " <small>" + esc(f.ru) + "</small></figcaption>";
    });
  }

  /* ---------- rules ---------- */
  const RULES = [
    { t: "1. Mind Map", h: '<h3>🗺️ Карта истории: три ветки</h3><p>Карта помогает спланировать историю до письма. Записывай ключевые слова, а не целые абзацы.</p><ul><li><b lang="en">Beginning:</b> <span lang="en">who, where, what happened first</span> — кто, где, что случилось сначала.</li><li><b lang="en">Middle:</b> <span lang="en">the problem and the actions</span> — проблема и действия героя.</li><li><b lang="en">End:</b> <span lang="en">how it finished</span> — решение и финал.</li></ul>' },
    { t: "2. Was / were", h: '<h3>🏮 Was / were — прошедшее время глагола be</h3><p>Обе формы говорят о прошлом. Выбирай по тому, кто или что в предложении.</p><ul><li><b lang="en">was</b> — один: <span lang="en">I, he, she, it, Aunt Daisy, the mouse</span></li><li><b lang="en">were</b> — несколько: <span lang="en">we, you, they, the twins, the pages</span></li></ul><p><span lang="en">Aunt Daisy <b>was</b> at the café. The twins <b>were</b> at the cinema.</span> ' + sayBtn("Aunt Daisy was at the café. The twins were at the cinema.") + "</p><p>🚨 Ловушка: <span lang=\"en\"><b>Everyone was</b> happy.</span> Everyone — это «каждый», значит was.</p>" },
    { t: "3. Sequence words", h: '<h3>❄️ Слова-подсказки порядка</h3><p>Они показывают, что за чем случилось, и читатель не теряется.</p><p lang="en"><b>First,</b> we found the book. <b>Then,</b> we warmed the page. <b>After that,</b> the ice melted. <b>Finally,</b> we read together.</p>' + sayBtn("First, we found the book. Then, we warmed the page. After that, the ice melted. Finally, we read together.") + '<p>После слова-подсказки ставим запятую. <span lang="en">Because</span> и <span lang="en">but</span> — не слова порядка.</p>' },
    { t: "4. Начало истории", h: '<h3>📖 Как начать историю</h3><p>Назови героя и место, затем добавь одну ясную деталь. Это образец — свою историю пиши сам.</p><p lang="en"><b>Aunt Daisy was at the café. The hot chocolate was cold.</b></p>' + sayBtn("Aunt Daisy was at the café. The hot chocolate was cold.") },
    { t: "5. Проверь историю", h: '<h3>✅ Перед чтением проверь</h3><ul><li>6–8 предложений, каждое с большой буквы и с точкой.</li><li>Понятные три части: <span lang="en">Beginning, Middle, End</span>.</li><li><span lang="en">was / were</span> выбраны правильно.</li><li>Есть слова-подсказки: <span lang="en">First, Then, After that, Finally</span>.</li><li>Пиши только то, что двигает историю вперёд.</li></ul>' },
    { t: "Как проверяется", h: '<h3>🔍 Что проверяет страница</h3><p>Твой текст читает учитель, а страница помогает с формой: считает предложения, ищет was / were и слова-подсказки, замечает ошибки вроде <s lang="en">they was</s> или <s lang="en">I were</s> и подсказывает по-русски, что исправить.</p>' }
  ];
  let ruleTab = 0;
  function renderRules() {
    $("#ruleTabs").innerHTML = RULES.map((r, i) => '<button class="rtab' + (i === ruleTab ? " on" : "") + '" type="button" role="tab" aria-selected="' + (i === ruleTab) + '" data-rtab="' + i + '">' + esc(r.t) + "</button>").join("");
    $("#ruleBody").innerHTML = RULES[ruleTab].h;
  }
  function openRules() { renderRules(); $("#rulesModal").hidden = false; $("#rulesClose").focus(); }
  function closeRules() { $("#rulesModal").hidden = true; }

  /* ---------- reset ---------- */
  function resetAll() {
    if (!confirm("Начать урок заново? Карта, план, тексты, история, рефлексия и домашнее задание сотрутся, а задания перемешаются.")) return;
    stopAudio(); clearTimers();
    try { localStorage.removeItem(D.STORAGE); } catch (e) {}
    S = freshState(); sel1 = null;
    Object.keys(FB).forEach((k) => delete FB[k]);
    save(); renderAll(); closeRules(); window.scrollTo(0, 0);
  }

  /* ---------- snow ---------- */
  function snow() {
    const c = $("#snow");
    if (!c || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    const ctx = c.getContext("2d"); let flakes = [];
    function size() { c.width = innerWidth; c.height = innerHeight; flakes = range(Math.min(55, Math.round(innerWidth / 22))).map(() => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 2 + 0.7, v: Math.random() * 0.6 + 0.25, s: Math.random() * 6 })); }
    size(); addEventListener("resize", size);
    (function tick() {
      ctx.clearRect(0, 0, c.width, c.height); ctx.fillStyle = "rgba(255,248,230,.55)"; ctx.beginPath();
      flakes.forEach((f) => { ctx.moveTo(f.x, f.y); ctx.arc(f.x, f.y, f.r, 0, 6.283); f.y += f.v; f.s += 0.015; f.x += Math.sin(f.s) * 0.3; if (f.y > c.height) { f.y = -4; f.x = Math.random() * c.width; } });
      ctx.fill(); requestAnimationFrame(tick);
    })();
  }

  /* ---------- bind ---------- */
  function renderAll() { renderM1(); renderM2(); renderM3(); renderM4(); renderM5(); renderEnding(); renderReflection(); renderHwA(); renderHwB(); renderHwC(); updateProgress(); }
  function setPath(path, val) { const [a, b] = path.split("."); S[a][b] = val; }
  function getPath(path) { const [a, b] = path.split("."); return S[a][b]; }
  function bind() {
    $("#introEn").textContent = D.INTRO_EN;
    $("#introListen").addEventListener("click", () => speak(D.INTRO_EN));
    $("#resetBtn").addEventListener("click", resetAll);
    $$("[data-open-rules]").forEach((b) => b.addEventListener("click", openRules));
    $("#rulesClose").addEventListener("click", closeRules);
    $("#rulesModal").addEventListener("click", (e) => { if (e.target.id === "rulesModal") closeRules(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("#rulesModal").hidden) closeRules();
      const d = e.target.closest && e.target.closest("[data-b1]");
      if (d && (e.key === "Enter" || e.key === " ") && e.target === d) { e.preventDefault(); d.click(); }
    });
    document.addEventListener("click", (e) => {
      const t = e.target.closest("button, [data-b1]");
      if (!t || t.disabled) return;
      const ds = t.dataset;
      if (ds.saytxt) { speak(getPath(ds.saytxt)); return; }
      if (ds.say !== undefined) { speak(ds.say); return; }
      if (ds.rtab) { ruleTab = +ds.rtab; renderRules(); return; }
      if (ds.c1 !== undefined) { sel1 = sel1 === +ds.c1 ? null : +ds.c1; renderM1(); return; }
      if (ds.b1) { if (sel1 !== null) place1(sel1, ds.b1); else { fb("m1", false, "Сначала нажми на вопрос-подсказку, потом на ветку."); renderM1(); } return; }
      if (ds.plan) { S.m2[ds.plan] = +ds.i; save(); renderM2(); renderM3(); return; }
      if (ds.own) { S.m2.ownN = +ds.own; save(); renderM2(); return; }
      if (ds.form) { S.m2.form = ds.form; save(); renderM2(); return; }
      if (t.id === "m2Check") { checkM2(); return; }
      if (ds.ww !== undefined) { const i = +ds.ww; S.m3.ans[i] = ds.opt; chime(ds.opt === D.WW[i].ok); save(); m3Check(); renderM3(); return; }
      if (ds.pick !== undefined) { S.m3.build[+ds.pick].picked.push(+ds.tile); delete FB["b" + ds.pick]; save(); renderM3(); return; }
      if (ds.unpick !== undefined) { S.m3.build[+ds.unpick].picked.splice(+ds.pos, 1); save(); renderM3(); return; }
      if (ds.bclear !== undefined) { S.m3.build[+ds.bclear].picked = []; delete FB["b" + ds.bclear]; save(); renderM3(); return; }
      if (ds.bcheck !== undefined) { checkBuild(+ds.bcheck); return; }
      if (t.id === "begCheck") {
        const r = checkText(S.m3.beginning, { min: 2, max: 3, ww: true });
        S.m3.begOk = r.ok; chime(r.ok); fb("beg", r.ok, checkHtml(r, "Отличное начало: читатель знает, кто, где и что случилось.")); save(); m3Check(); renderM3(); return;
      }
      if (ds.up !== undefined || ds.down !== undefined) {
        const p = ds.up !== undefined ? +ds.up : +ds.down, q = ds.up !== undefined ? p - 1 : p + 1, o = S.m4.order;
        if (q >= 0 && q < o.length) { [o[p], o[q]] = [o[q], o[p]]; delete FB.ord; save(); renderM4(); const b = $('[data-' + (ds.up !== undefined ? "up" : "down") + '="' + q + '"]'); if (b && !b.disabled) b.focus(); }
        return;
      }
      if (t.id === "ordCheck") { checkOrder(); return; }
      if (ds.seq !== undefined) { S.m4.words[+ds.seq] = ds.opt; save(); renderM4(); return; }
      if (t.id === "seqCheck") { checkSeq(); return; }
      if (ds.ins) {
        const ta = $("#middleEnd"); const s = ta.selectionStart, en = ta.selectionEnd; const before = ta.value.slice(0, s), after = ta.value.slice(en);
        const pre = before && !/\s$/.test(before) ? " " : ""; ta.value = before + pre + ds.ins + after; const cur = (before + pre + ds.ins).length;
        ta.focus(); ta.setSelectionRange(cur, cur); S.m4.me = ta.value; save(); return;
      }
      if (t.id === "meCheck") {
        const r = checkText(S.m4.me, { min: 3, max: 5, ww: false, seq: 3 });
        S.m4.meOk = r.ok; chime(r.ok); fb("me", r.ok, checkHtml(r, "Проблема развивается, а конец понятен. Слова-подсказки ведут читателя."));
        if (r.ok && S.m4.orderOk && S.m4.wordsOk) complete("m4");
        save(); renderM4(); return;
      }
      if (t.id === "assemble") {
        const parts = [S.m3.beginning.trim(), S.m4.me.trim()].filter(Boolean);
        if (!parts.length) { fb("final", false, 'Пока нечего собирать: напиши начало в <a href="#m3">миссии 3</a> и середину с концом в <a href="#m4">миссии 4</a>.'); renderM5(); return; }
        if (S.m5.final.trim() && !confirm("Заменить текст в поле на собранный черновик?")) return;
        S.m5.final = parts.join("\n"); S.m5.finalOk = false; delete FB.final; save(); renderM5(); return;
      }
      if (t.id === "finalCheck") { checkFinal(); return; }
      if (ds.qz !== undefined) { const i = +ds.qz; S.m5.qans[i] = ds.opt; chime(ds.opt === D.QUIZ[i].ok); save(); renderM5(); return; }
      if (ds.star) { S.refl.rating = +ds.star; save(); renderReflection(); reflSaved(); return; }
      if (ds.hwa !== undefined) { S.hwA.ans[+ds.hwa] = ds.opt; S.hwA.ok = false; save(); renderHwA(); return; }
      if (ds.hwb !== undefined) { S.hwB.ans[+ds.hwb] = ds.opt; S.hwB.ok = false; save(); renderHwB(); return; }
      if (t.id === "hwACheck") { checkHwA(); return; }
      if (t.id === "hwBCheck") { checkHwB(); return; }
      if (t.id === "hwCCheck") { checkHwC(); return; }
    });
    document.addEventListener("input", (e) => {
      const el = e.target;
      if (el.dataset.txt) {
        setPath(el.dataset.txt, el.value);
        if (el.dataset.txt === "m5.final") S.m5.finalOk = false;
        if (el.dataset.txt === "hwC.text") S.hwC.ok = false;
        save(); return;
      }
      if (el.dataset.m2f) { S.m2[el.dataset.m2f] = el.value; save(); return; }
      if (el.dataset.note) { S.m2.notes[el.dataset.note] = el.value; save(); return; }
      if (el.id === "refl1" || el.id === "refl2") { S.refl[el.id === "refl1" ? "q1" : "q2"] = el.value; save(); }
    });
    document.addEventListener("change", (e) => {
      const el = e.target;
      if (el.id === "readAloud") { S.m5.read = el.checked; save(); if (el.checked) complete("m5"); renderM5(); return; }
      if (el.dataset.can !== undefined) { const i = +el.dataset.can; S.refl.can = S.refl.can.filter((x) => x !== i); if (el.checked) S.refl.can.push(i); save(); reflSaved(); }
      if (el.id === "heroOwn") renderM3();
    });
    document.addEventListener("dragstart", (e) => { const c = e.target.closest && e.target.closest("[data-c1]"); if (c) { e.dataTransfer.setData("text/plain", c.dataset.c1); sel1 = +c.dataset.c1; } });
    document.addEventListener("dragover", (e) => { if (e.target.closest && e.target.closest("[data-b1]")) e.preventDefault(); });
    document.addEventListener("drop", (e) => { const d = e.target.closest && e.target.closest("[data-b1]"); if (!d) return; e.preventDefault(); const v = e.dataTransfer.getData("text/plain"); if (v !== "") place1(+v, d.dataset.b1); });
    $("#hwCopy").addEventListener("click", async () => {
      const txt = hwText();
      try { await navigator.clipboard.writeText(txt); } catch (err) { const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e2) {} ta.remove(); }
      $("#hwCopyNote").textContent = "Скопировано ✓ Вставь отчёт в сообщение учителю."; later(() => { $("#hwCopyNote").textContent = ""; }, 2500);
    });
    $("#hwPrint").addEventListener("click", () => window.print());
  }

  window.FLApp = { state: () => S, reset: () => { S = freshState(); save(); renderAll(); } };
  function init() { renderFigs(); bind(); renderAll(); snow(); if (window.speechSynthesis) speechSynthesis.getVoices(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
