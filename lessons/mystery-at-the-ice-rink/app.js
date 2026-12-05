/* Mystery at the Ice Rink — lesson engine */
(function () {
  "use strict";
  const D = window.IR;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MISSIONS = ["m1", "m2", "m3", "m4", "m5"];
  const timers = new Set();
  function later(fn, ms) { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); return id; }
  function clearTimers() { timers.forEach((id) => clearTimeout(id)); timers.clear(); }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function range(n) { return Array.from({ length: n }, (_, i) => i); }
  function mixed(n) { if (n < 2) return range(n); let o; do { o = shuffle(range(n)); } while (o.every((v, i) => v === i)); return o; }
  function optsNotFirst(opts, ok) { let o, g = 0; do { o = shuffle(opts); g++; } while (o[0] === ok && g < 50); return o; }
  function tilesFor(answer, traps) { const w = answer.split(" "), all = w.concat(traps || []); let o, g = 0; do { o = shuffle(all); g++; } while ((o[0] === w[0] || o.slice(0, w.length).join(" ") === answer) && g < 80); return o; }
  function pairOrders(n) { let o; do { o = range(n).map(() => Math.random() < 0.5); } while (o.every(Boolean) || o.every((x) => !x)); return o; } /* true = correct first */

  function freshState() {
    return {
      done: {},
      m1: { vopts: D.VERBS.map((v) => optsNotFirst(v.opts, v.past)), vans: {}, fz: D.FROZEN.map((f) => ({ tiles: tilesFor(f.fixed, f.traps), picked: [], ok: false })) },
      m2: { found: [], fixOpts: Object.fromEntries(Object.keys(D.ZOE_ERRORS).map((k) => [k, optsNotFirst(D.ZOE_ERRORS[k].opts, D.ZOE_ERRORS[k].fix)])), fixAns: {}, q: D.QUESTIONS.map((q) => ({ tiles: tilesFor(q.answer, q.traps), picked: [], ok: false })), aOpts: D.ANSWERS.map((a) => optsNotFirst(D.SHORT_OPTS, a.ok)), aAns: {} },
      m3: { fopts: D.FORMS.map((f) => optsNotFirst(f.opts, f.ok)), fans: {}, one: D.ONE.map((o) => ({ tiles: tilesFor(o.answer, o.traps), picked: [], ok: false })), sOrder: mixed(D.STRANGE.length), sAns: null, sText: "", sOk: false },
      m4: { oOpts: D.OBJECTS.map((o) => optsNotFirst(D.OWNERS, o.owner)), pOpts: D.OBJECTS.map((o) => optsNotFirst(D.PRONOUNS, o.pron)), own: {}, pro: {}, apos: pairOrders(D.APOS.length), aAns: {}, gopts: D.GAPS.map((g) => optsNotFirst(g.opts, g.ok)), gans: {} },
      m5: { sus: mixed(D.SUSPECTS.length), pick: null, proof: ["", "", ""], ok: false },
      badge: { name: "", date: "" },
      refl: { q1: "", q2: "", rating: 0, can: [] },
      hw1: { text: "", hid: false, ok: false, checked: false },
      hw2: { lines: ["", "", "", "", ""], lie: -1, ok: false, checked: false }
    };
  }
  let S = load();
  function load() { try { const r = JSON.parse(localStorage.getItem(D.STORAGE) || "null"); if (r && r.m1 && r.m5 && r.hw2) return r; } catch (e) {} return freshState(); }
  function save() { try { localStorage.setItem(D.STORAGE, JSON.stringify(S)); } catch (e) {} updateProgress(); }
  const FB = {};
  function fb(k, ok, html) { FB[k] = { ok: ok, html: html }; }
  function fbHtml(k) { const f = FB[k]; return '<div class="fb" id="fb-' + k + '" aria-live="polite">' + (f ? '<div class="feedback ' + (f.ok ? "is-ok" : "is-bad") + '">' + f.html + "</div>" : "") + "</div>"; }

  /* audio */
  function stopAudio() { try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} }
  function speak(t) {
    if (!t || !window.speechSynthesis) return;
    stopAudio();
    const u = new SpeechSynthesisUtterance(t); u.lang = "en-GB"; u.rate = 0.9;
    const v = speechSynthesis.getVoices() || []; const gb = v.find((x) => /en[-_]GB/i.test(x.lang)) || v.find((x) => /^en/i.test(x.lang)); if (gb) u.voice = gb;
    speechSynthesis.speak(u);
  }
  let actx = null;
  function chime(ok) { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const n = actx.currentTime, o = actx.createOscillator(), g = actx.createGain(); o.type = ok ? "sine" : "triangle"; o.frequency.setValueAtTime(ok ? 880 : 230, n); o.frequency.exponentialRampToValueAtTime(ok ? 1320 : 120, n + 0.22); g.gain.setValueAtTime(0.09, n); g.gain.exponentialRampToValueAtTime(0.001, n + 0.3); o.connect(g); g.connect(actx.destination); o.start(n); o.stop(n + 0.31); } catch (e) {} }
  function sayBtn(t, label) { return '<button class="btn btn-ghost btn-sm listen" type="button" data-say="' + esc(t) + '" aria-label="Послушать: ' + esc(t) + '">🔊' + (label ? " " + label : "") + "</button>"; }

  /* static pages */
  const PHOTO = (id) => "images/photo-" + id;
  function renderStatic() {
    $("#photoStrip").innerHTML = D.CHARS.map((c) => '<figure class="photo"><picture><source type="image/webp" srcset="' + PHOTO(c.id) + '.webp"><img src="' + PHOTO(c.id) + '.jpg" width="1152" height="864" loading="lazy" alt="' + esc(c.photoAlt) + '"></picture><figcaption><b>' + esc(c.name) + "</b><small>" + esc(c.ru) + "</small></figcaption></figure>").join("");
    $("#storyText").innerHTML = D.STORY.map((p) => "<p>" + esc(p) + "</p>").join("");
    $("#missionGrid").innerHTML = D.MISSION.map((m) => '<article class="mission-card"><span class="section-label">' + esc(m.k) + '</span><p lang="en">' + esc(m.t) + "</p></article>").join("");
    $("#charGrid").innerHTML = D.CHARS.map((c) => '<figure class="character-card"><div class="character-image"><img src="rink/' + c.id + '.webp" width="1100" height="733" loading="lazy" alt="' + esc(c.name) + ' на катке — иллюстрация из урока"></div><figcaption><h3>' + esc(c.name) + '</h3><span class="section-label">' + esc(c.role) + '</span><p lang="en">' + esc(c.desc) + '</p><blockquote lang="en">“' + esc(c.quote) + '”</blockquote>' + sayBtn(c.quote) + "</figcaption></figure>").join("");
    $("#grammarGrid").innerHTML = [
      ["YESTERDAY / PAST SIMPLE", "Большинство глаголов получают -ed. Важные глаголы неправильные — они меняют форму.", ["IRREGULAR|go → went, buy → bought, see → saw, take → took", "IRREGULAR|leave → left, hide → hid, find → found, come → came", "IRREGULAR|have → had, get → got, say → said, make → made", "QUESTION|After did and didn't, always use the base form: Did you go...? I didn't take...", "QUESTION|What did she do? Not: What did she did?"], "Формы вроде goed, buyed, taked — «замёрзшие». Растопи их в настоящую форму прошедшего времени."],
      ["USUALLY AND NOW / PRESENT SIMPLE VS PRESENT CONTINUOUS", "Present Simple — привычки (usually, every day). Present Continuous — действие прямо сейчас (now, Look!).", ["USUALLY|He usually trains at 6. Usually, every day.", "NOW|He is looking in his bag. Now, Look!", "MODEL|He usually trains at 6, but now he is looking in his bag.", "WATCH|Third person singular takes -s: she works, he plays, Zoe carries."], ""],
      ["WHOSE IS IT? / POSSESSIVES", "Один хозяин: имя + 's. Несколько хозяев и слово кончается на -s: только '.", ["ONE OWNER|Max's glove, Zoe's mitten, Mr Frost's whistle", "SEVERAL|the twins' sledge, the girls' locker", "PRONOUNS|mine, yours, his, hers, its, ours, theirs", "CAREFUL|its = belonging to it. it's = it is. It's Ella's box, and its lid is open."], ""]
    ].map((g) => '<article class="grammar-card"><span class="section-label">' + g[0] + "</span><p>" + g[1] + '</p><ul class="rule-list">' + g[2].map((r) => { const [k, t] = r.split("|"); return '<li><span class="tag">' + k + '</span> <span lang="en">' + esc(t) + "</span> " + sayBtn(t.replace(/→/g, ",")) + "</li>"; }).join("") + "</ul>" + (g[3] ? '<p class="note">' + g[3] + "</p>" : "") + "</article>").join("");
    renderFigs();
  }
  function renderFigs() {
    Object.keys(D.FIGS).forEach((k) => { const f = D.FIGS[k]; $("#fig-" + k).innerHTML = '<div class="fig-frame"><picture><source type="image/webp" srcset="images/' + f.img + '.webp"><img src="images/' + f.img + '.jpg" width="1280" height="720" loading="lazy" alt="' + esc(f.alt) + '"></picture></div><figcaption><b>' + esc(f.cap) + '</b> <span lang="en">“' + esc(f.say) + '”</span> ' + sayBtn(f.say) + " <small>" + esc(f.ru) + "</small></figcaption>"; });
  }

  /* progress */
  const TRACK = ["ICE CUBES", "THE ALIBIS", "CCTV SCREENS", "EVIDENCE", "ACCUSATION"];
  const STATIONS = [
    { id: "m1", k: "STATION 1", n: "Alibi Room: ice cubes", s: "Past Simple: went, bought, took…", tone: "green" },
    { id: "m2", k: "STATION 1", n: "Alibi Room: the alibis", s: "Did you…? Yes, I did / No, I didn't", tone: "green" },
    { id: "m3", k: "STATION 2", n: "CCTV Room", s: "usually vs now", tone: "teal" },
    { id: "m4", k: "STATION 3", n: "Evidence Table", s: "'s / s' · his, hers, theirs", tone: "green" },
    { id: "m5", k: "FINAL", n: "The accusation", s: "Who took the skates?", tone: "blue" },
    { id: "homework", k: "AFTER THE LESSON", n: "Homework", s: "Diary · Spot the Liar", tone: "cafe" }
  ];
  function hwDone() { return !!(S.hw1.ok && S.hw2.ok); }
  function updateProgress() {
    const n = MISSIONS.filter((m) => S.done[m]).length;
    $("#progressLabel").textContent = n + " / 5";
    $("#trackerCount").textContent = n + " / 5 filed";
    $("#tracker").innerHTML = TRACK.map((t, i) => '<div class="tracker-stamp' + (S.done[MISSIONS[i]] ? " is-checked" : "") + '" role="img" aria-label="' + t + (S.done[MISSIONS[i]] ? ": готово" : ": ещё нет") + '"><span aria-hidden="true">' + (S.done[MISSIONS[i]] ? "✕" : "") + "</span><small>" + t + "</small></div>").join("");
    $("#mapGrid").innerHTML = STATIONS.map((s) => { const d = s.id === "homework" ? hwDone() : !!S.done[s.id]; return '<a class="map-station map-' + s.tone + (d ? " is-done" : "") + '" href="#' + s.id + '"><span>' + s.k + (d ? " · ✓" : "") + "</span><strong>" + s.n + '</strong><small lang="en">' + s.s + "</small></a>"; }).join("");
  }
  function complete(id) { if (S.done[id]) return; S.done[id] = true; chime(true); save(); renderBadge(); }
  function head(n, meta, kicker, title, sub) { return '<div class="page-meta"><span>MYSTERY AT THE ICE RINK</span><i>' + meta + "</i><span>" + kicker + '</span></div><span class="badge-pill">Миссия ' + n + ' из 5</span><h2 class="page-title" id="m' + n + '-title">' + title + '</h2><p class="page-subtitle">' + sub + "</p>"; }
  function doneLine(id, next) { return S.done[id] ? '<div class="feedback is-ok">✅ Улика в трекере! <a href="#' + next + '">Дальше ↓</a></div>' : ""; }
  function choiceRow(attr, i, opts, ans, ok, why) {
    const right = ans === ok;
    return '<div class="choice-row">' + opts.map((o) => '<button type="button" class="choice' + (ans === o ? " on" : "") + '" ' + attr + '="' + i + '" data-opt="' + esc(o) + '" lang="en"' + (right ? " disabled" : "") + ">" + esc(o) + "</button>").join("") + "</div>" + (ans ? '<p class="why' + (right ? " ok" : "") + '">' + (right ? "✓ " : "❄️ ") + esc(why) + "</p>" : "");
  }
  function builder(prefix, k, it, ru, answer) {
    const line = it.picked.map((ti, pos) => '<button type="button" class="tile on" data-un="' + prefix + '" data-k="' + k + '" data-pos="' + pos + '" lang="en"' + (it.ok ? " disabled" : "") + ">" + esc(it.tiles[ti]) + "</button>").join("");
    const bank = it.tiles.map((w, ti) => it.picked.indexOf(ti) !== -1 ? "" : '<button type="button" class="tile" data-pk="' + prefix + '" data-k="' + k + '" data-tile="' + ti + '" lang="en"' + (it.ok ? " disabled" : "") + ">" + esc(w) + "</button>").join("");
    return '<div class="build' + (it.ok ? " is-ok" : "") + '">' + ru + '<div class="line">' + (line || '<span class="placeholder">нажимай на слова по порядку…</span>') + '</div><div class="bank">' + bank + '</div><div class="actions">' + (it.ok ? '<span class="feedback is-ok inline">✅ <span lang="en">' + esc(answer) + "</span></span>" + sayBtn(answer) : '<button class="btn btn-gold btn-sm" type="button" data-bc="' + prefix + '" data-k="' + k + '">Проверить</button><button class="btn btn-ghost btn-sm" type="button" data-bx="' + prefix + '" data-k="' + k + '">Очистить</button>') + "</div>" + fbHtml(prefix + k) + "</div>";
  }
  const BUILD = { fz: () => [S.m1.fz, D.FROZEN.map((f) => ({ answer: f.fixed, traps: f.traps, why: f.why }))], q: () => [S.m2.q, D.QUESTIONS], one: () => [S.m3.one, D.ONE] };
  function checkBuild(prefix, k) {
    const [items, data] = BUILD[prefix](); const it = items[k], d = data[k];
    const got = it.picked.map((i) => it.tiles[i]).join(" ");
    if (got === d.answer) { it.ok = true; chime(true); fb(prefix + k, true, "✅ Верно!"); save(); checkDone(); }
    else { chime(false); const trap = it.picked.map((i) => it.tiles[i]).find((w) => d.traps.indexOf(w) !== -1); fb(prefix + k, false, trap ? "❄️ «" + esc(trap) + "» — ловушка. " + esc(d.why) : it.picked.length < d.answer.split(" ").length ? "❄️ Не хватает слов. Собери всё предложение." : "❄️ Порядок слов не тот. Подсказка: " + esc(d.why)); }
    renderAll();
  }

  /* missions */
  function renderM1() {
    const st = S.m1;
    let h = head(1, "Station 1", "PAST SIMPLE", "Alibi Room: что они делали вчера?", "У трёх подозреваемых три рассказа про 5 часов вечера. Чтобы их понять, сначала разморозь глаголы прошедшего времени.");
    h += '<h3 class="part">A / Ice-cube pairs</h3><p>Выбери верную форму Past Simple для каждого глагола. «Замёрзшие» формы вроде goed, buyed, taked — ловушки.</p><ol class="rows">' + D.VERBS.map((v, i) => '<li class="row' + (st.vans[i] ? (st.vans[i] === v.past ? " is-ok" : " is-bad") : "") + '"><span class="row-number">' + String(i + 1).padStart(2, "0") + '</span><span class="verb" lang="en">' + v.base + " →</span>" + choiceRow("data-verb", i, st.vopts[i], st.vans[i], v.past, v.why) + "</li>").join("") + "</ol>";
    h += '<h3 class="part">B / Melt the mistakes</h3><p>В каждом предложении «замёрзшая» ошибка. Собери из плиток правильное предложение. В каждом наборе две лишние плитки.</p><div class="build-list">' + D.FROZEN.map((f, k) => builder("fz", k, st.fz[k], '<p class="frozen" lang="en">❄ <s>' + esc(f.frozen) + "</s></p>", f.fixed)).join("") + "</div>";
    $("#m1").innerHTML = h + doneLine("m1", "fig-afterM1");
  }
  function renderM2() {
    const st = S.m2;
    let h = head(2, "Station 1", "ALIBIS", "The alibis: допрос подозреваемых", "Послушай рассказы о том, что каждый делал вчера в пять. Найди ошибки Зои, задай вопросы с Did you…? и запиши краткие ответы.");
    h += '<h3 class="part">C / Three statements</h3><div class="statements">' + D.STATEMENTS.map((s) => {
      const id = s.who === "Max" ? "max" : s.who === "Zoe" ? "zoe" : "mr-frost";
      let body;
      if (s.who === "Zoe") {
        body = s.text.split(" ").map((w, i) => { const clean = w.replace(/[.,]/g, ""); const found = st.found.indexOf(i) !== -1; return '<button type="button" class="word' + (found ? " found" : "") + '" data-zw="' + i + '" data-w="' + esc(clean) + '"' + (found ? " disabled" : "") + ">" + esc(w) + "</button>"; }).join(" ");
      } else body = esc(s.text);
      return '<article class="statement"><img src="rink/' + id + '.webp" width="1100" height="733" loading="lazy" alt="' + esc(s.who) + '"><div><h4>' + esc(s.who) + '</h4><p lang="en" class="st-text">' + body + "</p>" + sayBtn(s.text) + "</div></article>";
    }).join("") + "</div>";
    const nErr = Object.keys(D.ZOE_ERRORS).length;
    h += '<p class="task-ru">👆 В рассказе Зои <b>' + nErr + " ошибки</b>. Нажми на каждое неправильное слово (найдено: " + st.found.length + " / " + nErr + ").</p>" + fbHtml("zoe");
    const foundWords = st.found.map((i) => D.STATEMENTS[2].text.split(" ")[i].replace(/[.,]/g, ""));
    if (foundWords.length) h += '<div class="fix-list">' + foundWords.map((w) => { const e = D.ZOE_ERRORS[w]; return '<div class="row' + (st.fixAns[w] ? (st.fixAns[w] === e.fix ? " is-ok" : " is-bad") : "") + '"><span class="verb" lang="en">' + (w === "took" || w === "saw" ? "didn't " : "") + "<s>" + esc(w) + "</s> →</span>" + choiceRow("data-fix", w, st.fixOpts[w], st.fixAns[w], e.fix, w === "took" || w === "saw" ? "После didn't — начальная форма глагола." : "Прошедшее время неправильного глагола: " + (w === "goed" ? "go → went." : "buy → bought.")) + "</div>"; }).join("") + "</div>";
    h += '<h3 class="part">D / Ask: Did you…?</h3><p>Собери вопросы для допроса. Лишние плитки — ловушки.</p><div class="build-list">' + D.QUESTIONS.map((q, k) => builder("q", k, st.q[k], '<p class="ru">' + esc(q.ru) + "</p>", q.answer)).join("") + "</div>";
    h += '<h3 class="part">E / Short answers</h3><p>Как ответил бы каждый подозреваемый по своему рассказу? Выбери краткий ответ.</p><ol class="rows">' + D.ANSWERS.map((a, i) => { const ans = st.aAns[i]; const why = ans && ans !== a.ok && D.SHORT_WHY[ans] ? D.SHORT_WHY[ans] : a.why; return '<li class="row' + (ans ? (ans === a.ok ? " is-ok" : " is-bad") : "") + '"><span class="verb" lang="en"><b>' + esc(a.who) + ":</b> " + esc(a.q) + "</span>" + choiceRow("data-ans", i, st.aOpts[i], ans, a.ok, why) + "</li>"; }).join("") + "</ol>";
    $("#m2").innerHTML = h + doneLine("m2", "fig-afterM2");
  }
  function renderM3() {
    const st = S.m3;
    let h = head(3, "Station 2", "USUALLY VS NOW", "CCTV Room: что происходит прямо сейчас?", "Четыре экрана камер, четыре человека. Что каждый делает обычно и что камера показывает сейчас? Кто ведёт себя странно?");
    h += '<h3 class="part">A / The four screens</h3><div class="screens">' + D.SCREENS.map((s, i) => '<figure class="screen"><div class="cam"><img src="rink/' + s.img + '.webp" width="1100" height="733" loading="lazy" alt="Камера ' + (i + 1) + ": " + esc(s.person) + '"><span class="rec">● CAM ' + (i + 1) + '</span></div><figcaption lang="en"><b>' + esc(s.person) + "</b><br><span class=\"lbl-s\">Usually:</span> " + esc(s.usually) + '<br><span class="lbl-s">Now on the camera:</span> ' + esc(s.now) + "</figcaption></figure>").join("") + "</div>";
    h += '<h3 class="part">B / Choose the correct form</h3><ol class="rows">' + D.FORMS.map((f, i) => { const a = st.fans[i]; return '<li class="row' + (a ? (a === f.ok ? " is-ok" : " is-bad") : "") + '"><span class="row-number">' + String(i + 1).padStart(2, "0") + '</span><span class="verb" lang="en">' + esc(f.s).replace("___", '<span class="gap">' + (a === f.ok ? esc(a) : "___") + "</span>") + "</span>" + choiceRow("data-form", i, st.fopts[i], a, f.ok, f.why) + "</li>"; }).join("") + "</ol>";
    h += '<h3 class="part">C / Say it in one sentence</h3><p>Собери предложение по модели <span lang="en"><b>… usually …, but now … is …ing.</b></span></p><div class="build-list">' + D.ONE.map((o, k) => builder("one", k, st.one[k], '<p class="ru">' + esc(o.ru) + "</p>", o.answer)).join("") + "</div>";
    h += '<h3 class="part">D / What is strange on the cameras?</h3><p>Какой факт действительно странный? Выбери одну улику.</p><div class="opt-col">' + st.sOrder.map((i) => { const s = D.STRANGE[i]; return '<button type="button" class="choice wide' + (st.sAns === i ? " on" : "") + '" data-strange="' + i + '" lang="en"' + (st.sAns !== null && D.STRANGE[st.sAns].ok ? " disabled" : "") + ">" + esc(s.t) + "</button>"; }).join("") + "</div>";
    if (st.sAns !== null) h += D.STRANGE[st.sAns].ok ? '<p class="why ok">✓ Да! Зои сказала, что была в кафе, а камера показывает её у стойки с коробкой.</p>' : '<p class="why">❄️ ' + esc(D.STRANGE[st.sAns].why) + "</p>";
    h += '<p class="lbl">Напиши два предложения по-английски о том, кто ведёт себя странно (пока не называй вора!). Используй usually и is …ing.</p><textarea class="field" id="sText" rows="3" lang="en" data-txt="m3.sText" placeholder="Zoe usually works behind the counter. Now she is …">' + esc(st.sText) + '</textarea><div class="actions"><button class="btn btn-gold" type="button" id="sCheck">Проверить</button></div>' + fbHtml("s");
    $("#m3").innerHTML = h + doneLine("m3", "fig-afterM3");
  }
  function renderM4() {
    const st = S.m4;
    let h = head(4, "Station 3", "POSSESSIVES", "Evidence Table: чьё это?", "Перчатка, свисток, варежка, коробка… Подпиши каждую улику: чья она (с 's или s\') и каким местоимением её назвать. Одна вещь раскроет дело.");
    h += '<h3 class="part">A / Whose is it?</h3><div class="evidence">' + D.OBJECTS.map((o, i) => {
      const ow = st.own[i], pr = st.pro[i], okO = ow === o.owner, okP = pr === o.pron;
      return '<div class="ev-card' + (okO && okP ? " is-ok" : "") + '"><p class="found"><span class="section-label">FOUND</span> <b lang="en">' + esc(o.item) + '</b> <span lang="en">' + esc(o.found) + '</span></p><p class="lbl-s">OWNER</p>' + choiceRow("data-own", i, st.oOpts[i], ow, o.owner, o.why) + (okO ? '<p class="lbl-s">PRONOUN</p>' + choiceRow("data-pro", i, st.pOpts[i], pr, o.pron, o.pron === "his" ? o.owner + " — он → his (его)." : o.pron === "hers" ? o.owner + " — она → hers (её)." : "Хозяев несколько → theirs (их).") : "") + (okO && okP ? '<p class="ev-sentence" lang="en">' + esc(o.sentence) + " " + sayBtn(o.sentence) + "</p>" : "") + "</div>";
    }).join("") + "</div>";
    h += "<h3 class=\"part\">B / 's or s'?</h3><ol class=\"rows\">" + D.APOS.map((a, i) => { const ans = st.aAns[i]; const opts = st.apos[i] ? [a.ok, a.bad] : [a.bad, a.ok]; return '<li class="row' + (ans ? (ans === a.ok ? " is-ok" : " is-bad") : "") + '"><span class="row-number">' + String(i + 1).padStart(2, "0") + "</span>" + choiceRow("data-apos", i, opts, ans, a.ok, a.why) + "</li>"; }).join("") + "</ol>";
    h += '<h3 class="part">C / Pronouns</h3><ol class="rows">' + D.GAPS.map((g, i) => { const a = st.gans[i]; return '<li class="row' + (a ? (a === g.ok ? " is-ok" : " is-bad") : "") + '"><span class="row-number">' + String(i + 1).padStart(2, "0") + '</span><span class="verb" lang="en">' + esc(g.s) + "</span>" + choiceRow("data-gap", i, st.gopts[i], a, g.ok, g.why) + "</li>"; }).join("") + "</ol>";
    $("#m4").innerHTML = h + doneLine("m4", "fig-afterM4");
  }
  const PROOF_LBL = ["Yesterday, ...", "Usually ..., but now ...", "The evidence is hers / his / theirs because ..."];
  function renderM5() {
    const st = S.m5;
    let h = head(5, "The accusation", "YOUR REPORT", "The detective's accusation: кто взял коньки?", "Назови виновника и докажи это тремя предложениями: про вчера, про «обычно / сейчас» и про то, чьи вещи. Не гадай — используй собранные улики.");
    const ready = MISSIONS.slice(0, 4).every((m) => S.done[m]);
    if (!ready) h += '<div class="feedback is-bad">Сначала собери все улики: ' + MISSIONS.slice(0, 4).filter((m) => !S.done[m]).map((m) => '<a href="#' + m + '">миссия ' + m.slice(1) + "</a>").join(", ") + ". Обвинение без доказательств не принимается.</div>";
    h += '<h3 class="part">WHO TOOK THE SKATES?</h3><div class="choice-row">' + st.sus.map((i) => { const s = D.SUSPECTS[i]; return '<button type="button" class="choice' + (st.pick === i ? " on" : "") + '" data-sus="' + i + '" lang="en"' + (!ready || (st.pick !== null && D.SUSPECTS[st.pick].ok) ? " disabled" : "") + ">" + esc(s.n) + "</button>"; }).join("") + "</div>";
    if (st.pick !== null) h += D.SUSPECTS[st.pick].ok ? '<p class="why ok">✓ Да, улики указывают на Зои. Теперь докажи это по-английски.</p>' : '<p class="why">❄️ ' + esc(D.SUSPECTS[st.pick].why) + "</p>";
    if (st.pick !== null && D.SUSPECTS[st.pick].ok) {
      h += '<div class="proofs">' + PROOF_LBL.map((l, i) => '<label class="lbl" for="proof' + i + '" lang="en">' + esc(l) + '</label><textarea class="field" id="proof' + i + '" rows="2" lang="en" data-proof="' + i + '" placeholder="' + ["Yesterday, Zoe said … , but …", "Zoe usually …, but now she is …", "The pink mitten is hers because …"][i] + '">' + esc(st.proof[i]) + "</textarea>").join("") + '</div><div class="actions"><button class="btn btn-gold" type="button" id="proofCheck">Проверить доказательства</button></div>' + fbHtml("proof");
      if (st.ok) h += '<div class="solution"><span class="section-label">CASE CLOSED</span><p lang="en">' + esc(D.SOLUTION) + "</p>" + sayBtn(D.SOLUTION) + "</div>";
    }
    $("#m5").innerHTML = h + doneLine("m5", "badge");
  }
  function checkProof() {
    const p = [], t = S.m5.proof.map((x) => x.trim());
    if (t.some((x) => /[А-Яа-яЁё]/.test(x))) p.push("Пиши доказательства по-английски.");
    t.forEach((x, i) => { if (x.split(/\s+/).filter((w) => /[a-z]/i.test(w)).length < 4) p.push("Доказательство " + (i + 1) + ": напиши хотя бы 4 слова."); });
    const pastRe = new RegExp("\\b(" + D.IRREGULAR.join("|") + "|\\w+ed)\\b", "i");
    if (!/^yesterday/i.test(t[0])) p.push("Первое предложение начни со слова Yesterday.");
    else if (!pastRe.test(t[0].replace(/^yesterday/i, ""))) p.push("В предложении про вчера нужен глагол в Past Simple (said, went, stayed, took…).");
    const frozen = (t.join(" ").match(/\b(goed|buyed|taked|seed|leaved|hided|finded|comed)\b|\bdidn't\s+(took|saw|went|bought|hid|left|came|found|stayed|said)\b|\bdid\s+(she|he|you|they)\s+(took|saw|went|bought|hid)\b/i) || [])[0];
    if (frozen) p.push("Ошибка «" + esc(frozen) + "»: неправильный глагол в прошедшем меняет форму, а после did / didn't — начальная форма.");
    if (!/\busually\b/i.test(t[1]) || !/\bbut now\b/i.test(t[1])) p.push("Во втором предложении нужны usually и but now.");
    else if (!/\b(is|are|am)\s+\w+ing\b/i.test(t[1])) p.push("После but now нужен Present Continuous: is …ing (is carrying).");
    if (!/\b(hers|zoe's)\b/i.test(t[2])) p.push("В третьем предложении скажи, чья улика: hers или Zoe's.");
    S.m5.ok = p.length === 0; chime(S.m5.ok);
    fb("proof", S.m5.ok, S.m5.ok ? "✅ Доказательства приняты! Дело закрыто." : "<b>Почти! Исправь:</b><ul>" + p.map((x) => "<li>" + x + "</li>").join("") + "</ul>");
    save(); if (S.m5.ok) complete("m5"); renderM5();
  }
  function checkDone() {
    const a = S.m1, b = S.m2, c = S.m3, d = S.m4;
    if (D.VERBS.every((v, i) => a.vans[i] === v.past) && a.fz.every((x) => x.ok)) complete("m1");
    if (b.found.length === Object.keys(D.ZOE_ERRORS).length && Object.keys(D.ZOE_ERRORS).every((w) => b.fixAns[w] === D.ZOE_ERRORS[w].fix) && b.q.every((x) => x.ok) && D.ANSWERS.every((x, i) => b.aAns[i] === x.ok)) complete("m2");
    if (D.FORMS.every((f, i) => c.fans[i] === f.ok) && c.one.every((x) => x.ok) && c.sAns !== null && D.STRANGE[c.sAns].ok && c.sOk) complete("m3");
    if (D.OBJECTS.every((o, i) => d.own[i] === o.owner && d.pro[i] === o.pron) && D.APOS.every((x, i) => d.aAns[i] === x.ok) && D.GAPS.every((g, i) => d.gans[i] === g.ok)) complete("m4");
  }

  /* badge + reflection */
  function renderBadge() {
    const left = MISSIONS.filter((m) => !S.done[m]);
    $("#badgeBox").innerHTML = '<div class="badge-card' + (left.length ? " is-locked" : "") + '"><div class="badge-emblem" aria-hidden="true">★</div><div><span class="section-label">CASE CLOSED / JUNIOR ICE DETECTIVE</span><h3 lang="en">Junior Ice Detective</h3><p lang="en">Found the missing skates and proved the case with English.</p><p class="micro" lang="en">Past Simple · Usually vs now · Possessives</p>' +
      (left.length ? '<p class="locked-note">❄️ Значок пока заморожен. Осталось: ' + left.map((m) => '<a href="#' + m + '">миссия ' + m.slice(1) + "</a>").join(", ") + ".</p>" : '<p class="code-label">Код детектива</p><p class="code" lang="en">' + esc(D.CODE) + '</p><p class="micro">Покажи код учителю. Шоу может начаться — коньки вернулись!</p>') +
      '</div><div class="badge-fields"><label class="lbl" for="badgeName">Detective name</label><input class="field" id="badgeName" data-badge="name" value="' + esc(S.badge.name) + '"><label class="lbl" for="badgeDate">Date</label><input class="field" id="badgeDate" data-badge="date" value="' + esc(S.badge.date) + '"></div></div>';
  }
  function renderReflection() {
    $("#refl1Label").textContent = D.REFLECT.q1; $("#refl2Label").textContent = D.REFLECT.q2;
    $("#refl1").value = S.refl.q1 || ""; $("#refl2").value = S.refl.q2 || "";
    $("#starsRate").innerHTML = [1, 2, 3, 4, 5].map((n) => '<button type="button" class="star' + (n <= S.refl.rating ? " on" : "") + '" role="radio" aria-checked="' + (n === S.refl.rating) + '" aria-label="' + n + ' из 5" data-star="' + n + '">★</button>').join("");
    $("#canList").innerHTML = D.REFLECT.can.map((c, i) => '<label class="can"><input type="checkbox" data-can="' + i + '"' + (S.refl.can.indexOf(i) !== -1 ? " checked" : "") + "> " + esc(c) + "</label>").join("");
  }
  function reflSaved() { $("#reflSaved").textContent = "Сохранено ✓"; later(() => { $("#reflSaved").textContent = ""; }, 1500); }

  /* homework */
  function sentences(t) { t = (t || "").trim(); if (!t) return []; return (t.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || []).map((s) => s.trim()).filter(Boolean); }
  function irregularIn(t) { const re = new RegExp("\\b(" + D.IRREGULAR.filter((w) => w !== "was" && w !== "were").join("|") + ")\\b", "gi"); return Array.from(new Set(((t || "").match(re) || []).map((w) => w.toLowerCase()))); }
  function renderHw1() {
    const st = S.hw1, ss = sentences(st.text), irr = irregularIn(st.text);
    let h = '<h3><span lang="en">Homework 1 / Diary of a winter day</span> <span class="tag">5-6 SENTENCES</span></h3><p class="hw-instr" lang="en">Write about yesterday in the Past Simple. Write 5–6 sentences. Use at least three irregular verbs (went, saw, bought…). Hide two mistakes for your teacher to find.</p><p class="hint-ru">Напиши дневник о вчерашнем зимнем дне: 5–6 предложений, минимум три неправильных глагола и две спрятанные ошибки для учителя.</p>';
    h += '<textarea class="field" id="hwDiary" rows="6" lang="en" data-txt="hw1.text" placeholder="Yesterday I went to the ice rink. I saw …">' + esc(st.text) + '</textarea><p class="micro" id="diaryCount">' + ss.length + " sentences · irregular verbs: " + (irr.length ? irr.join(", ") : "—") + '</p><label class="can"><input type="checkbox" id="hwHid"' + (st.hid ? " checked" : "") + '> <span lang="en">I hid two mistakes for my teacher.</span></label><div class="actions"><button class="btn btn-gold btn-sm" type="button" id="hw1Check">Check</button>' + sayBtn(st.text || "", "Listen").replace('data-say="', 'data-saytxt="hw1.text" data-say="') + "</div>" + fbHtml("hw1");
    $("#hw1").innerHTML = h;
  }
  function checkHw1() {
    const st = S.hw1, p = [], ss = sentences(st.text), irr = irregularIn(st.text);
    if (/[А-Яа-яЁё]/.test(st.text)) p.push("<span lang=\"en\">Write in English.</span> Пиши по-английски.");
    if (ss.length < 5 || ss.length > 6) p.push("<span lang=\"en\">Write 5–6 sentences (now: " + ss.length + ").</span> Нужно 5–6 предложений.");
    if (irr.length < 3) p.push("<span lang=\"en\">Use three irregular verbs (now: " + irr.length + ").</span> Нужно минимум три неправильных глагола: went, saw, bought…");
    if (!st.hid) p.push("<span lang=\"en\">Hide two mistakes and tick the box.</span> Спрячь две ошибки и отметь галочку.");
    st.checked = true; st.ok = !p.length; chime(st.ok);
    fb("hw1", st.ok, st.ok ? "✅ <span lang=\"en\">Great diary! Your teacher will look for the two hidden mistakes.</span>" : "<ul>" + p.map((x) => "<li>" + x + "</li>").join("") + "</ul>");
    save(); renderHw1();
  }
  function renderHw2() {
    const st = S.hw2;
    let h = '<h3><span lang="en">Homework 2 / Spot the Liar</span> <span class="tag">4-5 SENTENCES</span></h3><p class="hw-instr" lang="en">Invent an alibi: what did you do yesterday at five? Write 4–5 sentences in the Past Simple. One sentence must be false — mark it as the lie. Your teacher will ask "Did you…?" and you will answer "Yes, I did" or "No, I didn\'t".</p><p class="hint-ru">Придумай алиби: 4–5 предложений в Past Simple, одно из них — неправда. Отметь его как ложь.</p><ol class="liar">';
    st.lines.forEach((l, i) => { h += '<li><input class="field" lang="en" data-liar="' + i + '" value="' + esc(l) + '" aria-label="Sentence ' + (i + 1) + '" placeholder="' + (i === 0 ? "Yesterday at five I went to …" : i === 4 ? "(optional)" : "") + '"><label class="lie"><input type="radio" name="lie" data-lie="' + i + '"' + (st.lie === i ? " checked" : "") + '> <span lang="en">Mark as the lie</span></label></li>'; });
    h += '</ol><div class="actions"><button class="btn btn-gold btn-sm" type="button" id="hw2Check">Check</button></div>' + fbHtml("hw2");
    $("#hw2").innerHTML = h;
  }
  function checkHw2() {
    const st = S.hw2, p = [], filled = st.lines.map((l) => l.trim()).filter(Boolean);
    const pastRe = new RegExp("\\b(" + D.IRREGULAR.join("|") + "|\\w+ed)\\b", "i");
    if (filled.length < 4) p.push("<span lang=\"en\">Write at least 4 sentences.</span> Нужно минимум 4 предложения.");
    if (filled.some((l) => /[А-Яа-яЁё]/.test(l))) p.push("<span lang=\"en\">Write in English.</span> Пиши по-английски.");
    if (filled.some((l) => l.split(/\s+/).length < 3)) p.push("<span lang=\"en\">Each sentence needs at least 3 words.</span> В каждом предложении минимум 3 слова.");
    if (filled.some((l) => !pastRe.test(l))) p.push("<span lang=\"en\">Every sentence needs a Past Simple verb.</span> В каждом предложении нужен глагол в Past Simple.");
    if (st.lie < 0 || !st.lines[st.lie] || !st.lines[st.lie].trim()) p.push("<span lang=\"en\">Mark one of your sentences as the lie.</span> Отметь одно своё предложение как ложь.");
    st.checked = true; st.ok = !p.length; chime(st.ok);
    fb("hw2", st.ok, st.ok ? "✅ <span lang=\"en\">Your alibi is ready. Can your teacher spot the liar?</span>" : "<ul>" + p.map((x) => "<li>" + x + "</li>").join("") + "</ul>");
    save(); renderHw2();
  }
  function hwText() {
    const L = ["Mystery at the Ice Rink — homework", "", "Diary" + (S.hw1.ok ? " ✓" : "") + ":", S.hw1.text || "—", "", "Spot the Liar" + (S.hw2.ok ? " ✓" : "") + ":"];
    S.hw2.lines.forEach((l, i) => { if (l.trim()) L.push((i + 1) + ". " + l.trim() + (S.hw2.lie === i ? "   ← the lie (for the teacher)" : "")); });
    return L.join("\n");
  }

  function renderAll() { renderM1(); renderM2(); renderM3(); renderM4(); renderM5(); renderBadge(); renderReflection(); renderHw1(); renderHw2(); updateProgress(); }
  function resetAll() {
    if (!confirm("Начать урок заново? Все ответы, улики, доказательства, значок, рефлексия и домашнее задание сотрутся, а задания перемешаются.")) return;
    stopAudio(); clearTimers();
    try { localStorage.removeItem(D.STORAGE); } catch (e) {}
    S = freshState(); Object.keys(FB).forEach((k) => delete FB[k]);
    save(); renderAll(); window.scrollTo(0, 0);
  }
  function setPath(p, v) { const [a, b] = p.split("."); S[a][b] = v; }
  function getPath(p) { const [a, b] = p.split("."); return S[a][b]; }
  function bind() {
    $("#storyListen").addEventListener("click", () => speak(D.STORY.join(" ")));
    $("#resetBtn").addEventListener("click", resetAll);
    $("#printBtn").addEventListener("click", () => window.print());
    document.addEventListener("click", (e) => {
      const t = e.target.closest("button"); if (!t || t.disabled) return; const ds = t.dataset;
      if (ds.saytxt) { speak(getPath(ds.saytxt)); return; }
      if (ds.say !== undefined) { speak(ds.say); return; }
      const pick = (obj, key, val, ok) => { obj[key] = val; chime(val === ok); save(); checkDone(); renderAll(); };
      if (ds.verb !== undefined) return pick(S.m1.vans, ds.verb, ds.opt, D.VERBS[+ds.verb].past);
      if (ds.fix !== undefined) return pick(S.m2.fixAns, ds.fix, ds.opt, D.ZOE_ERRORS[ds.fix].fix);
      if (ds.ans !== undefined) return pick(S.m2.aAns, ds.ans, ds.opt, D.ANSWERS[+ds.ans].ok);
      if (ds.form !== undefined) return pick(S.m3.fans, ds.form, ds.opt, D.FORMS[+ds.form].ok);
      if (ds.own !== undefined) return pick(S.m4.own, ds.own, ds.opt, D.OBJECTS[+ds.own].owner);
      if (ds.pro !== undefined) return pick(S.m4.pro, ds.pro, ds.opt, D.OBJECTS[+ds.pro].pron);
      if (ds.apos !== undefined) return pick(S.m4.aAns, ds.apos, ds.opt, D.APOS[+ds.apos].ok);
      if (ds.gap !== undefined) return pick(S.m4.gans, ds.gap, ds.opt, D.GAPS[+ds.gap].ok);
      if (ds.zw !== undefined) {
        const i = +ds.zw;
        if (D.ZOE_ERRORS[ds.w]) { if (S.m2.found.indexOf(i) === -1) S.m2.found.push(i); chime(true); fb("zoe", true, "✅ «" + esc(ds.w) + "» — ошибка! Выбери ниже, как её исправить."); }
        else { chime(false); fb("zoe", false, "❄️ «" + esc(ds.w) + "» — здесь ошибки нет. Ищи неправильные формы глаголов (подсказка: после didn't — начальная форма)."); }
        save(); checkDone(); renderAll(); return;
      }
      if (ds.pk) { BUILD[ds.pk]()[0][+ds.k].picked.push(+ds.tile); delete FB[ds.pk + ds.k]; save(); renderAll(); return; }
      if (ds.un) { BUILD[ds.un]()[0][+ds.k].picked.splice(+ds.pos, 1); save(); renderAll(); return; }
      if (ds.bx) { BUILD[ds.bx]()[0][+ds.k].picked = []; delete FB[ds.bx + ds.k]; save(); renderAll(); return; }
      if (ds.bc) { checkBuild(ds.bc, +ds.k); return; }
      if (ds.strange !== undefined) { S.m3.sAns = +ds.strange; chime(D.STRANGE[S.m3.sAns].ok); save(); checkDone(); renderAll(); return; }
      if (t.id === "sCheck") {
        const tx = S.m3.sText.trim(), p = [];
        if (/[А-Яа-яЁё]/.test(tx)) p.push("Пиши по-английски.");
        if (sentences(tx).length < 2) p.push("Нужно два предложения, каждое с точкой.");
        if (!/\b(is|are)\s+\w+ing\b/i.test(tx)) p.push("Добавь Present Continuous: is …ing (is carrying, is standing).");
        if (!/\busually\b/i.test(tx)) p.push("Добавь, что человек делает обычно: usually …");
        if (/\btook\b/i.test(tx)) p.push("Пока не называй вора — просто опиши, что странно.");
        S.m3.sOk = !p.length; chime(S.m3.sOk); fb("s", S.m3.sOk, S.m3.sOk ? "✅ Отлично описано: обычно — и сейчас." : "<ul>" + p.map((x) => "<li>" + x + "</li>").join("") + "</ul>");
        save(); checkDone(); renderAll(); return;
      }
      if (ds.sus !== undefined) { S.m5.pick = +ds.sus; chime(D.SUSPECTS[S.m5.pick].ok); save(); renderM5(); return; }
      if (t.id === "proofCheck") { checkProof(); return; }
      if (ds.star) { S.refl.rating = +ds.star; save(); renderReflection(); reflSaved(); return; }
      if (t.id === "hw1Check") { checkHw1(); return; }
      if (t.id === "hw2Check") { checkHw2(); return; }
    });
    document.addEventListener("input", (e) => {
      const el = e.target, ds = el.dataset;
      if (ds.txt) { setPath(ds.txt, el.value); if (ds.txt === "m3.sText") S.m3.sOk = false; if (ds.txt === "hw1.text") { S.hw1.ok = false; const ss = sentences(el.value), irr = irregularIn(el.value); $("#diaryCount").textContent = ss.length + " sentences · irregular verbs: " + (irr.length ? irr.join(", ") : "—"); } save(); return; }
      if (ds.proof !== undefined) { S.m5.proof[+ds.proof] = el.value; save(); return; }
      if (ds.badge) { S.badge[ds.badge] = el.value; save(); return; }
      if (ds.liar !== undefined) { S.hw2.lines[+ds.liar] = el.value; S.hw2.ok = false; save(); return; }
      if (el.id === "refl1" || el.id === "refl2") { S.refl[el.id === "refl1" ? "q1" : "q2"] = el.value; save(); }
    });
    document.addEventListener("change", (e) => {
      const el = e.target;
      if (el.id === "hwHid") { S.hw1.hid = el.checked; S.hw1.ok = false; save(); return; }
      if (el.dataset.lie !== undefined) { S.hw2.lie = +el.dataset.lie; S.hw2.ok = false; save(); return; }
      if (el.dataset.can !== undefined) { const i = +el.dataset.can; S.refl.can = S.refl.can.filter((x) => x !== i); if (el.checked) S.refl.can.push(i); save(); reflSaved(); }
    });
    $("#hwCopy").addEventListener("click", async () => {
      const txt = hwText();
      try { await navigator.clipboard.writeText(txt); } catch (err) { const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e2) {} ta.remove(); }
      $("#hwCopyNote").textContent = "Скопировано ✓ Вставь отчёт в сообщение учителю."; later(() => { $("#hwCopyNote").textContent = ""; }, 2500);
    });
  }
  window.IRApp = { state: () => S, reset: () => { S = freshState(); save(); renderAll(); } };
  function init() { renderStatic(); bind(); renderAll(); if (window.speechSynthesis) speechSynthesis.getVoices(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
