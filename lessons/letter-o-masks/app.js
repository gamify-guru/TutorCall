/* Дело «O» — TutorCall. Один ключ localStorage, «↺ Начать заново», «Почему?», код, рефлексия, Домашняя миссия. */
(function(){
"use strict";
const L = window.LESSON, M = L.masks;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function shuffle(a){ const r=[...a]; for(let i=r.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [r[i],r[j]]=[r[j],r[i]]; } return r; }
function shuffleNotFirst(a, bad){ let r, n=0; do { r=shuffle(a); n++; } while (bad(r) && n<80); if (bad(r)) { r.push(r.shift()); } return r; }

/* ---------- state (один ключ) ---------- */
const blank = () => ({ ord:{}, ans:{}, m2:{}, m4:{ paint:{}, ok:false, checked:false }, m5:{}, game:{ done:false, best:null }, fin:{}, ref:{}, finished:false, hw2:{}, hwc:{} });
let S;
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(L.key) || "{}")); } catch(e) { S = blank(); }
if (!S || typeof S !== "object") S = blank();
["ord","ans","m2","m4","m5","game","fin","ref","hw2","hwc"].forEach(k => { if (!S[k] || typeof S[k] !== "object") S[k] = blank()[k]; });
if (!S.m4.paint) S.m4.paint = {};
function save(){ try { localStorage.setItem(L.key, JSON.stringify(S)); } catch(e) {} }
function ord(key, make){ if (!Array.isArray(S.ord[key])) { S.ord[key] = make(); save(); } return S.ord[key]; }
function ans(key){ if (!S.ans[key]) S.ans[key] = { bad:[], ok:false }; return S.ans[key]; }

/* ---------- helpers ---------- */
let toastT;
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove("show"), 3000); }
function showWhy(el, html){ el.innerHTML = "<b>Почему?</b> " + html; el.classList.add("show"); }
function speak(text){
  if (!("speechSynthesis" in window)) { toast("Озвучка недоступна в этом браузере"); return; }
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = "en-GB"; u.rate = .85;
    const v = (speechSynthesis.getVoices()||[]).find(x => /^en-GB/i.test(x.lang)); if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch(e) {}
}
function sayBtn(text){ return `<button type="button" class="say" data-say="${esc(text)}" aria-label="Послушать: ${esc(text)}">🔊</button>`; }
document.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) speak(b.getAttribute("data-say")); });
function hiWord(w){ return esc(w).replace(/oo|o/i, m => `<mark>${m}</mark>`); }
const maskLabel = t => t === "oo" ? "Банда oo — не наша" : `${M[t].name} ${M[t].sound}`;
const maskWhy = (w, t) => `«${esc(w)}»: ${M[t].why}.`;

