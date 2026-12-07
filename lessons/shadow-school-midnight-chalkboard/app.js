/* The Midnight Chalkboard — TutorCall port of the arena lesson (same markup classes as the original) */
(function () {
  "use strict";
  const D = window.MC, IC = window.MC_ICONS;
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (n, sz) => (IC[n] || "").replace(/SZ/g, sz || 18);
  const L = (i) => String.fromCharCode(65 + i);
  const timers = new Set();
  const later = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); };
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  function mixed(n, okIdx) { let o, g = 0; do { o = shuffle(range(n)); g++; } while (g < 60 && ((okIdx != null && o[0] === okIdx) || o.every((v, i) => v === i))); return o; }
  function mixedNot(arr, isOk) { let o, g = 0; do { o = shuffle(range(arr.length)); g++; } while (g < 80 && (isOk(arr[o[0]]) || o.every((v, i) => v === i))); return o; }
  function tiles(answer, traps) { const w = answer.split(" "), all = w.concat(traps); let o, g = 0; do { o = shuffle(range(all.length)); g++; } while (g < 80 && all[o[0]] === w[0]); return { words: all, order: o, picked: [], ok: false }; }
  const norm = (s) => String(s || "").toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();

  function fresh() {
    return {
      page: 0, done: [], name: "", cls: "", date: "",
      p2: { who: D.WHO.map((q) => mixed(q.opts.length, q.opts.indexOf(q.ok))), whoAns: {}, glOpts: shuffle(D.GLOSSARY.map((g) => g[1])), gl: {}, glOrder: mixed(D.GLOSSARY.length) },
      p3: { sh: mixed(D.SHADOWS.length, D.SHADOWS.findIndex((x) => x.ok)), shadow: null, det: mixedNot(D.DETAILS, (x) => x.ok), detail: null, pl: mixed(D.PLACES.length, D.PLACES.findIndex((x) => x.ok)), place: null, rs: mixed(D.REASONS.length, 0), reason: null },
      p4: { rows: mixed(D.PREDICT.length), pred: {}, pr: mixed(D.PROOF.opts.length, D.PROOF.opts.indexOf(D.PROOF.ok)), proof: null },
      p5: { path: [], letter: "", nt: mixedNot(D.NOTICE, (x) => x.ok), notice: [], noticeChecked: false },
      p6: { co: mixed(D.CODES.length), codes: {}, sy: mixedNot(D.SAY, (x) => x.ok), say: [], sayChecked: false },
      p7: { b: D.BUILD7.map((b) => tiles(b.answer, b.traps)) },
      p8: { tails: mixed(D.TAILS.length), q: [{ modal: "", tail: "", typed: "", ok: false }, { modal: "", tail: "", typed: "", ok: false }] },
      p9: { h: mixedNot(D.HELPERS, (x) => !x.bad), j: mixedNot(D.HELPERS, (x) => !x.bad), helper: null, job: null },
      p10: { ln: mixed(D.LINE.opts.length, D.LINE.opts.indexOf(D.LINE.ok)), line: null, id: mixedNot(D.IDEAS, (x) => x.ok), ideas: [], ideasChecked: false, can: [], r1: "", r2: "", rating: 0 }
    };
  }
  let S;
  try { S = JSON.parse(localStorage.getItem(D.STORAGE) || "null"); } catch (e) { S = null; }
  if (!S || !S.p10 || !S.p7) S = fresh();
  const FB = {};
  function save() { try { localStorage.setItem(D.STORAGE, JSON.stringify(S)); } catch (e) {} }

  /* audio */
  function stopAudio() { try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} }
  function speak(t) {
    if (!t || !window.speechSynthesis) return; stopAudio();
    const u = new SpeechSynthesisUtterance(t); u.lang = "en-GB"; u.rate = 0.92;
    const v = speechSynthesis.getVoices() || []; const gb = v.find((x) => /en[-_]GB/i.test(x.lang)) || v.find((x) => /^en/i.test(x.lang)); if (gb) u.voice = gb;
    speechSynthesis.speak(u);
  }
  const sayBtn = (t, lbl) => '<button type="button" class="tc-listen" data-say="' + esc(t) + '" aria-label="Послушать: ' + esc(t) + '">' + icon("volume", 15) + (lbl ? "<span>" + lbl + "</span>" : "") + "</button>";

  /* ---------- page completion ---------- */
  const CHECK = [
    () => S.name.trim().length >= 2,
    () => D.WHO.every((q, i) => S.p2.whoAns[i] === q.ok) && D.GLOSSARY.every((g) => S.p2.gl[g[0]] === g[1]),
    () => S.p3.shadow != null && D.SHADOWS[S.p3.shadow].ok && S.p3.detail != null && D.DETAILS[S.p3.detail].ok && S.p3.place != null && D.PLACES[S.p3.place].ok && S.p3.reason != null && D.REASONS[S.p3.reason].ok,
    () => D.PREDICT.every((p, i) => S.p4.pred[i] === p.ok) && S.p4.proof === D.PROOF.ok,
    () => mazeDone() && S.p5.letter.toUpperCase() === D.MAZE_LETTER && noticeOk() && S.p5.noticeChecked,
    () => D.CODES.every((c) => norm(S.p6.codes[c[1]]) === c[1]) && sayOk() && S.p6.sayChecked,
    () => S.p7.b.every((b) => b.ok),
    () => S.p8.q.every((q) => q.ok),
    () => helperOk(),
    () => S.p10.line === D.LINE.ok && ideasOk() && S.p10.ideasChecked
  ];
  const TASKS = [
    () => [S.name.trim().length >= 2],
    () => [D.WHO.every((q, i) => S.p2.whoAns[i] === q.ok), D.GLOSSARY.every((g) => S.p2.gl[g[0]] === g[1])],
    () => [S.p3.shadow != null && D.SHADOWS[S.p3.shadow].ok && S.p3.detail != null && D.DETAILS[S.p3.detail].ok, S.p3.place != null && D.PLACES[S.p3.place].ok && S.p3.reason != null && D.REASONS[S.p3.reason].ok],
    () => [D.PREDICT.every((p, i) => S.p4.pred[i] === p.ok), S.p4.proof === D.PROOF.ok],
    () => [mazeDone() && S.p5.letter.toUpperCase() === D.MAZE_LETTER, noticeOk() && S.p5.noticeChecked],
    () => [D.CODES.every((c) => norm(S.p6.codes[c[1]]) === c[1]), sayOk() && S.p6.sayChecked],
    () => [S.p7.b.every((b) => b.ok)],
    () => [S.p8.q[0].ok, S.p8.q[1].ok],
    () => [helperOk()],
    () => [S.p10.line === D.LINE.ok, ideasOk() && S.p10.ideasChecked]
  ];
  function mazeDone() { const p = S.p5.path; return p.length > 1 && p[0] === 0 && p[p.length - 1] === 15; }
  function noticeOk() { const want = D.NOTICE.map((n, i) => (n.ok ? i : -1)).filter((i) => i >= 0); return want.length === S.p5.notice.length && want.every((i) => S.p5.notice.includes(i)); }
  function sayOk() { const want = D.SAY.map((n, i) => (n.ok ? i : -1)).filter((i) => i >= 0); return want.length === S.p6.say.length && want.every((i) => S.p6.say.includes(i)); }
  function ideasOk() { return S.p10.ideas.length === 2 && S.p10.ideas.every((i) => D.IDEAS[i].ok); }
  function helperOk() { const h = S.p9.helper, j = S.p9.job; return h != null && j != null && !D.HELPERS[h].bad && h === j; }
  function syncDone() {
    let newly = false;
    CHECK.forEach((fn, i) => { const ok = fn(); const has = S.done.includes(i); if (ok && !has) { S.done.push(i); if (i === S.page) newly = true; } if (!ok && has) S.done = S.done.filter((x) => x !== i); });
    S.done.sort((a, b) => a - b); save();
    if (newly) toast(S.done.length === 10 ? "Все 10 страниц пройдены! Твой код — на странице 10." : "Страница пройдена! Нажми «Дальше».");
  }

  /* ---------- small builders (arena classes) ---------- */
  function choice(o) { // {text, code, sel, square, compact, attrs, state:'ok'|'bad'|'', disabled}
    return '<button type="button" class="choice ' + (o.sel ? "is-selected" : "") + " " + (o.compact ? "is-compact" : "") + (o.state ? " tc-" + o.state : "") + '" aria-pressed="' + !!o.sel + '" ' + (o.attrs || "") + (o.disabled ? " disabled" : "") + '><span class="choice-marker ' + (o.square ? "is-square" : "") + '">' + (o.sel ? icon("check", 13).replace('stroke-width="2"', 'stroke-width="3"') : esc(o.code || "")) + "</span><span>" + esc(o.text) + "</span></button>";
  }
  const why = (ok, t) => (t ? '<p class="tc-why' + (ok ? " is-ok" : "") + '">' + (ok ? "✓ " : "✗ ") + esc(t) + "</p>" : "");
  const fb = (k) => '<div class="tc-fb" id="fb-' + k + '" aria-live="polite">' + (FB[k] ? '<p class="tc-why' + (FB[k].ok ? " is-ok" : "") + '">' + FB[k].html + "</p>" : "") + "</div>";
  const watermark = (n) => '<div class="watermark"><span>@gamify_guru</span><span>' + String(n).padStart(2, "0") + " / 10</span></div>";
  function header(n, label, title) { return '<header class="page-header"><div><span>Shadow School</span><strong>Classroom 13</strong></div><div class="chapter-label"><span>' + String(n).padStart(2, "0") + "</span>" + esc(label) + "</div><h1>" + esc(title) + "</h1></header>"; }
  function story(n) { return '<div class="story-block"><span class="story-label">' + icon("book-open", 15) + " Read " + sayBtn(D.STORY[n]) + "</span><p>" + esc(D.STORY[n]) + "</p></div>"; }
  function photo(src, alt, cap, cls) { return '<div class="story-photo ' + (cls || "") + '"><div class="photo-frame"><img src="images/' + src + '.jpg" width="1536" height="1024" alt="' + esc(alt) + '"></div><p>' + icon("sparkles", 13) + esc(cap) + "</p></div>"; }
  function task(num, title, en, ru, content, done) { return '<div class="task-block is-compact' + (done ? " tc-done" : "") + '"><div class="task-heading"><span>' + (done ? "✓" : num) + "</span><div><h2>" + esc(title) + "</h2><p>" + esc(en) + '</p><p class="tc-ru">' + ru + '</p></div></div><div class="task-content">' + content + "</div></div>"; }
  function tileBuilder(k, b, d) {
    const line = b.picked.map((ti, pos) => '<button type="button" class="tc-tile on" data-un="' + k + '" data-pos="' + pos + '"' + (b.ok ? " disabled" : "") + ">" + esc(b.words[ti]) + "</button>").join("");
    const bank = b.order.map((ti) => (b.picked.includes(ti) ? "" : '<button type="button" class="tc-tile" data-pk="' + k + '" data-tile="' + ti + '"' + (b.ok ? " disabled" : "") + ">" + esc(b.words[ti]) + "</button>")).join("");
    return '<div class="tc-build' + (b.ok ? " is-ok" : "") + '"><p class="tc-ru-line">' + esc(d.ru) + '</p><div class="tc-line">' + (line || '<span class="tc-ph">нажимай на слова по порядку…</span>') + '</div><div class="tc-bank">' + bank + '</div><div class="tc-actions">' + (b.ok ? '<span class="tc-okline">✓ ' + esc(d.answer) + "</span>" + sayBtn(d.answer) : '<button type="button" class="tc-btn" data-bc="' + k + '">Проверить</button><button type="button" class="tc-btn ghost" data-bx="' + k + '">Очистить</button>') + "</div>" + fb("b" + k) + "</div>";
  }

  /* ---------- pages ---------- */
  function page1() {
    return '<article class="workbook-page cover-page"><img class="cover-image" alt="Мира и живой мелок Коул у доски, освещённой луной, в классе 13" src="images/midnight-classroom.jpg"><div class="cover-shade"></div><header class="cover-header"><span>Shadow School</span><i></i>Classroom 13</header><div class="cover-copy"><span class="cover-kicker">An interactive A2 quest</span><h1>The Midnight<br>Chalkboard</h1><p>A quest about <strong>must</strong>, <strong>might</strong>, <strong>could</strong> and <strong>can\'t</strong>.</p><p class="tc-cover-ru">' + D.INTRO_RU + '</p><button type="button" class="cover-cta screen-only" id="beginBtn">Open the classroom ' + icon("arrow-right", 18) + '</button></div><div class="cover-fields"><label>Name<input id="fName" placeholder="Your name" value="' + esc(S.name) + '"></label><label>Class<input id="fClass" placeholder="Class" value="' + esc(S.cls) + '"></label><label>Date<input id="fDate" type="date" value="' + esc(S.date) + '"></label><p class="tc-cover-hint" id="nameHint">' + (S.name.trim().length >= 2 ? "✓ Привет, " + esc(S.name.trim()) + "! Нажми «Open the classroom»." : "Напиши своё имя (Name) — так страница 1 засчитается.") + "</p></div>" + watermark(1) + "</article>";
  }
  function page2() {
    const st = S.p2;
    const who = D.WHO.map((q, i) => { const a = st.whoAns[i], right = a === q.ok; return '<fieldset class="mini-question"><legend><b>' + (i + 1) + "</b>" + esc(q.q) + " " + sayBtn(q.q) + "</legend><div>" + st.who[i].map((oi, pos) => { const t = q.opts[oi]; return choice({ text: t, code: L(pos), sel: a === t, compact: true, state: a === t ? (right ? "ok" : "bad") : "", disabled: right, attrs: 'data-who="' + i + '" data-v="' + esc(t) + '"' }); }).join("") + "</div>" + (a ? why(right, right ? "Верно!" : q.why) : "") + "</fieldset>"; }).join("");
    const gl = st.glOrder.map((gi) => { const [w, m] = D.GLOSSARY[gi]; const v = st.gl[w] || ""; const right = v === m; return '<label class="' + (v ? (right ? "tc-ok" : "tc-bad") : "") + '"><strong>' + esc(w) + " " + sayBtn(w) + '</strong><select data-gl="' + esc(w) + '"' + (right ? " disabled" : "") + '><option value="">Choose…</option>' + st.glOpts.map((o) => '<option value="' + esc(o) + '"' + (v === o ? " selected" : "") + ">" + esc(o) + "</option>").join("") + "</select>" + (v && !right ? '<small class="tc-mini">✗ Не то значение. Подумай ещё: ' + esc(w) + " — это…?</small>" : "") + "</label>"; }).join("");
    const t = TASKS[1]();
    return '<article class="workbook-page">' + header(2, "Meet the detectives", "Mira and Coal") + '<p class="tc-howto">' + esc(D.HOWTO_RU) + '</p><section class="portrait-strip"><div class="portrait portrait-mira"><img alt="Мира Лин" src="images/midnight-classroom.jpg"><span><strong>Mira Leen</strong>Curious · stubborn · honest</span></div><div class="portrait portrait-coal"><img alt="Коул — живой мелок" src="images/locked-desk.jpg"><span><strong>Coal</strong>Fast clues · clouds of dust</span></div><div class="mini-map" aria-label="Карта квеста: коридор, парта, архив, экзамен"><div class="map-line"></div>' + ["Corridor", "Desk", "Archive", "Exam"].map((c) => "<span><i></i>" + c + "</span>").join("") + "</div></section>" + story(2) +
      '<div class="two-task-columns">' + task(1, "Who is who?", "Circle the correct answer. The first answer is not always right.", "Прочитай текст и выбери правильный ответ на каждый вопрос.", '<div class="question-list">' + who + "</div>", t[0]) + task(2, "Mini-glossary", "Match the word and the meaning. Choose one meaning.", "Подбери к каждому слову его значение из списка.", '<div class="glossary-list">' + gl + "</div>", t[1]) + "</div>" + watermark(2) + "</article>";
  }
  function page3() {
    const st = S.p3, t = TASKS[2]();
    const shRight = st.shadow != null && D.SHADOWS[st.shadow].ok;
    const shadows = st.sh.map((si, pos) => { const s = D.SHADOWS[si]; const sel = st.shadow === si; return '<button type="button" class="' + (sel ? "is-selected" : "") + (sel ? (s.ok ? " tc-ok" : " tc-bad") : "") + '" data-shadow="' + si + '" aria-pressed="' + sel + '"' + (shRight ? " disabled" : "") + "><span>" + icon(s.icon, 34).replace('stroke-width="2"', 'stroke-width="1.5"') + "</span><b>" + L(pos) + "</b><small>" + esc(s.label) + "</small></button>"; }).join("");
    const detRight = st.detail != null && D.DETAILS[st.detail].ok;
    const det = st.det.map((di) => { const d = D.DETAILS[di]; return choice({ text: d.t, code: L(st.det.indexOf(di)), sel: st.detail === di, compact: true, state: st.detail === di ? (d.ok ? "ok" : "bad") : "", disabled: detRight, attrs: 'data-detail="' + di + '"' }); }).join("");
    const plRight = st.place != null && D.PLACES[st.place].ok;
    const pl = st.pl.map((pi, pos) => { const p = D.PLACES[pi]; return choice({ text: p.t, code: L(pos), sel: st.place === pi, compact: true, state: st.place === pi ? (p.ok ? "ok" : "bad") : "", disabled: plRight, attrs: 'data-place="' + pi + '"' }); }).join("");
    const rsRight = st.reason != null && D.REASONS[st.reason].ok;
    const rs = st.rs.map((ri, pos) => { const r = D.REASONS[ri]; return choice({ text: r.t, code: String(pos + 1), sel: st.reason === ri, compact: true, state: st.reason === ri ? (r.ok ? "ok" : "bad") : "", disabled: rsRight, attrs: 'data-reason="' + ri + '"' }); }).join("");
    return '<article class="workbook-page">' + header(3, "A message appears", "The first message") + '<div class="feature-row">' + photo("midnight-classroom", "На доске появляется надпись «Finish my last lesson»", "The chalk moves. Nobody holds it.") + story(3) + "</div>" +
      task(1, "Hero silhouette", "Look at the six shadows. Circle Mira’s shadow. Then choose one detail you can see.", "Найди тень Миры среди шести. Потом выбери одну деталь, которая у неё точно есть.", '<div class="shadow-grid">' + shadows + "</div>" + (st.shadow != null ? why(shRight, shRight ? "Да, это Мира!" : D.SHADOW_WHY) : "") + '<div class="inline-answer"><span>One detail I can see:</span>' + det + "</div>" + (st.detail != null ? why(detRight, detRight ? "Верно, это у Миры есть." : D.DETAIL_WHY) : ""), t[0]) +
      task(2, "Secret place", "The map is not full. Circle one new school place. Then circle the best reason.", "На карте не хватает одного места. Выбери новую комнату школы, где звонит колокол, и лучшую причину.", '<div class="place-options">' + pl + "</div>" + (st.place != null ? why(plRight, plRight ? "Да! Колокол звонит в полночь." : D.PLACES[st.place].why) : "") + '<div class="reason-options">' + rs + "</div>" + (st.reason != null ? why(rsRight, rsRight ? "Верно." : D.REASONS[st.reason].why) : ""), t[1]) + watermark(3) + "</article>";
  }
  function page4() {
    const st = S.p4, t = TASKS[3]();
    const rows = st.rows.map((ri, pos) => { const p = D.PREDICT[ri], a = st.pred[ri], right = a === p.ok; return "<div><span><b>" + (pos + 1) + "</b>" + esc(p.t) + "</span><div>" + ["yes", "no"].map((v) => choice({ text: v === "yes" ? "Yes" : "No", code: v === "yes" ? "Y" : "N", sel: a === v, compact: true, state: a === v ? (right ? "ok" : "bad") : "", disabled: right, attrs: 'data-pred="' + ri + '" data-v="' + v + '"' })).join("") + "</div>" + (a ? why(right, p.why) : "") + "</div>"; }).join("");
    const pr = st.pr.map((oi, pos) => { const o = D.PROOF.opts[oi]; const sel = st.proof === o, right = st.proof === D.PROOF.ok; return choice({ text: o, code: L(pos), sel, compact: true, state: sel ? (o === D.PROOF.ok ? "ok" : "bad") : "", disabled: right, attrs: 'data-proof="' + esc(o) + '"' }); }).join("");
    return '<article class="workbook-page">' + header(4, "Clue one", "The North Corridor") + photo("north-corridor", "Мира и Коул в Северном коридоре у портрета мистера Грея", "Footprints, a portrait and one ring of the bell.", "wide-photo") + story(4) +
      '<div class="two-task-columns balanced">' + task(1, "Expectation map", "What can happen next in this story? Tick yes or no.", "Что может случиться дальше в этой тихой истории? Отметь Yes или No для каждой строки.", '<div class="yes-no-list">' + rows + "</div>", t[0]) +
      task(2, "Find the proof", "“Mira does not take Coal’s first must.” Circle the sentence that proves it.", "Мира не соглашается с первым «must» Коула. Найди предложение-доказательство.", '<div class="stacked-choices">' + pr + "</div>" + (st.proof ? why(st.proof === D.PROOF.ok, st.proof === D.PROOF.ok ? "Да, это доказательство." : D.PROOF.why) : ""), t[1]) + "</div>" + watermark(4) + "</article>";
  }
  function page5() {
    const st = S.p5, t = TASKS[4]();
    const done = mazeDone();
    const maze = D.MAZE.map((w, i) => { const on = st.path.includes(i); return '<button type="button" class="' + (on ? "is-selected" : "") + (i === 0 ? " tc-start" : "") + (i === 15 ? " tc-finish" : "") + '" data-maze="' + i + '" aria-pressed="' + on + '"' + (done ? " disabled" : "") + ">" + esc(w) + "</button>"; }).join("");
    const letterOk = st.letter.toUpperCase() === D.MAZE_LETTER;
    const nt = st.nt.map((ni, pos) => { const n = D.NOTICE[ni], sel = st.notice.includes(ni); const state = st.noticeChecked && sel ? (n.ok ? "ok" : "bad") : ""; return choice({ text: n.t, code: L(pos), sel, square: true, compact: true, state, disabled: st.noticeChecked && noticeOk(), attrs: 'data-notice="' + ni + '"' }); }).join("");
    return '<article class="workbook-page">' + header(5, "Clue two", "The locked desk") + '<div class="feature-row desk-feature">' + photo("locked-desk", "Мира и Коул разглядывают старую запертую парту", "Tick, tick. The keyhole is small.") + story(5) + "</div>" +
      '<div class="two-task-columns balanced">' + task(1, "Word maze", "Make a path from Start (top left) to Finish (bottom right). Step only to a box next to yours. Use only school and mystery words.", "Проложи путь от Start (левый верхний угол) до Finish (правый нижний), шагая в соседнюю клетку (вверх, вниз, вправо, влево). Наступать можно только на школьные и «детективные» слова. Нажми на последнюю клетку пути, чтобы отменить шаг.", '<div class="maze-labels"><span>Start ↖</span><span>Finish ↘</span></div><div class="word-maze">' + maze + "</div>" + fb("maze") + '<div class="tc-actions"><button type="button" class="tc-btn ghost" id="mazeReset"' + (done ? " disabled" : "") + '>Начать путь заново</button></div><label class="single-letter' + (st.letter ? (letterOk ? " tc-ok" : " tc-bad") : "") + '">First letter of the last word <input id="mazeLetter" maxlength="1" aria-label="First letter of the last word" value="' + esc(st.letter) + '"' + (letterOk && done ? " disabled" : "") + "></label>" + (st.letter && !letterOk ? why(false, "Посмотри на последнее слово пути — в клетке Finish.") : ""), t[0]) +
      task(2, "What does Mira notice?", "Circle what Mira hears or sees. Do not circle things that are not in the text. Then press Check.", "Отметь всё, что Мира слышит или видит (несколько ответов). Не отмечай то, чего нет в тексте. Потом нажми «Проверить».", '<div class="stacked-choices">' + nt + '</div><div class="tc-actions"><button type="button" class="tc-btn" id="noticeCheck"' + (st.noticeChecked && noticeOk() ? " disabled" : "") + ">Проверить</button></div>" + fb("notice"), t[1]) + "</div>" + watermark(5) + "</article>";
  }
  function page6() {
    const st = S.p6, t = TASKS[5]();
    const codes = st.co.map((ci) => { const [c, w] = D.CODES[ci]; const v = st.codes[w] || "", ok = norm(v) === w; return '<label class="' + (v.length >= w.length ? (ok ? "tc-ok" : "tc-bad") : "") + '"><span>' + c + '</span><input data-code="' + w + '" maxlength="' + w.length + '" aria-label="Decode ' + c + '" placeholder="' + w.length + ' letters" value="' + esc(v) + '"' + (ok ? " disabled" : "") + ">" + "</label>"; }).join("");
    const sy = st.sy.map((si, pos) => { const s = D.SAY[si], sel = st.say.includes(si); return choice({ text: s.t, code: L(pos), sel, square: true, state: st.sayChecked && sel ? (s.ok ? "ok" : "bad") : "", disabled: st.sayChecked && sayOk(), attrs: 'data-say-opt="' + si + '"' }); }).join("");
    return '<article class="workbook-page">' + header(6, "The weak clue", "The archive") + '<section class="archive-visual"><img alt="Старый школьный архив и записка-улика Миры" src="images/locked-desk.jpg"><div class="archive-note"><small>Old exam · 1954</small><strong>Finish my<br>last lesson.</strong><span>A request is not a name.</span></div></section>' + story(6) +
      '<div class="two-task-columns balanced">' + task(1, "Secret labels", "Use the code: 1 = A, 2 = B … 26 = Z. Write the word.", "Расшифруй слова: 1 = A, 2 = B … 26 = Z. Напиши каждое слово английскими буквами — рамка станет зелёной.", '<div class="code-list">' + codes + "</div>" + fb("codes"), t[0]) +
      task(2, "Say it", "Which words does Mira use when the door opens again? Circle them, press Check, then say them to your teacher.", "Какие слова говорит Мира, когда дверь снова открывается? Отметь все верные, нажми «Проверить» и произнеси их вслух.", '<div class="say-options">' + sy + '</div><div class="tc-actions"><button type="button" class="tc-btn" id="sayCheck"' + (st.sayChecked && sayOk() ? " disabled" : "") + ">Проверить</button>" + sayBtn("I am not sure. It could be Mr Grey. It might be someone who needs help.", "Послушать Миру") + "</div>" + fb("say") + '<div class="quiet-note">' + icon("circle-question-mark", 26) + "<p><strong>A strong detective can pause.</strong>Mira does not have to make a quick guess.</p></div>", t[1]) + "</div>" + watermark(6) + "</article>";
  }
  function page7() {
    const st = S.p7, t = TASKS[6]();
    const lines = D.BUILD7.map((b, i) => "<p><span>" + (i + 1) + "</span>" + (st.b[i].ok ? esc(b.answer) + " " + sayBtn(b.answer) : "<strong>_____</strong>") + "</p>").join("");
    return '<article class="workbook-page exam-page">' + header(7, "The final clue", "The midnight exam") + '<section class="exam-visual"><img alt="Полуночная задача на доске" src="images/midnight-classroom.jpg"><div class="chalk-equation"><span>7</span><i>+</i><span>?</span><i>=</i><span>13</span></div></section>' + story(7) +
      task(1, "Make the sentence", "The words are mixed. Put them in order. Choose the best modal: must / might / can’t.", "Слова перепутаны. Собери предложение по порядку. В каждом наборе есть лишние модальные глаголы — выбери тот, что подходит к уликам.", '<div class="tc-build-list">' + st.b.map((b, i) => tileBuilder(i, b, D.BUILD7[i])).join("") + "</div>", t[0]) +
      task(2, "Speak", "Read your three sentences with your teacher. Speak slowly and clearly.", "Прочитай свои три предложения вслух учителю — медленно и чётко. Кнопка 🔊 поможет с произношением.", '<div class="speaking-lines">' + lines + "</div>", t[0]) + watermark(7) + "</article>";
  }
  function page8() {
    const st = S.p8, t = TASKS[7]();
    const qs = [0, 1].map((qi) => {
      const q = st.q[qi]; const built = (q.modal || "_____") + " it be " + (q.tail || "________________?");
      return '<fieldset class="' + (q.ok ? "tc-done" : "") + '"><legend>Question ' + (qi + 1) + (q.ok ? " ✓" : "") + '</legend><div class="modal-picker">' + D.MODALS.map((m) => choice({ text: m, code: m === "Can’t" ? "K" : m === "Might" ? "I" : m[0], sel: q.modal === m, compact: true, disabled: q.ok, attrs: 'data-qm="' + qi + '" data-v="' + esc(m) + '"' })).join("") + '</div><div class="tail-picker">' + st.tails.map((ti) => { const tl = D.TAILS[ti].t; return choice({ text: tl, code: "", sel: q.tail === tl, compact: true, disabled: q.ok, attrs: 'data-qt="' + qi + '" data-v="' + esc(tl) + '"' }); }).join("") + '</div><div class="built-question"><span>' + esc(q.modal || "_____") + " it be</span><strong>" + esc(q.tail || "________________?") + "</strong>" + (q.ok ? sayBtn(built) : "") + '</div><label class="tc-type">Write your question: <input data-qtype="' + qi + '" value="' + esc(q.typed) + '" placeholder="Type your question…"' + (q.ok ? " disabled" : "") + '></label><div class="tc-actions">' + (q.ok ? "" : '<button type="button" class="tc-btn" data-qcheck="' + qi + '">Проверить</button>') + "</div>" + fb("q" + qi) + "</fieldset>";
    }).join("");
    return '<article class="workbook-page question-page">' + header(8, "An honest question", "A question for Mira") + '<div class="feature-row question-feature">' + photo("morning-classroom", "Мира думает над блокнотом", "Coal waits. He does not rush.") + "<div>" + story(8) + '<div class="question-model"><small>Question model</small><strong>Must / Might / Could / Can’t + it + be + … ?</strong></div></div></div>' +
      task(1, "Ask the hero", "Make two different honest questions that fit the clues. Choose a modal and a tail, then write the whole question.", "Составь два разных честных вопроса, которые подходят к уликам (не про монстров!). Выбери модальный глагол и окончание, а потом напиши весь вопрос сам(а) в строке.", '<div class="question-builders">' + qs + "</div>", t[0] && t[1]) + watermark(8) + "</article>";
  }
  function page9() {
    const st = S.p9, t = TASKS[8]();
    const ok = helperOk();
    const hs = st.h.map((hi, pos) => choice({ text: D.HELPERS[hi].t, code: L(pos), sel: st.helper === hi, disabled: ok, attrs: 'data-helper="' + hi + '"' })).join("");
    const js = st.j.map((ji, pos) => choice({ text: D.HELPERS[ji].job, code: String(pos + 1), sel: st.job === ji, disabled: ok, attrs: 'data-job="' + ji + '"' })).join("");
    let msg = "";
    if (st.helper != null && D.HELPERS[st.helper].bad) msg = why(false, D.HELPERS[st.helper].bad);
    else if (st.helper != null && st.job != null) msg = ok ? why(true, "Отличный помощник: " + D.HELPERS[st.helper].t + " — " + D.HELPERS[st.helper].job + ".") : why(false, "Эта работа не подходит. Что умеет " + D.HELPERS[st.helper].t + "? Выбери другую работу.");
    return '<article class="workbook-page morning-page">' + header(9, "The school wakes", "Morning") + photo("morning-classroom", "Мира утром в обычном классе", "Coal is a normal piece of chalk again.", "wide-photo") + story(9) +
      task(1, "A helper for Mira", "Coal is chalk again. Circle one new helper that can help a detective, and the job that fits it.", "Коул снова обычный мел. Выбери нового помощника, который поможет детективу, и подходящую ему работу.", '<div class="helper-grid"><fieldset><legend>Choose a helper</legend>' + hs + "</fieldset><fieldset><legend>Choose a job</legend>" + js + "</fieldset></div>" + msg, t[0]) + watermark(9) + "</article>";
  }
  function page10() {
    const st = S.p10, t = TASKS[9]();
    const lnRight = st.line === D.LINE.ok;
    const ln = st.ln.map((oi, pos) => { const o = D.LINE.opts[oi]; return choice({ text: o, code: L(pos), sel: st.line === o, state: st.line === o ? (lnRight ? "ok" : "bad") : "", disabled: lnRight, attrs: 'data-line="' + esc(o) + '"' }); }).join("");
    const ids = st.id.map((ii) => { const it = D.IDEAS[ii], sel = st.ideas.includes(ii); return choice({ text: it.t, square: true, sel, state: st.ideasChecked && sel ? (it.ok ? "ok" : "bad") : "", disabled: st.ideasChecked && ideasOk(), attrs: 'data-idea="' + ii + '"' }); }).join("");
    const all = S.done.length === 10 || (S.done.length === 9 && !S.done.includes(9) && CHECK[9]());
    const left = D.PAGES.map((p, i) => (S.done.includes(i) ? null : i)).filter((i) => i != null);
    return '<article class="workbook-page">' + header(10, "Take it with you", "Think again") + '<section class="lesson-notebook"><div class="notebook-ring"><span></span><span></span><span></span><span></span></div><div class="notebook-page"><small>Mira’s notebook</small><p><strong>Strong clues</strong><i></i>must</p><p><strong>Some clues</strong><i></i>might / could</p><p><strong>No way</strong><i></i>can’t</p><blockquote>“I am not sure” is OK.</blockquote></div><div class="notebook-sketch">' + icon("moon", 64).replace('stroke-width="2"', 'stroke-width="1"') + "<span>knowledge</span><i></i> <span>a guess</span></div></section>" +
      task(1, "A new situation", "Read the new situation. Circle Mira’s best line.", "Прочитай новую ситуацию. Что бы сказала Мира? Выбери лучшую фразу.", '<div class="situation">' + icon("footprints", 22) + "<p>You see a wet umbrella by the classroom door. Your friend says, “It must be raining in the hall!” " + sayBtn("You see a wet umbrella by the classroom door. Your friend says, It must be raining in the hall!") + '</p></div><div class="stacked-choices four-grid">' + ln + "</div>" + (st.line ? why(lnRight, lnRight ? "Да, так сказала бы Мира." : D.LINE.why) : ""), t[0]) +
      task(2, "The end of the story", "Circle two ideas that fit the end of the story. Then press Check.", "Отметь две идеи, которые подходят к концу истории, и нажми «Проверить».", '<div class="idea-row">' + ids + '</div><div class="tc-actions"><button type="button" class="tc-btn" id="ideasCheck"' + (st.ideasChecked && ideasOk() ? " disabled" : "") + ">Проверить</button></div>" + fb("ideas"), t[1]) +
      '<section class="final-check"><div><small>Today I can use</small><strong>Choose all the words you can use with confidence.</strong><span class="tc-ru">Отметь слова, которые ты уже уверенно используешь.</span></div><div>' + D.CAN.map((w) => choice({ text: w, square: true, compact: true, sel: st.can.includes(w), attrs: 'data-can="' + esc(w) + '"' })).join("") + "</div></section>" +
      '<section class="tc-reflect"><h2>Рефлексия</h2><label for="r1">' + esc(D.REFLECT.q1) + '</label><textarea id="r1" rows="2">' + esc(st.r1) + '</textarea><label for="r2">' + esc(D.REFLECT.q2) + '</label><textarea id="r2" rows="2">' + esc(st.r2) + '</textarea><p class="tc-lbl">Оцени урок:</p><div class="tc-stars" role="radiogroup" aria-label="Оценка урока">' + [1, 2, 3, 4, 5].map((n) => '<button type="button" class="' + (n <= st.rating ? "on" : "") + '" data-star="' + n + '" role="radio" aria-checked="' + (n === st.rating) + '" aria-label="' + n + ' из 5">★</button>').join("") + "</div></section>" +
      '<section class="tc-ending' + (all ? "" : " is-locked") + '" id="ending"><small>Classroom 13 · Case closed</small>' + (all ? '<strong>Your detective code</strong><p class="tc-code">' + esc(D.CODE) + '</p><p>Покажи этот код учителю. Мира закончила последний урок мистера Грея — и ты тоже!</p>' : "<strong>Код пока скрыт</strong><p>Пройди все страницы, чтобы получить код. Осталось: " + left.map((i) => '<button type="button" class="tc-link" data-go="' + i + '">' + (i + 1) + " · " + esc(D.PAGES[i].ru) + "</button>").join(", ") + ".</p>") + '<div class="tc-actions"><button type="button" class="tc-btn ghost" data-reset>↺ Начать заново</button></div></section>' +
      '<div class="closing-line">' + icon("key-round", 20) + "<span>A strong answer needs strong clues.</span></div>" + watermark(10) + "</article>";
  }
  const PAGES = [page1, page2, page3, page4, page5, page6, page7, page8, page9, page10];

  /* ---------- shell ---------- */
  function shell() {
    const pct = S.done.length * 10, p = S.page;
    const nav = (drawer) => D.PAGES.map((pg, i) => drawer
      ? '<button type="button" class="' + (p === i ? "is-current" : "") + '" data-go="' + i + '"><span>' + String(i + 1).padStart(2, "0") + "</span><strong>" + esc(pg.title) + "</strong>" + (S.done.includes(i) ? icon("circle-check", 17) : "") + "</button>"
      : '<button type="button" class="' + (p === i ? "is-current" : "") + '"' + (p === i ? ' aria-current="page"' : "") + ' data-go="' + i + '"><span class="chapter-dot ' + (S.done.includes(i) ? "is-done" : "") + '">' + (S.done.includes(i) ? icon("check", 12) : i + 1) + "</span><span><small>" + esc(pg.short) + "</small><strong>" + esc(pg.title) + "</strong></span></button>").join("");
    const ntask = TASKS[p]().length, nok = TASKS[p]().filter(Boolean).length, pageDone = S.done.includes(p);
    return '<div class="app-shell"><aside class="quest-sidebar" aria-label="Страницы тетради"><div class="sidebar-brand"><div class="brand-mark">' + icon("moon", 20).replace('stroke-width="2"', 'stroke-width="1.8"') + '</div><div><span>Shadow School</span><strong>Classroom 13</strong></div></div><div class="journey-heading"><span>Your night journey</span><span>' + pct + '%</span></div><div class="progress-track" aria-label="Пройдено ' + pct + '%"><span style="width:' + pct + '%"></span></div><nav class="chapter-nav">' + nav(false) + '</nav><div class="sidebar-footer">' + icon("book-open", 16) + '<span>A2 English · ages 12–13</span><button type="button" class="tc-side-reset" data-reset>↺ Начать заново</button></div></aside>' +
      '<header class="mobile-header"><button type="button" class="icon-button" id="openDrawer" aria-label="Открыть содержание">' + icon("menu", 21) + "</button><div><small>Shadow School</small><strong>" + esc(D.PAGES[p].title) + '</strong></div><span class="mobile-count">' + (p + 1) + "/10</span></header>" +
      (drawerOpen ? '<div class="mobile-drawer" role="dialog" aria-modal="true" aria-label="Содержание"><button type="button" class="drawer-backdrop" id="closeDrawer2" aria-label="Закрыть"></button><div class="drawer-panel"><div class="drawer-title"><div><small>The Midnight Chalkboard</small><strong>Contents · ' + pct + '%</strong></div><button type="button" class="icon-button" id="closeDrawer" aria-label="Закрыть">' + icon("x", 20) + "</button></div><nav>" + nav(true) + '</nav><button type="button" class="tc-side-reset" data-reset>↺ Начать заново</button></div></div>' : "") +
      '<main class="workbook-stage"><div class="stage-toolbar screen-only"><div class="crumb"><span>Workbook</span><i></i>Page ' + (p + 1) + ' of 10</div><div class="tc-tools"><button type="button" data-reset>' + icon("rotate", 16) + ' Начать заново</button><button type="button" id="printBtn">' + icon("printer", 16) + ' Print workbook</button></div></div><div class="pages-stack">' +
      PAGES.map((fn, i) => '<div class="screen-page ' + (i === p ? "is-active" : "") + '">' + (i === p || printing ? fn() : "") + "</div>").join("") + "</div></main>" +
      '<footer class="page-controls screen-only"><button type="button" class="control-secondary" id="prevBtn"' + (p === 0 ? " disabled" : "") + ">" + icon("arrow-left", 18) + ' <span>Назад</span></button><div class="answer-status"><span>Заданий решено: ' + nok + " / " + ntask + '</span><button type="button" class="' + (pageDone ? "is-saved" : "") + '" disabled aria-live="polite">' + (pageDone ? icon("check", 17) + "Страница пройдена" : icon("save", 17) + "Не пройдена") + '</button></div><button type="button" class="control-primary" id="nextBtn"' + (p === 9 ? " disabled" : "") + "><span>Дальше</span> " + icon("arrow-right", 18) + "</button></footer>" +
      (toastMsg ? '<div class="save-toast">' + icon("circle-check", 18) + " " + esc(toastMsg) + "</div>" : "") + "</div>";
  }
  let drawerOpen = false, toastMsg = "", printing = false;
  function toast(m) { toastMsg = m; later(() => { toastMsg = ""; const t = $(".save-toast"); if (t) t.remove(); }, 2600); }
  function render(keepScroll) { const y = window.scrollY; $("#root").innerHTML = shell(); if (keepScroll) window.scrollTo(0, y); }
  function go(i) { stopAudio(); S.page = Math.max(0, Math.min(9, i)); drawerOpen = false; save(); render(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function update() { syncDone(); render(true); }
  function setFB(k, ok, html) { FB[k] = { ok, html }; }

  function resetAll() {
    if (!window.confirm("Начать урок заново? Все ответы, имя, рефлексия и код сотрутся, а варианты ответов перемешаются.")) return;
    stopAudio(); timers.forEach((id) => clearTimeout(id)); timers.clear(); toastMsg = "";
    try { localStorage.removeItem(D.STORAGE); } catch (e) {}
    Object.keys(FB).forEach((k) => delete FB[k]);
    S = fresh(); drawerOpen = false; save(); render(); window.scrollTo(0, 0);
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset;
    if (d.say !== undefined) { speak(d.say); return; }
    if (d.reset !== undefined) { resetAll(); return; }
    if (d.go !== undefined) { go(+d.go); return; }
    if (b.id === "openDrawer") { drawerOpen = true; render(true); return; }
    if (b.id === "closeDrawer" || b.id === "closeDrawer2") { drawerOpen = false; render(true); return; }
    if (b.id === "prevBtn") return go(S.page - 1);
    if (b.id === "nextBtn") return go(S.page + 1);
    if (b.id === "beginBtn") return go(1);
    if (b.id === "printBtn") { printing = true; render(true); later(() => { window.print(); printing = false; render(true); }, 50); return; }
    if (d.who !== undefined) { S.p2.whoAns[d.who] = d.v; return update(); }
    if (d.shadow !== undefined) { S.p3.shadow = +d.shadow; return update(); }
    if (d.detail !== undefined) { S.p3.detail = +d.detail; return update(); }
    if (d.place !== undefined) { S.p3.place = +d.place; return update(); }
    if (d.reason !== undefined) { S.p3.reason = +d.reason; return update(); }
    if (d.pred !== undefined) { S.p4.pred[d.pred] = d.v; return update(); }
    if (d.proof !== undefined) { S.p4.proof = d.proof; return update(); }
    if (d.maze !== undefined) {
      const i = +d.maze, p = S.p5.path, w = D.MAZE[i];
      if (p.length && p[p.length - 1] === i) { p.pop(); delete FB.maze; return update(); }
      if (p.includes(i)) { setFB("maze", false, "Эта клетка уже в пути. Чтобы вернуться, нажимай на последнюю клетку пути."); return update(); }
      if (!p.length && i !== 0) { setFB("maze", false, "Начни со Start — левой верхней клетки «classroom»."); return update(); }
      if (p.length) { const a = p[p.length - 1]; const adj = (Math.abs(a - i) === 4) || (Math.abs(a - i) === 1 && Math.floor(a / 4) === Math.floor(i / 4)); if (!adj) { setFB("maze", false, "Шагать можно только в соседнюю клетку: вверх, вниз, вправо или влево."); return update(); } }
      if (!D.MAZE_SAFE.includes(w)) { setFB("maze", false, "«" + esc(w) + "» — слово-ловушка: оно не про школу и не про тайну. Обойди его."); return update(); }
      p.push(i); if (i === 15) setFB("maze", true, "Ты дошёл(ла) до Finish! Теперь напиши первую букву последнего слова."); else delete FB.maze;
      return update();
    }
    if (b.id === "mazeReset") { S.p5.path = []; delete FB.maze; return update(); }
    if (d.notice !== undefined) { const i = +d.notice, a = S.p5.notice; S.p5.notice = a.includes(i) ? a.filter((x) => x !== i) : a.concat(i); S.p5.noticeChecked = false; delete FB.notice; return update(); }
    if (b.id === "noticeCheck") {
      S.p5.noticeChecked = true; const wrong = S.p5.notice.filter((i) => !D.NOTICE[i].ok); const missing = D.NOTICE.filter((n, i) => n.ok && !S.p5.notice.includes(i)).length;
      if (noticeOk()) setFB("notice", true, "Верно! Мира слышит tick-tick и видит маленькую парту, замочную скважину и пыль от Коула.");
      else setFB("notice", false, (wrong.length ? wrong.map((i) => esc(D.NOTICE[i].why)).join(" ") + " " : "") + (missing ? "Отмечено не всё, что есть в тексте (не хватает: " + missing + "). Перечитай историю." : ""));
      return update();
    }
    if (d.sayOpt !== undefined) { const i = +d.sayOpt, a = S.p6.say; S.p6.say = a.includes(i) ? a.filter((x) => x !== i) : a.concat(i); S.p6.sayChecked = false; delete FB.say; return update(); }
    if (b.id === "sayCheck") {
      S.p6.sayChecked = true; const wrong = S.p6.say.filter((i) => !D.SAY[i].ok);
      if (sayOk()) setFB("say", true, "Да! «I am not sure» и «could / might» — честные слова детектива. Скажи их вслух.");
      else setFB("say", false, (wrong.length ? wrong.map((i) => esc(D.SAY[i].why)).join(" ") + " " : "") + (S.p6.say.filter((i) => D.SAY[i].ok).length < 2 ? "Верных ответов два. Перечитай, что говорит Мира перед тем, как дверь открывается." : ""));
      return update();
    }
    if (d.pk !== undefined) { const t = S.p7.b[+d.pk]; t.picked.push(+d.tile); delete FB["b" + d.pk]; return update(); }
    if (d.un !== undefined) { S.p7.b[+d.un].picked.splice(+d.pos, 1); return update(); }
    if (d.bx !== undefined) { S.p7.b[+d.bx].picked = []; delete FB["b" + d.bx]; return update(); }
    if (d.bc !== undefined) {
      const k = +d.bc, t = S.p7.b[k], bd = D.BUILD7[k]; const got = t.picked.map((i) => t.words[i]).join(" ");
      if (got === bd.answer) { t.ok = true; setFB("b" + k, true, "Верно!"); }
      else { const trap = t.picked.map((i) => t.words[i]).find((w) => bd.traps.includes(w)); setFB("b" + k, false, trap ? "«" + esc(trap) + "» не подходит. " + esc(bd.why) : t.picked.length < bd.answer.split(" ").length ? "Не хватает слов — собери всё предложение." : "Порядок слов не тот. Начни с того, КТО (The writer / It / The phantom), потом модальный глагол."); }
      return update();
    }
    if (d.qm !== undefined) { S.p8.q[+d.qm].modal = d.v; delete FB["q" + d.qm]; return update(); }
    if (d.qt !== undefined) { S.p8.q[+d.qt].tail = d.v; delete FB["q" + d.qt]; return update(); }
    if (d.qcheck !== undefined) {
      const qi = +d.qcheck, q = S.p8.q[qi], other = S.p8.q[1 - qi]; let msg = "";
      if (!q.modal || !q.tail) msg = "Сначала выбери модальный глагол и окончание вопроса.";
      else if (D.MODAL_WHY[q.modal]) msg = D.MODAL_WHY[q.modal];
      else if (!D.TAILS.find((x) => x.t === q.tail).ok) msg = D.TAILS.find((x) => x.t === q.tail).why;
      else if (other.ok && other.tail === q.tail) msg = "Этот вопрос уже есть. Второй вопрос должен быть про другое.";
      else if (norm(q.typed) !== norm(q.modal + " it be " + q.tail)) msg = "Напиши в строке весь вопрос: «" + esc(q.modal) + " it be " + esc(q.tail) + "» — с вопросительным знаком.";
      if (msg) setFB("q" + qi, false, msg); else { q.ok = true; setFB("q" + qi, true, "Честный вопрос, который подходит к уликам!"); }
      return update();
    }
    if (d.helper !== undefined) { S.p9.helper = +d.helper; return update(); }
    if (d.job !== undefined) { S.p9.job = +d.job; return update(); }
    if (d.line !== undefined) { S.p10.line = d.line; return update(); }
    if (d.idea !== undefined) { const i = +d.idea, a = S.p10.ideas; S.p10.ideas = a.includes(i) ? a.filter((x) => x !== i) : a.length >= 2 ? a : a.concat(i); S.p10.ideasChecked = false; delete FB.ideas; return update(); }
    if (b.id === "ideasCheck") {
      S.p10.ideasChecked = true; const wrong = S.p10.ideas.filter((i) => !D.IDEAS[i].ok);
      if (ideasOk()) setFB("ideas", true, "Верно! Так заканчивается история Миры.");
      else setFB("ideas", false, S.p10.ideas.length < 2 ? "Отметь две идеи." : wrong.map((i) => esc(D.IDEAS[i].why)).join(" "));
      return update();
    }
    if (d.can !== undefined) { const a = S.p10.can; S.p10.can = a.includes(d.can) ? a.filter((x) => x !== d.can) : a.concat(d.can); save(); render(true); return; }
    if (d.star !== undefined) { S.p10.rating = +d.star; save(); render(true); return; }
  });
  document.addEventListener("input", (e) => {
    const el = e.target, d = el.dataset;
    if (el.id === "fName") { S.name = el.value; const ok = S.name.trim().length >= 2; $("#nameHint").textContent = ok ? "✓ Привет, " + S.name.trim() + "! Нажми «Open the classroom»." : "Напиши своё имя (Name) — так страница 1 засчитается."; const was = S.done.includes(0); syncDone(); if (was !== S.done.includes(0)) { const pos = el.selectionStart; render(true); const n = $("#fName"); n.focus(); n.setSelectionRange(pos, pos); } return; }
    if (el.id === "fClass") { S.cls = el.value; save(); return; }
    if (el.id === "fDate") { S.date = el.value; save(); return; }
    if (el.id === "r1" || el.id === "r2") { S.p10[el.id] = el.value; save(); return; }
    if (d.qtype !== undefined) { S.p8.q[+d.qtype].typed = el.value; save(); return; }
    if (el.id === "mazeLetter") { S.p5.letter = el.value.toUpperCase().slice(0, 1); el.value = S.p5.letter; syncDone(); render(true); const n = $("#mazeLetter"); if (n && !n.disabled) { n.focus(); n.setSelectionRange(1, 1); } return; }
    if (d.code !== undefined) {
      const w = d.code; S.p6.codes[w] = el.value; const full = el.value.length >= w.length;
      if (full && norm(el.value) !== w) setFB("codes", false, "Проверь буквы ещё раз: 1 = A, 2 = B, 3 = C … Например, 8 = H, 12 = L."); else if (full) delete FB.codes;
      syncDone(); if (full) { render(true); const next = Array.from(document.querySelectorAll("[data-code]")).find((x) => !x.disabled && norm(x.value) !== x.dataset.code); if (next) next.focus(); } else save();
    }
  });
  document.addEventListener("change", (e) => { const el = e.target; if (el.dataset.gl !== undefined) { S.p2.gl[el.dataset.gl] = el.value; update(); } });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawerOpen) { drawerOpen = false; render(true); } });
  window.addEventListener("beforeprint", () => { if (!printing) { printing = true; render(true); } });
  window.addEventListener("afterprint", () => { if (printing) { printing = false; render(true); } });
  window.MCApp = { state: () => S, render: () => render(true) };
  syncDone(); render();
  if (window.speechSynthesis) speechSynthesis.getVoices();
})();
