/* Зеркальный коридор — TutorCall. Один ключ localStorage, «↺ Начать заново», «Почему?», код, рефлексия, Домашняя миссия. */
(function(){
"use strict";
const L = window.LESSON;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function shuffle(a){ const r=[...a]; for(let i=r.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [r[i],r[j]]=[r[j],r[i]]; } return r; }
function shuffleNotFirst(a, bad){ let r, n=0; do { r=shuffle(a); n++; } while (bad(r) && n<80); if (bad(r)) r.push(r.shift()); return r; }
const range = n => [...Array(n).keys()];

/* ---------- state (один ключ) ---------- */
const blank = () => ({ ord:{}, ans:{}, m1:{ sel:[], ok:false }, m2:{}, m4:{}, fin:[], ref:{}, refText:"", hw2:{}, hw2ok:false, hw3ok:false });
let S;
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(L.key) || "{}")); } catch(e) { S = blank(); }
if (!S || typeof S !== "object") S = blank();
Object.keys(blank()).forEach(k => { const b = blank()[k]; if (typeof b === "object" && (typeof S[k] !== "object" || S[k] === null || Array.isArray(b) !== Array.isArray(S[k]))) S[k] = b; });
if (!Array.isArray(S.m1.sel)) S.m1.sel = [];
function save(){ try { localStorage.setItem(L.key, JSON.stringify(S)); } catch(e) {} }
function ord(key, make){ if (!Array.isArray(S.ord[key])) { S.ord[key] = make(); save(); } return S.ord[key]; }
function ans(key){ if (!S.ans[key]) S.ans[key] = { bad:[], ok:false }; return S.ans[key]; }

/* ---------- helpers ---------- */
let toastT;
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove("show"), 3000); }
function showWhy(el, html){ el.innerHTML = "<b>Почему?</b> " + html; el.classList.add("show"); }
function hideWhy(el){ el.classList.remove("show"); el.innerHTML = ""; }
function speak(text){
  if (!("speechSynthesis" in window)) { toast("Озвучка недоступна в этом браузере"); return; }
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "en-GB"; u.rate = .85;
    const v = (speechSynthesis.getVoices()||[]).find(x => /^en-GB/i.test(x.lang)); if (v) u.voice = v; speechSynthesis.speak(u); } catch(e) {}
}
function sayBtn(text){ return `<button type="button" class="say" data-say="${esc(text)}" aria-label="Послушать: ${esc(text)}">🔊</button>`; }
document.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) speak(b.getAttribute("data-say")); });