/* generic choice group: options = [{v, html}], correct value; returns html; wiring via delegated handler */
const groups = {};
function choiceHTML(key, options, correct, whyFn, onOk){
  groups[key] = { correct, whyFn, onOk };
  const order = ord(key, () => shuffleNotFirst(options.map(o => o.v), r => r[0] === correct));
  const a = ans(key);
  const byV = Object.fromEntries(options.map(o => [o.v, o]));
  return `<div class="opts" data-group="${key}">` + order.filter(v => byV[v]).map(v => {
    const cls = a.ok && v === correct ? "good" : (a.bad.includes(v) ? "bad" : "");
    return `<button type="button" class="opt ${cls}" data-v="${esc(v)}" ${a.ok ? "disabled" : ""}>${byV[v].html}</button>`;
  }).join("") + `</div><div class="why" data-why="${key}" aria-live="polite"></div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest(".opt[data-v]"); if (!b || b.disabled) return;
  const box = b.closest("[data-group]"), key = box.getAttribute("data-group"), g = groups[key]; if (!g) return;
  const v = b.getAttribute("data-v"), a = ans(key), whyEl = box.parentElement.querySelector(`[data-why="${CSS.escape(key)}"]`);
  if (v === g.correct) {
    a.ok = true; save();
    $$(".opt", box).forEach(x => { x.disabled = true; if (x === b) x.classList.add("good"); });
    if (whyEl) { whyEl.classList.remove("show"); whyEl.textContent = ""; }
    g.onOk && g.onOk(key);
  } else {
    if (!a.bad.includes(v)) a.bad.push(v); save();
    b.classList.add("bad");
    if (whyEl) showWhy(whyEl, g.whyFn(v));
  }
  updateProgress();
});

/* ---------- rules + dossier ---------- */
function signHTML(t){ const m = M[t]; return `<div class="sign bg-${t}">${esc(m.sign)}<i aria-hidden="true">${m.emoji}</i></div>`; }
function renderRules(){
  $("#rulesGrid").innerHTML = L.order.map(t => { const m = M[t]; return `
  <article class="rule card">
    <div class="rule-top"><span class="rule-n bg-${t}">Маска ${m.n}</span>${signHTML(t)}</div>
    <div class="rule-b"><h3>${esc(m.title)}</h3>
      <div class="snd"><b>${m.sound}</b><em>${esc(m.pattern)}</em><span class="nb">сосед: ${esc(m.hint)}</span></div>
      <p>${esc(m.rule)}</p>
      <p class="ex-l">Примеры</p>
      <div class="chips">${m.examples.map(w => `<button type="button" class="chip" data-say="${esc(w)}" aria-label="Послушать: ${esc(w)}">${esc(w)}</button>`).join("")}</div>
    </div>
    <div class="rule-f"><span class="hand">${esc(m.say)}</span>${sayBtn(m.examples.slice(0,3).join(", "))}</div>
  </article>`; }).join("");
  const g = M.oo;
  $("#gangCard").innerHTML = `${signHTML("oo")}<div><h3>Other gang · Банда oo</h3><p>${esc(g.rule)} Не путай book с box — это разные банды.</p></div>
    <div class="chips">${g.examples.map(w => `<button type="button" class="chip" data-say="${esc(w)}" aria-label="Послушать: ${esc(w)}">${esc(w)}</button>`).join("")}</div>`;
  $("#dosBody").innerHTML = [...L.order, "oo"].map(t => { const m = M[t]; return `<div class="dos-row">${signHTML(t)}<p><b>${esc(m.name)} ${m.sound}</b> · сосед: ${esc(m.hint)}<br>${esc(m.rule)}</p></div>`; }).join("");
}

/* ---------- M1 ---------- */
const m1opts = ["closed","magic","or","ore","oo"].map(t => ({ v:t, html:esc(maskLabel(t)) }));
function renderM1(){
  $("#m1Grid").innerHTML = L.m1.map((it, i) => {
    const key = "m1." + i, ok = ans(key).ok;
    return `<article class="mcard card ${ok ? "ok" : ""}" data-i="${i}">
      <div class="mcard-h"><span class="num">№${i+1}</span>${sayBtn(it.w)}</div>
      <div class="word">${hiWord(it.w)}</div>
      ${choiceHTML(key, m1opts, it.t, v => `${maskWhy(it.w, it.t)} Сосед справа от O: ${esc(it.nb)}.${v === "oo" ? " Двух o подряд здесь нет — значит, это не банда oo." : ""}`, () => { $(`#m1Grid .mcard[data-i="${i}"]`).classList.add("ok"); speak(it.w); stageCheck("m1"); })}
    </article>`;
  }).join("");
}

/* ---------- M2 ---------- */
function renderM2(){
  const order = ord("m2", () => shuffle(L.m2.map(x => x.w)));
  const cur = order.map(w => L.m2.find(x => x.w === w)).find(x => x && !S.m2[x.w]);
  const placed = Object.keys(S.m2).length;
  const baskets = L.order.map(t => {
    const inB = L.m2.filter(x => S.m2[x.w] === t).map(x => `<span>${esc(x.w)}</span>`).join("");
    return `<button type="button" class="basket bg-${t}" data-basket="${t}" ${cur ? "" : "disabled"}><span aria-hidden="true">🧺</span><b>${esc(M[t].name)}</b><small>${M[t].sound} · ${esc(M[t].sign)}</small><span class="cnt">${L.m2.filter(x => S.m2[x.w] === t).length}/2</span><div class="in">${inB}</div></button>`;
  }).join("");
  $("#m2Box").innerHTML = (cur
    ? `<p class="clue-n">Улика ${placed+1} из ${L.m2.length}</p><div class="clue-w"><span class="word">${hiWord(cur.w)}</span>${sayBtn(cur.w)}</div>`
    : `<p class="clue-n">Все 8 улик разобраны ✓</p>`) + `<div class="baskets">${baskets}</div><div class="why" id="m2Why" aria-live="polite"></div>`;
  $("#m2Box").dataset.cur = cur ? cur.w : "";
}
document.addEventListener("click", e => {
  const b = e.target.closest(".basket"); if (!b || b.disabled) return;
  const w = $("#m2Box").dataset.cur; if (!w) return;
  const it = L.m2.find(x => x.w === w), t = b.getAttribute("data-basket");
  if (t === it.t) { S.m2[w] = t; save(); renderM2(); toast(`✓ ${w} — ${M[t].name}`); stageCheck("m2"); }
  else { b.classList.add("shake"); showWhy($("#m2Why"), `Не та корзина. ${maskWhy(w, it.t)} Спрячь слово, оставь O и соседа: e на конце есть? Сразу r? Слог закрыт?`); }
  updateProgress();
});

/* ---------- M3 ---------- */
function renderM3(){
  const opts = Object.entries(L.m3kinds).map(([v, k]) => ({ v, html:`${esc(k.label)}<small>${esc(k.sub)}</small>` }));
  $("#m3Grid").innerHTML = L.m3.map((it, i) => {
    const key = "m3." + i;
    return `<div class="m3row card ${ans(key).ok ? "ok" : ""}" data-i="${i}"><span class="word">${hiWord(it.w)}</span>${sayBtn(it.w)}
      ${choiceHTML(key, opts, it.k, () => `«${esc(it.w)}»: ${L.m3why[it.k]}.`, () => { $(`#m3Grid .m3row[data-i="${i}"]`).classList.add("ok"); stageCheck("m3"); })}</div>`;
  }).join("");
}

/* ---------- M4 garden ---------- */
let brush = null;
function renderM4(){
  $("#m4Brushes").innerHTML = `<span class="lbl">Кисть:</span>` + L.order.map(t => `<button type="button" class="brush" data-brush="${t}" aria-pressed="${brush === t}"><i class="bg-${t}"></i>${esc(M[t].name)}</button>`).join("");
  const order = ord("m4", () => shuffle(L.m4.map(x => x.w)));
  $("#m4Plants").innerHTML = order.map(w => {
    const p = S.m4.paint[w], it = L.m4.find(x => x.w === w);
    let st = ""; if (S.m4.checked && p) st = p === it.t ? "right" : "wrong";
    return `<button type="button" class="plant ${p ? "p-" + p : ""} ${st}" data-plant="${esc(w)}" ${S.m4.ok ? "disabled" : ""} aria-label="${esc(w)}${p ? ", кисть: " + esc(M[p].name) : ", не раскрашено"}">${esc(w)}</button>`;
  }).join("");
  const n = Object.keys(S.m4.paint).length;
  const beds = L.order.filter(t => L.m4.filter(x => x.t === t).every(x => S.m4.paint[x.w] === t)).length;
  $("#m4Meter").textContent = `Раскрашено ${n} из ${L.m4.length}` + (S.m4.checked ? ` · грядок спасено ${beds}/4` : "");
  $("#m4Check").disabled = S.m4.ok;
}
document.addEventListener("click", e => {
  const br = e.target.closest(".brush"); if (br) { brush = br.getAttribute("data-brush"); renderM4(); $(`.brush[data-brush="${brush}"]`).focus(); return; }
  const pl = e.target.closest(".plant"); if (!pl || pl.disabled) return;
  if (!brush) { toast("Сначала выбери кисть"); return; }
  const w = pl.getAttribute("data-plant");
  if (S.m4.paint[w] === brush) delete S.m4.paint[w]; else S.m4.paint[w] = brush;
  S.m4.checked = false; save(); renderM4(); $(`.plant[data-plant="${CSS.escape(w)}"]`).focus(); $("#m4Why").classList.remove("show");
});
$("#m4Check").addEventListener("click", () => {
  const n = Object.keys(S.m4.paint).length;
  if (n < L.m4.length) { toast(`Раскрась все ${L.m4.length} растений — осталось ${L.m4.length - n}`); return; }
  S.m4.checked = true;
  const wrong = L.m4.filter(x => S.m4.paint[x.w] !== x.t);
  S.m4.ok = wrong.length === 0; save(); renderM4();
  if (wrong.length) showWhy($("#m4Why"), wrong.map(x => maskWhy(x.w, x.t)).join(" ") + " Перекрась слова с ✗ и проверь ещё раз.");
  else { $("#m4Why").classList.remove("show"); }
  stageCheck("m4"); updateProgress();
});

/* ---------- M5 spies ---------- */
const m5opts = ["closed","magic","or","ore","oo"].map(t => ({ v:t, html:esc(maskLabel(t)) }));
function renderM5(){
  $("#m5Rows").innerHTML = L.m5.map((row, r) => {
    const st = S.m5[r] || (S.m5[r] = { caught:false, miss:[] });
    const order = ord("m5." + r, () => shuffleNotFirst(row.words, a => a[0] === row.spy || a.join() === row.words.join()));
    const key = "m5m." + r, done = ans(key).ok;
    return `<div class="spy card ${done ? "ok" : ""}" data-r="${r}">
      <div class="spy-h"><span class="num">${r+1}</span>Строка ${r+1}: кто здесь шпион?</div>
      <div class="spy-words">${order.map(w => `<button type="button" class="sw ${st.caught && w === row.spy ? "caught" : ""} ${st.miss.includes(w) ? "miss" : ""}" data-w="${esc(w)}" ${st.caught ? "disabled" : ""}>${esc(w)}</button>`).join("")}</div>
      <div class="why" data-swhy="${r}" aria-live="polite"></div>
      ${st.caught ? `<p class="ask">Шпион пойман: <b>${esc(row.spy)}</b>. Какая у него маска?</p>` + choiceHTML(key, m5opts, row.t, () => esc(row.why), () => { $(`#m5Rows .spy[data-r="${r}"]`).classList.add("ok"); stageCheck("m5"); }) : ""}
    </div>`;
  }).join("");
}
document.addEventListener("click", e => {
  const b = e.target.closest(".sw"); if (!b || b.disabled) return;
  const box = b.closest(".spy"), r = +box.getAttribute("data-r"), row = L.m5[r], st = S.m5[r], w = b.getAttribute("data-w");
  if (w === row.spy) { st.caught = true; save(); renderM5(); const f = $(`#m5Rows .spy[data-r="${r}"] .opt`); f && f.focus(); }
  else {
    if (!st.miss.includes(w)) st.miss.push(w); save(); b.classList.add("miss");
    const tOthers = guessType(w);
    showWhy($(`[data-swhy="${r}"]`, box), `«${esc(w)}» — не шпион: у него та же маска, что у большинства в строке${tOthers ? " (" + esc(maskLabel(tOthers)) + ")" : ""}. Шпион — единственное слово с другой маской. Сравни соседей справа от O.`);
  }
  updateProgress();
});
function guessType(w){
  if (/oo/.test(w)) return "oo";
  if (/ore$/.test(w)) return "ore";
  if (/or/.test(w)) return "or";
  if (/o[^aeiouy]e$/.test(w) || /o$/.test(w) || w === "sofa") return "magic";
  return "closed";
}

