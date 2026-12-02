(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STORE = (window.SC && SC.STORAGE) || "tutorcall-snow-calendar-v1";

  const state = Object.assign({
    stages: { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false },
    report: [],
    hw: {},
    reflect: {}
  }, loadState());

  function loadState() {
    try { return JSON.parse(localStorage.getItem(STORE) || "{}") || {}; }
    catch (e) { return {}; }
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {}
  }

  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  function stopAudio() {
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (e) {}
  }
  function speak(text) {
    try {
      if (!("speechSynthesis" in window)) { toast("В этом браузере нет озвучки."); return; }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB";
      u.rate = 0.86;
      u.pitch = 1.06;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  function listenBtn(text, label) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn btn-ice btn-sm rt-listen";
    b.style.cssText = "color:#4a2a06;background:#fff3d0";
    b.textContent = label || "Слушать";
    b.addEventListener("click", (e) => { e.stopPropagation(); speak(text); });
    return b;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function normalize(s) {
    return String(s || "").toLowerCase().replace(/[.,?!'’]/g, "").replace(/\s+/g, " ").trim();
  }
  function setFeedback(el, kind, html) {
    if (!el) return;
    el.className = "feedback" + (kind ? " " + kind : "");
    el.innerHTML = html;
  }
  function totalDone() {
    return [1, 2, 3, 4, 5, 6].filter((n) => state.stages[n]).length;
  }
  function updateProgress() {
    const done = totalDone();
    const pct = Math.round((done / 6) * 100);
    if ($("#progressFill")) $("#progressFill").style.width = pct + "%";
    if ($("#progressLabel")) $("#progressLabel").textContent = done + " / 6";
    if ($("#progressBar")) $("#progressBar").setAttribute("aria-valuenow", String(pct));
    $$("#railList li").forEach((li) => {
      const k = li.getAttribute("data-rail");
      if (k === "hw") return;
      li.classList.toggle("done", !!state.stages[k]);
    });
    maybeShowCode();
  }
  function completeStage(n) {
    if (!state.stages[n]) {
      state.stages[n] = true;
      save();
      updateProgress();
      toast(n === 6 ? "Отчёт готов! Все плитки горят." : ("Этап " + n + " пройден! Ключ найден."));
    } else {
      save();
      updateProgress();
    }
  }
  function maybeShowCode() {
    const ready = [1, 2, 3, 4, 5, 6].every((n) => state.stages[n]);
    const box = $("#endingBox");
    const hint = $("#endingHint");
    if (!box) return;
    if (ready) {
      box.hidden = false;
      if ($("#endingCode")) $("#endingCode").textContent = SC.ENDING_CODE;
      if (hint) hint.hidden = true;
    } else {
      box.hidden = true;
      if (hint) { hint.hidden = false; hint.textContent = "Пройди пять этапов и зажги все семь плиток отчёта — тогда здесь появится код."; }
    }
  }

  /* snow */
  (function snowfall() {
    const cv = $("#snowCanvas");
    if (!cv || reduceMotion) return;
    const ctx = cv.getContext("2d");
    let w, h, flakes = [];
    function resize() {
      w = cv.width = window.innerWidth;
      h = cv.height = window.innerHeight;
      const count = Math.min(140, Math.round(w / 11));
      flakes = new Array(count).fill(0).map(() => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 2.6 + 0.7, s: Math.random() * 0.7 + 0.28,
        d: Math.random() * Math.PI * 2, o: Math.random() * 0.55 + 0.32
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.s; f.d += 0.008; f.x += Math.sin(f.d) * 0.55;
        if (f.y > h + 6) { f.y = -8; f.x = Math.random() * w; }
        if (f.x > w + 8) f.x = -8;
        if (f.x < -8) f.x = w + 8;
        ctx.beginPath();
        ctx.fillStyle = "rgba(255,255,255," + f.o + ")";
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    window.addEventListener("resize", resize);
    resize();
    draw();
  })();

  /* ===== Hunt ===== */
  const huntGrid = $("#huntGrid"), huntFeedback = $("#huntFeedback");
  let huntIdx = 0, huntWrong = 0, huntBusy = false;

  function buildHunt() {
    const item = SC.HUNT[huntIdx];
    if (!item || !huntGrid) return;
    $("#huntIndex").textContent = huntIdx + 1;
    $("#huntQuestion").innerHTML = item.q;
    const pool = [item.answer];
    const others = SC.HUNT.map((h) => h.answer).filter((a) => a !== item.answer);
    shuffle(others).slice(0, 3).forEach((a) => { if (!pool.includes(a)) pool.push(a); });
    shuffle(SC.HUNT_DECOYS).forEach((a) => { if (pool.length < 8 && !pool.includes(a)) pool.push(a); });
    huntGrid.innerHTML = "";
    shuffle(pool).forEach((word) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "hunt-tile";
      b.innerHTML = "<span></span>";
      b.firstChild.textContent = word;
      b.addEventListener("click", () => onHuntClick(b, word));
      huntGrid.appendChild(b);
    });
    huntWrong = 0;
    $("#huntDots").innerHTML = SC.HUNT.map((_, i) => '<span class="dot' + (i < huntIdx ? " on" : "") + '"></span>').join("");
    setFeedback(huntFeedback, null, "Нажми на плитку с правильным ответом.");
  }
  function onHuntClick(tile, word) {
    if (huntBusy || tile.classList.contains("gone") || tile.classList.contains("found")) return;
    const item = SC.HUNT[huntIdx];
    if (word === item.answer) {
      huntBusy = true;
      tile.classList.add("found");
      setFeedback(huntFeedback, "good", "<b>" + item.answer + "</b> — лёд растаял и загорелся! Плитка найдена.");
      const dots = $$("#huntDots .dot");
      if (dots[huntIdx]) dots[huntIdx].classList.add("on");
      setTimeout(() => {
        huntBusy = false;
        huntIdx++;
        if (huntIdx >= SC.HUNT.length) {
          completeStage(1);
          setFeedback(huntFeedback, "good", "Все семь дней найдены! <b>Ключ 1 у тебя.</b> Переходи к активностям.");
          huntGrid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:22px 10px"><p style="font-family:Fredoka,Nunito,sans-serif;font-weight:700;font-size:1.4rem;color:#7a4a0e;margin:0">Все дни недели спасены!</p><p style="margin-top:10px;color:#3c5480;font-weight:800">Monday · Tuesday · Wednesday · Thursday · Friday · Saturday · Sunday</p></div>';
          $("#huntIndex").textContent = "7";
          $("#huntDots").innerHTML = SC.HUNT.map(() => '<span class="dot on"></span>').join("");
          return;
        }
        buildHunt();
      }, reduceMotion ? 200 : 900);
    } else {
      huntWrong++;
      tile.classList.add("gone");
      if (huntWrong < 3) setFeedback(huntFeedback, "oops", "Эта плитка растаяла зря… Подсказка: " + item.hint);
      else {
        setFeedback(huntFeedback, "oops", "Вьюга путает! Ищи <b>" + item.answer + "</b>.");
        $$(".hunt-tile").forEach((t) => {
          if (t.textContent.trim() === item.answer) t.style.boxShadow = "0 0 22px rgba(255,200,80,.9)";
        });
      }
    }
  }
  (function lensFollow() {
    const field = $("#huntField"), lens = $("#lens");
    if (!field || !lens) return;
    if (window.matchMedia("(hover: none)").matches) {
      field.classList.add("touch-mode");
      lens.style.display = "none";
      return;
    }
    field.addEventListener("pointermove", (e) => {
      const r = field.getBoundingClientRect();
      lens.style.left = (e.clientX - r.left) + "px";
      lens.style.top = (e.clientY - r.top) + "px";
      lens.classList.add("show");
    });
    field.addEventListener("pointerleave", () => lens.classList.remove("show"));
  })();
  $("#huntHint").addEventListener("click", () => {
    const item = SC.HUNT[Math.min(huntIdx, SC.HUNT.length - 1)];
    setFeedback(huntFeedback, "oops", "Лупа подсказывает: " + item.hint);
  });
  $("#huntRestart").addEventListener("click", () => { huntIdx = 0; huntBusy = false; buildHunt(); });

  /* ===== Quiz ===== */
  let quizDone = 0;
  function buildQuiz() {
    const list = $("#quizList");
    if (!list) return;
    list.innerHTML = "";
    quizDone = 0;
    SC.QUIZ.forEach((item, i) => {
      const wrap = document.createElement("div");
      wrap.className = "quiz-item";
      wrap.innerHTML =
        '<div class="quiz-line"><span class="quiz-n">' + (i + 1) + "</span>" +
        '<p class="quiz-sentence">' + item.s.replace("______", '<span class="gap">???</span>') + "</p></div>" +
        '<p class="hint" style="margin:6px 0 8px;font-size:.85rem">' + item.ru + "</p>" +
        '<div class="choices"></div>';
      const box = $(".choices", wrap);
      shuffle(SC.QUIZ_OPTIONS).forEach((opt) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "choice";
        b.textContent = opt;
        b.addEventListener("click", () => {
          if (wrap.dataset.done) return;
          if (opt === item.a) {
            wrap.dataset.done = "1";
            b.classList.add("right");
            const gap = $(".gap", wrap);
            gap.textContent = item.a;
            gap.classList.add("filled");
            $$(".choice", wrap).forEach((x) => { if (x !== b) x.style.opacity = ".45"; });
            setFeedback($("#quizFeedback"), "good", "Верно! <span class=\"en\">" + item.a + "</span>.");
            quizDone++;
            if (quizDone >= SC.QUIZ.length) {
              completeStage(2);
              setFeedback($("#quizFeedback"), "good", "Все семь фраз готовы! <b>Ключ 2 у тебя.</b>");
            }
          } else {
            b.classList.add("wrong");
            setFeedback($("#quizFeedback"), "oops", "Этот ответ растворился. Подумай: " + item.ru.toLowerCase());
          }
        });
        box.appendChild(b);
      });
      list.appendChild(wrap);
    });
  }

  /* ===== Board ===== */
  const board = $("#board"), tray = $("#tray"), boardFeedback = $("#boardFeedback");
  let selectedChip = null, placed = 0;
  function buildBoard() {
    if (!board || !tray) return;
    board.innerHTML = "";
    tray.innerHTML = "";
    placed = 0;
    selectedChip = null;
    SC.DAYS.forEach((d) => {
      const col = document.createElement("div");
      col.className = "day-col";
      col.dataset.day = d.key;
      col.innerHTML = '<div class="day-name">' + d.key + '</div><div class="day-ru">' + d.ru + '</div><div class="slot">перетащи сюда</div>';
      col.addEventListener("click", () => dropTo(d.key));
      col.addEventListener("dragover", (e) => { e.preventDefault(); col.classList.add("over"); });
      col.addEventListener("dragleave", () => col.classList.remove("over"));
      col.addEventListener("drop", (e) => {
        e.preventDefault();
        col.classList.remove("over");
        placeChip(e.dataTransfer.getData("text/plain"), d.key);
      });
      board.appendChild(col);
    });
    shuffle(SC.TILES).forEach((t) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip";
      chip.textContent = t.text;
      chip.draggable = true;
      chip.dataset.id = t.id;
      chip.dataset.day = t.day;
      chip.addEventListener("click", () => {
        if (chip.classList.contains("used")) return;
        $$(".chip").forEach((c) => c.classList.remove("sel"));
        chip.classList.add("sel");
        selectedChip = chip;
        setFeedback(boardFeedback, null, "Плитка <b>" + t.text + "</b> взята. Теперь нажми на нужный день недели.");
      });
      chip.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", t.id);
        chip.classList.add("dragging");
      });
      chip.addEventListener("dragend", () => chip.classList.remove("dragging"));
      tray.appendChild(chip);
    });
    setFeedback(boardFeedback, null, "Возьми плитку и отправляй её к правильному дню.");
  }
  function dropTo(dayKey) {
    if (!selectedChip) {
      setFeedback(boardFeedback, "oops", "Сначала нажми на снежную плитку внизу, потом — на день.");
      return;
    }
    placeChip(selectedChip.dataset.id, dayKey);
  }
  function placeChip(id, dayKey) {
    const chip = $('.chip[data-id="' + id + '"]');
    if (!chip || chip.classList.contains("used")) return;
    const col = $('.day-col[data-day="' + dayKey + '"]');
    if (chip.dataset.day === dayKey) {
      chip.classList.add("used");
      chip.classList.remove("sel");
      selectedChip = null;
      const slot = $(".slot", col);
      slot.textContent = chip.textContent;
      slot.classList.add("filled");
      col.classList.add("ok");
      placed++;
      setFeedback(boardFeedback, "good", "<b>" + chip.textContent + "</b> — верно! Плитка встала в лёд.");
      if (placed >= SC.TILES.length) {
        completeStage(3);
        setFeedback(boardFeedback, "good", "Календарь собран! <b>Ключ 3 у тебя.</b>");
        toast("Снежный календарь готов!");
      }
    } else {
      col.classList.add("shake");
      chip.classList.add("shake");
      setTimeout(() => { col.classList.remove("shake"); chip.classList.remove("shake"); }, 500);
      setFeedback(boardFeedback, "oops", "Плитка скользнула мимо. Подсказка: <b>" + chip.textContent + "</b> бывает в " + chip.dataset.day + ".");
    }
  }
  $("#boardReset").addEventListener("click", () => {
    if (state.stages[3]) { state.stages[3] = false; save(); updateProgress(); }
    buildBoard();
  });
  $("#boardCheck").addEventListener("click", () => {
    if (placed >= SC.TILES.length) {
      setFeedback(boardFeedback, "good", "Всё на местах! <b>Monday</b> — music lesson, <b>Tuesday/Thursday</b> — gymnastics, <b>Wednesday/Friday</b> — basketball.");
    } else {
      setFeedback(boardFeedback, "oops", "Ещё " + (SC.TILES.length - placed) + " плиток ждут своего дня.");
    }
  });

  /* ===== True / False ===== */
  let tfDone = 0;
  function buildTF() {
    const list = $("#tfList");
    if (!list) return;
    list.innerHTML = "";
    tfDone = 0;
    SC.TF.forEach((item, i) => {
      const row = document.createElement("div");
      row.className = "tf-item";
      row.innerHTML =
        '<span class="tf-mark num">' + (i + 1) + "</span>" +
        '<p class="tf-text"><span class="en">' + item.t + "</span></p>" +
        '<div class="tf-btns"><button class="tf-btn" type="button" data-v="true">TRUE</button>' +
        '<button class="tf-btn" type="button" data-v="false">FALSE</button></div>';
      $$(".tf-btn", row).forEach((b) => {
        b.addEventListener("click", () => {
          if (row.dataset.done) return;
          const val = b.dataset.v === "true";
          if (val === item.a) {
            row.dataset.done = "1";
            b.classList.add("right");
            $$(".tf-btn", row).forEach((x) => { if (x !== b) x.disabled = true; });
            setFeedback($("#tfFeedback"), "good", item.why);
            tfDone++;
            if (tfDone >= SC.TF.length) {
              completeStage(4);
              setFeedback($("#tfFeedback"), "good", "Все восемь фактов проверены! <b>Ключ 4 у тебя.</b>");
            }
          } else {
            b.classList.add("wrong");
            setFeedback($("#tfFeedback"), "oops", "Не соглашайся так быстро! " + item.why);
          }
        });
      });
      list.appendChild(row);
    });
  }

  /* ===== Sentence builder ===== */
  let buildDone = 0;
  function punctTrim(s) { return s.replace(/[?.!]/g, "").trim(); }
  function buildBuilder() {
    const list = $("#buildList");
    if (!list) return;
    list.innerHTML = "";
    buildDone = 0;
    SC.BUILD.forEach((item, i) => {
      const words = punctTrim(item.en).split(" ").concat(item.extra || []);
      const wrap = document.createElement("div");
      wrap.className = "build-item";
      wrap.innerHTML =
        '<div class="build-ru"><b>' + (i + 1) + ".</b> " + item.ru + "</div>" +
        '<div class="answer-line"><span class="empty">Нажимай на слова внизу — они соберутся здесь</span></div>' +
        '<div class="bank"></div>' +
        '<button class="btn btn-ice btn-sm" type="button" style="margin-top:12px;color:#4a2a06;background:#fff3d0">Проверить</button>';
      const line = $(".answer-line", wrap);
      const bank = $(".bank", wrap);
      const check = $("button", wrap);
      function clearEmpty() {
        const emp = $(".empty", line);
        if (emp) emp.remove();
      }
      function maybeEmpty() {
        if (!line.children.length) {
          const s = document.createElement("span");
          s.className = "empty";
          s.textContent = "Нажимай на слова внизу — они соберутся здесь";
          line.appendChild(s);
        }
      }
      shuffle(words).forEach((w) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "wchip";
        chip.textContent = w;
        chip.addEventListener("click", () => {
          if (chip.classList.contains("used") || check.disabled) return;
          chip.classList.add("used");
          clearEmpty();
          const c = document.createElement("button");
          c.type = "button";
          c.className = "wchip placed";
          c.textContent = w;
          c.addEventListener("click", () => {
            if (check.disabled) return;
            c.remove();
            chip.classList.remove("used");
            maybeEmpty();
          });
          line.appendChild(c);
        });
        bank.appendChild(chip);
      });
      check.addEventListener("click", () => {
        const made = $$(".wchip.placed", line).map((c) => c.textContent).join(" ");
        if (normalize(made) === normalize(punctTrim(item.en))) {
          line.classList.add("ok");
          check.disabled = true;
          setFeedback($("#buildFeedback"), "good", "Идеально: <span class=\"en\">" + item.en + "</span>");
          buildDone++;
          if (buildDone >= SC.BUILD.length) {
            completeStage(5);
            setFeedback($("#buildFeedback"), "good", "Все предложения собраны! <b>Ключ 5 у тебя.</b>");
          }
        } else {
          setFeedback($("#buildFeedback"), "oops", "Пока не сходится. Помни порядок: <b>Кто → что делает → когда</b>. Лишние слова оставь в банке.");
          line.classList.add("shake");
          setTimeout(() => line.classList.remove("shake"), 500);
        }
      });
      list.appendChild(wrap);
    });
  }

  /* ===== Report ===== */
  let litCount = 0;
  function buildReport() {
    const grid = $("#reportGrid");
    if (!grid) return;
    grid.innerHTML = "";
    litCount = 0;
    SC.REPORT.forEach((r) => {
      const el = document.createElement("div");
      el.className = "report-tile";
      el.innerHTML = '<button type="button" class="rt-day-btn" style="all:unset;cursor:pointer;display:block;width:100%"><div class="rt-day">' + r.d + '</div><div class="rt-phrase">нажми, чтобы зажечь</div></button>';
      const phrase = $(".rt-phrase", el);
      const ignite = () => {
        if (el.classList.contains("lit")) return;
        el.classList.add("lit");
        phrase.textContent = r.ph;
        el.appendChild(listenBtn(r.ph));
        litCount++;
        setFeedback($("#reportFeedback"), "good", r.ph);
        if (litCount >= SC.REPORT.length) {
          state.report = SC.REPORT.map((x) => x.d);
          completeStage(6);
          setFeedback($("#reportFeedback"), "good", "Вся неделя горит! Дело раскрыто — <b>The Snow Calendar is back!</b>");
          toast("Миссия выполнена! Все семь плиток светятся.");
        }
      };
      $(".rt-day-btn", el).addEventListener("click", ignite);
      grid.appendChild(el);
    });
  }
  $("#reportAll").addEventListener("click", () => {
    $$("#reportGrid .report-tile").forEach((el, i) => {
      setTimeout(() => {
        const btn = $(".rt-day-btn", el);
        if (btn && !el.classList.contains("lit")) btn.click();
      }, reduceMotion ? 0 : i * 180);
    });
  });
  $("#reportReset").addEventListener("click", () => {
    if (state.stages[6]) { state.stages[6] = false; state.report = []; save(); updateProgress(); }
    buildReport();
    setFeedback($("#reportFeedback"), null, "Зажги семь плиток недели.");
  });
  $("#reportSpeak").addEventListener("click", () => {
    speak(SC.REPORT.map((r) => r.ph).join(" "));
    toast("Слушай и повторяй отчёт вслух.");
  });

  /* ===== Homework ===== */
  function answersOf(item) {
    return (item.a || item.good || []).map(normalize);
  }
  function buildHW() {
    const plan = $("#hwPlan");
    if (plan) {
      plan.innerHTML = "";
      SC.DAYS.forEach((d) => {
        const row = document.createElement("div");
        row.className = "hw-item";
        row.innerHTML = '<div class="hw-row"><span class="hw-day">' + d.key + '</span><input class="field" data-hw="plan-' + d.key + '" placeholder="On ' + d.key + ' I ..."></div>';
        plan.appendChild(row);
      });
    }
    const fin = $("#hwFinish");
    if (fin) {
      fin.innerHTML = "";
      SC.HW_FINISH.forEach((f, i) => {
        const row = document.createElement("div");
        row.className = "hw-item";
        row.innerHTML = '<div class="hw-row"><span class="hw-day num">' + (i + 1) + '</span><span class="hint" style="flex:1 1 220px">' + f.s + '</span><input class="field" data-hw="finish-' + i + '" placeholder="Впиши ответ"></div>';
        fin.appendChild(row);
      });
    }
    const fix = $("#hwFix");
    if (fix) {
      fix.innerHTML = "";
      SC.HW_FIX.forEach((f, i) => {
        const row = document.createElement("div");
        row.className = "hw-item";
        row.innerHTML = '<div class="hw-row"><span class="hw-day num">' + (i + 1) + '</span><span class="hint" style="flex:1 1 220px;color:#8b3f63">' + f.bad + '</span></div><input class="field" data-hw="fix-' + i + '" placeholder="Правильный вариант" style="margin-top:8px">';
        fix.appendChild(row);
      });
    }
    $$("[data-hw]").forEach((el) => {
      const key = el.getAttribute("data-hw");
      if (state.hw[key]) el.value = state.hw[key];
      el.addEventListener("input", () => { state.hw[key] = el.value; save(); });
    });
  }
  function markFields(sel, items) {
    $$(sel).forEach((el, i) => {
      const val = normalize(el.value);
      const ok = val && answersOf(items[i]).includes(val);
      el.classList.toggle("ok", !!ok);
      el.classList.toggle("no", !!el.value.trim() && !ok);
    });
    toast("Проверено! Зелёным — верно, красным — попробуй ещё раз.");
  }
  $("#hwFinishCheck").addEventListener("click", () => markFields("#hwFinish [data-hw]", SC.HW_FINISH));
  $("#hwFixCheck").addEventListener("click", () => markFields("#hwFix [data-hw]", SC.HW_FIX));
  $("#hwDownload").addEventListener("click", () => {
    const lines = ["THE SNOW CALENDAR — HOMEWORK", "My busy week (Academy Stars 2, Unit 2, Lesson 1)", "", "Задание 1. Моё расписание недели"];
    SC.DAYS.forEach((d) => lines.push(d.key + ": " + (state.hw["plan-" + d.key] || "________________")));
    lines.push("", "Задание 2. Закончи предложения");
    SC.HW_FINISH.forEach((f, i) => lines.push((i + 1) + ". " + (state.hw["finish-" + i] || "")));
    lines.push("", "Задание 3. Исправь ошибку");
    SC.HW_FIX.forEach((f, i) => lines.push((i + 1) + ". " + (state.hw["fix-" + i] || "")));
    lines.push("", "Мини-диалог");
    ["dialog-1", "dialog-2", "dialog-3"].forEach((k) => lines.push(state.hw[k] || "________________"));
    lines.push("", "Рефлексия");
    SC.REFLECTION.forEach((_, i) => lines.push((i + 1) + ". " + (state.hw["reflect-" + i] || "________________")));
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "my-busy-week-homework.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    toast("Файл с твоими ответами скачан.");
  });
  $("#hwPrint").addEventListener("click", () => window.print());
  $("#hwClear").addEventListener("click", () => {
    $$("[data-hw]").forEach((el) => { el.value = ""; el.classList.remove("ok", "no"); });
    state.hw = {};
    save();
    toast("Поля очищены.");
  });

  /* ===== Reflection ===== */
  function buildReflection() {
    const panel = $("#reflectPanel");
    if (!panel) return;
    panel.innerHTML = "";
    SC.REFLECTION.forEach((r, i) => {
      const item = document.createElement("div");
      item.className = "reflect-item";
      item.innerHTML = '<p class="reflect-q">' + (i + 1) + ". " + r.q + '</p><div class="pill-row" data-reflect="r' + i + '"></div>' +
        '<textarea class="field" data-hw="reflect-' + i + '" placeholder="' + r.ph + '" style="margin-top:13px"></textarea>';
      const row = $(".pill-row", item);
      r.pills.forEach((p) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "pill";
        b.textContent = p;
        if (state.reflect["r" + i] === p) b.classList.add("on");
        b.addEventListener("click", () => {
          $$(".pill", row).forEach((x) => x.classList.remove("on"));
          b.classList.add("on");
          state.reflect["r" + i] = p;
          save();
        });
        row.appendChild(b);
      });
      panel.appendChild(item);
    });
    $$("#reflectPanel [data-hw]").forEach((el) => {
      const key = el.getAttribute("data-hw");
      if (state.hw[key]) el.value = state.hw[key];
      el.addEventListener("input", () => { state.hw[key] = el.value; save(); });
    });
  }
  $("#reflectSave").addEventListener("click", () => { save(); toast("Рефлексия сохранена. Отличная работа, детектив!"); });

  /* ===== Cards modal ===== */
  const modal = $("#cardsModal");
  function openCards() {
    if (!modal) return;
    modal.classList.add("open");
    document.body.classList.add("modal-open");
    $("#cardsClose") && $("#cardsClose").focus();
  }
  function closeCards() {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.classList.remove("modal-open");
  }
  $$("[data-open-cards]").forEach((b) => b.addEventListener("click", openCards));
  $("#cardsClose").addEventListener("click", closeCards);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeCards(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCards(); });
  $("#cardsPrint").addEventListener("click", () => { openCards(); setTimeout(() => window.print(), 50); });

  /* ===== Reset ===== */
  $("#resetBtn").addEventListener("click", () => {
    if (!confirm("Сбросить весь прогресс урока и начать расследование заново?")) return;
    stopAudio();
    try { localStorage.removeItem(STORE); } catch (e) {}
    window.location.reload();
  });

  /* image fallback */
  $$("img").forEach((img) => {
    img.addEventListener("error", () => {
      img.style.display = "none";
      const holder = img.closest(".figure, .poster-frame");
      if (holder) holder.classList.add("img-fallback");
    });
  });

  /* init */
  buildHunt();
  buildQuiz();
  buildBoard();
  buildTF();
  buildBuilder();
  buildReport();
  buildHW();
  buildReflection();
  updateProgress();
})();