/* generic choice group */
const groups = {};
function choiceHTML(key, options, correct, why, onOk){
  groups[key] = { correct, why, onOk };
  const order = ord(key, () => shuffleNotFirst(options, r => r[0] === correct));
  const a = ans(key);
  return `<div class="opts" data-group="${esc(key)}">` + order.filter(v => options.includes(v)).map(v => {
    const cls = a.ok && v === correct ? "good" : (a.bad.includes(v) ? "bad" : "");
    return `<button type="button" class="opt ${cls}" data-v="${esc(v)}" lang="en" ${a.ok ? "disabled" : ""}>${esc(v)}</button>`;
  }).join("") + `</div><div class="why" data-why="${esc(key)}" aria-live="polite">${a.bad.length && !a.ok ? "<b>Почему?</b> " + why : ""}</div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest(".opt[data-v]"); if (!b || b.disabled) return;
  const box = b.closest("[data-group]"), key = box.getAttribute("data-group"), g = groups[key]; if (!g) return;
  const v = b.getAttribute("data-v"), a = ans(key), whyEl = box.parentElement.querySelector(`[data-why="${CSS.escape(key)}"]`);
  if (v === g.correct) {
    a.ok = true; save();
    $$(".opt", box).forEach(x => { x.disabled = true; if (x === b) x.classList.add("good"); });
    if (whyEl) hideWhy(whyEl);
    g.onOk && g.onOk(key);
  } else {
    if (!a.bad.includes(v)) a.bad.push(v); save();
    b.classList.add("bad"); if (whyEl) showWhy(whyEl, g.why);
  }
  updateProgress();
});
document.querySelectorAll(".why").forEach(w => { if (w.innerHTML) w.classList.add("show"); });

/* ---------- rules ---------- */
function renderRules(){
  $("#ptable").innerHTML = L.pronouns.map(([p, r]) => `<tr><td lang="en">${esc(p)}</td><td aria-hidden="true">→</td><td lang="en"><b>${esc(r)}</b></td></tr>`).join("");
  $("#flips").innerHTML = L.glossary.map((g, i) => `<button type="button" class="flip" data-flip="${i}" aria-pressed="false" aria-label="Карточка: ${esc(g.w)}. Нажми, чтобы перевернуть">
    <span class="face front" lang="en">${esc(g.w)}</span>
    <span class="face back"><b>${esc(g.t)}</b><i lang="en">${esc(g.ex)}</i></span></button>`).join("");
  $("#rmBody").innerHTML = `<p><b>Возвратные:</b> <span lang="en">${L.pronouns.map(p => p[0].replace(/ \(.*\)/, "") + " → " + p[1]).join(", ")}</span>.</p>
    <p><b>by myself</b> = сам(а), без помощи.</p>
    <p><b>Сравнение:</b> короткие — <span lang="en">-er / the -est</span> (darker, the darkest); длинные — <span lang="en">more / the most</span> (more dangerous). Перед «самый» нужно <b lang="en">the</b>, после сравнения — <b lang="en">than</b>.</p>`;
}
document.addEventListener("click", e => { const f = e.target.closest(".flip"); if (!f) return; const o = f.classList.toggle("open"); f.setAttribute("aria-pressed", o); });

/* ---------- M1: дневник (отметь строки) ---------- */
function renderM1(){
  const order = ord("m1", () => shuffleNotFirst(range(L.m1.length), r => L.m1[r[0]].r));
  $("#m1List").innerHTML = order.map(i => { const it = L.m1[i], sel = S.m1.sel.includes(i);
    const cls = S.m1.ok ? (it.r ? "picked good" : "") : (sel ? "picked" : "");
    return `<li><button type="button" class="dline ${cls}" data-m1="${i}" aria-pressed="${sel}" lang="en" ${S.m1.ok ? "disabled" : ""}>${esc(it.s)}</button>${sayBtn(it.s)}</li>`; }).join("");
  $("#m1Check").disabled = S.m1.ok;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-m1]"); if (!b || b.disabled) return;
  const i = +b.getAttribute("data-m1"), k = S.m1.sel.indexOf(i);
  if (k < 0) S.m1.sel.push(i); else S.m1.sel.splice(k, 1);
  save(); b.classList.toggle("picked", k < 0); b.classList.remove("bad", "miss"); b.setAttribute("aria-pressed", k < 0);
});
$("#m1Check").addEventListener("click", () => {
  const why = $("#m1Why"), wrong = [];
  $$("#m1List [data-m1]").forEach(b => { const i = +b.getAttribute("data-m1"), it = L.m1[i], sel = S.m1.sel.includes(i);
    b.classList.remove("bad", "miss");
    if (sel && !it.r) { b.classList.add("bad"); wrong.push(`«${esc(it.s)}» — ${esc(it.why)}`); }
    if (!sel && it.r) { b.classList.add("miss"); } });
  const missed = L.m1.filter((it, i) => it.r && !S.m1.sel.includes(i)).length;
  if (!wrong.length && !missed) { S.m1.ok = true; save(); hideWhy(why); renderM1(); stageCheck("m1"); return; }
  const a = ans("m1"); a.bad.push(1); save();
  showWhy(why, (wrong.length ? wrong.join("<br>") : "") + (missed ? `${wrong.length ? "<br>" : ""}Ты нашёл(нашла) не все строки: ещё ${missed}. Ищи слова на <b>-self / -selves</b>.` : ""));
  updateProgress();
});

/* ---------- M2: сортировка ---------- */
let m2Sel = null;
function renderM2(){
  const order = ord("m2", () => shuffle(range(L.m2.length)));
  $("#m2Pool").innerHTML = order.filter(i => !S.m2[i]).map(i => `<button type="button" class="chip-card ${m2Sel === i ? "sel" : ""}" data-m2="${i}" aria-pressed="${m2Sel === i}" lang="en">${esc(L.m2[i].w)}</button>`).join("") || `<p class="small">Все карточки разложены.</p>`;
  ["reflexive", "comparison"].forEach(g => { $(g === "reflexive" ? "#binReflexive" : "#binComparison").innerHTML = order.filter(i => S.m2[i] === g).map(i => `<span lang="en">${esc(L.m2[i].w)}</span>`).join(""); });
}
document.addEventListener("click", e => {
  const c = e.target.closest("[data-m2]");
  if (c) { const i = +c.getAttribute("data-m2"); m2Sel = m2Sel === i ? null : i; renderM2(); return; }
  const bb = e.target.closest("[data-binbtn]"); if (!bb) return;
  const why = $("#m2Why");
  if (m2Sel === null) { toast("Сначала нажми на карточку"); return; }
  const g = bb.getAttribute("data-binbtn"), it = L.m2[m2Sel];
  if (it.g === g) { S.m2[m2Sel] = g; m2Sel = null; save(); hideWhy(why); renderM2(); stageCheck("m2"); }
  else { const a = ans("m2." + m2Sel); a.bad.push(g); save(); showWhy(why, it.g === "reflexive" ? `«${esc(it.w)}» — здесь есть слово на -self / -selves: действие «с собой». Это Reflexive.` : `«${esc(it.w)}» — здесь есть -er / -est, more или than: это сравнение (Comparison).`); }
  updateProgress();
});

/* ---------- M3: ошибки двойника ---------- */
function renderM3(){
  $("#m3List").innerHTML = L.m3.map((it, i) => { const ok = ans("m3." + i).ok;
    return `<article class="card item ${ok ? "ok" : ""}" data-i="${i}"><p class="line" lang="en"><span class="n">${i+1}</span>${esc(it.a)}<span class="${ok ? "fixed" : "badw"}">${esc(ok ? it.ok : it.bad)}</span>${esc(it.b)}</p>
      ${choiceHTML("m3." + i, it.opts, it.ok, esc(it.why), () => { const c = $(`#m3List [data-i="${i}"]`); c.classList.add("ok"); const w = $(".badw", c); w.textContent = it.ok; w.className = "fixed"; stageCheck("m3"); })}</article>`; }).join("");
}

/* ---------- M4: собери предложение ---------- */
function renderM4(){
  $("#m4List").innerHTML = L.m4.map((it, i) => {
    const tiles = it.words.concat([it.extra]);
    const order = ord("m4." + i, () => shuffleNotFirst(range(tiles.length), r => r.slice(0, it.words.length).every((v, k) => v === k)));
    const st = S.m4[i] || { built:[], ok:false };
    const target = it.words.join(" ");
    return `<article class="card item ${st.ok ? "ok" : ""}" data-m4i="${i}"><p class="ru"><span class="n">${i+1}</span>${esc(it.ru)}</p>
      <div class="built" lang="en" aria-label="Твоё предложение">${st.built.map(t => `<button type="button" class="tile in" data-m4back="${i}:${t}" ${st.ok ? "disabled" : ""}>${esc(tiles[t])}</button>`).join("") || `<span class="ph">нажимай плитки ниже</span>`}</div>
      ${st.ok ? `<p class="done-l" lang="en">✓ ${esc(target)} ${sayBtn(target)}</p>` : `<div class="tiles" lang="en">${order.filter(t => !st.built.includes(t)).map(t => `<button type="button" class="tile" data-m4="${i}:${t}">${esc(tiles[t])}</button>`).join("")}</div>
      <div class="row"><button type="button" class="btn sm" data-m4check="${i}">Проверить</button><button type="button" class="btn ghost sm" data-m4clear="${i}">Очистить</button></div>`}
      <div class="why" data-m4why="${i}" aria-live="polite"></div></article>`; }).join("");
}
document.addEventListener("click", e => {
  const add = e.target.closest("[data-m4]"), back = e.target.closest("[data-m4back]"), chk = e.target.closest("[data-m4check]"), clr = e.target.closest("[data-m4clear]");
  if (!add && !back && !chk && !clr) return;
  const el = add || back || chk || clr, raw = el.getAttribute(add ? "data-m4" : back ? "data-m4back" : chk ? "data-m4check" : "data-m4clear");
  const [i, t] = raw.split(":").map(Number), it = L.m4[i];
  const st = S.m4[i] = S.m4[i] || { built:[], ok:false }; if (st.ok) return;
  if (add) st.built.push(t);
  if (back) st.built = st.built.filter(x => x !== t);
  if (clr) st.built = [];
  if (chk) {
    const tiles = it.words.concat([it.extra]);
    const words = st.built.map(x => tiles[x]);
    const why = $(`[data-m4why="${i}"]`);
    if (words.join(" ") === it.words.join(" ")) { st.ok = true; save(); renderM4(); stageCheck("m4"); return; }
    ans("m4." + i).bad.push(words.join(" "));
    let msg = words.includes(it.extra) ? `Плитка «${esc(it.extra)}» лишняя. ${esc(it.why)}` : words.length < it.words.length ? `Использованы не все нужные плитки. ${esc(it.why)}` : `Порядок слов неверный. ${esc(it.why)}`;
    save(); showWhy(why, msg); updateProgress(); return;
  }
  save(); renderM4();
});

/* ---------- M5, M6: выбор ---------- */
function renderM5(){
  $("#m5List").innerHTML = L.m5.map((it, i) => `<article class="card item ${ans("m5." + i).ok ? "ok" : ""}" data-i="${i}"><p class="ru"><span class="n">${i+1}</span>${esc(it.ru)}</p>
    ${choiceHTML("m5." + i, it.opts, it.opts[0], esc(it.why), () => { $(`#m5List [data-i="${i}"]`).classList.add("ok"); stageCheck("m5"); })}</article>`).join("");
}
function renderM6(){
  $("#sceneText").textContent = L.text;
  $("#m6List").innerHTML = L.m6.map((it, i) => `<article class="card item ${ans("m6." + i).ok ? "ok" : ""}" data-i="${i}"><p class="q" lang="en"><span class="n">${i+1}</span>${esc(it.q)} ${sayBtn(it.q)}</p>
    ${choiceHTML("m6." + i, it.opts, it.opts[0], esc(it.why), () => { $(`#m6List [data-i="${i}"]`).classList.add("ok"); stageCheck("m6"); })}</article>`).join("");
}
$("#sceneSay").addEventListener("click", () => speak(L.text));

/* ---------- Финал: паспорт ---------- */
function renderFin(){
  const bank = ord("fin", () => shuffleNotFirst(L.fin.map(f => f.ok).concat(L.finExtra), r => r[0] === L.fin[0].ok));
  const cur = S.fin.length;
  $("#finList").innerHTML = L.fin.map((f, i) => `<li class="${i < cur ? "ok" : i === cur ? "cur" : ""}" lang="en">${esc(f.a)} <span class="gap">${i < cur ? esc(f.ok) : "_____"}</span> ${esc(f.b)}</li>`).join("");
  $("#finBank").innerHTML = bank.map(w => `<button type="button" class="tile" data-fin="${esc(w)}" lang="en" ${S.fin.includes(w) || cur >= L.fin.length ? "disabled" : ""}>${esc(w)}</button>`).join("");
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-fin]"); if (!b || b.disabled) return;
  const w = b.getAttribute("data-fin"), cur = S.fin.length, why = $("#finWhy"); if (cur >= L.fin.length) return;
  if (w === L.fin[cur].ok) { S.fin.push(w); save(); hideWhy(why); renderFin(); stageCheck("final"); }
  else { ans("fin." + cur).bad.push(w); save(); b.classList.add("bad"); setTimeout(() => b.classList.remove("bad"), 900); showWhy(why, esc(L.finWhy[w] || "Это слово сюда не подходит.")); }
  updateProgress();
});

/* ---------- gate, reflection ---------- */
const CLASS = ["m1","m2","m3","m4","m5","m6","final"];
function renderGate(){
  const all = CLASS.every(stageDone);
  $("#codeBox").hidden = !all; $("#gateMsg").hidden = all;
  if (all) $("#codeVal").textContent = L.code;
  if (!all) $("#codeVal").textContent = "";
}
function renderRef(){
  $("#refList").innerHTML = L.ref.map((r, i) => `<div class="refq"><p>${esc(r.q)}</p><div class="chips">${r.opts.map(o => `<button type="button" class="chip ${S.ref[i] === o ? "on" : ""}" data-ref="${i}" data-o="${esc(o)}" aria-pressed="${S.ref[i] === o}">${esc(o)}</button>`).join("")}</div></div>`).join("");
  $("#refText").value = S.refText || "";
  const n = Object.keys(S.ref).length; $("#refStatus").textContent = n === L.ref.length ? "Спасибо! Рефлексия сохранена ✓" : "";
}
document.addEventListener("click", e => { const c = e.target.closest("[data-ref]"); if (!c) return; S.ref[c.getAttribute("data-ref")] = c.getAttribute("data-o"); save(); renderRef(); updateProgress(); });
$("#refText").addEventListener("input", e => { S.refText = e.target.value; save(); });

/* ---------- Домашняя миссия ---------- */
function renderHW(){
  $("#hw1").innerHTML = L.hw1.map((it, i) => `<div class="hrow ${ans("hw1." + i).ok ? "ok" : ""}" data-i="${i}"><p lang="en"><span class="n">${i+1}</span>${esc(it.a)} <span class="gap">${ans("hw1." + i).ok ? esc(it.ok) : "_____"}</span>${/^[.?!]/.test(it.b) ? "" : " "}${esc(it.b)}</p>
    ${choiceHTML("hw1." + i, it.opts, it.ok, `Кто делает действие? ${esc(it.s)}. Подлежащее и возвратное местоимение должны совпадать.`, () => { const r = $(`#hw1 [data-i="${i}"]`); r.classList.add("ok"); $(".gap", r).textContent = it.ok; hwStatus(); })}</div>`).join("");
  $("#hw2").innerHTML = L.hw2.map((it, i) => { const order = ord("hw2." + i, () => shuffleNotFirst(it.opts, r => r[0] === it.ok));
    return `<div class="hrow ${S.hw2ok ? "ok" : ""}"><label lang="en" for="hw2s${i}"><span class="n">${i+1}</span>${esc(it.a)}</label> <select id="hw2s${i}" data-hw2="${i}" lang="en" ${S.hw2ok ? "disabled" : ""}><option value="">— choose —</option>${order.map(o => `<option ${S.hw2[i] === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select> <span lang="en">${esc(it.b)}</span><div class="why" data-hw2why="${i}"></div></div>`; }).join("");
  $("#hw2Check").disabled = S.hw2ok;
  const o3 = ord("hw3", () => shuffleNotFirst(range(L.hw3.length), r => r.every((v, k) => v === k) || r[0] === 0));
  $("#hw3").innerHTML = o3.map((i, k) => `<li class="${S.hw3ok ? "ok" : ""}" lang="en"><span class="otxt">${esc(L.hw3[i])}</span>${S.hw3ok ? "" : `<span class="arrows"><button type="button" class="arr" data-up="${k}" aria-label="Выше" ${k === 0 ? "disabled" : ""}>▲</button><button type="button" class="arr" data-down="${k}" aria-label="Ниже" ${k === o3.length - 1 ? "disabled" : ""}>▼</button></span>`}</li>`).join("");
  $("#hw3Check").disabled = S.hw3ok;
  hwStatus();
}
document.addEventListener("change", e => { const s = e.target.closest("[data-hw2]"); if (!s) return; S.hw2[s.getAttribute("data-hw2")] = s.value; save(); });
$("#hw2Check").addEventListener("click", () => {
  let all = true;
  L.hw2.forEach((it, i) => { const w = $(`[data-hw2why="${i}"]`), v = S.hw2[i];
    if (v === it.ok) hideWhy(w); else { all = false; showWhy(w, v ? (/than/.test(it.b) ? "После пропуска стоит than — нужна сравнительная форма (-er или more)." : "Перед пропуском стоит the — нужна форма «самый» (-est или most).") + (it.ok === "better" ? " good — исключение: better, the best." : "") : "Выбери слово из списка."); } });
  if (all) { S.hw2ok = true; save(); renderHW(); toast("Task 2 done ✓"); } else updateProgress();
});
document.addEventListener("click", e => {
  const u = e.target.closest("[data-up]"), d = e.target.closest("[data-down]"); if (!u && !d) return;
  const o = S.ord.hw3, k = +(u ? u.getAttribute("data-up") : d.getAttribute("data-down")), j = u ? k - 1 : k + 1;
  [o[k], o[j]] = [o[j], o[k]]; save(); hideWhy($("#hw3Why")); renderHW();
  const btn = $(`#hw3 [data-${u ? "up" : "down"}="${j}"]`) || $(`#hw3 [data-${u ? "down" : "up"}="${j}"]`); btn && btn.focus();
});
$("#hw3Check").addEventListener("click", () => {
  if (S.ord.hw3.every((v, k) => v === k)) { S.hw3ok = true; hideWhy($("#hw3Why")); save(); renderHW(); toast("Task 3 done ✓"); }
  else { ans("hw3").bad.push(S.ord.hw3.join(",")); save(); const n = S.ord.hw3.filter((v, k) => v === k).length; showWhy($("#hw3Why"), `На своём месте ${n} из ${L.hw3.length}. Порядок подсказывают первые слова: <span lang="en">First → Then → Next → After that → Later → Finally</span>.`); }
  updateProgress();
});
function hwStatus(){
  const n1 = L.hw1.filter((_, i) => ans("hw1." + i).ok).length;
  $("#hw1Status").textContent = n1 === L.hw1.length ? "Task 1 done ✓" : (n1 ? `${n1} / ${L.hw1.length}` : "");
  $("#hw2Status").textContent = S.hw2ok ? "Task 2 done ✓" : "";
  $("#hw3Status").textContent = S.hw3ok ? "Task 3 done ✓" : "";
}