/* ---------- game (flip cards) ---------- */
let open = [], moves = 0, matched = [], lock = false, replay = false;
function renderGame(reshuffle){
  if (reshuffle || !Array.isArray(S.ord.game)) { S.ord.game = shuffle(L.game.map((_, i) => i)); save(); }
  if (S.game.done && !replay) matched = L.game.map((_, i) => i);
  $("#gGrid").innerHTML = S.ord.game.map(i => { const c = L.game[i], m = matched.includes(i);
    return `<button type="button" class="flip ${m ? "matched" : ""}" data-c="${i}" aria-label="${m ? esc(c.w) + ", " + esc(M[c.t].name) : "Закрытая карточка"}" ${m ? "disabled" : ""}><span class="flip-in"><span class="face back" aria-hidden="true">O</span><span class="face front"><span class="word">${esc(c.w)}</span><small>${m ? esc(M[c.t].name) : ""}</small></span></span></button>`; }).join("");
  $("#gMoves").textContent = moves; $("#gPairs").textContent = matched.length / 2;
  $("#gStatus").textContent = (S.game.done && matched.length === L.game.length) ? `Все пары найдены ✓${S.game.best ? " Лучший результат: " + S.game.best + " ходов." : ""}` : "";
  $("#gStatus").classList.toggle("ok", !!S.game.done);
}
$("#gGrid").addEventListener("click", e => {
  const b = e.target.closest(".flip"); if (!b || b.disabled || lock) return;
  const i = +b.getAttribute("data-c"); if (open.includes(i)) return;
  b.classList.add("open"); b.setAttribute("aria-label", L.game[i].w); open.push(i);
  if (open.length === 2) {
    moves++; $("#gMoves").textContent = moves;
    const [a, c] = open;
    if (L.game[a].t === L.game[c].t) {
      matched.push(a, c); open = []; speak(L.game[a].w + ", " + L.game[c].w);
      $$(".flip").forEach(x => { const k = +x.getAttribute("data-c"); if (k === a || k === c) { x.classList.add("matched"); x.disabled = true; $("small", x).textContent = M[L.game[k].t].name; } });
      $("#gPairs").textContent = matched.length / 2;
      if (matched.length === L.game.length) { replay = false; S.game.done = true; S.game.best = S.game.best ? Math.min(S.game.best, moves) : moves; save(); renderGame(false); stageCheck("game"); updateProgress(); }
    } else {
      lock = true;
      $("#gStatus").textContent = `Не пара: «${L.game[a].w}» — ${M[L.game[a].t].name}, а «${L.game[c].w}» — ${M[L.game[c].t].name}.`;
      setTimeout(() => { $$(".flip.open:not(.matched)").forEach(x => { x.classList.remove("open"); x.setAttribute("aria-label", "Закрытая карточка"); }); open = []; lock = false; }, 1100);
    }
  }
});
$("#gNew").addEventListener("click", () => { open = []; moves = 0; matched = []; lock = false; replay = true; renderGame(true); });

