/* Shadow School — The Secret Santa Box Mystery (TutorCall port of the arena lesson).
   Rendering and markup follow the arena original; tasks are rebuilt around the six real recordings. */
(function () {
  "use strict";
  const D = window.SB;
  const STORAGE_KEY = D.STORAGE;
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>';
  const PLAY_SVG = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9-5.5z"/></svg>';
  const STOP_SVG = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 3h8v8H3z"/></svg>';

  const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  /* an order of indexes where the first item is never a correct one and the order is never the original */
  function mixedNot(arr, isOk) { let o, g = 0; do { o = shuffle(range(arr.length)); g++; } while (g < 200 && (isOk(arr[o[0]]) || o.every((v, i) => v === i))); return o; }
  function tiles(answer, traps) { const w = answer.split(" "), all = w.concat(traps); let o, g = 0; do { o = shuffle(range(all.length)); g++; } while (g < 200 && (all[o[0]] === w[0] || o.every((v, i) => v === i))); return { words: all, order: o, picked: [], ok: false, checked: "" }; }
  const norm = (s) => String(s || "").toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
  const ordFor = (items, opts) => Object.fromEntries(items.map((it) => [it.id, mixedNot(opts, (o) => o === it.ok)]));

  const phrases = D.NOTES.flatMap((n) => n.parts.flat().filter((x) => typeof x === "object").map((x) => ({ ...x, note: n.id })));
  const correctForms = phrases.filter((p) => p.ok);
  const noteById = (id) => D.NOTES.find((n) => n.id === id);

  function fresh() {
    return {
      classMission: {
        stage: 0, order: mixedNot(D.NOTES, () => false), played: [], revealed: [], found: [], rejected: [],
        who: {}, whoOrd: ordFor(D.NOTES.map((n) => ({ id: n.id, ok: n.who })), D.PEOPLE),
        aux: {}, auxOrd: ordFor(D.AUX, D.AUX_OPTS),
        tf: {}, tfOrd: ordFor(D.TF, D.TF_OPTS),
        where: null, whereOrd: mixedNot(D.WHERE.opts, (o) => o === D.WHERE.ok),
        clueOrd: mixedNot(D.CLUES, (c) => c.ok), clues: [], cluesChecked: false,
        line: "", lineChecked: false
      },
      homework: {
        stage: 0,
        sort: {}, sortOrd: ordFor(D.SORT, D.SORT_OPTS),
        gaps: {}, gapsChecked: false, bank: shuffle(D.GAPS.map((g) => g.ok).concat(D.GAP_TRAPS)),
        people: {}, peopleOrd: ordFor(D.PEOPLE_MATCH, D.PEOPLE), rowOrd: mixedNot(D.PEOPLE_MATCH, () => false),
        b: D.BUILD.map((b) => tiles(b.answer, b.traps)),
        w1: "", w2: "", wChecked: false, wBank: shuffle(D.WRITE_BANK.slice()),
        r1: "", r2: "", rating: 0
      }
    };
  }
  function loadState() {
    const empty = fresh();
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved || typeof saved !== "object") return empty;
      return { classMission: { ...empty.classMission, ...(saved.classMission || {}) }, homework: { ...empty.homework, ...(saved.homework || {}) } };
    } catch (error) { return empty; }
  }
  let state = loadState();
  let newestTag = "";
  let toastTimer;
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (error) { showToast("Браузер не смог сохранить ответы."); }
  }
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3800);
  }

  /* ---------- audio: one note at a time, only on click ---------- */
  const player = new Audio();
  player.preload = "none";
  let playingId = "";
  function markPlaying() {
    document.querySelectorAll('[data-action="play"]').forEach((b) => {
      const on = b.dataset.id === playingId;
      b.classList.toggle("is-playing", on);
      b.setAttribute("aria-pressed", String(on));
      const lab = b.querySelector(".tc-play-label");
      if (lab) lab.textContent = on ? "Стоп" : b.dataset.label;
      const ic = b.querySelector(".tc-play-icon");
      if (ic) ic.innerHTML = on ? STOP_SVG : PLAY_SVG;
    });
  }
  function stopAudio() { try { player.pause(); player.currentTime = 0; } catch (e) {} playingId = ""; markPlaying(); }
  function playNote(id) {
    if (playingId === id) { stopAudio(); return; }
    stopAudio();
    const note = noteById(id);
    if (!note) return;
    player.src = note.file;
    playingId = id;
    markPlaying();
    const p = player.play();
    if (p && p.catch) p.catch(() => { playingId = ""; markPlaying(); showToast("Не получилось включить запись. Попробуй ещё раз."); });
    if (!state.classMission.played.includes(id)) { state.classMission.played.push(id); refresh(); }
  }
  player.addEventListener("ended", () => { playingId = ""; markPlaying(); });
  function playBtn(id, label, small) {
    const on = playingId === id;
    if (small) return `<button type="button" class="tc-listen ${on ? "is-playing" : ""}" data-action="play" data-id="${id}" data-label="${esc(label)}" aria-pressed="${on}" aria-label="Послушать запись"><span class="tc-play-icon">${on ? STOP_SVG : PLAY_SVG}</span><span class="tc-play-label">${on ? "Стоп" : esc(label)}</span></button>`;
    return `<button type="button" class="note-button play ${on ? "is-playing" : ""}" data-action="play" data-id="${id}" data-label="${esc(label)}" aria-pressed="${on}"><span class="tc-play-icon">${on ? STOP_SVG : PLAY_SVG}</span><span class="tc-play-label">${on ? "Стоп" : esc(label)}</span></button>`;
  }

  /* ---------- scoring ---------- */
  const C = () => state.classMission, H = () => state.homework;
  const solved = (items, answers) => items.filter((item) => answers[item.id] === item.ok).length;
  const whoItems = D.NOTES.map((n) => ({ id: n.id, ok: n.who }));
  const lineOk = (s) => { const t = norm(s); const m = t.match(/\bmrs green (was|were) (not )?([a-z]+ing)\b/); return !!m && m[1] === "was" && D.WRITE_VERBS.includes(m[3]) && /\b(trolley|boxes|box|hall|fair|floor|bench)\b/.test(t); };
  const cluesOk = () => C().cluesChecked && D.CLUES.every((c) => c.ok === C().clues.includes(c.id));
  const caseSolved = () => (C().where === D.WHERE.ok ? 1 : 0) + (cluesOk() ? 1 : 0) + (C().lineChecked && lineOk(C().line) ? 1 : 0);
  const checkedNotes = () => D.NOTES.filter((n) => correctForms.filter((f) => f.note === n.id).every((f) => C().found.includes(f.id))).length;
  const CLASS_TOTAL = correctForms.length + D.NOTES.length + D.AUX.length + D.TF.length + 3;
  const classSolved = () => C().found.filter((id) => correctForms.some((f) => f.id === id)).length + solved(whoItems, C().who) + solved(D.AUX, C().aux) + solved(D.TF, C().tf) + caseSolved();
  const gapOk = (g) => norm(H().gaps[g.id]) === g.ok;
  const gapsSolved = () => (H().gapsChecked ? D.GAPS.filter(gapOk).length : 0);
  function writeCheck(s) {
    const t = norm(s);
    if (t.split(" ").length < 4) return "Напиши целое предложение (минимум 4 слова).";
    if (!/\b(emily|oliver|mrs green)\b/.test(t)) return "Начни с имени из записей: Emily, Oliver или Mrs Green.";
    const m = t.match(/\b(was|were) (not )?([a-z]+ing)\b/);
    if (!m) return "Нужно was/were + глагол с -ing (например, was carrying). walked и looked — это Past Simple.";
    if (!D.WRITE_VERBS.includes(m[3])) return "Возьми действие, которое звучит в записях: standing, looking, putting, walking, carrying, pushing, taking, collecting, mopping.";
    const plural = /\band\b/.test(t.split(/\b(was|were)\b/)[0]);
    if (plural && m[1] === "was") return "Два человека (… and …) — значит were.";
    if (!plural && m[1] === "were") return "Один человек — значит was, а не were.";
    return "";
  }
  const writeOk = () => H().wChecked && !writeCheck(H().w1) && !writeCheck(H().w2) && norm(H().w1) !== norm(H().w2);
  const HOME_TOTAL = D.SORT.length + D.GAPS.length + D.PEOPLE_MATCH.length + D.BUILD.length + 1;
  const homeSolved = () => solved(D.SORT, H().sort) + gapsSolved() + solved(D.PEOPLE_MATCH, H().people) + H().b.filter((b) => b.ok).length + (writeOk() ? 1 : 0);

  /* ---------- arena building blocks ---------- */
  function heading(number, title, instruction, count, total) {
    return `<div class="stage-heading"><div class="stage-heading-top"><p class="eyebrow">${number}</p><span class="stage-count">${count} / ${total} correct</span></div><h3>${title}</h3><p>${instruction}</p></div>`;
  }
  function nextTask(kind, index, label) {
    return `<div class="task-next"><button type="button" class="next-button" data-action="next-stage" data-kind="${kind}" data-index="${index}">Next: ${label}${ARROW}</button></div>`;
  }
  function renderTabs(kind, labels, complete) {
    const active = state[kind].stage;
    return labels.map((label, index) => `<button class="stage-tab ${complete[index] ? "is-complete" : ""}" type="button" role="tab" id="${kind}-tab-${index}" aria-controls="${kind === "classMission" ? "classStage" : "homeStage"}" aria-selected="${active === index}" tabindex="${active === index ? "0" : "-1"}" data-action="stage" data-kind="${kind}" data-index="${index}"><span class="stage-number">0${index + 1}</span>${label}</button>`).join("");
  }
  /* arena renderChoices + per-item option order, a listen button and a Russian "why" after a mistake */
  function renderChoices(items, answers, opts, orders, action, label, withBlank) {
    return `<div class="question-list">${items.map((item, index) => {
      const choice = answers[item.id] || "";
      const right = choice === item.ok;
      const text = withBlank ? esc(item.t).replace("___", '<span class="blank">___</span>') : esc(item.t);
      const order = orders[item.id] || range(opts.length);
      const listen = item.note ? " " + playBtn(item.note, "Listen", true) : "";
      const why = choice && !right && item.why ? `<p class="tc-why">${esc(item.why)}</p>` : "";
      return `<div class="question-row ${choice ? right ? "is-done" : "is-try" : ""}"><span class="question-index">${String(index + 1).padStart(2, "0")}</span><div class="question-main"><div class="question-text">${text}${listen}</div><div class="option-group" role="group" aria-label="${label} ${index + 1}">${order.map((oi) => { const option = opts[oi]; return `<button type="button" class="option ${choice === option ? right ? "is-correct" : "is-incorrect" : ""}" aria-pressed="${choice === option}" data-action="${action}" data-id="${item.id}" data-value="${esc(option)}">${esc(option)}</button>`; }).join("")}</div>${why}</div><span class="answer-status" aria-live="polite">${choice ? right ? "Correct" : "Try again" : ""}</span></div>`;
    }).join("")}</div>`;
  }

  /* ---------- CLASS ---------- */
  function noteName(note) { return C().who[note.id] === note.who ? note.who : "Unknown witness"; }
  function renderNotes() {
    const { found, revealed, rejected, played } = C();
    const list = C().order.map((ni, index) => {
      const note = D.NOTES[ni];
      const heard = played.includes(note.id);
      const isOpen = heard && revealed.includes(note.id);
      const isDone = correctForms.filter((f) => f.note === note.id).every((f) => found.includes(f.id));
      const transcript = note.parts.map((sentence) => `<p>${sentence.map((part) => {
        if (typeof part === "string") return esc(part);
        const cls = found.includes(part.id) ? "is-found" : rejected.includes(part.id) ? "is-rejected" : "";
        return `<button type="button" class="phrase ${cls}" aria-pressed="${found.includes(part.id) || rejected.includes(part.id)}" aria-label="Выбрать ${esc(part.p)}" data-action="phrase" data-id="${part.id}">${esc(part.p)}</button>`;
      }).join("")}</p>`).join("");
      const name = noteName(note);
      return `<article class="note-row ${isDone ? "note-done" : ""}" id="note-${note.id}">
        <div class="note-top"><span class="note-no">0${index + 1}</span><div class="note-title"><p>VOICE NOTE / ${Math.round(note.sec)} SEC</p><h4>${name === "Unknown witness" ? "Voice note 0" + (index + 1) : esc(name)}</h4></div><span class="note-status">${isDone ? "Note checked" : heard ? "Find the clues" : "Not heard yet"}</span></div>
        <div class="note-controls">${playBtn(note.id, "Play voice note")}<button type="button" class="note-button" ${heard ? "" : "disabled"} aria-expanded="${isOpen}" aria-controls="transcript-${note.id}" data-action="transcript" data-id="${note.id}">${!heard ? "Текст — после прослушивания" : isOpen ? "Hide transcript" : "Read transcript"}</button></div>
        <div class="transcript" id="transcript-${note.id}" ${isOpen ? "" : "hidden"}><span class="transcript-label">READ THE NOTE / TAP THE VERB PHRASES</span>${transcript}<p class="transcript-tip">Нажми на каждое was/were + -ing (и was not + -ing). Ловушки: looked, wasn't, were без -ing.</p></div>
      </article>`;
    }).join("");
    return heading("01 / LISTEN & FIND", "Listen for the clues.", "Включи каждую запись. Текст откроется после того, как ты послушаешь. Найди и нажми все фразы Past Continuous (was/were + -ing) — каждая станет биркой на Доске улик.", found.filter((id) => correctForms.some((f) => f.id === id)).length, correctForms.length) + `<div class="note-list">${list}</div>` + nextTask("classMission", 1, "who said it?");
  }
  function renderWho() {
    const items = C().order.map((ni, i) => { const n = D.NOTES[ni]; return { id: n.id, ok: n.who, note: n.id, t: "Voice note 0" + (i + 1), why: n.whyWho }; });
    return heading("02 / MATCH THE VOICES", "Who said it?", "Послушай каждую запись ещё раз. Кто говорит — Эмили (девочка), Оливер (мальчик) или миссис Грин (учительница)? Ориентируйся на голос и на то, что человек рассказывает о себе.", solved(whoItems, C().who), D.NOTES.length) + renderChoices(items, C().who, D.PEOPLE, C().whoOrd, "class-who", "Кто говорит в записи") + nextTask("classMission", 2, "was / were");
  }
  function renderCase() {
    const c = C();
    const whereRight = c.where === D.WHERE.ok;
    const whereHtml = `<div class="question-row ${c.where ? whereRight ? "is-done" : "is-try" : ""}"><span class="question-index">01</span><div class="question-main"><div class="question-text">${esc(D.WHERE.q)}</div><div class="option-group" role="group" aria-label="Где коробка">${c.whereOrd.map((i) => { const o = D.WHERE.opts[i]; return `<button type="button" class="option ${c.where === o ? whereRight ? "is-correct" : "is-incorrect" : ""}" aria-pressed="${c.where === o}" data-action="case-where" data-value="${esc(o)}">${esc(o)}</button>`; }).join("")}</div>${c.where && !whereRight ? `<p class="tc-why">${esc(D.WHERE.why)}</p>` : ""}</div><span class="answer-status">${c.where ? whereRight ? "Correct" : "Try again" : ""}</span></div>`;
    const ok = cluesOk();
    const cluesHtml = `<div class="question-row ${c.cluesChecked ? ok ? "is-done" : "is-try" : ""}"><span class="question-index">02</span><div class="question-main"><div class="question-text">Which two clues prove it? <span class="tc-ru-inline">Выбери две улики и нажми «Проверить».</span></div><div class="option-group" role="group" aria-label="Улики">${c.clueOrd.map((i) => { const cl = D.CLUES[i]; const on = c.clues.includes(cl.id); const mark = c.cluesChecked && on ? cl.ok ? "is-correct" : "is-incorrect" : on ? "is-picked" : ""; return `<button type="button" class="option ${mark}" aria-pressed="${on}" data-action="case-clue" data-id="${cl.id}">${esc(cl.t)}</button>`; }).join("")}</div><div class="builder-actions"><button type="button" class="check-button" data-action="case-clues-check">Проверить</button>${c.cluesChecked && !ok ? `<p class="tc-why">${esc(D.CLUES_WHY)}</p>` : ""}</div></div><span class="answer-status">${c.cluesChecked ? ok ? "Correct" : "Try again" : ""}</span></div>`;
    const lineGood = c.lineChecked && lineOk(c.line);
    const lineHtml = `<div class="question-row ${c.lineChecked ? lineGood ? "is-done" : "is-try" : ""}"><span class="question-index">03</span><div class="question-main"><label class="question-text" for="caseLine">${esc(D.MY_LINE.q)}</label><input class="tc-input" id="caseLine" type="text" autocomplete="off" spellcheck="false" placeholder="Mrs Green was …" value="${esc(c.line)}" data-field="line"><div class="tc-bank" aria-label="Подсказки-слова"><span>Слова в помощь:</span> ${["pushing", "pushed", "her trolley", "to the hall", "were", "collecting", "boxes"].map((w) => `<button type="button" class="word" data-action="bank-add" data-target="caseLine" data-word="${esc(w)}">${esc(w)}</button>`).join("")}</div><div class="builder-actions"><button type="button" class="check-button" data-action="case-line-check">Проверить</button>${c.lineChecked && !lineGood ? `<p class="tc-why">${esc(D.MY_LINE.why)}</p>` : ""}</div></div><span class="answer-status">${c.lineChecked ? lineGood ? "Correct" : "Try again" : ""}</span></div>`;
    return heading("05 / SOLVE THE CASE", "Where is the box?", "Сложи показания вместе. Оливеру тележка показалась пустой, а что говорит миссис Грин? Ответь на три вопроса.", caseSolved(), 3) + `<div class="question-list">${whereHtml}${cluesHtml}${lineHtml}</div>` + nextTask("classMission", 5, "case summary");
  }
  function renderClassSummary() {
    const complete = classSolved() === CLASS_TOTAL;
    return heading("06 / CASE SUMMARY", "What was happening?", "Вот что происходило в коридоре после обеда — по словам самих свидетелей.", classSolved(), CLASS_TOTAL) + `<div class="summary"><span class="summary-stamp">${complete ? "CLASS FILE COMPLETE" : "CLASS FILE STILL OPEN"}</span><h4>The corridor after lunch</h4><p class="summary-lead">The Secret Santa box wasn't on the bench. While the witnesses were busy, Mrs Green's trolley went past — with three boxes on it.</p><ul class="summary-lines"><li><span>Emily</span> was standing near the bench and putting cards on it.</li><li><span>Oliver</span> was walking past and carrying his skis.</li><li><span>Mrs Green</span> was collecting boxes and pushing her trolley to the hall.</li><li><span>The box</span> was probably on the trolley — now it is in the hall with the charity fair boxes.</li></ul><div class="summary-next"><a class="primary-link" href="#homework-mission">Open homework mission ${ARROW}</a><p>${complete ? "Отлично, детектив! Классная часть раскрыта и сохранена." : `Осталось улик: ${CLASS_TOTAL - classSolved()}. Вернись к вкладкам заданий.`}</p></div></div>`;
  }
  function renderClassStage() {
    switch (C().stage) {
      case 1: return renderWho();
      case 2: return heading("03 / CHOOSE THE FORM", "Was, were, wasn't?", "Это предложения из записей. Послушай (кнопка Listen) и выбери пропущенное слово. Помни: I, he, she, it — was; we, they, there + много — were; wasn't = was not.", solved(D.AUX, C().aux), D.AUX.length) + renderChoices(D.AUX, C().aux, D.AUX_OPTS, C().auxOrd, "class-aux", "Выбери слово для предложения", true) + nextTask("classMission", 3, "true or false?");
      case 3: return heading("04 / CHECK THE FACTS", "True, false — or not in the notes?", "Сверь каждое утверждение с записями. True — так сказано, False — в записи сказано иначе, Not in the notes — об этом никто не говорил.", solved(D.TF, C().tf), D.TF.length) + renderChoices(D.TF, C().tf, D.TF_OPTS, C().tfOrd, "class-tf", "Утверждение") + nextTask("classMission", 4, "solve the case");
      case 4: return renderCase();
      case 5: return renderClassSummary();
      default: return renderNotes();
    }
  }

  /* ---------- HOMEWORK ---------- */
  function renderGaps() {
    const h = H();
    const rows = D.GAPS.map((g, i) => {
      const val = h.gaps[g.id] || "";
      const good = h.gapsChecked && gapOk(g), bad = h.gapsChecked && !gapOk(g);
      return `<div class="question-row ${good ? "is-done" : bad ? "is-try" : ""}"><span class="question-index">${String(i + 1).padStart(2, "0")}</span><div class="question-main"><div class="question-text">${esc(g.t).replace("___", `<input class="tc-gap" id="gap-${g.id}" type="text" autocomplete="off" spellcheck="false" aria-label="Missing word ${i + 1}" value="${esc(val)}" data-field="gap" data-id="${g.id}">`)} ${playBtn(g.note, "Listen", true)}</div>${bad ? `<p class="tc-why">${val ? "Послушай ещё раз" : "Пропуск пустой. Послушай запись"}: слово начинается на «${esc(g.ok.slice(0, 2))}…» и заканчивается на -ing.</p>` : ""}</div><span class="answer-status">${good ? "Correct" : bad ? "Try again" : ""}</span></div>`;
    }).join("");
    return heading("02 / LISTEN AND TYPE", "Type the missing -ing word.", "Listen to each voice note. Type the missing word. You can tap a word in the bank — three words in the bank are extra.", gapsSolved(), D.GAPS.length) + `<div class="tc-bank tc-bank-top" aria-label="Word bank"><span>Word bank:</span> ${h.bank.map((w) => `<button type="button" class="word" data-action="bank-add" data-target="gap" data-word="${esc(w)}">${esc(w)}</button>`).join("")}</div><div class="question-list">${rows}</div><div class="builder-actions tc-check-row"><button type="button" class="check-button" data-action="gaps-check">Check answers</button></div>` + nextTask("homework", 2, "match people");
  }
  const PERSON_WHY = { "Emily": "Это из записей Эмили — девочки, которая была у скамейки с открытками.", "Oliver": "Это из записей Оливера — мальчика с лыжами.", "Mrs Green": "Это из записей миссис Грин — у неё тележка с коробками для ярмарки." };
  function renderPeople() {
    const h = H();
    const rows = h.rowOrd.map((ri, i) => {
      const p = D.PEOPLE_MATCH[ri]; const v = h.people[p.id] || ""; const right = v === p.ok;
      return `<div class="question-row ${v ? right ? "is-done" : "is-try" : ""}"><span class="question-index">${String(i + 1).padStart(2, "0")}</span><div class="question-main"><label class="question-text tc-match"><span>Who was <b>${esc(p.t)}</b>?</span><select class="tc-select" data-field="person" data-id="${p.id}" aria-label="Who was ${esc(p.t)}"><option value="">— choose —</option>${h.peopleOrd[p.id].map((oi) => `<option ${v === D.PEOPLE[oi] ? "selected" : ""}>${D.PEOPLE[oi]}</option>`).join("")}</select></label>${v && !right ? `<p class="tc-why">${esc(PERSON_WHY[p.ok])}</p>` : ""}</div><span class="answer-status">${v ? right ? "Correct" : "Try again" : ""}</span></div>`;
    }).join("");
    return heading("03 / MATCH THE ACTION", "Who was doing it?", "Choose the person for each action from the voice notes. Listen again if you are not sure.", solved(D.PEOPLE_MATCH, h.people), D.PEOPLE_MATCH.length) + `<div class="tc-mini-players">${D.NOTES.map((n, i) => playBtn(n.id, "Note " + (i + 1), true)).join("")}</div><div class="question-list">${rows}</div>` + nextTask("homework", 3, "build report");
  }
  function renderBuilders() {
    return `<div class="builder-list">${D.BUILD.map((build, index) => {
      const t = H().b[index];
      return `<div class="builder"><div class="builder-head"><h4>Sentence 0${index + 1}</h4><span>${t.ok ? "Correct sentence" : "Tap the words in order"}</span></div><p class="tc-ru-line">${esc(build.ru)}</p><div class="built-line" aria-label="Your sentence ${index + 1}">${t.picked.map((wi) => `<button type="button" class="word in-line" data-action="remove-word" data-id="${index}" data-piece="${wi}" aria-label="Убрать ${esc(t.words[wi])}">${esc(t.words[wi])}</button>`).join("")}</div><div class="word-bank" role="group" aria-label="Words for sentence ${index + 1}">${t.order.map((wi) => `<button type="button" class="word" data-action="add-word" data-id="${index}" data-piece="${wi}" ${t.picked.includes(wi) ? "disabled" : ""}>${esc(t.words[wi])}</button>`).join("")}</div><div class="builder-actions"><button type="button" class="check-button" data-action="check-build" data-id="${index}">Check sentence</button><button type="button" class="clear-button" data-action="clear-build" data-id="${index}">Start again</button><span class="builder-feedback ${t.checked === "wrong" ? "is-error" : ""}" aria-live="polite">${t.ok ? "Great work. The sentence is correct." : t.checked === "wrong" ? "Не совсем: проверь порядок и лишние слова (два слова в банке — ловушки)." : ""}</span></div></div>`;
    }).join("")}</div>`;
  }
  function renderWrite() {
    const h = H();
    const e1 = h.wChecked ? writeCheck(h.w1) : "", e2 = h.wChecked ? writeCheck(h.w2) : "";
    const same = h.wChecked && !e1 && !e2 && norm(h.w1) === norm(h.w2);
    const box = (n, val, err) => `<div class="question-row ${h.wChecked ? err ? "is-try" : "is-done" : ""}"><span class="question-index">0${n}</span><div class="question-main"><label class="question-text" for="w${n}">Sentence ${n}</label><textarea class="tc-input" id="w${n}" rows="2" data-field="w${n}" placeholder="${n === 1 ? "Oliver was …" : "Emily was …"}">${esc(val)}</textarea>${err ? `<p class="tc-why">${esc(err)}</p>` : ""}</div><span class="answer-status">${h.wChecked ? err ? "Try again" : "Correct" : ""}</span></div>`;
    return heading("05 / WRITE IT YOURSELF", "Write two sentences.", "What were the people doing after lunch? Write two different sentences. Use a name, was/were and an -ing verb from the voice notes. The word bank can help — but two words in it are traps.", writeOk() ? 1 : 0, 1) + `<div class="tc-bank tc-bank-top" aria-label="Word bank"><span>Word bank:</span> ${h.wBank.map((w) => `<button type="button" class="word" data-action="bank-add" data-target="write" data-word="${esc(w)}">${esc(w)}</button>`).join("")}</div><div class="question-list">${box(1, h.w1, e1)}${box(2, h.w2, e2 || (same ? "Предложения должны быть разными." : ""))}</div><div class="builder-actions tc-check-row"><button type="button" class="check-button" data-action="write-check">Check my sentences</button></div>` + nextTask("homework", 5, "final report");
  }
  function renderHomeSummary() {
    const h = H();
    const complete = homeSolved() === HOME_TOTAL;
    const code = complete ? `<div class="tc-code" role="status"><span>Case code</span><strong>${esc(D.CODE)}</strong><small>Покажи этот код учителю.</small></div>` : `<div class="tc-code is-locked"><span>Case code</span><strong>••••-•••-••</strong><small>Код появится, когда все задания домашней работы будут решены (${homeSolved()} / ${HOME_TOTAL}).</small></div>`;
    return heading("06 / FINAL REPORT", "Case closed?", "Read your report. Then answer the reflection questions.", homeSolved(), HOME_TOTAL) + `<div class="summary"><span class="summary-stamp">${complete ? "HOMEWORK FILE COMPLETE" : "HOMEWORK FILE STILL OPEN"}</span><h4>The Secret Santa box</h4><p class="summary-lead">After lunch the box wasn't on the bench. Oliver thought the trolley looked empty, but Mrs Green says there were three boxes on it.</p><ul class="summary-lines"><li><span>Emily</span> was putting cards on the bench.</li><li><span>Oliver</span> was walking past with his skis.</li><li><span>Mrs Green</span> was pushing her trolley to the hall.</li><li><span>Verdict</span> The box was on the trolley. Look in the hall!</li></ul>${code}<section class="tc-reflect"><h4>Рефлексия</h4><label for="r1">${esc(D.REFLECT.q1)}</label><textarea id="r1" class="tc-input" rows="2" data-field="r1">${esc(h.r1)}</textarea><label for="r2">${esc(D.REFLECT.q2)}</label><textarea id="r2" class="tc-input" rows="2" data-field="r2">${esc(h.r2)}</textarea><p class="tc-lbl">Оцени урок:</p><div class="tc-stars" role="radiogroup" aria-label="Оценка урока">${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="${n <= h.rating ? "on" : ""}" data-action="star" data-value="${n}" role="radio" aria-checked="${n === h.rating}" aria-label="${n} из 5">★</button>`).join("")}</div></section><div class="summary-next"><a class="text-link" href="#class-mission">Review the voice notes ${ARROW}</a><p>${complete ? "Дело раскрыто! Все ответы сохранены на этом устройстве." : `Осталось улик: ${HOME_TOTAL - homeSolved()}. Вернись к вкладкам заданий.`}</p></div></div>`;
  }
  function renderHomeStage() {
    const h = H();
    switch (h.stage) {
      case 1: return renderGaps();
      case 2: return renderPeople();
      case 3: return heading("04 / BUILD THE REPORT", "Put the words in order.", "Tap the words to build each sentence from the voice notes. Two words in each bank are extra. Tap a word in your sentence to move it back.", h.b.filter((b) => b.ok).length, D.BUILD.length) + renderBuilders() + nextTask("homework", 4, "write it yourself");
      case 4: return renderWrite();
      case 5: return renderHomeSummary();
      default: return heading("01 / SORT THE EVIDENCE", "Which form is it?", "Listen to the sentences from the voice notes. Is it Past Continuous (was/were + -ing), Past Simple, or was/were with no -ing?", solved(D.SORT, h.sort), D.SORT.length) + renderChoices(D.SORT, h.sort, D.SORT_OPTS, h.sortOrd, "home-sort", "Sort sentence") + nextTask("homework", 1, "listen and type");
    }
  }

  function renderBoard() {
    const foundForms = correctForms.filter((f) => C().found.includes(f.id));
    const tags = foundForms.map((f) => `<button type="button" class="gift-tag ${newestTag === f.id ? "is-new" : ""}" data-action="jump-note" data-id="${f.note}" title="Открыть запись">${esc(f.tag)}</button>`).join("");
    return `<div class="case-board"><p class="board-eyebrow">EVIDENCE / 23 DECEMBER</p><h3>Case Board</h3><p class="board-desc">Past Continuous clues from the witness notes.</p><div class="board-rule"></div><div class="tag-list">${tags || '<p class="board-empty">Your first gift tag will appear here.</p>'}</div><p class="board-foot">Gift tags collected: ${foundForms.length} / ${correctForms.length}. Нажми на бирку, чтобы вернуться к записи.</p></div>`;
  }
  const CLASS_TABS = ["Voice notes", "Who said it?", "Was / were", "True or false?", "Solve the case", "Summary"];
  const HOME_TABS = ["Sort sentences", "Listen & type", "Match people", "Build report", "Write", "Final report"];
  function render() {
    const classCount = classSolved(), homeworkCount = homeSolved();
    const c = C(), h = H();
    document.getElementById("classTabs").innerHTML = renderTabs("classMission", CLASS_TABS, [c.found.filter((id) => correctForms.some((f) => f.id === id)).length === correctForms.length, solved(whoItems, c.who) === D.NOTES.length, solved(D.AUX, c.aux) === D.AUX.length, solved(D.TF, c.tf) === D.TF.length, caseSolved() === 3, classCount === CLASS_TOTAL]);
    document.getElementById("homeTabs").innerHTML = renderTabs("homework", HOME_TABS, [solved(D.SORT, h.sort) === D.SORT.length, gapsSolved() === D.GAPS.length, solved(D.PEOPLE_MATCH, h.people) === D.PEOPLE_MATCH.length, h.b.every((b) => b.ok), writeOk(), homeworkCount === HOME_TOTAL]);
    document.getElementById("classStage").innerHTML = renderClassStage();
    document.getElementById("homeStage").innerHTML = renderHomeStage();
    document.getElementById("classStage").setAttribute("aria-labelledby", `classMission-tab-${c.stage}`);
    document.getElementById("homeStage").setAttribute("aria-labelledby", `homework-tab-${h.stage}`);
    document.getElementById("caseBoardClass").innerHTML = renderBoard();
    document.getElementById("caseBoardHome").innerHTML = renderBoard();
    newestTag = "";
    document.getElementById("classCluesCount").textContent = `${classCount} / ${CLASS_TOTAL}`;
    document.getElementById("classProgressDetail").textContent = `Notes checked: ${checkedNotes()} / ${D.NOTES.length}`;
    document.getElementById("classProgressFill").style.width = `${classCount / CLASS_TOTAL * 100}%`;
    document.getElementById("classProgressBar").setAttribute("aria-valuemax", CLASS_TOTAL);
    document.getElementById("classProgressBar").setAttribute("aria-valuenow", classCount);
    document.getElementById("homeCount").textContent = `${homeworkCount} / ${HOME_TOTAL}`;
    document.getElementById("homeProgressFill").style.width = `${homeworkCount / HOME_TOTAL * 100}%`;
    document.getElementById("homeProgressBar").setAttribute("aria-valuemax", HOME_TOTAL);
    document.getElementById("homeProgressBar").setAttribute("aria-valuenow", homeworkCount);
  }
  function refresh(focusData) {
    const y = window.scrollY;
    saveState();
    render();
    if (focusData) {
      const sel = focusData.selector || `[data-action="${focusData.action}"]${focusData.id !== undefined ? `[data-id="${focusData.id}"]` : ""}`;
      const target = [...document.querySelectorAll(sel)].find((el) => focusData.value === undefined || el.dataset.value === String(focusData.value) || el.dataset.piece === String(focusData.value));
      if (target) target.focus({ preventScroll: true });
    }
    window.scrollTo({ top: y, behavior: "instant" });
  }

  /* ---------- grammar drawer (arena) ---------- */
  const grammarButton = document.getElementById("grammarButton");
  const grammarPanel = document.getElementById("grammarPanel");
  const grammarBackdrop = document.getElementById("drawerBackdrop");
  function openGrammar() { grammarPanel.inert = false; grammarPanel.setAttribute("aria-hidden", "false"); grammarButton.setAttribute("aria-expanded", "true"); grammarPanel.classList.add("is-open"); grammarBackdrop.classList.add("is-open"); document.body.classList.add("no-scroll"); document.getElementById("grammarClose").focus(); }
  function closeGrammar() { grammarPanel.classList.remove("is-open"); grammarBackdrop.classList.remove("is-open"); grammarPanel.setAttribute("aria-hidden", "true"); grammarPanel.inert = true; grammarButton.setAttribute("aria-expanded", "false"); document.body.classList.remove("no-scroll"); grammarButton.focus(); }
  grammarButton.addEventListener("click", openGrammar);
  document.getElementById("grammarClose").addEventListener("click", closeGrammar);
  grammarBackdrop.addEventListener("click", closeGrammar);
  document.addEventListener("keydown", (event) => {
    if (!grammarPanel.classList.contains("is-open")) return;
    if (event.key === "Escape") closeGrammar();
    if (event.key === "Tab") {
      const focusable = [...grammarPanel.querySelectorAll("button, a, [tabindex]:not([tabindex='-1'])")];
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  document.addEventListener("keydown", (event) => {
    const tab = event.target.closest && event.target.closest(".stage-tab");
    if (!tab || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const kind = tab.dataset.kind, n = kind === "classMission" ? CLASS_TABS.length : HOME_TABS.length;
    const current = Number(tab.dataset.index);
    const next = event.key === "Home" ? 0 : event.key === "End" ? n - 1 : (current + (event.key === "ArrowRight" ? 1 : n - 1)) % n;
    state[kind].stage = next; saveState(); render();
    document.getElementById(`${kind}-tab-${next}`).focus({ preventScroll: true });
  });

  /* ---------- typing ---------- */
  let lastGap = "", lastWrite = "w1";
  document.addEventListener("input", (event) => {
    const el = event.target, f = el.dataset && el.dataset.field;
    if (!f) return;
    if (f === "gap") { H().gaps[el.dataset.id] = el.value; H().gapsChecked = false; }
    else if (f === "line") { C().line = el.value; C().lineChecked = false; }
    else if (f === "w1" || f === "w2") { H()[f] = el.value; H().wChecked = false; }
    else if (f === "r1" || f === "r2") H()[f] = el.value;
    saveState();
  });
  document.addEventListener("focusin", (event) => {
    const f = event.target.dataset && event.target.dataset.field;
    if (f === "gap") lastGap = event.target.dataset.id;
    if (f === "w1" || f === "w2") lastWrite = f;
  });
  document.addEventListener("change", (event) => {
    const el = event.target;
    if (el.dataset && el.dataset.field === "person") { H().people[el.dataset.id] = el.value; refresh({ selector: `select[data-id="${el.dataset.id}"]` }); }
  });

  /* ---------- clicks ---------- */
  const PHRASE_WHY = { "wasn't": "wasn't + место/слово без -ing — это не Past Continuous.", "were": "There were + коробки — после were нет глагола на -ing.", "looked": "looked — это Past Simple (одно слово с -ed), а не was/were + -ing." };
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const { action, id, value } = button.dataset;
    if (action === "play") { playNote(id); return; }
    if (action === "transcript") {
      if (!C().played.includes(id)) { showToast("Сначала послушай запись."); return; }
      const opened = C().revealed;
      C().revealed = opened.includes(id) ? opened.filter((x) => x !== id) : [...opened, id];
      refresh({ action, id }); return;
    }
    if (action === "phrase") {
      const ph = phrases.find((p) => p.id === id);
      if (!ph) return;
      if (ph.ok) { if (!C().found.includes(id)) { C().found.push(id); newestTag = id; showToast("Улика найдена! Бирка появилась на Доске улик."); } }
      else { if (!C().rejected.includes(id)) C().rejected.push(id); showToast(PHRASE_WHY[ph.p] || "Это не was/were + -ing. Ищи две части."); }
      refresh({ action, id }); return;
    }
    if (action === "stage" || action === "next-stage") {
      state[button.dataset.kind].stage = Number(button.dataset.index);
      saveState(); render();
      if (action === "next-stage") document.getElementById(button.dataset.kind === "classMission" ? "classTabs" : "homeTabs").scrollIntoView({ behavior: "smooth", block: "start" });
      document.getElementById(`${button.dataset.kind}-tab-${button.dataset.index}`).focus({ preventScroll: true });
      return;
    }
    const answerMaps = { "class-who": C().who, "class-aux": C().aux, "class-tf": C().tf, "home-sort": H().sort };
    if (answerMaps[action]) { answerMaps[action][id] = value; refresh({ action, id, value }); return; }
    if (action === "case-where") { C().where = value; refresh({ action, value }); return; }
    if (action === "case-clue") {
      const s = C().clues; C().clues = s.includes(id) ? s.filter((x) => x !== id) : s.concat(id); C().cluesChecked = false;
      refresh({ action, id }); return;
    }
    if (action === "case-clues-check") {
      if (C().clues.length !== 2) { showToast("Выбери ровно две улики."); return; }
      C().cluesChecked = true; refresh({ action }); return;
    }
    if (action === "case-line-check") { C().lineChecked = true; refresh({ action }); return; }
    if (action === "bank-add") {
      const w = button.dataset.word, tgt = button.dataset.target;
      if (tgt === "caseLine") { C().line = (C().line.trim() + " " + w).trim(); C().lineChecked = false; refresh({ selector: "#caseLine" }); return; }
      if (tgt === "gap") {
        const g = lastGap && D.GAPS.find((x) => x.id === lastGap) ? lastGap : (D.GAPS.find((x) => !norm(H().gaps[x.id])) || D.GAPS[0]).id;
        H().gaps[g] = w; H().gapsChecked = false; lastGap = g; refresh({ selector: `#gap-${g}` }); return;
      }
      if (tgt === "write") { H()[lastWrite] = (H()[lastWrite].trim() + " " + w).trim(); H().wChecked = false; refresh({ selector: `#${lastWrite}` }); return; }
    }
    if (action === "gaps-check") { H().gapsChecked = true; refresh({ action }); showToast(gapsSolved() === D.GAPS.length ? "All correct!" : "Проверь пропуски, отмеченные красным."); return; }
    if (action === "write-check") { H().wChecked = true; refresh({ action }); showToast(writeOk() ? "Great sentences!" : "Посмотри подсказки под предложениями."); return; }
    if (action === "star") { H().rating = Number(value); refresh({ action, value }); return; }
    if (["add-word", "remove-word", "clear-build", "check-build"].includes(action)) {
      const t = H().b[Number(id)], build = D.BUILD[Number(id)];
      if (!t) return;
      const piece = Number(button.dataset.piece);
      if (action === "add-word" && !t.picked.includes(piece)) t.picked.push(piece);
      if (action === "remove-word") t.picked = t.picked.filter((x) => x !== piece);
      if (action === "clear-build") t.picked = [];
      if (action === "check-build") {
        const correct = t.picked.map((i) => t.words[i]).join(" ") === build.answer;
        t.ok = correct; t.checked = correct ? "right" : "wrong";
        showToast(correct ? "Correct sentence. Your report is growing." : "Не совсем. Попробуй другой порядок слов.");
      } else { t.ok = false; t.checked = ""; }
      refresh(action === "check-build" || action === "clear-build" ? { action, id } : null); return;
    }
    if (action === "jump-note") {
      C().stage = 0;
      if (C().played.includes(id) && !C().revealed.includes(id)) C().revealed.push(id);
      saveState(); render();
      document.getElementById(`note-${id}`).scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (action === "reset") {
      if (!window.confirm("Начать урок заново? Все ответы, рефлексия и код сотрутся, а варианты ответов перемешаются.")) return;
      stopAudio();
      state = fresh(); newestTag = ""; saveState(); render(); showToast("Дело открыто заново.");
      document.getElementById("class-mission").scrollIntoView({ behavior: "smooth" });
    }
  });

  /* ---------- hero image & atmosphere (arena) ---------- */
  const heroImage = document.getElementById("heroImage");
  function setAtmosphere() { document.documentElement.style.setProperty("--corridor-image", `url("${heroImage.currentSrc || heroImage.src}")`); }
  heroImage.addEventListener("load", setAtmosphere);
  if (heroImage.complete && heroImage.naturalWidth) setAtmosphere();

  render();
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); } });
    }, { threshold: .12 });
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          document.getElementById("classNav").classList.toggle("is-current", entry.target.id === "class-mission");
          document.getElementById("homeNav").classList.toggle("is-current", entry.target.id === "homework-mission");
        }
      });
    }, { rootMargin: "-25% 0px -50% 0px" });
    document.querySelectorAll(".mission-section").forEach((s) => navObserver.observe(s));
  } else document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
})();
