/* Frost Dictation — reusable frost-wipe dictation engine + teacher builder */
(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function norm(s) {
    return String(s || "").toLowerCase().replace(/[^a-z]/g, "");
  }
  function altsOf(word) {
    return String(word || "").split("|").map((w) => w.trim()).filter(Boolean);
  }
  function primary(word) {
    return altsOf(word)[0] || "";
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function setIdOf(set) {
    const s = packText(set);
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h) ^ s.charCodeAt(i);
    return "s" + (h >>> 0).toString(16);
  }
  function endingCode(n) {
    return "FROST-" + n + "-PRESENTS";
  }

  /* ---------- pack / unpack / hash ---------- */
  function packText(set) {
    const head = ["F1", String(set.title || "").replace(/[\t\n\r]/g, " "), set.shuffle ? "1" : "0", String(set.n || 0)].join("\t");
    const rows = (set.words || []).map((w) =>
      [w.word, w.hint || "", w.ru || "", w.pic || ""].map((x) => String(x).replace(/[\t\n\r]/g, " ")).join("\t")
    );
    return [head].concat(rows).join("\n");
  }
  function unpackText(text) {
    const lines = String(text).split(/\n/);
    const head = (lines.shift() || "").split("\t");
    const words = lines.filter(Boolean).map((line) => {
      const p = line.split("\t");
      return { word: p[0] || "", hint: p[1] || "", ru: p[2] || "", pic: p[3] || "" };
    }).filter((w) => w.word);
    return {
      title: head[1] || "Frost Dictation",
      shuffle: head[2] === "1",
      n: parseInt(head[3], 10) || 0,
      words
    };
  }
  function b64urlFromBytes(u8) {
    let s = "";
    const step = 0x8000;
    for (let i = 0; i < u8.length; i += step) {
      s += String.fromCharCode.apply(null, u8.subarray(i, i + step));
    }
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }
  function bytesFromB64url(str) {
    let s = str.replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    const bin = atob(s);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return u8;
  }
  function encodeSet(set) {
    const raw = new TextEncoder().encode(packText(set));
    return "fd1t" + b64urlFromBytes(raw);
  }
  function decodeSet(hash) {
    const s = String(hash || "").replace(/^#/, "").trim();
    if (!s) return null;
    try {
      if (s.startsWith("fd1t") || s.startsWith("fd1r")) {
        const bytes = bytesFromB64url(s.slice(4));
        const text = new TextDecoder().decode(bytes);
        if (s.startsWith("fd1t")) return unpackText(text);
        return unpackJson(JSON.parse(text));
      }
    } catch (e) { return null; }
    return null;
  }
  function unpackJson(p) {
    return {
      title: p.t || "Frost Dictation",
      shuffle: !!p.sh,
      n: p.n || 0,
      words: (p.w || []).map((row) => {
        if (typeof row === "string") return { word: row, hint: "", ru: "", pic: "" };
        return { word: row[0] || "", hint: row[1] || "", ru: row[2] || "", pic: row[3] || "" };
      }).filter((w) => w.word)
    };
  }
  FD.encodeSet = encodeSet;
  FD.decodeSet = decodeSet;
  FD.packText = packText;
  FD.setIdOf = setIdOf;

  function parseLines(text) {
    const words = [];
    const warnings = [];
    const seen = new Set();
    String(text || "").split(/\r?\n/).forEach((line, i) => {
      const raw = line.trim();
      if (!raw) return;
      let parts;
      if (raw.includes("\t")) parts = raw.split("\t");
      else if (raw.includes(";")) parts = raw.split(";");
      else if (/\s\|\s/.test(raw)) parts = raw.split(/\s\|\s/);
      else parts = [raw];
      parts = parts.map((p) => p.trim());
      const word = parts[0] || "";
      const key = norm(primary(word));
      if (!key) {
        warnings.push("Строка " + (i + 1) + ": нет английского слова.");
        return;
      }
      if (seen.has(key)) {
        warnings.push("Повтор пропущен: " + word);
        return;
      }
      seen.add(key);
      words.push({ word: word, hint: parts[1] || "", ru: parts[2] || "", pic: parts[3] || "" });
    });
    if (words.length > FD.MAX_WORDS) {
      warnings.push("В наборе больше " + FD.MAX_WORDS + " слов — взяты первые " + FD.MAX_WORDS + ".");
    }
    return { words: words.slice(0, FD.MAX_WORDS), warnings };
  }
  FD.parseLines = parseLines;

  /* ---------- state / storage ---------- */
  let currentSet = null;
  let setId = "";
  const state = {
    list: [],
    index: 0,
    count: 0,
    wrongTotal: 0,
    wrongThis: 0,
    started: false,
    won: false,
    reflection: ["", "", ""],
    results: []
  };
  let lastSpoken = { text: "", rate: 0.9 };
  let pollTimer = null;

  function loadStore() {
    try { return JSON.parse(localStorage.getItem(FD.STORAGE) || "{}") || {}; }
    catch (e) { return {}; }
  }
  function saveStore(store) {
    localStorage.setItem(FD.STORAGE, JSON.stringify(store));
  }
  function loadState() {
    if (!setId) return;
    const rec = (loadStore()[setId] || {});
    if (Array.isArray(rec.list) && rec.list.length) state.list = rec.list;
    if (typeof rec.index === "number") state.index = rec.index;
    if (typeof rec.count === "number") state.count = rec.count;
    if (typeof rec.wrongTotal === "number") state.wrongTotal = rec.wrongTotal;
    if (typeof rec.started === "boolean") state.started = rec.started;
    if (typeof rec.won === "boolean") state.won = rec.won;
    if (Array.isArray(rec.reflection)) state.reflection = rec.reflection.concat(["", "", ""]).slice(0, 3);
    if (Array.isArray(rec.results)) state.results = rec.results;
  }
  function saveState() {
    if (!setId) return;
    const store = loadStore();
    store[setId] = {
      list: state.list,
      index: state.index,
      count: state.count,
      wrongTotal: state.wrongTotal,
      started: state.started,
      won: state.won,
      reflection: state.reflection,
      results: state.results,
      title: currentSet && currentSet.title
    };
    saveStore(store);
  }
  function resetStateVars() {
    state.list = [];
    state.index = 0;
    state.count = 0;
    state.wrongTotal = 0;
    state.wrongThis = 0;
    state.started = false;
    state.won = false;
    state.reflection = ["", "", ""];
    state.results = [];
  }

  /* ---------- TTS ---------- */
  function stopAudio() {
    try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
  }
  function speak(text, rate) {
    if (!text || !window.speechSynthesis) return;
    stopAudio();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB";
    u.rate = rate || 0.9;
    lastSpoken = { text: text, rate: u.rate };
    const voices = speechSynthesis.getVoices() || [];
    const gb = voices.find((v) => /en-GB/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang));
    if (gb) u.voice = gb;
    speechSynthesis.speak(u);
  }

  /* ---------- UI helpers ---------- */
  function say(text) {
    const el = $("#sayText");
    if (el) el.textContent = text;
  }
  function setProgress() {
    const total = state.list.length || 0;
    $("#progressText").textContent = state.count + "/" + total;
    const bar = $("#pbar");
    if (bar) bar.style.setProperty("--p", (total ? (state.count / total) * 100 : 0) + "%");
  }
  function feedback(kind, html) {
    const box = $("#fb-play");
    if (!html) { box.innerHTML = ""; return; }
    box.innerHTML = '<div class="feedback is-' + kind + '">' + html + "</div>";
  }
  function starsFor(wrong) {
    if (wrong <= 2) return 3;
    if (wrong <= 6) return 2;
    return 1;
  }

  function isPicUrl(s) {
    return /^https?:\/\//i.test(String(s || "").trim());
  }
  function looksLikeEmoji(s) {
    const t = String(s || "").trim();
    if (!t || t.length > 16) return false;
    if (isPicUrl(t)) return false;
    return !/^[a-z0-9][a-z0-9 .,'-]*$/i.test(t);
  }

  function renderHint(item) {
    const slot = $("#itemSlot");
    const word = primary(item.word);
    const key = word.toLowerCase();
    if (window.SWWArt && SWWArt.ART && SWWArt.ART[key]) {
      slot.innerHTML = SWWArt.itemSVG(key);
      return;
    }
    const pic = (item.pic || "").trim();
    const parts = [];
    if (isPicUrl(pic)) {
      parts.push('<img class="hint-pic" alt="" src="' + pic.replace(/"/g, "") + '">');
    } else if (pic) {
      parts.push('<div class="hint-emoji">' + escapeHtml(pic) + "</div>");
    } else if (item.ru || item.hint) {
      parts.push('<div class="hint-emoji" aria-hidden="true">❄️</div>');
    } else {
      parts.push('<div class="hint-emoji" aria-hidden="true">🎁</div>');
    }
    if (item.hint) parts.push('<p class="hint-en">' + escapeHtml(item.hint) + "</p>");
    if (item.ru) parts.push('<p class="hint-ru">' + escapeHtml(item.ru) + "</p>");
    if (!item.hint && !item.ru && !pic) {
      parts.push('<p class="hint-en">Listen and type the word.</p>');
    }
    slot.innerHTML = '<div class="hint-reveal">' + parts.join("") + "</div>";
    const img = slot.querySelector("img.hint-pic");
    if (img) {
      img.addEventListener("error", () => {
        const fallback = looksLikeEmoji(pic) ? "" : (item.hint || item.ru ? "❄️" : "🎁");
        img.replaceWith(Object.assign(document.createElement("div"), {
          className: "hint-emoji",
          textContent: fallback || "🎁"
        }));
      });
    }
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function bankFor(word, allWords) {
    const right = primary(word);
    const others = allWords.map(primary).filter((w) => norm(w) !== norm(right));
    const picks = shuffle(others).slice(0, 3);
    const fakes = shuffle(FD.genericFakes.filter((f) => norm(f) !== norm(right) && !others.some((o) => norm(o) === norm(f))))
      .slice(0, 2);
    let tiles = [right].concat(picks, fakes);
    if (tiles.length < 4) {
      tiles = tiles.concat(shuffle(FD.genericFakes.filter((f) => !tiles.some((t) => norm(t) === norm(f)))).slice(0, 4 - tiles.length));
    }
    return shuffle(tiles).slice(0, 6);
  }
  function renderBank(word) {
    const box = $("#wordBank");
    box.innerHTML = "";
    const pool = (currentSet.words || []).map((w) => w.word);
    bankFor(word, pool).forEach((w) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.dataset.word = w;
      b.textContent = w;
      box.appendChild(b);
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

  function typeKey(k) {
    if ($("#keyboard").classList.contains("locked")) return;
    const input = $("#answer");
    if (k === "Hint") { hintLadder(); return; }
    if (k === "Backspace") input.value = input.value.slice(0, -1);
    else if (k === " " || /^[a-zA-Z]$/.test(k)) {
      if (input.value.length < 48) input.value += k === " " ? " " : k.toLowerCase();
    }
  }

  /* ---------- Frost ---------- */
  const Frost = {
    canvas: null, ctx: null, drawing: false, last: null, ready: false,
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
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, 4 + Math.random() * 18, 0, Math.PI * 2);
        ctx.fill();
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
      for (let i = 3; i < data.length; i += 16) { n++; if (data[i] < 60) c++; }
      return n ? c / n : 0;
    },
    autoWipe(done) {
      if (!this.canvas) { if (done) done(); return; }
      const r = this.canvas.getBoundingClientRect();
      const w = r.width, h = r.height, cx = w / 2, cy = h / 2;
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
        if (step < max && this.cleared() < 0.95) requestAnimationFrame(tick);
        else {
          this.hide();
          if (done) done();
        }
      };
      requestAnimationFrame(tick);
    },
    hide() {
      if (!this.canvas) return;
      const r = this.canvas.getBoundingClientRect();
      if (this.ctx && r.width) {
        const dpr = this.canvas.width / Math.max(1, r.width);
        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        this.ctx.globalCompositeOperation = "destination-out";
        this.ctx.fillRect(-4, -4, r.width + 8, r.height + 8);
      }
      this.canvas.style.opacity = "0";
      this.canvas.style.pointerEvents = "none";
    },
    show() {
      if (!this.canvas) this.canvas = $("#frost");
      if (this.canvas) {
        this.canvas.style.opacity = "1";
        this.canvas.style.pointerEvents = "";
      }
    }
  };

  function clearPoll() {
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
  }
  function startWipeWatch() {
    clearPoll();
    pollTimer = setInterval(() => {
      if (Frost.cleared() > 0.42) { clearPoll(); revealHint(false); }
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
    win.addEventListener("pointerdown", (e) => {
      if (e.target === canvas) return;
      if ($("#window").classList.contains("wiping")) down(e);
    });
  }

  /* ---------- rounds ---------- */
  function currentItem() {
    if (!state.list.length) return null;
    const word = state.list[state.index];
    return (currentSet.words || []).find((w) => w.word === word) || { word: word, hint: "", ru: "", pic: "" };
  }
  function buildList() {
    const all = (currentSet.words || []).map((w) => w.word);
    let list = currentSet.shuffle ? shuffle(all) : all.slice();
    const n = currentSet.n && currentSet.n > 0 ? Math.min(currentSet.n, list.length) : list.length;
    return list.slice(0, n);
  }
  function beginRound() {
    clearPoll();
    feedback("", "");
    const item = currentItem();
    if (!item) { finishIfDone(); return; }
    renderHint(item);
    $("#answer").value = "";
    $("#answer").placeholder = "Type the word…";
    $("#answerForm").hidden = false;
    $("#listenBtn").hidden = false;
    $("#slowBtn").hidden = false;
    $("#repeatBtn").hidden = false;
    $("#revealBtn").hidden = false;
    $("#keyboard").classList.remove("locked");
    $("#window").classList.add("wiping");
    $("#wipePrompt").classList.remove("hide");
    Frost.show();
    renderBank(item.word);
    state.wrongThis = 0;
    say("Listen, then type the word. Wipe the frost if you need a hint.");
    requestAnimationFrame(() => {
      Frost.resize();
      startWipeWatch();
    });
    const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    $("#answer").setAttribute("inputmode", coarse ? "none" : "text");
  }
  function revealHint(fromButton) {
    clearPoll();
    $("#window").classList.remove("wiping");
    $("#wipePrompt").classList.add("hide");
    $("#revealBtn").hidden = true;
    const after = () => { say("Look at the hint and type the word."); };
    if (fromButton || Frost.cleared() < 0.85) Frost.autoWipe(after);
    else { Frost.hide(); after(); }
  }
  function letterWhy(got, need, ru) {
    const g = norm(got), n = norm(need);
    let msg = "";
    if (!g) msg = "Напиши слово или нажми на деревянную плитку.";
    else if (g === n) msg = "";
    else if (g.length < n.length && n.indexOf(g) !== -1) msg = "Почти! В слове не хватает букв. Нужно: <strong>" + escapeHtml(need) + "</strong>.";
    else if (g.length > n.length && g.indexOf(n) !== -1) msg = "Почти! Есть лишние буквы. Нужно: <strong>" + escapeHtml(need) + "</strong>.";
    else {
      let i = 0;
      while (i < g.length && i < n.length && g[i] === n[i]) i++;
      if (i === 0) msg = "Это другое слово. Нужно: <strong>" + escapeHtml(need) + "</strong>.";
      else msg = "Почти! Проверь буквы после «" + escapeHtml(need.slice(0, i)) + "». Нужно: <strong>" + escapeHtml(need) + "</strong>.";
    }
    if (ru) msg += ' <span class="why">' + escapeHtml(ru) + "</span>";
    return msg;
  }
  function hintLadder() {
    const item = currentItem();
    if (!item) return;
    const need = primary(item.word);
    state.wrongThis += 1;
    const n = state.wrongThis;
    const mask = need.replace(/[a-z]/gi, (ch, i) => (i === 0 ? ch : (ch === " " ? " " : "_")));
    const why = letterWhy($("#answer").value, need, item.ru);
    if (n === 1) {
      feedback("bad", "Hint: it starts with <strong>" + need[0].toUpperCase() + "</strong>. " + why);
    } else if (n === 2) {
      feedback("bad", "Hint: <strong>" + escapeHtml(mask) + "</strong>. " + why);
    } else {
      $("#answer").placeholder = need;
      feedback("bad", "The word is <strong>" + escapeHtml(need) + "</strong>. Type it and press Check. " + why);
    }
  }
  function recordAttempt(typed, ok) {
    const item = currentItem();
    const word = item ? item.word : "";
    let rec = state.results.find((r) => r.word === word && r.correct !== true);
    if (!rec || rec.correct) {
      rec = { word: word, attempts: 0, correct: false, typed: [] };
      state.results.push(rec);
    }
    rec.attempts += 1;
    if (typed) rec.typed.push(typed);
    if (ok) rec.correct = true;
  }
  function checkAnswer() {
    const item = currentItem();
    if (!item) return;
    const val = $("#answer").value;
    const ok = altsOf(item.word).some((a) => norm(val) === norm(a));
    if (!norm(val)) {
      feedback("bad", "Type the word or tap a wooden tile.");
      return;
    }
    if (ok) {
      recordAttempt(val, true);
      feedback("ok", "Yes! <strong>" + escapeHtml(primary(item.word)) + "</strong> goes into Santa’s sack.");
      state.count += 1;
      state.index += 1;
      state.wrongThis = 0;
      setProgress();
      saveState();
      $("#answerForm").hidden = true;
      $("#keyboard").classList.add("locked");
      if (state.count >= state.list.length) {
        state.won = true;
        saveState();
        renderEnding();
        say("Well done! The presents are packed.");
        setTimeout(() => { const el = $("#ending"); if (el) el.scrollIntoView({ behavior: "auto", block: "start" }); }, 500);
      } else {
        say("Great! Next word…");
        setTimeout(beginRound, 650);
      }
    } else {
      recordAttempt(val, false);
      state.wrongTotal += 1;
      saveState();
      hintLadder();
    }
  }
  function finishIfDone() {
    if (state.count >= state.list.length && state.list.length) {
      state.won = true;
      saveState();
      renderEnding();
    }
  }
  function startGame(forceNew) {
    if (!currentSet || !currentSet.words.length) {
      say("Сначала выбери набор или создай свой список.");
      return;
    }
    if (forceNew || !state.list.length) {
      state.list = buildList();
      state.index = 0;
      state.count = 0;
      state.wrongTotal = 0;
      state.won = false;
      state.results = [];
    }
    if (state.won || state.count >= state.list.length && state.list.length) {
      state.won = true;
      saveState();
      renderEnding();
      return;
    }
    state.started = true;
    $("#startBtn").hidden = true;
    saveState();
    setProgress();
    beginRound();
  }

  function renderEnding() {
    const box = $("#ending-inner");
    const actions = $("#resultsActions");
    const n = state.list.length;
    const code = endingCode(n || 0);
    const h = '<h2 id="ending-title">The last present</h2>';
    if (state.won || (n && state.count >= n)) {
      const stars = "★".repeat(starsFor(state.wrongTotal)) + "☆".repeat(3 - starsFor(state.wrongTotal));
      const title = escapeHtml((currentSet && currentSet.title) || "Frost Dictation");
      box.innerHTML = h +
        "<p>You listened, wiped the frost and packed the presents for <strong>" + title + "</strong>.</p>" +
        '<div class="ending-code"><span>Код мастерской</span><strong>' + code + "</strong><p style=\"margin:8px 0 0;color:#ffe9a8\">" + stars + "</p></div>" +
        '<div class="results-actions">' +
          '<button type="button" class="btn-check" id="btn-copy-results">Скопировать результаты</button>' +
          '<button type="button" class="btn-reveal" id="btn-print">Печать / PDF</button>' +
        "</div>" +
        resultsTableHtml();
      if (actions) actions.hidden = true;
    } else {
      box.innerHTML = h +
        '<p class="ending-locked">Напиши все слова диктанта, чтобы открыть код мастерской. Подсказки за инеем и плитки уже можно использовать.</p>' +
        (state.results.length ? resultsTableHtml() : "");
      actions.hidden = !state.results.length;
    }
  }
  function resultsTableHtml() {
    if (!state.results.length) return "";
    const rows = state.results.map((r, i) => {
      const cls = r.correct ? "ok" : "bad";
      const mark = r.correct ? "верно" : "ещё нет";
      const typed = (r.typed || []).map(escapeHtml).join(", ");
      return "<tr><td>" + (i + 1) + "</td><td>" + escapeHtml(r.word) + "</td><td class=\"" + cls + "\">" + mark + "</td><td>" + r.attempts + "</td><td>" + typed + "</td></tr>";
    }).join("");
    return '<table class="results-table"><thead><tr><th>#</th><th>Word</th><th>Result</th><th>Attempts</th><th>Typed</th></tr></thead><tbody>' + rows + "</tbody></table>";
  }
  function resultsText() {
    const n = state.list.length;
    const title = (currentSet && currentSet.title) || "Frost Dictation";
    const lines = [
      "Frost Dictation — " + title,
      "Код: " + (state.won ? endingCode(n) : "(ещё не получен)"),
      "Верно: " + state.count + "/" + n + ". Ошибок (всего попыток неверных): " + state.wrongTotal,
      ""
    ];
    state.results.forEach((r, i) => {
      lines.push((i + 1) + ". " + r.word + " — " + (r.correct ? "верно" : "ещё нет") + ", попыток: " + r.attempts +
        (r.typed && r.typed.length ? " (вводил: " + r.typed.join(", ") + ")" : ""));
    });
    return lines.join("\n");
  }

  function applySet(set, opts) {
    currentSet = {
      title: set.title || "Frost Dictation",
      shuffle: !!set.shuffle,
      n: set.n || 0,
      words: (set.words || []).slice()
    };
    setId = setIdOf(currentSet);
    resetStateVars();
    loadState();
    $("#bannerTitle").textContent = currentSet.title;
    const n = (currentSet.n && currentSet.n > 0) ? Math.min(currentSet.n, currentSet.words.length) : currentSet.words.length;
    $("#intro-text").textContent = "Послушай английское слово из набора «" + currentSet.title + "» (" + n +
      " слов) и напиши его. Если нужна подсказка — протри иней варежкой на окне.";
    $("#goal-text").textContent = "Цель: правильно написать слова диктанта и получить код " + endingCode(n) +
      ". Озвучка включается только по кнопке. На телефоне иней стирается пальцем.";
    setProgress();
    renderEnding();
    if (opts && opts.student) enterStudent();
    if (state.started && !state.won && state.list.length) {
      $("#startBtn").hidden = true;
      beginRound();
    } else {
      $("#startBtn").hidden = false;
      $("#revealBtn").hidden = true;
      $("#listenBtn").hidden = true;
      $("#slowBtn").hidden = true;
      $("#repeatBtn").hidden = true;
      $("#answerForm").hidden = true;
      $("#keyboard").classList.add("locked");
      say("Press Start, then Listen.");
    }
  }

  function enterStudent() {
    document.body.classList.add("is-student");
    document.body.classList.remove("show-teacher");
  }
  function showTeacher() {
    document.body.classList.add("show-teacher");
    const el = $("#builder");
    if (el) el.scrollIntoView({ behavior: "auto", block: "start" });
  }

  function resetAll() {
    if (!confirm("Начать диктант заново? Прогресс, порядок слов и результаты этого набора сбросятся.")) return;
    stopAudio();
    clearPoll();
    if (setId) {
      const store = loadStore();
      delete store[setId];
      saveStore(store);
    }
    resetStateVars();
    $$(".reflection textarea").forEach((t) => { t.value = ""; });
    $("#startBtn").hidden = false;
    $("#revealBtn").hidden = true;
    $("#listenBtn").hidden = true;
    $("#slowBtn").hidden = true;
    $("#repeatBtn").hidden = true;
    $("#answerForm").hidden = true;
    $("#keyboard").classList.add("locked");
    $("#window").classList.remove("wiping");
    $("#wipePrompt").classList.add("hide");
    $("#itemSlot").innerHTML = "";
    $("#answer").value = "";
    $("#answer").placeholder = "Type the word…";
    feedback("", "");
    say("Press Start, then Listen.");
    setProgress();
    renderEnding();
    if (Frost.ctx && Frost.canvas) {
      Frost.show();
      const r = Frost.canvas.getBoundingClientRect();
      if (r.width) Frost.fill(r.width, r.height);
    }
  }

  /* ---------- builder ---------- */
  function setFromForm() {
    const title = $("#setTitle").value.trim() || "My dictation";
    const parsed = parseLines($("#setText").value);
    const n = parseInt($("#setCount").value, 10) || 0;
    return {
      title: title,
      shuffle: $("#setShuffle").checked,
      n: n,
      words: parsed.words,
      warnings: parsed.warnings
    };
  }
  function fillForm(set) {
    $("#setTitle").value = set.title || "";
    $("#setShuffle").checked = set.shuffle !== false;
    $("#setCount").value = set.n ? String(set.n) : "";
    $("#setText").value = (set.words || []).map((w) => {
      const cols = [w.word, w.hint, w.ru, w.pic];
      while (cols.length && !cols[cols.length - 1]) cols.pop();
      return cols.join(" ; ");
    }).join("\n");
  }
  function shareUrlFor(token) {
    const base = location.origin + location.pathname + location.search;
    return base + "#" + token;
  }
  function showShare(token, warnings) {
    const url = shareUrlFor(token);
    const box = $("#shareBox");
    const msg = $("#builderMsg");
    box.hidden = false;
    $("#shareUrl").value = url;
    let html = "";
    if (warnings && warnings.length) html += '<div class="warn">' + warnings.map(escapeHtml).join("<br>") + "</div>";
    if (url.length > FD.MAX_LINK) {
      html += '<div class="warn">Ссылка длинная (' + url.length + " знаков, лимит " + FD.MAX_LINK +
        "). Сократи набор или подсказки, иначе она может не открыться в некоторых мессенджерах.</div>";
    } else {
      html += '<div class="note-ok">Ссылка готова (' + url.length + " знаков, " +
        (currentSet ? currentSet.words.length : "") + " слов). Скопируй её и отправь ученикам.</div>";
    }
    msg.innerHTML = html;
    return url;
  }
  function makeLink(andOpen) {
    const built = setFromForm();
    const msg = $("#builderMsg");
    if (!built.words.length) {
      msg.innerHTML = '<div class="warn">Добавь хотя бы одно слово.</div>';
      $("#shareBox").hidden = true;
      return null;
    }
    const set = { title: built.title, shuffle: built.shuffle, n: built.n, words: built.words };
    const token = encodeSet(set);
    applySet(set, { student: false });
    const url = showShare(token, built.warnings);
    if (andOpen) {
      history.replaceState(null, "", "#" + token);
      enterStudent();
      $("#play").scrollIntoView({ behavior: "auto", block: "start" });
    }
    return url;
  }

  function renderPresets() {
    const box = $("#presetGrid");
    box.innerHTML = "";
    FD.presets.forEach((p) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "preset-btn";
      b.dataset.preset = p.id;
      b.innerHTML = "<span>" + escapeHtml(p.titleRu) + "</span><small>" + escapeHtml(p.title) +
        " · " + p.words.length + " слов</small>";
      box.appendChild(b);
    });
  }
  function openPreset(id, asStudent) {
    const p = FD.presets.find((x) => x.id === id);
    if (!p) return;
    const set = { title: p.title, shuffle: p.shuffle, n: p.n, words: p.words };
    fillForm(set);
    const token = encodeSet(set);
    applySet(set, { student: !!asStudent });
    showShare(token, []);
    history.replaceState(null, "", "#" + token);
    if (asStudent) {
      enterStudent();
      $("#play").scrollIntoView({ behavior: "auto", block: "start" });
    }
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
    FD.reflection.forEach((q, i) => {
      const lab = $("#lbl-refl-" + i);
      if (lab) lab.textContent = q;
      const ta = $("#refl-" + i);
      if (ta) ta.value = state.reflection[i] || "";
    });
  }

  function bind() {
    $("#btn-reset").addEventListener("click", resetAll);
    $("#startBtn").addEventListener("click", () => startGame(false));
    $("#revealBtn").addEventListener("click", () => revealHint(true));
    $("#listenBtn").addEventListener("click", () => {
      const item = currentItem();
      if (item) speak(primary(item.word), 0.9);
    });
    $("#slowBtn").addEventListener("click", () => {
      const item = currentItem();
      if (item) speak(primary(item.word), 0.55);
    });
    $("#repeatBtn").addEventListener("click", () => {
      if (lastSpoken.text) speak(lastSpoken.text, lastSpoken.rate);
      else {
        const item = currentItem();
        if (item) speak(primary(item.word), 0.9);
      }
    });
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
    $("#answer").addEventListener("input", () => {
      const v = $("#answer").value.replace(/[^a-zA-Z '\-]/g, "");
      if (v !== $("#answer").value) $("#answer").value = v;
    });
    $$(".reflection textarea").forEach((ta) => {
      ta.addEventListener("input", () => {
        state.reflection[+ta.dataset.refl] = ta.value;
        saveState();
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.target && (e.target.tagName === "TEXTAREA" || e.target.id === "answer" || e.target.id === "setText" || e.target.id === "setTitle")) return;
      if ($("#window").classList.contains("wiping") && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        revealHint(true);
      }
    });
    $("#builderForm").addEventListener("submit", (e) => { e.preventDefault(); makeLink(false); });
    $("#btn-open-student").addEventListener("click", () => makeLink(true));
    $("#btn-copy-link").addEventListener("click", async () => {
      const url = $("#shareUrl").value;
      try { await navigator.clipboard.writeText(url); $("#btn-copy-link").textContent = "Скопировано"; }
      catch (err) { $("#shareUrl").select(); document.execCommand("copy"); }
      setTimeout(() => { $("#btn-copy-link").textContent = "Скопировать ссылку"; }, 1600);
    });
    $("#presetGrid").addEventListener("click", (e) => {
      const b = e.target.closest(".preset-btn");
      if (b) openPreset(b.dataset.preset, true);
    });
    $("#teacher-open").addEventListener("click", (e) => {
      e.preventDefault();
      showTeacher();
    });
    $("#ending").addEventListener("click", async (e) => {
      const copyBtn = e.target.closest("#btn-copy-results");
      const printBtn = e.target.closest("#btn-print");
      if (copyBtn) {
        const text = resultsText();
        try { await navigator.clipboard.writeText(text); copyBtn.textContent = "Скопировано"; }
        catch (err) {
          const ta = document.createElement("textarea");
          ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
        }
        setTimeout(() => { copyBtn.textContent = "Скопировать результаты"; }, 1600);
      }
      if (printBtn) window.print();
    });
    window.addEventListener("hashchange", () => {
      const set = decodeSet(location.hash);
      if (set && set.words.length) applySet(set, { student: true });
    });
    bindFrost();
    if (window.speechSynthesis) speechSynthesis.getVoices();
  }

  function init() {
    renderPresets();
    renderKeyboard();
    decorate();
    const fromHash = decodeSet(location.hash);
    if (fromHash && fromHash.words.length) {
      fillForm(fromHash);
      applySet(fromHash, { student: true });
    } else {
      const rooms = FD.presets[0];
      applySet({ title: rooms.title, shuffle: rooms.shuffle, n: rooms.n, words: rooms.words }, { student: false });
      fillForm({ title: "", shuffle: true, n: 0, words: [] });
    }
    bind();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