/* ---------- final ---------- */
const finOpts = L.order.map(t => ({ v:t, html:esc(maskLabel(t)) }));
function finTiles(i){ const it = L.fin[i]; const tiles = [...it.words, it.extra];
  return ord("fin." + i, () => shuffleNotFirst(tiles.map((_, k) => k), r => r[0] === 0 || r.slice(0, it.words.length).join() === it.words.map((_, k) => k).join())); }
function sentHTML(it){ return esc(it.words.join(" ")).replace(new RegExp("\\b" + it.target + "\\b", "i"), m => `<b>${m}</b>`); }
function renderFin(){
  $("#finGrid").innerHTML = L.fin.map((it, i) => {
    const st = S.fin[i] || (S.fin[i] = { built:[], ok:false });
    const order = finTiles(i), tiles = [...it.words, it.extra], key = "fin." + i + ".m", done = st.ok && ans(key).ok;
    return `<article class="fcard card ${done ? "ok" : ""}" data-i="${i}">
      <div class="fcard-h"><span class="num">${i+1}</span><span class="ru">${esc(it.ru)}</span></div>
      ${st.ok ? `<div class="sent">${sentHTML(it)} ${sayBtn(it.words.join(" "))}</div>
        <p class="ask">Какая маска у слова <b>${esc(it.target)}</b>?</p>${choiceHTML(key, finOpts, it.t, () => maskWhy(it.target, it.t), () => { $(`#finGrid .fcard[data-i="${i}"]`).classList.add("ok"); stageCheck("final"); renderGate(); })}`
      : `<div class="built" aria-label="Твоё предложение">${st.built.length ? st.built.map(k => `<button type="button" class="tile" data-back="${k}">${esc(tiles[k])}</button>`).join("") : `<span class="ph">Нажимай на слова ниже…</span>`}</div>
        <div class="bank">${order.filter(k => !st.built.includes(k)).map(k => `<button type="button" class="tile" data-tile="${k}">${esc(tiles[k])}</button>`).join("")}</div>
        <div class="f-row"><button type="button" class="btn-mini" data-fcheck="${i}">Проверить</button><button type="button" class="btn-mini" data-fclear="${i}">Очистить</button></div>
        <div class="why" data-fwhy="${i}" aria-live="polite"></div>`}
    </article>`;
  }).join("");
}
function finWhy(it, got){
  if (got.includes(it.extra)) return `Слово «${esc(it.extra)}» лишнее — в переводе «${esc(it.ru)}» его нет.`;
  if (got.length < it.words.length) return `Не хватает слов: в предложении ${it.words.length} слов, а у тебя ${got.length}.`;
  const q = /\?$/.test(it.words[it.words.length-1]);
  if (q && got[0] !== it.words[0]) return `Это вопрос: в английском вопросе ${it.words[0] === "Is" ? "глагол is" : "вопросительное слово " + esc(it.words[0])} стоит в начале.`;
  const k = got.findIndex((w, j) => w !== it.words[j]);
  return `Проверь порядок слов: слово №${k+1} стоит не на своём месте. В английском порядок: кто — что делает — что / где.`;
}
document.addEventListener("click", e => {
  const t = e.target.closest("[data-tile],[data-back],[data-fcheck],[data-fclear]"); if (!t || !t.closest("#finGrid")) return;
  const card = t.closest(".fcard"), i = +card.getAttribute("data-i"), st = S.fin[i], it = L.fin[i], tiles = [...it.words, it.extra];
  if (t.hasAttribute("data-tile")) { st.built.push(+t.getAttribute("data-tile")); }
  else if (t.hasAttribute("data-back")) { const k = +t.getAttribute("data-back"); st.built = st.built.filter(x => x !== k); }
  else if (t.hasAttribute("data-fclear")) { st.built = []; }
  else {
    const got = st.built.map(k => tiles[k]);
    if (got.length === it.words.length && got.every((w, j) => w === it.words[j])) { st.ok = true; save(); renderFin(); speak(it.words.join(" ")); const f = $(`#finGrid .fcard[data-i="${i}"] .opt`); f && f.focus(); updateProgress(); return; }
    save(); showWhy($(`[data-fwhy="${i}"]`, card), finWhy(it, got)); return;
  }
  save(); renderFin(); const again = $(`#finGrid .fcard[data-i="${i}"] .bank .tile`) || $(`#finGrid .fcard[data-i="${i}"] [data-fcheck]`); again && again.focus();
});
const finDone = () => L.fin.every((_, i) => S.fin[i] && S.fin[i].ok && ans("fin." + i + ".m").ok);
function renderGate(){
  const open = finDone();
  $("#gate").classList.toggle("open", open);
  $("#gateText").textContent = open ? "🔓 Калитка открыта! Ответь на три вопроса детектива и закрой дело — появится код." : `🔒 Калитка откроется после всех ${L.fin.length} карточек (готово ${L.fin.filter((_, i) => S.fin[i] && S.fin[i].ok && ans("fin." + i + ".m").ok).length}).`;
}

