/* Frost Dictation — reusable frost-wipe dictation engine + teacher builder */
(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function norm(s) {
    return String(s || "").toLowerCase().replace(/[^a-z]/g, "");
  }
  /* language of the current set; "en" keeps the original A–Z behaviour byte-for-byte */
  const LANG = window.FDLang;
  function validLang(id) {
    return (LANG && id && LANG.LANGS.some((l) => l.id === id)) ? id : "en";
  }
  function curLang() {
    return (currentSet && currentSet.lang) || "en";
  }
  function normL(s, lang) {
    const id = lang || curLang();
    return id === "en" ? norm(s) : LANG.normFor(id, s);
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
  const RESERVED_IDS = new Set([
    "start", "howto", "play", "ending", "builder",
    "teacher", "teacher-open", "share", "sets", "set", "index",
    "app", "data", "art", "styles", "fonts", "images",
    "fd", "fd1", "fd1t", "fd1r", "fd2", "frost"
  ]);
  const CYR = {а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"e",ж:"zh",з:"z",и:"i",й:"j",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"h",ц:"c",ч:"ch",ш:"sh",щ:"sch",ъ:"",ы:"y",ь:"",э:"e",ю:"yu",я:"ya"};

  function slugify(text) {
    let s = String(text || "").toLowerCase().replace(/[а-яё]/g, (ch) => CYR[ch] || "");
    s = s.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").replace(/-+/g, "-");
    if (!s) s = "set";
    if (/^[0-9]/.test(s)) s = "s-" + s;
    if (s.length > 32) s = s.slice(0, 32).replace(/-+$/g, "");
    if (!s || !/^[a-z][a-z0-9-]{0,31}$/.test(s)) s = "set";
    return s;
  }
  function isReservedId(id) {
    const s = String(id || "").toLowerCase();
    if (!s || RESERVED_IDS.has(s)) return true;
    if (/^fd[0-9][a-z0-9-]*$/.test(s) && s.length <= 8) return true;
    return false;
  }
  function proposeId(title, taken) {
    let base = slugify(title);
    let id = base;
    let n = 2;
    while (isReservedId(id) || (taken && taken.has(id))) {
      const suffix = "-" + n;
      id = base.slice(0, Math.max(1, 32 - suffix.length)) + suffix;
      n++;
      if (n > 99) {
        id = "set-" + Date.now().toString(36).slice(-4);
        break;
      }
    }
    return id;
  }

  const DEFAULT_SEC = 5;
  function parseSec(v) {
    const n = parseInt(v, 10);
    if (!Number.isFinite(n) || n <= 0) return DEFAULT_SEC;
    return Math.min(20, Math.max(2, n));
  }
  function packText(set) {
    const head = ["F1", String(set.title || "").replace(/[\t\n\r]/g, " "), set.shuffle ? "1" : "0", String(set.n || 0)];
    const sec = parseSec(set.sec);
    const lang = validLang(set.lang);
    if (sec !== DEFAULT_SEC || lang !== "en") head.push(String(sec));
    if (lang !== "en") head.push(lang);
    const rows = (set.words || []).map((w) =>
      [w.word, w.hint || "", w.ru || "", w.pic || ""].map((x) => String(x).replace(/[\t\n\r]/g, " ")).join("\t")
    );
    return [head.join("\t")].concat(rows).join("\n");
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
      sec: parseSec(head[4]),
      lang: validLang(head[5]),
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
  async function deflateRaw(u8) {
    if (typeof CompressionStream === "function") {
      try {
        const stream = new Blob([u8]).stream().pipeThrough(new CompressionStream("deflate-raw"));
        return new Uint8Array(await new Response(stream).arrayBuffer());
      } catch (e) { /* fall through to fflate */ }
    }
    if (window.FFLATE_RAW && FFLATE_RAW.deflateSync) return FFLATE_RAW.deflateSync(u8);
    throw new Error("deflate unsupported");
  }
  async function inflateRaw(u8) {
    if (window.FFLATE_RAW && FFLATE_RAW.inflateSync) {
      try { return FFLATE_RAW.inflateSync(u8); } catch (e) { /* try stream */ }
    }
    if (typeof DecompressionStream === "function") {
      const stream = new Blob([u8]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
      return new Uint8Array(await new Response(stream).arrayBuffer());
    }
    throw new Error("inflate unsupported");
  }
  function encodeSet(set) {
    const raw = new TextEncoder().encode(packText(set));
    return "fd1t" + b64urlFromBytes(raw);
  }
  async function encodeSetFd2(set) {
    const raw = new TextEncoder().encode(packText(set));
    const deflated = await deflateRaw(raw);
    return "fd2" + b64urlFromBytes(deflated);
  }
  function unpackJson(p) {
    return {
      title: p.t || p.title || "Frost Dictation",
      shuffle: p.sh !== undefined ? !!p.sh : !!p.shuffle,
      n: p.n || 0,
      sec: parseSec(p.sec !== undefined ? p.sec : p.s),
      lang: validLang(p.lang || p.l),
      words: (p.w || p.words || []).map((row) => {
        if (typeof row === "string") return { word: row, hint: "", ru: "", pic: "" };
        if (Array.isArray(row)) return { word: row[0] || "", hint: row[1] || "", ru: row[2] || "", pic: row[3] || "" };
        return { word: row.word || "", hint: row.hint || "", ru: row.ru || "", pic: row.pic || "" };
      }).filter((w) => w.word)
    };
  }
  async function decodePacked(s) {
    const token = String(s || "").replace(/^#/, "").trim();
    if (token.startsWith("fd1t") || token.startsWith("fd1r")) {
      const bytes = bytesFromB64url(token.slice(4));
      const text = new TextDecoder().decode(bytes);
      if (token.startsWith("fd1t")) return unpackText(text);
      return unpackJson(JSON.parse(text));
    }
    if (token.startsWith("fd2")) {
      const bytes = bytesFromB64url(token.slice(3));
      const raw = await inflateRaw(bytes);
      return unpackText(new TextDecoder().decode(raw));
    }
    return null;
  }

  function normalizeSet(entry, fallbackId) {
    if (!entry || typeof entry !== "object") return null;
    const set = unpackJson(entry);
    if (!set.words.length) return null;
    set.id = entry.id || fallbackId || "";
    set.titleRu = entry.titleRu || entry.tr || "";
    if (entry.shuffle !== undefined) set.shuffle = !!entry.shuffle;
    if (entry.sec !== undefined || entry.s !== undefined) set.sec = parseSec(entry.sec !== undefined ? entry.sec : entry.s);
    return set;
  }
  function parseRegistry(data) {
    const raw = (data && data.sets && typeof data.sets === "object" && !Array.isArray(data.sets)) ? data.sets : data;
    const map = {};
    Object.keys(raw || {}).forEach((id) => {
      if (isReservedId(id)) return;
      const set = normalizeSet(raw[id], id);
      if (set) map[id] = set;
    });
    return map;
  }

  let registryCache = null;
  let registryPromise = null;
  async function loadRegistry() {
    if (registryCache) return registryCache;
    if (!registryPromise) {
      registryPromise = fetch("sets.json", { cache: "no-cache" }).then(async (r) => {
        if (!r.ok) throw new Error("HTTP " + r.status);
        const map = parseRegistry(await r.json());
        const curated = ["rooms", "christmas", "irregular"];
        const list = [];
        const seen = new Set();
        curated.forEach((id) => { if (map[id]) { list.push(map[id]); seen.add(id); } });
        Object.keys(map).sort().forEach((id) => { if (!seen.has(id)) list.push(map[id]); });
        if (list.length) FD.presets = list;
        registryCache = map;
        return map;
      }).catch((err) => {
        registryPromise = null;
        throw err;
      });
    }
    return registryPromise;
  }

  async function resolveHash(hash) {
    const s = String(hash || "").replace(/^#/, "").trim();
    if (!s) return { kind: "nav" };
    try {
      if (/^fd1t|^fd1r|^fd2/.test(s)) {
        const set = await decodePacked(s);
        if (set && set.words && set.words.length) return { kind: "packed", set, token: s };
        return { kind: "error", message: "Ссылка на набор повреждена или устарела. Попроси учителя прислать новую." };
      }
      if (isReservedId(s)) return { kind: "nav" };
      const map = await loadRegistry();
      const set = map[s] || map[s.toLowerCase()];
      if (set) return { kind: "named", set, id: set.id || s };
      return { kind: "missing", id: s };
    } catch (e) {
      if (/^fd1t|^fd1r|^fd2/.test(s)) return { kind: "error", message: "Ссылка на набор повреждена или устарела. Попроси учителя прислать новую." };
      return { kind: "error", message: "Не получилось загрузить каталог наборов. Проверь интернет и обнови страницу." };
    }
  }

  function hideLinkError() {
    const el = $("#linkError");
    if (el) { el.hidden = true; el.textContent = ""; }
  }
  function showLinkError(text) {
    const el = $("#linkError");
    if (!el) return;
    el.hidden = false;
    el.textContent = text;
  }

  let hashSeq = 0;
  async function applyHash(hash, opts) {
    const seq = ++hashSeq;
    const r = await resolveHash(hash);
    if (seq !== hashSeq) return r;
    if (r.kind === "named" || r.kind === "packed") {
      hideLinkError();
      if (!opts || opts.fill !== false) fillForm(r.set);
      applySet(r.set, { student: !opts || opts.student !== false });
      return r;
    }
    if (r.kind === "missing") {
      showLinkError("Набор «" + r.id + "» не найден. Проверь ссылку или попроси учителя прислать новую.");
      return r;
    }
    if (r.kind === "error") {
      showLinkError(r.message);
      return r;
    }
    hideLinkError();
    return r;
  }

  function parseLines(text, lang) {
    lang = validLang(lang);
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
      const key = normL(primary(word), lang);
      if (!key && /\p{L}/u.test(word) && LANG) {
        warnings.push("Строка " + (i + 1) + ": «" + word + "» — не те буквы для языка «" + LANG.get(lang).ru + "», слово пропущено. Выбери нужный язык в поле «Язык слов».");
        return;
      }
      if (!key) {
        warnings.push("Строка " + (i + 1) + (lang === "en" ? ": нет английского слова." : ": нет слова на языке «" + LANG.get(lang).ru + "»."));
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

  FD.encodeSet = encodeSet;
  FD.encodeSetFd2 = encodeSetFd2;
  FD.decodePacked = decodePacked;
  FD.resolveHash = resolveHash;
  FD.loadRegistry = loadRegistry;
  FD.packText = packText;
  FD.setIdOf = setIdOf;
  FD.parseLines = parseLines;
  FD.slugify = slugify;
  FD.proposeId = proposeId;
  FD.isReservedId = isReservedId;
  FD.RESERVED = RESERVED_IDS;
  FD.DEFAULT_SEC = DEFAULT_SEC;
  FD.parseSec = parseSec;
  FD.getPhase = () => phase;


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
  let phase = "idle";
  let memTimer = null;
  let memTick = null;
  let memStartedAt = 0;
  let peekedThis = false;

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
    peekedThis = false;
  }

  /* ---------- TTS ---------- */
  function stopAudio() {
    try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
  }
  function speak(text, rate) {
    if (phase !== "type") return;
    if (!text || !window.speechSynthesis) return;
    stopAudio();
    const u = new SpeechSynthesisUtterance(text);
    const lang = curLang();
    u.rate = rate || 0.9;
    lastSpoken = { text: text, rate: u.rate };
    const voices = speechSynthesis.getVoices() || [];
    if (lang === "en") {
      u.lang = "en-GB";
      const gb = voices.find((v) => /en-GB/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang));
      if (gb) u.voice = gb;
    } else {
      const v = pickVoice(lang, voices);
      u.lang = LANG.get(lang).tts;
      if (v) u.voice = v;
      else if (voices.length) voiceNotice(lang);
    }
    speechSynthesis.speak(u);
  }

  /* exact BCP-47 voice → same language → none (the browser then tries u.lang itself) */
  function pickVoice(lang, voices) {
    const l = LANG.get(lang);
    const tag = l.tts.toLowerCase().replace(/_/g, "-");
    const base = tag.split("-")[0];
    const alt = base === "nb" ? ["nb", "no", "nn"] : (lang === "sr-Latn" || lang === "sr-Cyrl") ? ["sr"] : lang === "bs" ? ["bs", "hr", "sr"] : [base];
    const vl = (v) => String(v.lang || "").toLowerCase().replace(/_/g, "-");
    return voices.find((v) => vl(v) === tag) ||
      voices.find((v) => alt.indexOf(vl(v).split("-")[0]) !== -1) || null;
  }
  let voiceNoticeShown = "";
  function voiceNotice(lang) {
    if (voiceNoticeShown === setId) return;
    voiceNoticeShown = setId;
    const el = $("#voiceNote");
    if (!el) return;
    el.textContent = "На этом устройстве нет голоса для языка «" + LANG.get(lang).ru +
      "» — браузер может прочитать слово с акцентом или промолчать. Слово всё равно видно " + showSeconds() + " сек. на окне, его можно подсмотреть ещё раз и напечатать.";
    el.hidden = false;
  }
  function updateLangUi() {
    const lang = curLang();
    const l = LANG ? LANG.get(lang) : null;
    const listen = $("#listenBtn");
    if (listen) listen.textContent = lang === "en" ? "Listen (en-GB)" : "Listen (" + l.name + ")";
    const lab = $("#answerLabel");
    if (lab) lab.textContent = lang === "en" ? "Type the English word you heard" : "Type the word you heard (" + l.name + ")";
    const ans = $("#answer");
    if (ans) {
      if (lang === "en") ans.removeAttribute("lang"); else ans.setAttribute("lang", l.tts);
      ans.setAttribute("autocapitalize", "off");
    }
    const note = $("#voiceNote");
    if (note) { note.hidden = true; note.textContent = ""; }
    renderKeyboard(lang);
  }

  /* ---------- UI helpers ---------- */
  function say(text) {
    const el = $("#sayText");
    if (el) el.textContent = text;
  }
  function plannedTotal() {
    if (state.list && state.list.length) return state.list.length;
    if (!currentSet) return 0;
    const nWords = (currentSet.words || []).length;
    if (currentSet.n && currentSet.n > 0) return Math.min(currentSet.n, nWords);
    return nWords;
  }
  function setProgress() {
    const total = plannedTotal();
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

  function renderScene(item, mode) {
    const slot = $("#itemSlot");
    if (!item || mode === "hidden") {
      slot.innerHTML = "";
      return;
    }
    const word = primary(item.word);
    const alts = altsOf(item.word).slice(1);
    const pic = (item.pic || "").trim();
    const parts = [];
    const key = word.toLowerCase();
    if (window.SWWArt && SWWArt.ART && SWWArt.ART[key]) {
      parts.push('<div class="item-inner shown">' + SWWArt.itemSVG(key) + "</div>");
    } else if (isPicUrl(pic)) {
      parts.push('<img class="hint-pic" alt="" src="' + pic.replace(/"/g, "") + '">');
    } else if (pic) {
      parts.push('<div class="hint-emoji">' + escapeHtml(pic) + "</div>");
    } else {
      parts.push('<div class="hint-emoji" aria-hidden="true">' + (mode === "memorize" ? "✨" : "❄️") + "</div>");
    }
    if (mode === "memorize") {
      const mem = [];
      const ml = curLang();
      mem.push('<p class="mem-word' + (ml === "en" ? "" : " intl") + '"' + (ml === "en" ? "" : ' lang="' + LANG.get(ml).tts + '"') + ">" + escapeHtml(word) + "</p>");
      if (alts.length) mem.push('<p class="mem-alt">or ' + alts.map(escapeHtml).join(" / ") + "</p>");
      if (item.ru) mem.push('<p class="hint-ru">' + escapeHtml(item.ru) + "</p>");
      parts.unshift.apply(parts, mem);
    }
    slot.innerHTML = '<div class="hint-reveal' + (mode === "memorize" ? " is-memorize" : "") + '">' + parts.join("") + "</div>";
    const img = slot.querySelector("img.hint-pic");
    if (img) {
      img.addEventListener("error", () => {
        img.replaceWith(Object.assign(document.createElement("div"), {
          className: "hint-emoji",
          textContent: "❄️"
        }));
      });
    }
  }
  function renderHint(item) { renderScene(item, "wipe"); }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function addKey(row, k, label, extraClass, aria) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "key" + (extraClass ? " " + extraClass : "");
    b.dataset.k = k;
    b.textContent = label;
    if (aria) b.setAttribute("aria-label", aria);
    row.appendChild(b);
    return b;
  }
  let kbLang = "";
  function renderKeyboard(lang) {
    lang = validLang(lang);
    if (lang !== "en") { renderIntlKeyboard(lang); return; }
    kbLang = "en";
    const kb = $("#keyboard");
    kb.classList.remove("kb-intl");
    kb.removeAttribute("lang");
    /* QWERTY first row must be QWERTYUIOP (10 letters). An earlier typo used
       QWERTYUIO to fit a 9-column grid and dropped P. */
    const rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
    kb.innerHTML = "";
    rows.forEach((row, i) => {
      const r = document.createElement("div");
      r.className = "krow" + (i === 0 ? " top" : i === 1 ? " mid" : " last");
      if (i === 2) r.style.gridTemplateColumns = "repeat(" + row.length + ",1fr) 1.4fr";
      else r.style.gridTemplateColumns = "repeat(" + row.length + ",1fr)";
      row.split("").forEach((ch) => addKey(r, ch, ch));
      if (i === 2) addKey(r, "Backspace", "⌫", "fn", "Backspace");
      kb.appendChild(r);
    });
    const r = document.createElement("div");
    r.className = "krow extras";
    addKey(r, "'", "’", "fn punct", "Apostrophe");
    addKey(r, "-", "-", "fn punct", "Hyphen");
    addKey(r, " ", "space", "fn", "Space");
    addKey(r, "Hint", "Hint", "fn hint");
    kb.appendChild(r);
  }

  /* school layout of the language (QWERTZ / AZERTY / ЙЦУКЕН / Greek), lowercase keys,
     every letter of the alphabet that is not on the three main rows sits on the extra row(s) */
  function renderIntlKeyboard(lang) {
    kbLang = lang;
    const kb = $("#keyboard");
    const lay = LANG.layout(lang);
    kb.classList.add("kb-intl");
    kb.setAttribute("lang", LANG.get(lang).tts);
    kb.innerHTML = "";
    const wide = Math.max.apply(null, lay.rows.map((r) => Array.from(r).length));
    kb.style.setProperty("--kcols", String(wide));
    if (lay.extras.length) {
      const maxPer = Math.max(wide, 11);
      const per = Math.ceil(lay.extras.length / Math.ceil(lay.extras.length / maxPer));
      for (let i = 0; i < lay.extras.length; i += per) {
        const r = document.createElement("div");
        r.className = "krow spec";
        const chunk = lay.extras.slice(i, i + per);
        const cols = Math.max(per, wide);
        r.style.gridTemplateColumns = "repeat(" + cols + ",1fr)";
        chunk.forEach((ch, j) => {
          const b = addKey(r, ch, ch, "spec");
          if (j === 0 && chunk.length < cols) b.style.gridColumnStart = String(Math.floor((cols - chunk.length) / 2) + 1);
        });
        kb.appendChild(r);
      }
    }
    lay.rows.forEach((row, i) => {
      const chars = Array.from(row);
      const r = document.createElement("div");
      r.className = "krow" + (i === 0 ? " top" : i === 1 ? " mid" : " last") + (chars.length >= 11 ? " wide" : "");
      if (i === lay.rows.length - 1) r.style.gridTemplateColumns = "repeat(" + chars.length + ",1fr) 1.4fr";
      else r.style.gridTemplateColumns = "repeat(" + chars.length + ",1fr)";
      chars.forEach((ch) => addKey(r, ch, ch));
      if (i === lay.rows.length - 1) addKey(r, "Backspace", "⌫", "fn", "Backspace");
      kb.appendChild(r);
    });
    const r = document.createElement("div");
    r.className = "krow extras";
    const p = Array.from(lay.punct || "");
    r.style.gridTemplateColumns = "1fr 1fr " + p.map(() => "1fr ").join("") + "3fr 2fr";
    addKey(r, "'", "’", "fn punct", "Apostrophe");
    addKey(r, "-", "-", "fn punct", "Hyphen");
    p.forEach((ch) => addKey(r, ch, ch, "fn punct", ch === "·" ? "Middle dot" : ch));
    addKey(r, " ", "space", "fn", "Space");
    addKey(r, "Hint", "Hint", "fn hint");
    kb.appendChild(r);
  }

  function isTypeChar(k) {
    const lang = curLang();
    if (lang !== "en") return LANG.isTypeCharFor(lang, k);
    return k === " " || k === "'" || k === "-" || k === "’" || /^[a-zA-Z]$/.test(k);
  }
  function typeKey(k) {
    if ($("#keyboard").classList.contains("locked")) return;
    const input = $("#answer");
    if (k === "Hint") { if (phase !== "type") return; hintLadder(); return; }
    if (k === "Backspace") input.value = input.value.slice(0, -1);
    else if (isTypeChar(k)) {
      const lang = curLang();
      const ch = (k === "’") ? "'" : lang !== "en" ? k.normalize("NFC").toLocaleLowerCase(LANG.get(lang).tts) : (/^[a-zA-Z]$/.test(k) ? k.toLowerCase() : k);
      if (Array.from(input.value).length < 48) input.value = (input.value + ch).normalize("NFC");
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
    },
    closeBack() {
      this.drawing = false;
      this.last = null;
      this.show();
      if (!this.canvas) return;
      const r = this.canvas.getBoundingClientRect();
      if (r.width) {
        if (!this.ctx) this.resize();
        else this.fill(r.width, r.height);
      }
      this.canvas.style.pointerEvents = "none";
    }
  };

  function clearPoll() {
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
  }
  function startWipeWatch() {
    clearPoll();
    pollTimer = setInterval(() => {
      if (phase === "wipe" && Frost.cleared() > 0.42) { clearPoll(); revealHint(false); }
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
  function showSeconds() {
    return parseSec(currentSet && currentSet.sec);
  }
  function setPhase(next, hint) {
    phase = next;
    document.body.dataset.phase = next;
    const lock = $("#lockHint");
    const memorize = $("#memorizeBar");
    const peek = $("#peekBtn");
    if (next === "wipe") {
      setTypingEnabled(false);
      if (lock) { lock.hidden = false; lock.textContent = hint || "Сначала протри иней варежкой и запомни слово."; }
      if (memorize) memorize.hidden = true;
      if (peek) peek.hidden = true;
      if ($("#revealBtn")) $("#revealBtn").hidden = false;
    } else if (next === "memorize") {
      setTypingEnabled(false);
      if (lock) { lock.hidden = false; lock.textContent = hint || "Сейчас запомни слово. Печать откроется, когда время выйдет."; }
      if (memorize) memorize.hidden = false;
      if (peek) peek.hidden = true;
      if ($("#revealBtn")) $("#revealBtn").hidden = true;
    } else if (next === "type") {
      setTypingEnabled(true);
      if (lock) lock.hidden = true;
      if (memorize) memorize.hidden = true;
      if (peek) peek.hidden = false;
      if ($("#revealBtn")) $("#revealBtn").hidden = true;
    } else {
      setTypingEnabled(false);
      if (lock) lock.hidden = true;
      if (memorize) memorize.hidden = true;
      if (peek) peek.hidden = true;
    }
  }
  function setTypingEnabled(on) {
    ["listenBtn", "slowBtn", "repeatBtn", "btn-submit-word"].forEach((id) => {
      const el = $("#" + id);
      if (el) el.disabled = !on;
    });
    const ans = $("#answer");
    if (ans) ans.disabled = !on;
    const form = $("#answerForm");
    if (form) form.hidden = false;
    const kb = $("#keyboard");
    if (kb) kb.classList.toggle("locked", !on);
  }
  function clearMemorize() {
    if (memTimer) { clearTimeout(memTimer); memTimer = null; }
    if (memTick) { clearInterval(memTick); memTick = null; }
    memStartedAt = 0;
    const bar = $("#memorizeBar");
    if (bar) bar.hidden = true;
  }
  function updateCountdown(left, total) {
    const sec = Math.max(0, Math.ceil(left));
    const num = $("#memSec");
    const text = $("#memorizeText");
    const ring = $("#memRing");
    const bar = $("#memBar");
    if (num) num.textContent = String(sec);
    if (text) text.textContent = "Запомни слово! " + sec;
    const frac = total > 0 ? Math.max(0, Math.min(1, left / total)) : 0;
    if (ring) ring.style.strokeDashoffset = String((1 - frac) * 97.4);
    if (bar) bar.style.transform = "scaleX(" + frac + ")";
  }
  function startMemorize(item, isPeek) {
    clearPoll();
    clearMemorize();
    renderScene(item, "memorize");
    const total = showSeconds();
    setPhase("memorize");
    say(isPeek ? "Запомни слово ещё раз." : "Запомни слово!");
    memStartedAt = Date.now();
    updateCountdown(total, total);
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bar = $("#memBar");
    if (bar) {
      bar.style.transition = "none";
      bar.style.transform = "scaleX(1)";
      if (!reduce) {
        requestAnimationFrame(() => {
          bar.style.transition = "transform " + total + "s linear";
          requestAnimationFrame(() => { bar.style.transform = "scaleX(0)"; });
        });
      }
    }
    memTick = setInterval(() => {
      const left = total - (Date.now() - memStartedAt) / 1000;
      updateCountdown(left, total);
      if (left <= 0) { clearInterval(memTick); memTick = null; }
    }, 200);
    memTimer = setTimeout(() => hideMemorize(item), total * 1000);
  }
  function hideMemorize(item) {
    clearMemorize();
    renderScene(item, "hidden");
    Frost.closeBack();
    setPhase("type");
    say("Послушай слово и напиши его по памяти.");
  }
  function peekAgain() {
    if (phase !== "type") return;
    const item = currentItem();
    if (!item) return;
    peekedThis = true;
    state.wrongTotal += 1;
    saveState();
    startMemorize(item, true);
  }

  function beginRound() {
    clearPoll();
    clearMemorize();
    feedback("", "");
    peekedThis = false;
    const item = currentItem();
    if (!item) { finishIfDone(); return; }
    renderScene(item, "wipe");
    $("#answer").value = "";
    $("#answer").placeholder = "Type the word…";
    $("#answerForm").hidden = false;
    $("#listenBtn").hidden = false;
    $("#slowBtn").hidden = false;
    $("#repeatBtn").hidden = false;
    $("#window").classList.add("wiping");
    $("#wipePrompt").classList.remove("hide");
    $("#wipePrompt").textContent = "Wipe the frost to see the word!";
    Frost.show();
    requestAnimationFrame(() => {
      Frost.resize();
      startWipeWatch();
    });
    state.wrongThis = 0;
    setPhase("wipe");
    say("Протри иней варежкой и запомни слово.");
    const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    $("#answer").setAttribute("inputmode", coarse ? "none" : "text");
  }
  function revealHint(fromButton) {
    if (phase !== "wipe") return;
    clearPoll();
    $("#window").classList.remove("wiping");
    $("#wipePrompt").classList.add("hide");
    if ($("#revealBtn")) $("#revealBtn").hidden = true;
    const item = currentItem();
    const after = () => { startMemorize(item, false); };
    if (fromButton || Frost.cleared() < 0.85) Frost.autoWipe(after);
    else { Frost.hide(); after(); }
  }

  function letterWhy(got, need, ru) {
    const g = normL(got), n = normL(need);
    let msg = "";
    if (!g) msg = "Напиши слово, которое услышал.";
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
    if (phase !== "type") return;
    const item = currentItem();
    if (!item) return;
    const need = primary(item.word);
    state.wrongThis += 1;
    const n = state.wrongThis;
    const lang = curLang();
    const mask = lang === "en"
      ? need.replace(/[a-z]/gi, (ch, i) => (i === 0 ? ch : (ch === " " ? " " : "_")))
      : Array.from(need.normalize("NFC")).map((ch, i) => (i === 0 || !/\p{L}/u.test(ch)) ? ch : "_").join("");
    const first = lang === "en" ? need[0].toUpperCase() : Array.from(need.normalize("NFC"))[0].toLocaleUpperCase(LANG.get(lang).tts);
    const why = letterWhy($("#answer").value, need, item.ru);
    if (n === 1) {
      feedback("bad", "Hint: it starts with <strong>" + escapeHtml(first) + "</strong>. " + why);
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
    if (phase !== "type") return;
    const item = currentItem();
    if (!item) return;
    const val = $("#answer").value;
    const ok = altsOf(item.word).some((a) => normL(val) === normL(a));
    if (!normL(val)) {
      feedback("bad", "Type the word you heard.");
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
    clearMemorize();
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
        '<p class="ending-locked">Напиши все слова диктанта, чтобы открыть код мастерской. Сначала протри иней и запомни слово, потом послушай и напиши его по памяти.</p>' +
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
      sec: parseSec(set.sec),
      lang: validLang(set.lang),
      words: (set.words || []).slice()
    };
    setId = setIdOf(currentSet);
    updateLangUi();
    resetStateVars();
    loadState();
    $("#bannerTitle").textContent = currentSet.title;
    const n = (currentSet.n && currentSet.n > 0) ? Math.min(currentSet.n, currentSet.words.length) : currentSet.words.length;
    const sec = showSeconds();
    $("#intro-text").textContent = "Протри иней варежкой — из набора «" + currentSet.title + "» (" + n +
      " слов) слово появится на " + sec + " сек. Запомни его, а когда спрячется — послушай и напиши по памяти.";
    $("#goal-text").textContent = "Цель: запомнить слово с окна, правильно написать его и получить код " + endingCode(n) +
      ". Озвучка включается только по кнопке и только после того, как слово спрячется. На телефоне иней стирается пальцем.";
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
      say("Press Start, then wipe the frost.");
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
    clearMemorize();
    setPhase("idle");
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
    say("Press Start, then wipe the frost.");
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
    const lang = validLang($("#setLang") && $("#setLang").value);
    const parsed = parseLines($("#setText").value, lang);
    scriptWarnings(parsed, lang);
    const n = parseInt($("#setCount").value, 10) || 0;
    return {
      lang: lang,
      title: title,
      shuffle: $("#setShuffle").checked,
      n: n,
      sec: parseSec($("#setSec") && $("#setSec").value),
      words: parsed.words,
      warnings: parsed.warnings
    };
  }
  function fillForm(set) {
    $("#setTitle").value = set.title || "";
    $("#setShuffle").checked = set.shuffle !== false;
    $("#setCount").value = set.n ? String(set.n) : "";
    if ($("#setSec")) $("#setSec").value = String(parseSec(set.sec));
    if ($("#setLang")) { $("#setLang").value = validLang(set.lang); langTouched = false; showLangNote(""); }
    $("#setText").value = (set.words || []).map((w) => {
      const cols = [w.word, w.hint, w.ru, w.pic];
      while (cols.length && !cols[cols.length - 1]) cols.pop();
      return cols.join(" ; ");
    }).join("\n");
  }
  /* ---------- word language in the builder ---------- */
  let langTouched = false;
  function wordsColumn(text) {
    return String(text || "").split(/\r?\n/).map((line) => {
      const raw = line.trim();
      if (!raw) return "";
      let parts;
      if (raw.includes("\t")) parts = raw.split("\t");
      else if (raw.includes(";")) parts = raw.split(";");
      else if (/\s\|\s/.test(raw)) parts = raw.split(/\s\|\s/);
      else parts = [raw];
      return (parts[0] || "").trim();
    }).filter(Boolean);
  }
  const SCRIPT_RU = { Latn: "латиница", Cyrl: "кириллица", Grek: "греческий алфавит" };
  function showLangNote(html, kind) {
    const el = $("#langNote");
    if (!el) return;
    el.className = "lang-note" + (kind ? " is-" + kind : "");
    el.innerHTML = html;
    el.hidden = !html;
  }
  function langLabel(id) {
    const l = LANG.get(id);
    return l.name + " — " + l.ru;
  }
  function autoDetectLang() {
    if (!LANG || !$("#setLang")) return;
    const words = wordsColumn($("#setText").value);
    const d = LANG.detect(words);
    if (d.kind === "none") { showLangNote(""); return; }
    if (d.kind === "mixed") {
      showLangNote("В словах смешаны алфавиты (" + d.scripts.map((s) => SCRIPT_RU[s]).join(" + ") +
        "). Язык не угадываю — выбери его сам и проверь слова: ученик сможет напечатать только буквы выбранного языка.", "warn");
      return;
    }
    if (d.kind === "unknown") {
      showLangNote("Не узнаю буквы " + d.special.join(" ") + ". Выбери язык сам.", "warn");
      return;
    }
    const cur = $("#setLang").value;
    if (d.plain) {
      if (!langTouched && cur !== "en") $("#setLang").value = "en";
      showLangNote("");
      return;
    }
    const alts = (d.alts || []).map((x) => LANG.get(x).ru);
    const altTxt = alts.length ? " Подходит и: " + alts.join(", ") + " — можно выбрать в списке." : "";
    if (langTouched) {
      if (cur !== d.id) showLangNote("По буквам похоже на «" + langLabel(d.id) + "», но выбран «" + langLabel(cur) + "». Оставлю твой выбор." + altTxt, "info");
      else showLangNote("Язык: " + langLabel(cur) + ".", "ok");
      return;
    }
    $("#setLang").value = d.id;
    showLangNote("Язык подобран по буквам: <strong>" + escapeHtml(langLabel(d.id)) + "</strong>." + escapeHtml(altTxt) + " Если не так — выбери другой.", "ok");
  }
  /* teacher-only warnings: words the student could not type in the chosen language */
  function scriptWarnings(parsed, lang) {
    if (!LANG) return;
    const l = LANG.get(lang);
    const bad = [];
    const accents = [];
    parsed.words.forEach((w) => {
      altsOf(w.word).forEach((a) => {
        const chars = Array.from(a.normalize("NFC").toLowerCase()).filter((ch) => /\p{L}/u.test(ch));
        if (lang === "en") {
          if (chars.some((ch) => LANG.scriptOf(ch) !== "Latn")) bad.push(a);
          else if (chars.some((ch) => !/[a-z]/.test(ch))) accents.push(a);
        } else if (chars.some((ch) => LANG.scriptOf(ch) !== l.script)) bad.push(a);
      });
    });
    if (bad.length) parsed.warnings.push("Эти слова написаны не тем алфавитом для языка «" + l.ru + "» — ученик не сможет их напечатать: " + bad.slice(0, 6).join(", ") + ". Выбери другой язык или исправь слова.");
    if (accents.length) parsed.warnings.push("В английском наборе есть буквы с диакритикой (" + accents.slice(0, 6).join(", ") + ") — на английской клавиатуре их нет, и проверка их не учитывает. Если это другой язык, выбери его в поле «Язык слов».");
  }
  function fillLangSelect() {
    const sel = $("#setLang");
    if (!sel || !LANG || sel.options.length) return;
    const groups = { Latn: "Латиница", Cyrl: "Кириллица", Grek: "Греческий алфавит" };
    Object.keys(groups).forEach((sc) => {
      const g = document.createElement("optgroup");
      g.label = groups[sc];
      LANG.LANGS.filter((l) => l.script === sc).forEach((l) => {
        const o = document.createElement("option");
        o.value = l.id;
        o.textContent = l.name + " — " + l.ru;
        g.appendChild(o);
      });
      sel.appendChild(g);
    });
    sel.value = "en";
  }
  FD.detectLang = (words) => LANG.detect(words);
  FD.normFor = normL;

  const CANONICAL_BASE = "https://gamify-guru.github.io/TutorCall/frost-dictation/";
  const SHORT_CACHE_KEY = "tutorcall-frost-dictation-shorts-v1";
  const ISGD_MAX = 5000;

  function shareUrlFor(token) {
    const base = location.origin + location.pathname + location.search;
    return base + "#" + token;
  }
  function canonicalShareUrl(token) {
    return CANONICAL_BASE + "#" + token;
  }
  function loadShortCache() {
    try { return JSON.parse(localStorage.getItem(SHORT_CACHE_KEY) || "{}") || {}; }
    catch (e) { return {}; }
  }
  function saveShortCache(cache) {
    try { localStorage.setItem(SHORT_CACHE_KEY, JSON.stringify(cache)); }
    catch (e) { /* quota */ }
  }
  function cachedShort(setId, longUrl) {
    const rec = loadShortCache()[setId];
    if (rec && rec.short && rec.long === longUrl) return rec;
    return null;
  }
  function storeShort(setId, rec) {
    const cache = loadShortCache();
    cache[setId] = rec;
    saveShortCache(cache);
  }
  function aliasFromTitle(title) {
    let s = slugify(title).replace(/-/g, "_").replace(/[^a-z0-9_]/g, "");
    if (!s.startsWith("frost_")) s = "frost_" + s;
    s = s.replace(/__+/g, "_").replace(/^_|_$/g, "");
    if (s.length > 30) s = s.slice(0, 30).replace(/_+$/g, "");
    if (s.length < 5) s = (s + "_set").slice(0, 30);
    if (!/^[a-z][a-z0-9_]{4,29}$/.test(s)) s = "frost_set";
    return s;
  }
  function aliasWithSuffix(base) {
    const suffix = "_" + Math.random().toString(36).slice(2, 6).replace(/[^a-z0-9]/g, "x");
    let s = String(base || "frost_set").slice(0, 30 - suffix.length) + suffix;
    s = s.replace(/[^a-z0-9_]/g, "_");
    if (!/^[a-z]/.test(s)) s = "f" + s.slice(1);
    return s.slice(0, 30);
  }
  async function shortenApi(host, longUrl, alias) {
    let api = "https://" + host + "/create.php?format=json&url=" + encodeURIComponent(longUrl);
    if (alias) api += "&shorturl=" + encodeURIComponent(alias);
    const resp = await fetch(api);
    const data = JSON.parse(await resp.text());
    return data && typeof data === "object" ? data : {};
  }
  async function lookupShort(host, alias) {
    try {
      const api = "https://" + host + "/forward.php?format=json&shorturl=" + encodeURIComponent(alias);
      const resp = await fetch(api);
      const data = JSON.parse(await resp.text());
      return (data && data.url) || "";
    } catch (e) { return ""; }
  }
  async function tryHost(host, longUrl, alias) {
    if (alias) {
      const first = await shortenApi(host, longUrl, alias);
      if (first.shorturl) return { short: first.shorturl, service: host, alias: alias };
      if (first.errorcode === 2) {
        const dest = await lookupShort(host, alias);
        if (dest && dest === longUrl) {
          return { short: "https://" + host.replace(/\/$/, "") + "/" + alias, service: host, alias: alias, reused: true };
        }
        for (let i = 0; i < 2; i++) {
          const alt = aliasWithSuffix(alias);
          const again = await shortenApi(host, longUrl, alt);
          if (again.shorturl) return { short: again.shorturl, service: host, alias: alt };
          if (again.errorcode === 2) {
            const dest2 = await lookupShort(host, alt);
            if (dest2 && dest2 === longUrl) {
              return { short: "https://" + host + "/" + alt, service: host, alias: alt, reused: true };
            }
            continue;
          }
          if (again.errorcode === 3) return { error: "rate", message: again.errormessage, service: host };
          if (again.errorcode === 1) return { error: "rejected", message: again.errormessage, service: host };
          break;
        }
      } else if (first.errorcode === 3) {
        return { error: "rate", message: first.errormessage, service: host };
      } else if (first.errorcode === 1) {
        return { error: "rejected", message: first.errormessage, service: host };
      }
    }
    const plain = await shortenApi(host, longUrl, null);
    if (plain.shorturl) return { short: plain.shorturl, service: host, alias: null };
    if (plain.errorcode === 3) return { error: "rate", message: plain.errormessage, service: host };
    if (plain.errorcode === 1) return { error: "rejected", message: plain.errormessage, service: host };
    return { error: "fail", message: plain.errormessage || "нет ответа", service: host };
  }
  async function shortenStudentUrl(longUrl, title) {
    if (longUrl.length > ISGD_MAX) {
      return { error: "toolong", message: "Длинная ссылка больше 5000 знаков — is.gd такие не принимает." };
    }
    const alias = aliasFromTitle(title);
    let last = null;
    try { last = await tryHost("is.gd", longUrl, alias); }
    catch (e) { last = { error: "offline", message: String(e && e.message || e) }; }
    if (last && last.short) return last;
    if (last && last.error === "rejected") return last;
    try {
      const vg = await tryHost("v.gd", longUrl, alias);
      if (vg && vg.short) return vg;
      if (!last || last.error === "offline" || last.error === "fail") last = vg;
    } catch (e) {
      if (!last) last = { error: "offline", message: String(e && e.message || e) };
    }
    return last || { error: "offline", message: "сервис не ответил" };
  }

  function warningHtml(warnings) {
    if (!warnings || !warnings.length) return "";
    return '<div class="warn">' + warnings.map(escapeHtml).join("<br>") + "</div>";
  }
  function showShareBox() {
    const box = $("#shareBox");
    if (box) box.hidden = false;
  }
  function setShareFields(shortUrl, longUrl) {
    if ($("#shareUrl")) $("#shareUrl").value = shortUrl || longUrl || "";
    if ($("#longUrl")) $("#longUrl").value = longUrl || "";
  }
  function showNamedShare(id, warnings) {
    const url = canonicalShareUrl(id);
    showShareBox();
    setShareFields(url, url);
    const msg = $("#builderMsg");
    let html = warningHtml(warnings);
    html += '<div class="note-ok">Короткая ссылка готова (' + url.length +
      " знаков, на нашем сайте). Её можно отправить ученикам.</div>";
    if (msg) msg.innerHTML = html;
    const isgdMsg = $("#isgdMsg");
    if (isgdMsg) { isgdMsg.textContent = ""; isgdMsg.className = ""; }
    if ($("#longLinkDetails")) $("#longLinkDetails").hidden = true;
    return url;
  }
  function showPendingShare(longUrl, warnings) {
    showShareBox();
    setShareFields("", longUrl);
    const msg = $("#builderMsg");
    let html = warningHtml(warnings);
    html += '<div class="note-ok">Готовлю короткую ссылку для учеников…</div>';
    if (msg) msg.innerHTML = html;
    const isgdMsg = $("#isgdMsg");
    if (isgdMsg) { isgdMsg.textContent = "Отправляю на is.gd…"; isgdMsg.className = "note-ok"; }
    if ($("#longLinkDetails")) $("#longLinkDetails").hidden = false;
  }
  function showShortShare(shortUrl, longUrl, warnings, meta) {
    showShareBox();
    setShareFields(shortUrl, longUrl);
    const msg = $("#builderMsg");
    let html = warningHtml(warnings);
    const svc = (meta && meta.service) ? meta.service : "is.gd";
    html += '<div class="note-ok">Короткая ссылка готова (' + shortUrl.length +
      " знаков, через " + escapeHtml(svc) + "). Скопируй и отправь ученикам. Запасная длинная ссылка спрятана ниже.</div>";
    if (msg) msg.innerHTML = html;
    const isgdMsg = $("#isgdMsg");
    if (isgdMsg) { isgdMsg.textContent = ""; isgdMsg.className = ""; }
    if ($("#longLinkDetails")) $("#longLinkDetails").hidden = false;
  }
  function showFallbackShare(longUrl, warnings, reason) {
    showShareBox();
    setShareFields(longUrl, longUrl);
    const msg = $("#builderMsg");
    let html = warningHtml(warnings);
    html += '<div class="warn">' + escapeHtml(reason || "Короткую ссылку сейчас сделать не получилось.") +
      " Ниже и в поле — наша запасная длинная ссылка, она уже работает без is.gd.</div>";
    if (msg) msg.innerHTML = html;
    const isgdMsg = $("#isgdMsg");
    if (isgdMsg) { isgdMsg.textContent = ""; isgdMsg.className = ""; }
    if ($("#longLinkDetails")) { $("#longLinkDetails").hidden = false; $("#longLinkDetails").open = true; }
  }

  function fallbackReason(result, longUrl) {
    if (!result) return "Короткую ссылку сейчас сделать не получилось.";
    if (result.error === "toolong" || (longUrl && longUrl.length > ISGD_MAX)) {
      return "Длинная ссылка больше 5000 знаков, is.gd такие не принимает. Сократи набор или подсказки.";
    }
    if (result.error === "rate") return "is.gd сейчас ограничивает число запросов. Попробуй чуть позже, а пока отправь запасную ссылку.";
    if (result.error === "rejected") return "is.gd не принял длинную ссылку" + (result.message ? " (" + result.message + ")" : "") + ".";
    return "is.gd сейчас не ответил. Запасная длинная ссылка уже работает, её можно отправить ученикам.";
  }

  FD.canonicalShareUrl = canonicalShareUrl;
  FD.aliasFromTitle = aliasFromTitle;
  FD.shortenStudentUrl = shortenStudentUrl;
  FD.CANONICAL_BASE = CANONICAL_BASE;

  async function makeLink(andOpen) {
    const built = setFromForm();
    const msg = $("#builderMsg");
    if (!built.words.length) {
      if (msg) msg.innerHTML = '<div class="warn">Добавь хотя бы одно слово.</div>';
      if ($("#shareBox")) $("#shareBox").hidden = true;
      return null;
    }
    const set = { title: built.title, shuffle: built.shuffle, n: built.n, sec: built.sec, lang: built.lang, words: built.words };
    const token = await encodeSetFd2(set);
    applySet(set, { student: false });
    const longUrl = canonicalShareUrl(token);
    const setId = setIdOf(set);
    const cached = cachedShort(setId, longUrl);
    if (cached && cached.short) {
      showShortShare(cached.short, longUrl, built.warnings, { service: cached.service || "is.gd" });
    } else {
      showPendingShare(longUrl, built.warnings);
      const btn = $("#btn-make");
      if (btn) btn.disabled = true;
      try {
        const result = await shortenStudentUrl(longUrl, set.title);
        if (result && result.short) {
          storeShort(setId, { short: result.short, long: longUrl, service: result.service, alias: result.alias || "", ts: Date.now() });
          showShortShare(result.short, longUrl, built.warnings, result);
        } else {
          showFallbackShare(longUrl, built.warnings, fallbackReason(result, longUrl));
        }
      } catch (e) {
        showFallbackShare(longUrl, built.warnings, fallbackReason({ error: "offline" }, longUrl));
      }
      if (btn) btn.disabled = false;
    }
    if (andOpen) {
      history.replaceState(null, "", "#" + token);
      enterStudent();
      $("#play").scrollIntoView({ behavior: "auto", block: "start" });
    }
    return $("#shareUrl") ? $("#shareUrl").value : longUrl;
  }
  function snippetFor(id, set) {
    const rec = {
      id: id,
      t: set.title,
      sh: set.shuffle ? 1 : 0,
      n: set.n || 0,
      w: set.words.map((w) => {
        const row = [w.word, w.hint || "", w.ru || "", w.pic || ""];
        while (row.length && !row[row.length - 1]) row.pop();
        return row;
      })
    };
    const sec = parseSec(set.sec);
    if (sec !== DEFAULT_SEC) rec.sec = sec;
    const lang = validLang(set.lang);
    if (lang !== "en") rec.lang = lang;
    return JSON.stringify(rec);
  }
  function takenFromRegistry(map) {
    const taken = new Set();
    Object.keys(map || {}).forEach((k) => taken.add(k));
    return taken;
  }
  function currentBuiltSet() {
    const built = setFromForm();
    return { title: built.title, shuffle: built.shuffle, n: built.n, sec: built.sec, lang: built.lang, words: built.words, warnings: built.warnings };
  }
  function updateShortPreview(id, set, catalogOk, taken) {
    const note = $("#shortStatus");
    const s = String(id || "").trim().toLowerCase();
    let ok = true;
    let status = "Отправь этот сниппет ассистенту (Кодик) — он добавит набор на сайт, и ссылка заработает.";
    if (!/^[a-z][a-z0-9-]{0,31}$/.test(s)) {
      ok = false;
      status = "Имя может содержать только латинские буквы, цифры и дефис, начинаться с буквы и быть не длиннее 32 знаков.";
    } else if (isReservedId(s)) {
      ok = false;
      status = "Это имя занято страницей. Выбери другое, например «" + proposeId(s + "-set", taken) + "».";
    } else if (taken && taken.has(s)) {
      ok = false;
      status = "Имя «" + s + "» уже есть в каталоге. Выбери другое, например «" + proposeId(s, taken) + "».";
    } else if (!catalogOk) {
      status = "Не получилось проверить имя в каталоге. Сниппет всё равно можно скопировать, но имя нужно будет проверить при добавлении на сайт.";
    }
    $("#shortUrl").value = canonicalShareUrl(s);
    $("#shortSnippet").value = snippetFor(s, set);
    if (note) {
      note.className = ok ? "note-ok" : "warn";
      note.textContent = status;
    }
    return ok;
  }
  async function proposeShortLink() {
    const set = currentBuiltSet();
    const msg = $("#builderMsg");
    if (!set.words.length) {
      msg.innerHTML = '<div class="warn">Добавь хотя бы одно слово.</div>';
      $("#shareBox").hidden = true;
      return;
    }
    const token = await encodeSetFd2(set);
    applySet(set, { student: false });
    if (!$("#shareUrl").value) {
      const longUrl = canonicalShareUrl(token);
      showFallbackShare(longUrl, set.warnings, "Сначала можно отправить запасную ссылку, а короткая на нашем сайте заработает после публикации.");
    }
    let taken = new Set();
    let catalogOk = true;
    try {
      taken = takenFromRegistry(await loadRegistry());
    } catch (e) {
      catalogOk = false;
    }
    const id = proposeId(set.title, taken);
    $("#shortPanel").hidden = false;
    $("#shortId").value = id;
    updateShortPreview(id, set, catalogOk, taken);
    $("#shortPanel").dataset.catalogOk = catalogOk ? "1" : "0";
  }
  async function refreshShortPreview() {
    const set = currentBuiltSet();
    if (!set.words.length) return;
    let taken = new Set();
    let catalogOk = $("#shortPanel").dataset.catalogOk !== "0";
    try {
      taken = takenFromRegistry(await loadRegistry());
      catalogOk = true;
    } catch (e) {
      catalogOk = false;
    }
    updateShortPreview($("#shortId").value, set, catalogOk, taken);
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
  async function openPreset(id, asStudent) {
    try { await loadRegistry(); } catch (e) { /* use fallback presets */ }
    const p = (FD.presets || []).find((x) => x.id === id);
    if (!p) return;
    const set = { title: p.title, shuffle: p.shuffle, n: p.n, sec: p.sec, lang: p.lang, words: p.words, id: p.id };
    fillForm(set);
    applySet(set, { student: !!asStudent });
    showNamedShare(id, []);
    history.replaceState(null, "", "#" + id);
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
    $("#keyboard").addEventListener("click", (e) => {
      const key = e.target.closest(".key");
      if (!key) return;
      typeKey(key.dataset.k);
    });
    $("#answer").addEventListener("input", () => {
      const lang = curLang();
      const v = lang === "en" ? $("#answer").value.replace(/[^a-zA-Z '\-]/g, "") : LANG.filterInput(lang, $("#answer").value).replace(/’/g, "'");
      if (v !== $("#answer").value) $("#answer").value = v;
    });
    $$(".reflection textarea").forEach((ta) => {
      ta.addEventListener("input", () => {
        state.reflection[+ta.dataset.refl] = ta.value;
        saveState();
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.target && (e.target.tagName === "TEXTAREA" || e.target.id === "answer" || e.target.id === "setText" || e.target.id === "setTitle" || e.target.id === "setSec" || e.target.id === "setLang" || e.target.id === "shortId" || e.target.id === "shareUrl" || e.target.id === "longUrl" || e.target.id === "shortSnippet")) return;
      if ($("#window").classList.contains("wiping") && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        revealHint(true);
        return;
      }
      if (phase === "type" && !$("#keyboard").classList.contains("locked") && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (e.key === "Backspace") { e.preventDefault(); typeKey("Backspace"); }
        else if (isTypeChar(e.key)) { e.preventDefault(); typeKey(e.key); }
      }
    });
    if ($("#setLang")) {
      $("#setLang").addEventListener("change", () => { langTouched = true; autoDetectLang(); });
      let dt = 0;
      $("#setText").addEventListener("input", () => { clearTimeout(dt); dt = setTimeout(autoDetectLang, 250); });
    }
    $("#builderForm").addEventListener("submit", (e) => { e.preventDefault(); makeLink(false); });
    $("#btn-open-student").addEventListener("click", () => makeLink(true));
    $("#btn-short").addEventListener("click", () => {
      const box = $("#assistantDetails");
      if (box) box.open = true;
      proposeShortLink();
    });
    $("#shortId").addEventListener("input", () => refreshShortPreview());
    $("#shortId").addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); refreshShortPreview(); }
    });
    async function copyFrom(id, btn, restore) {
      const el = $(id);
      const url = el ? el.value : "";
      if (!url) return;
      try { await navigator.clipboard.writeText(url); if (btn) btn.textContent = "Скопировано"; }
      catch (err) { if (el) { el.select(); document.execCommand("copy"); } }
      setTimeout(() => { if (btn) btn.textContent = restore; }, 1600);
    }
    $("#btn-copy-link").addEventListener("click", (e) => copyFrom("#shareUrl", e.currentTarget, "Скопировать"));
    if ($("#btn-copy-long")) $("#btn-copy-long").addEventListener("click", (e) => copyFrom("#longUrl", e.currentTarget, "Скопировать длинную ссылку"));
    $("#btn-copy-snippet").addEventListener("click", async () => {
      const text = $("#shortSnippet").value;
      try { await navigator.clipboard.writeText(text); $("#btn-copy-snippet").textContent = "Скопировано"; }
      catch (err) { $("#shortSnippet").select(); document.execCommand("copy"); }
      setTimeout(() => { $("#btn-copy-snippet").textContent = "Скопировать сниппет"; }, 1600);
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
      applyHash(location.hash, { student: true });
    });
    bindFrost();
    if (window.speechSynthesis) speechSynthesis.getVoices();
  }

  function fallbackRooms() {
    const rooms = (FD.presets || []).find((p) => p.id === "rooms") || FD.presets[0];
    applySet({ title: rooms.title, shuffle: rooms.shuffle, n: rooms.n, words: rooms.words }, { student: false });
    fillForm({ title: "", shuffle: true, n: 0, lang: "en", words: [] });
  }
  async function init() {
    renderPresets();
    fillLangSelect();
    renderKeyboard("en");
    decorate();
    bind();
    try {
      await loadRegistry();
      renderPresets();
    } catch (e) { /* keep fallback presets from data.js */ }
    const r = await applyHash(location.hash, { student: true, fill: true });
    if (!r || r.kind === "nav" || r.kind === "missing" || r.kind === "error") {
      if (r && (r.kind === "missing" || r.kind === "error")) fallbackRooms();
      else if (!r || r.kind === "nav") fallbackRooms();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