/* ---------- progress / map ---------- */
function stageDone(k){
  switch (k) {
    case "m1": return S.m1.ok;
    case "m2": return L.m2.every((_, i) => S.m2[i]);
    case "m3": return L.m3.every((_, i) => ans("m3." + i).ok);
    case "m4": return L.m4.every((_, i) => S.m4[i] && S.m4[i].ok);
    case "m5": return L.m5.every((_, i) => ans("m5." + i).ok);
    case "m6": return L.m6.every((_, i) => ans("m6." + i).ok);
    case "final": return S.fin.length === L.fin.length;
    case "hw": return L.hw1.every((_, i) => ans("hw1." + i).ok) && S.hw2ok && S.hw3ok;
  }
  return false;
}
const doneMsg = { m1:"Первый осколок найден ✓", m2:"Второй осколок найден ✓", m3:"Третий осколок найден ✓", m4:"Голос найден: коридоры сравнены ✓", m5:"Правда отделена от отражения ✓", m6:"Тайна холодного стекла раскрыта ✓", final:"Паспорт двойника заполнен ✓" };
function stageCheck(k){ if (stageDone(k)) { toast(doneMsg[k]); if (CLASS.every(stageDone)) toast("Дверь открыта! Твой код: " + L.code); } updateProgress(); }
function updateProgress(){
  const done = CLASS.filter(stageDone).length, pct = Math.round(done / CLASS.length * 100);
  $("#progFill").style.width = pct + "%"; $("#progPct").textContent = pct + "%";
  CLASS.concat(["hw"]).forEach(k => { const a = $(`.map a[data-map="${k}"]`); a && a.classList.toggle("done", stageDone(k)); });
  const cnt = { m1:() => S.m1.ok ? "7 из 7" : "", m2:() => `${Object.keys(S.m2).length} из ${L.m2.length}`, m3:() => `${L.m3.filter((_, i) => ans("m3." + i).ok).length} из ${L.m3.length}`, m4:() => `${L.m4.filter((_, i) => S.m4[i] && S.m4[i].ok).length} из ${L.m4.length}`, m5:() => `${L.m5.filter((_, i) => ans("m5." + i).ok).length} из ${L.m5.length}`, m6:() => `${L.m6.filter((_, i) => ans("m6." + i).ok).length} из ${L.m6.length}`, final:() => `${S.fin.length} из ${L.fin.length}` };
  Object.keys(cnt).forEach(k => { const el = $("#" + (k === "final" ? "fin" : k) + "Status"); const d = stageDone(k); const c = cnt[k](); el.textContent = d ? doneMsg[k] : (c && !/^0 из/.test(c) ? "Готово " + c : ""); el.classList.toggle("ok", d); });
  renderGate();
}

/* ---------- modals ---------- */
let lastFocus = null;
function openModal(id, focusSel){ lastFocus = document.activeElement; const m = $("#" + id); m.hidden = false; (focusSel ? $(focusSel) : $("button", m)).focus(); }
function closeModal(id){ $("#" + id).hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
$("#rulesBtn").addEventListener("click", () => openModal("rulesModal", "#rmClose"));
$("#rmClose").addEventListener("click", () => closeModal("rulesModal"));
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
renderRules(); renderM1(); renderM2(); renderM3(); renderM4(); renderM5(); renderM6(); renderFin(); renderRef(); renderHW(); updateProgress();
window.__tc = { state: () => S, L };
})();