/* ---------- reflection + code ---------- */
function renderRef(){
  $("#refQs").innerHTML = L.ref.map((q, i) => `<div class="rq"><p>${i+1}. ${esc(q.q)}</p><div class="chips">${q.opts.map(o => `<button type="button" class="chip" data-ref="${i}" data-o="${esc(o)}" aria-pressed="${S.ref[i] === o}">${esc(o)}</button>`).join("")}</div></div>`).join("");
  if (S.finished && allClass()) showCode();
}
document.addEventListener("click", e => { const c = e.target.closest("[data-ref]"); if (!c) return; S.ref[c.getAttribute("data-ref")] = c.getAttribute("data-o"); save(); renderRef(); $(`[data-ref="${c.getAttribute("data-ref")}"][data-o="${CSS.escape(c.getAttribute("data-o"))}"]`).focus(); });
const STAGES = [["m1","Маски O"],["m2","Улики"],["m3","Банда oo"],["m4","Сад"],["m5","Шпионы"],["game","Игра"],["final","Калитка"]];
function stageDone(k){
  if (k === "m1") return L.m1.every((_, i) => ans("m1." + i).ok);
  if (k === "m2") return L.m2.every(x => S.m2[x.w] === x.t);
  if (k === "m3") return L.m3.every((_, i) => ans("m3." + i).ok);
  if (k === "m4") return !!S.m4.ok;
  if (k === "m5") return L.m5.every((_, r) => ans("m5m." + r).ok);
  if (k === "game") return !!S.game.done;
  if (k === "final") return finDone();
  if (k === "hw") return L.hw1.every((_, i) => ans("hw1." + i).ok) && L.hw2.every((_, i) => S.hw2[i] && S.hw2[i].ok) && L.hw3.every((_, i) => ans("hw3." + i).ok);
  return false;
}
const allClass = () => STAGES.every(([k]) => stageDone(k));
function showCode(){ $("#codeVal").textContent = L.code; $("#codeBox").hidden = false; }
$("#finishBtn").addEventListener("click", () => {
  const st = $("#refStatus");
  if (L.ref.some((_, i) => !S.ref[i])) { st.textContent = "Ответь на все три вопроса детектива."; st.classList.remove("ok"); return; }
  const miss = STAGES.filter(([k]) => !stageDone(k)).map(([, n]) => n);
  if (miss.length) { st.textContent = "Дело ещё не закрыто. Осталось: " + miss.join(", ") + "."; st.classList.remove("ok"); return; }
  S.finished = true; save(); showCode(); st.textContent = "Дело закрыто! Покажи код учителю."; st.classList.add("ok"); updateProgress();
});

