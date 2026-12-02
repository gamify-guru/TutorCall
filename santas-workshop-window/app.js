/* Santa's Workshop Window — game, frost wipe, banks, storage */
(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const state = {
    list: [],
    index: 0,
    count: 0,
    wrongTotal: 0,
    wrongThis: 0,
    started: false,
    won: false,
    reflection: ["", "", ""],
  };

  let sayTimer = null;
  let pollTimer = null;
  let audioCtx = null;

  const byKey = () => {
    const m = {};
    SWW.vocab.forEach((v) => { m[v.key] = v; });
    return m;
  };

  function norm(s) {
    return String(s || "").toLowerCase().replace(/[^a-z]/g, "");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function load() {
    try {
      const raw = localStorage.getItem(SWW.STORAGE);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (Array.isArray(d.list) && d.list.length === SWW.TOTAL) state.list = d.list;
      if (typeof d.index === "number") state.index = d.index;
      if (typeof d.count === "number") state.count = d.count;
      if (typeof d.wrongTotal === "number") state.wrongTotal = d.wrongTotal;
      if (typeof d.started === "boolean") state.started = d.started;
      if (typeof d.won === "boolean") state.won = d.won;
      if (Array.isArray(d.reflection)) state.reflection = d.reflection.concat(["", "", ""]).slice(0, 3);
    } catch (e) { /* ignore bad storage */ }
  }

  function save() {
    localStorage.setItem(SWW.STORAGE, JSON.stringify({
      list: state.list,
      index: state.index,
      count: state.count,
      wrongTotal: state.wrongTotal,
      started: state.started,
      won: state.won,
      reflection: state.reflection,
    }));
  }

  function buildList() {
    const required = SWW.vocab.filter((v) => !v.extra).map((v) => v.key);
    const extras = SWW.vocab.filter((v) => v.extra).map((v) => v.key);
    const extra = extras[Math.floor(Math.random() * extras.length)];
    const list = shuffle(required);
    const at = 1 + Math.floor(Math.random() * (list.length - 1));
    list.splice(at, 0, extra);
    return list;
  }

  function current() {
    return byKey()[state.list[state.index]] || null;
  }

  function stopAudio() {
    try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
  }

  function speak(text) {
    if (!text || !window.speechSynthesis) return;
    stopAudio();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB";
    u.rate = 0.9;
    const voices = speechSynthesis.getVoices() || [];
    const gb = voices.find((v) => /en-GB/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang));
    if (gb) u.voice = gb;
    speechSynthesis.speak(u);
  }

  function beep(ok) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = "sine";
      o.frequency.value = ok ? 660 : 220;
      g.gain.value = 0.04;
      o.connect(g); g.connect(audioCtx.destination);
      o.start();
      o.stop(audioCtx.currentTime + (ok ? 0.16 : 0.22));
    } catch (e) {}
  }

  function say(text, ru) {
    $("#sayText").textContent = text;
    if (ru) {
      /* also keep Russian context in the feedback area if needed */
    }
  }

  function setProgress() {
    const n = state.count;
    $("#progressText").textContent = n + "/" + SWW.TOTAL;
    const bar = $("#pbar");
    if (bar) bar.style.setProperty("--p", (n / SWW.TOTAL * 100) + "%");
  }

  function renderGallery() {
    const box = $("#gallery");
    box.innerHTML = "";
    SWW.vocab.forEach((v) => {
      const card = document.createElement("article");
      card.className = "gallery-card";
      card.innerHTML =
        '<div class="pic">' + SWWArt.itemSVG(v.key) + "</div>" +
        "<h3>" + v.key + (v.extra ? " <small>(bonus)</small>" : "") + "</h3>" +
        "<p>" + v.hint + "</p>" +
        '<button type="button" class="btn-tts" data-speak="' + v.key.replace(/"/g, "") + '">Listen (en-GB)</button>';
      box.appendChild(card);
    });
  }

  function renderKeyboard() {
    const kb = $("#keyboard");
    const rows = ["QWERTYUIO", "ASDFGHJKL", "ZXCVBNM"];
    kb.innerHTML = "";
    rows.forEach((row, i) => {
      const r = document.createElement("div");
      r.className = "krow" + (i === 2 ? " last" : "");
      if (i === 2) r.style.gridTemplateColumns = "repeat(" + row.length + ",1fr) 1.4fr";
      row.split("").forEach((ch) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "key";
        b.dataset.k = ch;
        b.textContent = ch;
        r.appendChild(b);
      });
      if (i === 2) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "key fn";
        b.dataset.k = "Backspace";
        b.setAttribute("aria-label", "Backspace");
        b.textContent = "⌫";
        r.appendChild(b);
      }
      kb.appendChild(r);
    });
    const r = document.createElement("div");
    r.className = "krow duo";
    const space = document.createElement("button");
    space.type = "button";
    space.className = "key fn";
    space.dataset.k = " ";
    space.textContent = "space";
    space.setAttribute("aria-label", "Space");
    const hint = document.createElement("button");
    hint.type = "button";
    hint.className = "key fn hint";
    hint.dataset.k = "Hint";
    hint.textContent = "Hint";
    r.appendChild(space);
    r.appendChild(hint);
    kb.appendChild(r);
  }

  function bankFor(word) {
    const others = SWW.vocab.map((v) => v.key).filter((k) => k !== word);
    const picks = shuffle(others).slice(0, 3);
    const fakes = shuffle(SWW.fakeWords.filter((f) => norm(f) !== norm(word))).slice(0, 2);
    return shuffle([word].concat(picks, fakes));
  }

  function renderBank(word) {
    const box = $("#wordBank");
    box.innerHTML = "";
    bankFor(word).forEach((w) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.dataset.word = w;
      b.textContent = w;
      box.appendChild(b);
    });
  }

  function feedback(el, kind, html) {
    const box = el || $("#fb-play");
    if (!html) { box.innerHTML = ""; box.className = "feedback-host"; return; }
    box.className = "feedback-host";
    box.innerHTML = '<div class="feedback is-' + kind + '">' + html + "</div>";
  }

  /* ---------- Frost wipe ---------- */
  const Frost = {
    canvas: null,
    ctx: null,
    drawing: false,
    last: null,
    ready: false,
    resize() {
      this.canvas = $("#frost");
      if (!this.canvas) return;
      const r = this.canvas.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      this.canvas.width = Math.max(1, Math.round(r.width * dpr));
      this.canvas.height = Math.max(1, Math.round(r.height * dpr));
      this.ctx = this.canvas.getContext("2d");
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.fill(r.width, r.height);
      this.ready = true;
    },
    fill(w, h) {
      const ctx = this.ctx;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const dpr = this.canvas.width / w;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "rgba(226, 240, 255, 0.97)");
      g.addColorStop(0.5, "rgba(196, 222, 245, 0.96)");
      g.addColorStop(1, "rgba(174, 206, 236, 0.97)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      for (let i = 0; i < 80; i++) {
        const x = Math.random() * w, y = Math.random() * h, r = 4 + Math.random() * 18;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = "rgba(255,255,255,0.45)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 18; i++) {
        const x = Math.random() * w, y = Math.random() * h, s = 5 + Math.random() * 9;
        ctx.beginPath();
        for (let a = 0; a < 6; a++) {
          const ang = (Math.PI / 3) * a;
          ctx.moveTo(x, y);
          ctx.lineTo(x + Math.cos(ang) * s, y + Math.sin(ang) * s);
        }
        ctx.stroke();
      }
    },
    pos(e) {
      const r = this.canvas.getBoundingClientRect();
      const src = e.touches ? e.touches[0] : e;
      return { x: src.clientX - r.left, y: src.clientY - r.top };
    },
    stroke(x, y, r) {
      if (!this.ctx) return;
      this.ctx.globalCompositeOperation = "destination-out";
      this.ctx.beginPath();
      this.ctx.arc(x, y, r || 28, 0, Math.PI * 2);
      this.ctx.fill();
      if (this.last) {
        this.ctx.lineWidth = (r || 28) * 2;
        this.ctx.lineCap = "round";
        this.ctx.beginPath();
        this.ctx.moveTo(this.last.x, this.last.y);
        this.ctx.lineTo(x, y);
        this.ctx.stroke();
      }
      this.last = { x, y };
    },
    cleared() {
      if (!this.ctx) return 0;
      const w = this.canvas.width, h = this.canvas.height;
      const m = 0.18;
      const x = Math.floor(w * m), y = Math.floor(h * m);
      const cw = Math.max(1, Math.floor(w * (1 - 2 * m)));
      const ch = Math.max(1, Math.floor(h * (1 - 2 * m)));
      let data;
      try { data = this.ctx.getImageData(x, y, cw, ch).data; }
      catch (e) { return 0; }
      let n = 0, c = 0;
      for (let i = 3; i < data.length; i += 16) {
        n++;
        if (data[i] < 60) c++;
      }
      return n ? c / n : 0;
    },
    autoWipe(done) {
      if (!this.canvas) return;
      const r = this.canvas.getBoundingClientRect();
      const w = r.width, h = r.height;
      const cx = w / 2, cy = h / 2;
      let step = 0;
      const max = 90;
      const tick = () => {
        const t = step / max;
        const ang = t * Math.PI * 8;
        const rad = t * Math.max(w, h) * 0.7;
        this.last = null;
        this.stroke(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad, 36);
        this.last = null;
        this.stroke(cx + Math.cos(ang + Math.PI) * rad, cy + Math.sin(ang + Math.PI) * rad, 36);
        step++;
        if (step < max && this.cleared() < 0.95) {
          requestAnimationFrame(tick);
        } else {
          const r = this.canvas.getBoundingClientRect();
          this.ctx.globalCompositeOperation = "destination-out";
          this.ctx.fillRect(0, 0, r.width, r.height);
          if (done) done();
        }
      };
      requestAnimationFrame(tick);
    }
  };

  function clearPoll() {
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
  }

  function startWipeWatch() {
    clearPoll();
    pollTimer = setInterval(() => {
      if (Frost.cleared() > 0.42) {
        clearPoll();
        revealPicture(false);
      }
    }, 140);
  }

  function bindFrost() {
    const canvas = $("#frost");
    const win = $("#window");
    const down = (e) => {
      if (!$("#window").classList.contains("wiping")) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      Frost.drawing = true;
      Frost.last = null;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      const p = Frost.pos(e);
      Frost.stroke(p.x, p.y, 30);
      e.preventDefault();
    };
    const move = (e) => {
      if (!$("#window").classList.contains("wiping")) return;
      /* Hover wipe with mouse only; touch must be pressed */
      const hovering = e.pointerType === "mouse" && e.buttons === 0 && !Frost.drawing;
      if (!Frost.drawing && !hovering) return;
      const p = Frost.pos(e);
      Frost.stroke(p.x, p.y, hovering ? 22 : 30);
    };
    const up = (e) => {
      Frost.drawing = false;
      Frost.last = null;
      try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("pointerleave", () => { Frost.last = null; });
    /* Also accept events on the window in case frost is thin */
    win.addEventListener("pointerdown", (e) => {
      if (e.target === canvas) return;
      if ($("#window").classList.contains("wiping")) down(e);
    });
  }

  /* ---------- Rounds ---------- */
  function showItem(key) {
    $("#itemSlot").innerHTML = SWWArt.itemSVG(key);
  }

  function beginRound() {
    clearPoll();
    feedback($("#fb-play"), "", "");
    const item = current();
    if (!item) { finishIfDone(); return; }
    showItem(item.key);
    $("#answer").value = "";
    $("#answerForm").hidden = true;
    $("#listenBtn").hidden = true;
    $("#keyboard").classList.add("locked");
    $("#revealBtn").hidden = false;
    $("#window").classList.add("wiping");
    $("#wipePrompt").classList.remove("hide");
    if (Frost.canvas) {
      Frost.canvas.style.opacity = "1";
      Frost.canvas.style.pointerEvents = "";
    }
    say("Wipe the frost with your mitten!");
    requestAnimationFrame(() => {
      Frost.resize();
      startWipeWatch();
    });
  }

  function revealPicture(fromButton) {
    clearPoll();
    $("#window").classList.remove("wiping");
    $("#wipePrompt").classList.add("hide");
    const item = current();
    if (!item) return;
    const after = () => {
      if (Frost.canvas) {
        const r = Frost.canvas.getBoundingClientRect();
        if (Frost.ctx && r.width) {
          const dpr = Frost.canvas.width / Math.max(1, r.width);
          Frost.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          Frost.ctx.globalCompositeOperation = "destination-out";
          Frost.ctx.fillRect(-4, -4, r.width + 8, r.height + 8);
        }
        Frost.canvas.style.opacity = "0";
        Frost.canvas.style.pointerEvents = "none";
      }
      $("#answerForm").hidden = false;
      $("#listenBtn").hidden = false;
      $("#listenBtn").dataset.speakHint = item.hint;
      $("#keyboard").classList.remove("locked");
      $("#revealBtn").hidden = true;
      renderBank(item.key);
      say("What is it? Type the word.");
      state.wrongThis = 0;
      const input = $("#answer");
      const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
      input.setAttribute("inputmode", coarse ? "none" : "text");
      if (!coarse) input.focus();
    };
    if (fromButton || Frost.cleared() < 0.85) {
      Frost.autoWipe(after);
    } else {
      after();
    }
  }

  function hintLadder() {
    const item = current();
    if (!item) return;
    const word = item.key;
    state.wrongThis += 1;
    const n = state.wrongThis;
    let mask = word.replace(/[a-z]/gi, (ch, i) => (i === 0 ? ch : (ch === " " ? " " : "_")));
    if (n === 1) {
      feedback($("#fb-play"), "bad",
        "Hint: it starts with <strong>" + word[0].toUpperCase() + "</strong>. " +
        "<span class=\"why\">" + item.why + "</span>");
    } else if (n === 2) {
      feedback($("#fb-play"), "bad",
        "Hint: <strong>" + mask + "</strong>. <span class=\"why\">" + item.why + "</span>");
    } else {
      $("#answer").placeholder = word;
      feedback($("#fb-play"), "bad",
        "The word is <strong>" + word + "</strong>. Type it and press Check. " +
        "<span class=\"why\">" + item.why + "</span>");
    }
  }

  function checkAnswer() {
    const item = current();
    if (!item) return;
    const val = $("#answer").value;
    if (!norm(val)) {
      feedback($("#fb-play"), "bad", "Type the word or tap a wooden tile.");
      return;
    }
    if (norm(val) === norm(item.key)) {
      beep(true);
      feedback($("#fb-play"), "ok", "Yes! <strong>" + item.key + "</strong> goes into Santa’s sack.");
      state.count += 1;
      state.index += 1;
      state.wrongThis = 0;
      setProgress();
      save();
      $("#answerForm").hidden = true;
      $("#keyboard").classList.add("locked");
      if (state.count >= SWW.TOTAL) {
        state.won = true;
        save();
        renderEnding();
        say("Well done! Ten presents are packed.");
        setTimeout(() => { const el = $("#ending"); if (el) el.scrollIntoView({ behavior: "auto", block: "start" }); }, 600);
      } else {
        say("Great! Next present…");
        setTimeout(beginRound, 700);
      }
    } else {
      beep(false);
      state.wrongTotal += 1;
      save();
      hintLadder();
    }
  }

  function startGame(forceNew) {
    if (forceNew || !state.list.length) {
      state.list = buildList();
      state.index = 0;
      state.count = 0;
      state.wrongTotal = 0;
      state.won = false;
    }
    if (state.won || state.count >= SWW.TOTAL) {
      state.won = true;
      save();
      renderEnding();
      return;
    }
    if (state.index >= SWW.TOTAL) {
      state.won = true;
      save();
      renderEnding();
      return;
    }
    state.started = true;
    $("#startBtn").hidden = true;
    save();
    setProgress();
    beginRound();
  }

  function starsFor(wrong) {
    if (wrong <= 2) return 3;
    if (wrong <= 6) return 2;
    return 1;
  }

  function renderEnding() {
    const box = $("#ending-inner");
    const h = '<h2 id="ending-title">The last present</h2>';
    if (state.won || state.count >= SWW.TOTAL) {
      const stars = "★".repeat(starsFor(state.wrongTotal)) + "☆".repeat(3 - starsFor(state.wrongTotal));
      box.innerHTML = h +
        "<p>You wiped the frost and packed ten presents for Santa. The workshop is warm again.</p>" +
        '<div class="ending-code"><span>Код мастерской</span><strong>' + SWW.ENDING_CODE + "</strong><p style=\"margin:8px 0 0;color:#ffe9a8\">" + stars + "</p></div>";
    } else {
      box.innerHTML = h +
        '<p class="ending-locked">Собери все десять подарков в игре, чтобы открыть код мастерской. Словарь и разделы уже открыты — можешь вернуться к окну в любой момент.</p>';
    }
  }

  function resetAll() {
    if (!confirm("Начать урок заново? Ответы, прогресс и порядок слов сбросятся.")) return;
    stopAudio();
    clearPoll();
    localStorage.removeItem(SWW.STORAGE);
    state.list = [];
    state.index = 0;
    state.count = 0;
    state.wrongTotal = 0;
    state.wrongThis = 0;
    state.started = false;
    state.won = false;
    state.reflection = ["", "", ""];
    $$(".reflection textarea").forEach((t) => { t.value = ""; });
    $("#startBtn").hidden = false;
    $("#revealBtn").hidden = true;
    $("#listenBtn").hidden = true;
    $("#answerForm").hidden = true;
    $("#keyboard").classList.add("locked");
    $("#window").classList.remove("wiping");
    $("#wipePrompt").classList.add("hide");
    $("#itemSlot").innerHTML = "";
    $("#answer").value = "";
    $("#answer").placeholder = "Type the word…";
    feedback($("#fb-play"), "", "");
    say("Press Start to help Santa!");
    setProgress();
    renderEnding();
    if (Frost.ctx) {
      const r = Frost.canvas.getBoundingClientRect();
      Frost.fill(r.width, r.height);
    }
    save();
  }

  function typeKey(k) {
    if ($("#keyboard").classList.contains("locked")) return;
    const input = $("#answer");
    if (k === "Hint") { hintLadder(); return; }
    if (k === "Backspace") {
      input.value = input.value.slice(0, -1);
    } else if (k === " " || /^[a-zA-Z]$/.test(k)) {
      if (input.value.length < 24) input.value += k === " " ? " " : k.toLowerCase();
    }
    input.dispatchEvent(new Event("input"));
  }

  function decorate() {
    const lights = $("#lights");
    if (lights && !lights.childElementCount) {
      const colors = ["#ffd45c", "#ff6b6b", "#7ad7ff", "#9dff8a", "#ffd45c"];
      for (let i = 0; i < 14; i++) {
        const s = document.createElement("span");
        s.className = "bulb";
        s.style.background = colors[i % colors.length];
        s.style.animationDelay = (i * 0.18) + "s";
        lights.appendChild(s);
      }
    }
    const stars = $("#stars");
    if (stars && !stars.childElementCount) {
      for (let i = 0; i < 40; i++) {
        const s = document.createElement("span");
        s.style.cssText = "position:absolute;width:2px;height:2px;background:#fff;border-radius:50%;opacity:" +
          (0.4 + Math.random() * 0.6) + ";left:" + (Math.random() * 100) + "%;top:" + (Math.random() * 70) + "%";
        stars.appendChild(s);
      }
    }
    SWW.reflection.forEach((q, i) => {
      const lab = $("#lbl-refl-" + i);
      if (lab) lab.textContent = q;
      const ta = $("#refl-" + i);
      if (ta) ta.value = state.reflection[i] || "";
    });
  }

  function bind() {
    $("#btn-reset").addEventListener("click", resetAll);
    $("#startBtn").addEventListener("click", () => startGame(false));
    $("#revealBtn").addEventListener("click", () => revealPicture(true));
    $("#answerForm").addEventListener("submit", (e) => { e.preventDefault(); checkAnswer(); });
    $("#wordBank").addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      $("#answer").value = chip.dataset.word;
    });
    $("#keyboard").addEventListener("click", (e) => {
      const key = e.target.closest(".key");
      if (!key) return;
      typeKey(key.dataset.k);
    });
    $("#gallery").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-speak]");
      if (btn) speak(btn.getAttribute("data-speak"));
    });
    $("#listenBtn").addEventListener("click", () => speak($("#listenBtn").dataset.speakHint || ""));
    $$(".reflection textarea").forEach((ta) => {
      ta.addEventListener("input", () => {
        state.reflection[+ta.dataset.refl] = ta.value;
        save();
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.target && (e.target.tagName === "TEXTAREA" || e.target.id === "answer")) {
        if (e.target.id === "answer") {
          /* filter later on input */
        }
        return;
      }
      if ($("#window").classList.contains("wiping") && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        revealPicture(true);
      }
    });
    $("#answer").addEventListener("input", () => {
      const v = $("#answer").value.replace(/[^a-zA-Z ]/g, "");
      if (v !== $("#answer").value) $("#answer").value = v;
    });
    window.addEventListener("resize", () => {
      if ($("#window").classList.contains("wiping") && Frost.ready) {
        /* keep holes: only resize empty frost at start of round */
      }
    });
    bindFrost();
    if (window.speechSynthesis) speechSynthesis.getVoices();
  }

  function init() {
    load();
    renderGallery();
    renderKeyboard();
    decorate();
    setProgress();
    renderEnding();
    bind();
    if (state.started && !state.won && state.list.length) {
      $("#startBtn").hidden = true;
      beginRound();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