/* ---------- homework ---------- */
function renderHW(){
  const hw1o = L.order.map(t => ({ v:t, html:esc(M[t].name) }));
  $("#hw1").innerHTML = L.hw1.map((it, i) => { const key = "hw1." + i;
    return `<div class="hrow ${ans(key).ok ? "ok" : ""}" data-i="${i}"><div class="s">${i+1}. ${esc(it.s).replace(new RegExp("\\b" + it.target + "\\b"), m => `<b>${m}</b>`)} ${sayBtn(it.s)}<small>${esc(it.ru)}</small></div>
      ${choiceHTML(key, hw1o, it.t, () => maskWhy(it.target, it.t), () => { $(`#hw1 .hrow[data-i="${i}"]`).classList.add("ok"); hwStatus(); })}</div>`; }).join("");
  $("#hw2").innerHTML = L.hw2.map((it, i) => {
    const st = S.hw2[i] || (S.hw2[i] = { built:[], ok:false });
    const letters = [...it.w.split(""), it.extra];
    const order = ord("hw2." + i, () => shuffleNotFirst(letters.map((_, k) => k), r => r.slice(0, it.w.length).join() === it.w.split("").map((_, k) => k).join() || r[0] === 0));
    return `<div class="hrow ${st.ok ? "ok" : ""}" data-i="${i}"><div class="s">${i+1}. ${esc(it.ru)}</div>
      ${st.ok ? `<div class="spell"><span class="word">${esc(it.w)}</span></div>${sayBtn(it.w)}` :
      `<div class="spell" aria-label="Твоё слово">${st.built.map(k => `<button type="button" class="tile" data-hback="${k}">${esc(letters[k])}</button>`).join("")}</div>
      <div class="letters">${order.filter(k => !st.built.includes(k)).map(k => `<button type="button" class="tile" data-hl="${k}">${esc(letters[k])}</button>`).join("")}</div>
      <button type="button" class="btn-mini" data-hcheck="${i}">Check</button>`}
      <div class="why" data-hwhy="${i}" aria-live="polite"></div></div>`;
  }).join("");
  const opts3 = it => it.opts.map(o => ({ v:o, html:esc(o) }));
  $("#hw3").innerHTML = L.hw3.map((it, i) => { const key = "hw3." + i;
    return `<div class="hrow ${ans(key).ok ? "ok" : ""}" data-i="${i}"><div class="s">${i+1}. <b>${esc(it.w)}</b> rhymes with…</div>
      ${choiceHTML(key, opts3(it), it.ok, v => `«${esc(v)}» не рифмуется с «${esc(it.w)}»: у рифмы та же маска O и тот же конец слова. «${esc(it.w)}» — ${esc(maskLabel(guessType(it.w)))}.`, () => { $(`#hw3 .hrow[data-i="${i}"]`).classList.add("ok"); hwStatus(); })}</div>`; }).join("");
  $("#hwCheck").innerHTML = L.hwCheck.map((t, i) => `<label class="check"><input type="checkbox" data-hwc="${i}" ${S.hwc[i] ? "checked" : ""}> <span>${esc(t)}</span></label>`).join("");
  hwStatus();
}
function hwStatus(){
  const a = L.hw1.filter((_, i) => ans("hw1." + i).ok).length, b = L.hw2.filter((_, i) => S.hw2[i] && S.hw2[i].ok).length, c = L.hw3.filter((_, i) => ans("hw3." + i).ok).length;
  $("#hw1Status").textContent = `Готово ${a} из ${L.hw1.length}` + (a === L.hw1.length ? " ✓" : "");
  $("#hw2Status").textContent = `Готово ${b} из ${L.hw2.length}` + (b === L.hw2.length ? " ✓" : "");
  $("#hw3Status").textContent = `Готово ${c} из ${L.hw3.length}` + (c === L.hw3.length ? " ✓" : "");
  $("#hwCheckStatus").textContent = `${Object.values(S.hwc).filter(Boolean).length} / ${L.hwCheck.length} выполнено`;
  updateProgress();
}
document.addEventListener("click", e => {
  const t = e.target.closest("[data-hl],[data-hback],[data-hcheck]"); if (!t) return;
  const row = t.closest(".hrow"), i = +row.getAttribute("data-i"), it = L.hw2[i], st = S.hw2[i], letters = [...it.w.split(""), it.extra];
  if (t.hasAttribute("data-hl")) st.built.push(+t.getAttribute("data-hl"));
  else if (t.hasAttribute("data-hback")) { const k = +t.getAttribute("data-hback"); st.built = st.built.filter(x => x !== k); }
  else {
    const got = st.built.map(k => letters[k]).join("");
    if (got === it.w) { st.ok = true; save(); renderHW(); speak(it.w); return; }
    let msg;
    if (st.built.some(k => k === letters.length - 1) && !it.w.includes(it.extra)) msg = `Буква «${esc(it.extra)}» здесь лишняя.`;
    else if (got.length < it.w.length) msg = `Не хватает букв: в слове ${it.w.length} букв.`;
    else msg = `Проверь порядок букв. Подсказка: это ${esc(maskLabel(guessType(it.w)))} — ${M[guessType(it.w)].why}.`;
    showWhy($(`[data-hwhy="${i}"]`, row), msg); return;
  }
  save(); renderHW(); const n = $(`#hw2 .hrow[data-i="${i}"] .letters .tile`) || $(`#hw2 .hrow[data-i="${i}"] [data-hcheck]`); n && n.focus();
});
document.addEventListener("change", e => { const c = e.target.closest("[data-hwc]"); if (!c) return; S.hwc[c.getAttribute("data-hwc")] = c.checked; save(); hwStatus(); });

/* ---------- progress / map ---------- */
const doneMsg = { m1:"Этап 1 готов: все маски сняты ✓", m2:"Этап 2 готов: все улики в корзинах ✓", m3:"Этап 3 готов: банда oo помечена ✓", m4:"Сад спасён: все грядки снова цветные ✓", m5:"Все шпионы пойманы ✓", game:"Все пары найдены ✓", final:"Калитка открыта! 🔓" };
function stageCheck(k){ if (stageDone(k)) toast(doneMsg[k]); updateProgress(); }
function updateProgress(){
  const done = STAGES.filter(([k]) => stageDone(k)).length;
  const pct = Math.round(done / STAGES.length * 100);
  $("#progFill").style.width = pct + "%"; $("#progPct").textContent = pct + "%";
  STAGES.concat([["hw"]]).forEach(([k]) => { const a = $(`.map a[data-map="${k}"]`); a && a.classList.toggle("done", stageDone(k)); const li = $(`#miniMap li[data-k="${k}"]`); li && li.classList.toggle("done", stageDone(k)); });
  const sm = { m1:"#m1Status", m2:"#m2Status", m3:"#m3Status", m4:"#m4Status", m5:"#m5Status" };
  const cnt = { m1:() => `${L.m1.filter((_, i) => ans("m1." + i).ok).length} из ${L.m1.length}`, m2:() => `${Object.keys(S.m2).length} из ${L.m2.length}`, m3:() => `${L.m3.filter((_, i) => ans("m3." + i).ok).length} из ${L.m3.length}`, m4:() => S.m4.ok ? "8 из 8" : "", m5:() => `${L.m5.filter((_, r) => ans("m5m." + r).ok).length} из ${L.m5.length}` };
  Object.entries(sm).forEach(([k, sel]) => { const el = $(sel); const d = stageDone(k); el.textContent = d ? doneMsg[k] : (cnt[k]() ? "Готово " + cnt[k]() : ""); el.classList.toggle("ok", d); });
}

/* ---------- modals ---------- */
let lastFocus = null;
function openModal(id, focusSel){ lastFocus = document.activeElement; const m = $("#" + id); m.hidden = false; (focusSel ? $(focusSel) : $("button", m)).focus(); }
function closeModal(id){ $("#" + id).hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
$("#dossierBtn").addEventListener("click", () => openModal("dossier", "#dosClose"));
$("#dosClose").addEventListener("click", () => closeModal("dossier"));
$("#resetBtn").addEventListener("click", () => openModal("confirm", "#cfNo"));
$("#cfNo").addEventListener("click", () => closeModal("confirm"));
$("#cfYes").addEventListener("click", () => { try { speechSynthesis && speechSynthesis.cancel(); } catch(e) {} try { localStorage.removeItem(L.key); } catch(e) {} location.reload(); });
$$(".modal").forEach(m => m.addEventListener("click", e => { if (e.target === m) closeModal(m.id); }));
document.addEventListener("keydown", e => {
  const m = $$(".modal").find(x => !x.hidden); if (!m) return;
  if (e.key === "Escape") { e.preventDefault(); closeModal(m.id); }
  if (e.key === "Tab") { const f = $$("button", m); const i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
});

/* ---------- init ---------- */
renderRules(); renderM1(); renderM2(); renderM3(); renderM4(); renderM5(); renderGame(false); renderFin(); renderGate(); renderRef(); renderHW(); updateProgress();
window.__tc = { state: () => S, L };
})();
