/* The Christmas Recipe Rules — TutorCall app (vanilla JS) */
(function(){
"use strict";
const L = window.LESSON;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const ap = s => String(s).replace(/'/g,"’");
const MIDS = ["m1","m2","m3","m4","m5","m6"];
const blank = () => ({ name:"", m1:{}, m2:{}, m3:{}, m4:[], m5:{}, m6:{}, err:{}, hw1:[], hw2:{}, hw3:{}, ref:{chips:[], hard:""}, finished:false });
let S;
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(L.key) || "null") || {}); } catch(e){ S = blank(); }
const save = () => { try { localStorage.setItem(L.key, JSON.stringify(S)); } catch(e){} };

function shuffle(a){ a = a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function shuffleNotFirst(a, isBad){ let r, n=0; do { r = shuffle(a); n++; } while (isBad(r[0]) && n < 50); if (isBad(r[0])) { r.push(r.shift()); } return r; }
function why(el, html){ el.innerHTML = `<b class="lbl">Почему?</b> ${html}`; el.classList.add("show"); }
function hideWhy(el){ el.classList.remove("show"); el.innerHTML = ""; }
let tt; function toast(t){ const el=$("#toast"); el.textContent=t; el.classList.add("show"); clearTimeout(tt); tt=setTimeout(()=>el.classList.remove("show"),2400); }
const markErr = m => { if (!S.err[m]) { S.err[m] = true; save(); } };

/* ---------- counts ---------- */
const total = { m1:L.m1.length, m2:L.m2.length, m3:L.m3.length, m4:L.m4.pairs.length, m5:L.m5.length, m6:L.m6.length };
const doneCount = m => m === "m4" ? S.m4.length : Object.keys(S[m]).length;
const mDone = m => doneCount(m) >= total[m];
const hwDone = () => S.hw1.length === L.hw1.length && Object.keys(S.hw2).length === L.hw2.length && Object.keys(S.hw3).length === L.hw3.ok.length;
const allMissions = () => MIDS.every(mDone);

/* ---------- static parts ---------- */
const TEAM = [
  { name:"Alex", role:"12 лет · кузен", text:"Энергичный, всегда спешит и первым хватается за ложку.", quote:"Let's go! We don't have much time!", color:"#b3232c" },
  { name:"Nora", role:"12 лет · кузина", text:"Замечает детали, ведёт блокнот с подсказками и читает правила.", quote:"Wait a minute! Look at this clue.", color:"#1e4636" },
  { name:"Biscuit", role:"Пёс · эксперт по запахам", text:"Рыжий пушистый искатель. Находит записки там, где их никто не ищет.", quote:"Woof! (Нашёл записку!)", color:"#8a4b24" },
  { name:"Grandma Clara", role:"Бабушка · хранительница рецептов", text:"Не даёт готовых ответов — даёт вопросы, которые ведут к ответу.", quote:"Think carefully — the answer is closer than you think.", color:"#c99a3f" }
];
$("#teamGrid").innerHTML = TEAM.map(t => `<article class="card-paper hero-card"><div class="who"><span class="dot" style="background:${t.color}"></span><div><h3>${t.name}</h3><p class="role">${t.role}</p></div></div><p class="t">${t.text}</p><p class="q">“${ap(t.quote)}”</p></article>`).join("");
$("#dictList").innerHTML = L.dict.map(([e,r]) => `<li><b>${e}</b><span>${r}</span></li>`).join("");
$("#gDict").innerHTML = L.dict.map(([e,r]) => `<div style="border:1px solid rgba(23,37,31,.1); background:var(--paper); border-radius:12px; padding:8px 12px"><b style="font-size:14px">${e}</b><br><span style="font-size:12px; color:var(--taupe)">${r}</span></div>`).join("");

/* name */
const nameInput = $("#nameInput");
nameInput.value = S.name || "";
nameInput.addEventListener("input", () => { S.name = nameInput.value.trim().slice(0,24); save(); updateName(); });
function updateName(){ $("#finalName").textContent = S.name ? S.name + ", " : ""; }

/* ---------- missions skeleton ---------- */
const TASKS = {
  m1:{ title:"Найди условие: нажми на все слова части с If / When", hint:"Условие — это часть с If или When («если / когда…»). Если if / when стоит в начале, условие идёт до запятой. Если в середине — от if / when до точки." },
  m2:{ title:"Исправь ошибки Alex: выбери правильную форму", hint:"Zero Conditional не использует will. В обеих частях — Present Simple. С he / she / it глагол получает -s." },
  m3:{ title:"Ответь на вопросы «What happens if…?»", hint:"Если вопрос о правиле или факте — ответ тоже в Present Simple. Ищи форму без will, без -ing и без лишнего is." },
  m4:{ title:"Соедини части правил", hint:"Сначала нажми на начало (условие с If / When), потом на результат. В обеих частях Present Simple. Одна карточка-результат лишняя." },
  m5:{ title:"Zero или First Conditional? Выбери верное предложение", hint:"Факт или правило, которое верно всегда, → Present Simple в обеих частях. Реальная возможность в будущем → во второй части will. В части с if will не бывает." },
  m6:{ title:"Собери правила из слов", hint:"Сверься с русской фразой. Условие: If / When + Present Simple. Результат: Present Simple. В каждом наборе одно слово лишнее." }
};
const BRIEF_TIP = "If / When + Present Simple, Present Simple — обе части одного правила.";
$("#missions").innerHTML = L.missions.map((m,i) => `
<section id="${m.id}" class="block wrap" aria-labelledby="${m.id}Title">
  <div class="m-head"><div><p class="eyebrow c-cran">Миссия ${String(m.num).padStart(2,"0")} · ${m.placeRu}</p><h2 id="${m.id}Title">${ap(m.title)}</h2></div><p class="hand">Дверца ${String(m.num).padStart(2,"0")} · ${m.door}</p></div>
  <figure class="m-fig"><img src="${m.image}" width="1600" height="900" loading="lazy" alt="${esc(m.alt)}"><figcaption>${ap(m.caption)}</figcaption></figure>
  <div class="m-grid">
    <div class="card-paper brief ruled"><p class="eyebrow c-ginger">Mission brief · читай внимательно</p>${m.story.map(p=>`<p class="s">${ap(p)}</p>`).join("")}</div>
    <aside><div class="note"><p class="eyebrow c-ginger">Пометка: ${m.note.who}</p><p class="hand">“${ap(m.note.text)}”</p><small>${m.note.ru}</small></div>
      <div class="cheat"><p class="eyebrow c-ginger" style="margin:0">Шпаргалка</p><p>${BRIEF_TIP}</p><button type="button" data-open-grammar>Открыть карточки →</button></div></aside>
  </div>
  <div class="card-paper task" id="${m.id}Task">
    <div class="task-top"><div><p class="eyebrow c-ginger">Задание миссии ${m.num}</p><h3>${TASKS[m.id].title}</h3></div><button class="btn-hint" type="button" data-hint>Мне нужна подсказка</button></div>
    <p class="hint" data-hint-text><b>Nora шепчет:</b> ${TASKS[m.id].hint}</p>
    <p class="count">Готово: <span data-count>0 / ${total[m.id]}</span></p>
    <div data-body></div>
    <div class="actions" style="margin-top:18px"><a class="btn btn-ghost btn-sm" href="${i<5 ? "#"+L.missions[i+1].id : "#homework"}">${i<5 ? "К миссии "+(i+2)+" →" : "К Домашней миссии →"}</a></div>
  </div>
</section>`).join("");
$$("[data-hint]").forEach(b => b.addEventListener("click", () => { const t = $("[data-hint-text]", b.closest(".task")); const on = t.classList.toggle("show"); b.textContent = on ? "Скрыть подсказку" : "Мне нужна подсказка"; }));

function itemDone(m, i){ S[m][i] = true; save(); update(); if (mDone(m)) toast(`Дверца ${m.slice(1)} открыта! ★`); }

/* ---------- M1: tap the condition ---------- */
(function(){
  const body = $("#m1Task [data-body]"); body.className = "items";
  L.m1.forEach((it, idx) => {
    const d = document.createElement("div"); d.className = "item"; d.id = "m1-"+idx;
    const done = !!S.m1[idx];
    d.innerHTML = `<div><span class="num">${idx+1}</span><span class="ru">«${esc(it.ru)}»</span></div>
      <div class="chips">${it.tokens.map((t,k)=>`<button type="button" class="chip${done&&k>=it.from&&k<=it.to?" is-ok":""}" data-k="${k}" ${done?"disabled":""}>${esc(ap(t))}</button>`).join("")}</div>
      <div class="actions" ${done?'style="display:none"':""}><button class="btn btn-cran btn-sm" type="button" data-check>Проверить условие</button></div>
      <div class="why" aria-live="polite"></div><div class="ok-line${done?" show":""}">✓ Условие: ${esc(ap(it.tokens.slice(it.from,it.to+1).join(" ").replace(/[,.]$/,"")))}</div>`;
    body.appendChild(d);
    if (done) return;
    const w = $(".why", d);
    $$(".chip", d).forEach(c => c.addEventListener("click", () => { c.classList.toggle("cond"); hideWhy(w); }));
    $("[data-check]", d).addEventListener("click", () => {
      const sel = $$(".chip.cond", d).map(c => +c.dataset.k);
      if (!sel.length){ why(w, "сначала нажми на слова условия — на часть с If или When."); return; }
      const extra = sel.filter(k => k < it.from || k > it.to), miss = [];
      for (let k=it.from; k<=it.to; k++) if (!sel.includes(k)) miss.push(k);
      if (extra.length){ markErr("m1"); why(w, `слова «${esc(ap(extra.map(k=>it.tokens[k]).join(" ")))}» — это результат, а не условие. Условие начинается с <b>${it.tokens[it.from]}</b>.`); return; }
      if (miss.length){ markErr("m1"); why(w, `условие ещё не целиком. Оно начинается с <b>${it.tokens[it.from]}</b> и идёт ${it.from===0 ? "до запятой" : "до точки"}: не хватает «${esc(ap(miss.map(k=>it.tokens[k]).join(" ")))}».`); return; }
      $$(".chip", d).forEach(c => { c.disabled = true; c.classList.remove("cond"); if (+c.dataset.k>=it.from && +c.dataset.k<=it.to) c.classList.add("is-ok"); });
      $(".actions", d).style.display = "none"; hideWhy(w); $(".ok-line", d).classList.add("show"); d.classList.add("done");
      itemDone("m1", idx);
    });
  });
  L.m1.forEach((_,i)=>{ if (S.m1[i]) $("#m1-"+i).classList.add("done"); });
})();

/* ---------- M2: inline select ---------- */
(function(){
  const body = $("#m2Task [data-body]"); body.className = "items";
  L.m2.forEach((it, idx) => {
    const d = document.createElement("div"); d.className = "item" + (S.m2[idx] ? " done" : ""); d.id = "m2-"+idx;
    const done = !!S.m2[idx];
    const opts = shuffleNotFirst(it.opts, o => o === it.ok);
    d.innerHTML = `<p class="sent"><span class="num">${idx+1}</span>${esc(ap(it.a))}<select aria-label="Выбери форму ${idx+1}" class="${done?"is-ok":""}" ${done?"disabled":""}><option value="">— выбери —</option>${opts.map(o=>`<option value="${esc(o)}"${done&&o===it.ok?" selected":""}>${esc(ap(o))}</option>`).join("")}</select>${esc(ap(it.b))}</p><div class="why" aria-live="polite"></div>`;
    body.appendChild(d);
    if (done) return;
    const s = $("select", d), w = $(".why", d);
    s.addEventListener("change", () => {
      if (!s.value){ hideWhy(w); return; }
      if (s.value === it.ok){ s.classList.add("is-ok"); s.disabled = true; hideWhy(w); d.classList.add("done"); itemDone("m2", idx); }
      else { markErr("m2"); why(w, it.why[s.value]); }
    });
  });
})();

/* ---------- M3 & M5: choose answer ---------- */
function choiceMission(m){
  const body = $(`#${m}Task [data-body]`); body.className = "items";
  L[m].forEach((it, idx) => {
    const d = document.createElement("div"); d.className = "item" + (S[m][idx] ? " done" : ""); d.id = `${m}-${idx}`;
    const done = !!S[m][idx];
    const opts = shuffleNotFirst(it.opts, o => o === it.ok);
    d.innerHTML = `<p class="q-note">${it.note}</p><p class="q"><span class="num">${idx+1}</span>${esc(ap(it.q))}</p>
      <div class="opts">${opts.map(o=>`<button type="button" class="opt${done&&o===it.ok?" is-ok":""}" data-o="${esc(o)}" ${done?"disabled":""}>${esc(ap(o))}</button>`).join("")}</div><div class="why" aria-live="polite"></div>`;
    body.appendChild(d);
    if (done) return;
    const w = $(".why", d);
    $$(".opt", d).forEach(b => b.addEventListener("click", () => {
      const o = b.dataset.o;
      if (o === it.ok){ $$(".opt", d).forEach(x => { x.disabled = true; x.classList.remove("is-bad"); }); b.classList.add("is-ok"); hideWhy(w); d.classList.add("done"); itemDone(m, idx); }
      else { markErr(m); $$(".opt", d).forEach(x => x.classList.remove("is-bad")); b.classList.add("is-bad"); why(w, it.why[o]); }
    }));
  });
}
choiceMission("m3"); choiceMission("m5");

/* ---------- M4: match halves ---------- */
(function(){
  const body = $("#m4Task [data-body]");
  const P = L.m4.pairs;
  const lefts = shuffle(P.map((_,i)=>i));
  const rights = shuffleNotFirst([...P.map((_,i)=>i), -1], r => r === lefts[0]);
  body.innerHTML = `<div class="match"><div><h4>Условие · If / When</h4><div id="m4L"></div></div><div><h4>Результат · Present Simple</h4><div id="m4R"></div></div></div>
    <div class="why" id="m4Why" aria-live="polite"></div><div class="made" id="m4Made"></div>`;
  const w = $("#m4Why"); let selL = null;
  function draw(){
    $("#m4L").innerHTML = lefts.map(i => `<button type="button" class="mcard${S.m4.includes(i)?" is-ok":""}${selL===i?" sel":""}" data-l="${i}" ${S.m4.includes(i)?"disabled":""}>${esc(ap(P[i].l))}</button>`).join("");
    $("#m4R").innerHTML = rights.map(r => { const t = r<0 ? L.m4.extra : P[r].r; const ok = r>=0 && S.m4.includes(r); return `<button type="button" class="mcard${ok?" is-ok":""}" data-r="${r}" ${ok?"disabled":""}>${esc(ap(t))}</button>`; }).join("");
    $("#m4Made").innerHTML = S.m4.length ? `<p class="eyebrow c-spruce">Готовые правила</p>${S.m4.map(i=>`<p>✓ ${esc(ap(P[i].l+" "+P[i].r))}</p>`).join("")}` : "";
    $$("#m4L .mcard").forEach(b => b.addEventListener("click", () => { selL = +b.dataset.l; hideWhy(w); draw(); }));
    $$("#m4R .mcard").forEach(b => b.addEventListener("click", () => {
      const r = +b.dataset.r;
      if (selL === null){ why(w, "сначала нажми на начало правила (левая колонка, If / When), потом — на результат."); return; }
      if (r === -1){ markErr("m4"); why(w, L.m4.extraWhy); return; }
      if (r === selL){ S.m4.push(r); save(); selL = null; hideWhy(w); draw(); update(); if (mDone("m4")) toast("Дверца 4 открыта! ★"); return; }
      markErr("m4"); why(w, `«${esc(ap(P[selL].l+" "+P[r].r))}» — так не бывает по смыслу. Подумай, что <b>всегда</b> случается после этого условия.`);
    }));
  }
  draw();
})();

/* ---------- M6: build from tiles ---------- */
const M6WHY = {
  will:"в Zero Conditional <b>will</b> не используется — обе части в Present Simple. Это слово лишнее.",
  are:"the smell — это it, поэтому <b>is</b>, а не are. Это слово лишнее.",
  calls:"we → <b>call</b> без -s. Форма calls — для he / she / it. Это слово лишнее.",
  sit:"Biscuit = he → <b>sits</b> с -s. Форма sit — лишняя.",
  wear:"Nora = she → <b>wears</b> с -s. Форма wear — лишняя."
};
(function(){
  const body = $("#m6Task [data-body]"); body.className = "items";
  L.m6.forEach((it, idx) => {
    let done = !!S.m6[idx];
    const toks = [...it.words.map(w=>({w})), {w:it.extra, x:true}];
    const order = shuffleNotFirst(toks, t => t.w === it.words[0]);
    const d = document.createElement("div"); d.className = "item" + (done?" done":""); d.id = "m6-"+idx;
    d.innerHTML = `<div><span class="num">${idx+1}</span><span class="ru" style="font-size:15px; color:var(--ink); font-weight:700">«${esc(it.ru)}»</span></div>
      <div class="answer" data-answer aria-label="Твоё правило"></div><div class="chips" data-pool></div>
      <div class="actions" data-acts><button class="btn btn-cran btn-sm" type="button" data-check>Проверить правило</button><button class="btn btn-ghost btn-sm" type="button" data-reset>Сбросить</button></div>
      <div class="why" aria-live="polite"></div><div class="ok-line"></div>`;
    body.appendChild(d);
    const ans = $("[data-answer]", d), pool = $("[data-pool]", d), w = $(".why", d), okl = $(".ok-line", d);
    let placed = [];
    function draw(){
      ans.innerHTML = ""; pool.innerHTML = "";
      if (done){ ans.innerHTML = it.words.map(x=>`<span class="chip is-ok">${esc(ap(x))}</span>`).join(""); okl.textContent = "✓ " + ap(it.words.join(" ")); okl.classList.add("show"); $("[data-acts]", d).style.display = "none"; return; }
      order.forEach((t,k) => { if (placed.includes(k)) return; const b = document.createElement("button"); b.type="button"; b.className="chip"; b.textContent=ap(t.w); b.dataset.k=k; b.addEventListener("click",()=>{ placed.push(k); hideWhy(w); draw(); }); pool.appendChild(b); });
      if (!placed.length) ans.innerHTML = `<span class="ph">Нажимай на слова по порядку…</span>`;
      placed.forEach((k,pos) => { const b=document.createElement("button"); b.type="button"; b.className="chip sel"; b.textContent=ap(order[k].w); b.title="Нажми, чтобы вернуть слово"; b.addEventListener("click",()=>{ placed.splice(pos,1); draw(); }); ans.appendChild(b); });
    }
    $("[data-reset]", d).addEventListener("click", () => { placed = []; hideWhy(w); draw(); });
    $("[data-check]", d).addEventListener("click", () => {
      const got = placed.map(k => order[k]);
      if (!got.length){ why(w, "правило пустое. Нажимай на слова по порядку."); return; }
      if (got.some(t => t.x)){ markErr("m6"); why(w, M6WHY[it.extra]); return; }
      if (got.length < it.words.length){ why(w, "правило не закончено: используй все слова, кроме одного лишнего."); return; }
      if (!got.every((t,i) => t.w === it.words[i])){ markErr("m6"); why(w, "порядок слов не тот. Сверься с русской фразой: части идут в том же порядке. Внутри каждой части: <b>кто?</b> → <b>что делает?</b> → остальное. Запятая стоит в конце условия, если оно в начале."); return; }
      done = true; d.classList.add("done"); hideWhy(w); draw(); itemDone("m6", idx);
    });
    draw();
  });
})();

/* ---------- HW1: find and fix ---------- */
(function(){
  const list = $("#hw1List");
  L.hw1.forEach((it, idx) => {
    const done = S.hw1.includes(idx);
    const d = document.createElement("div"); d.className = "item" + (done?" done":""); d.id = "hw1-"+idx;
    const opts = shuffleNotFirst(it.opts, o => o === it.ok);
    d.innerHTML = `<div class="fix-words">${it.words.map((x,i)=>`<button type="button" class="fix-word${done&&i===it.bad?" fixed":""}" data-w="${i}" ${done?"disabled":""}>${esc(ap(done&&i===it.bad?it.ok:x))}</button>`).join("")}</div>
      <div class="fix-opts" data-opts>${opts.map(o=>`<button type="button" class="opt" data-o="${esc(o)}">${esc(ap(o))}</button>`).join("")}</div><div class="why" aria-live="polite"></div>`;
    list.appendChild(d);
    if (done) return;
    const w = $(".why", d), box = $("[data-opts]", d);
    $$(".fix-word", d).forEach(b => b.addEventListener("click", () => {
      const i = +b.dataset.w;
      if (i !== it.bad){ why(w, `“${esc(ap(it.words[i]))}” is correct here. Look for another word. Это слово верное — ищи другое.`); box.classList.remove("show"); return; }
      b.classList.add("picked"); hideWhy(w); box.classList.add("show");
    }));
    $$(".opt", box).forEach(o => o.addEventListener("click", () => {
      if (o.dataset.o === it.ok){ S.hw1.push(idx); save(); d.classList.add("done"); const b = $(`.fix-word[data-w="${it.bad}"]`, d); b.textContent = ap(it.ok); b.classList.remove("picked"); b.classList.add("fixed"); $$("button", d).forEach(x => x.disabled = true); box.classList.remove("show"); hideWhy(w); update(); }
      else why(w, it.why);
    }));
  });
})();

/* ---------- HW2: sort ---------- */
(function(){
  let sel = null; const w = $("#hw2Why");
  const order = shuffle(L.hw2.map((_,i)=>i));
  function draw(){
    $("#sortPool").innerHTML = order.filter(i => !(i in S.hw2)).map(i => `<button type="button" class="sort-card${sel===i?" sel":""}" data-c="${i}">${esc(ap(L.hw2[i].t))}</button>`).join("") || `<p style="font-weight:700; color:var(--spruce)">✓ All sentences are sorted!</p>`;
    $$(".basket").forEach(b => { const k = b.dataset.basket; $(".in", b).innerHTML = Object.keys(S.hw2).filter(i => S.hw2[i] === k).map(i => `<span>${esc(ap(L.hw2[i].t))}</span>`).join(""); });
    $$("#sortPool .sort-card").forEach(c => c.addEventListener("click", () => { sel = +c.dataset.c; hideWhy(w); draw(); }));
    update();
  }
  $$(".basket").forEach(b => b.addEventListener("click", () => {
    if (sel === null){ why(w, "First tap a sentence, then a box. Сначала нажми на предложение."); return; }
    const k = b.dataset.basket;
    if (L.hw2[sel].b === k){ S.hw2[sel] = k; save(); sel = null; hideWhy(w); draw(); }
    else why(w, `“${esc(ap(L.hw2[sel].t))}” — ${L.hw2Why[L.hw2[sel].b]}`);
  }));
  draw();
})();

/* ---------- HW3: note with bank ---------- */
(function(){
  const H = L.hw3; let selSlot = null; const w = $("#hw3Why");
  const bank = shuffleNotFirst(H.bank, x => x === H.ok[0]);
  function draw(){
    $("#hw3Letter").innerHTML = H.text.map(p => typeof p === "number" ? (() => { const ok = p in S.hw3; return `<button class="slot${ok?" is-ok":""}${selSlot===p?" sel":""}" type="button" data-slot="${p}" aria-label="Gap ${p+1}" ${ok?"disabled":""}>${ok?esc(ap(H.ok[p])):(p+1)+" ____"}</button>`; })() : esc(ap(p))).join("");
    $("#hw3Bank").innerHTML = bank.map(x => `<button class="chip" type="button" data-word="${esc(x)}">${esc(ap(x))}</button>`).join("");
    $$("#hw3Letter .slot").forEach(s => s.addEventListener("click", () => { selSlot = +s.dataset.slot; hideWhy(w); draw(); }));
    $$("#hw3Bank .chip").forEach(c => c.addEventListener("click", () => {
      if (selSlot === null){ why(w, "First tap a gap, then a word. Сначала нажми на пропуск."); return; }
      if (c.dataset.word === H.ok[selSlot]){ S.hw3[selSlot] = true; save(); const nx = H.ok.findIndex((_,i) => !(i in S.hw3)); selSlot = nx >= 0 ? nx : null; hideWhy(w); draw(); }
      else why(w, `gap ${selSlot+1}: ${esc(ap(H.why[selSlot]))}`);
    }));
    update();
  }
  draw();
})();

/* ---------- reflection ---------- */
$("#refChips").innerHTML = L.reflectChips.map((c,i) => `<button type="button" class="ref-chip" data-chip="${i}" aria-pressed="${S.ref.chips.includes(i)}">${S.ref.chips.includes(i)?"✓ ":""}${c}</button>`).join("");
$$("#refChips .ref-chip").forEach(b => b.addEventListener("click", () => {
  const i = +b.dataset.chip; const k = S.ref.chips.indexOf(i);
  if (k >= 0) S.ref.chips.splice(k,1); else S.ref.chips.push(i);
  save(); const on = S.ref.chips.includes(i); b.setAttribute("aria-pressed", on); b.textContent = (on?"✓ ":"") + L.reflectChips[i];
}));
$("#refHard").innerHTML = L.missions.map(m => `<label class="ref-opt"><input type="radio" name="hard" value="${m.id}" ${S.ref.hard===m.id?"checked":""}> ${m.num} · ${m.placeRu} — ${ap(m.title)}</label>`).join("");
$$('#refHard input').forEach(r => r.addEventListener("change", () => { S.ref.hard = r.value; save(); }));
$("#finishBtn").addEventListener("click", () => {
  const fb = $("#refFeedback");
  if (!S.ref.chips.length || !S.ref.hard){ fb.textContent = "Ответь на оба вопроса рефлексии: отметь хотя бы одну фразу и выбери самую трудную дверцу."; fb.style.color = "var(--cranberry)"; return; }
  if (!allMissions()){ fb.textContent = "Рефлексия сохранена. Чтобы получить код, открой все шесть дверец (миссии 1–6)."; fb.style.color = "var(--ginger)"; return; }
  S.finished = true; save();
  fb.textContent = `Урок завершён! Твой код: ${L.code}. Покажи его учителю.` + (hwDone() ? " Домашняя миссия тоже выполнена ★" : " Не забудь Домашнюю миссию 🏠"); fb.style.color = "var(--spruce)";
});

/* ---------- progress / map ---------- */
function update(){
  const n = MIDS.filter(mDone).length;
  $("#mDone").textContent = `${n}/6`; $("#mBar").style.width = (n/6*100) + "%";
  MIDS.forEach(m => { const c = $(`#${m}Task [data-count]`); if (c) c.textContent = `${doneCount(m)} / ${total[m]}`; $(`#lessonMap a[data-map="${m}"]`).classList.toggle("done", mDone(m)); });
  $(`#lessonMap a[data-map="hw"]`).classList.toggle("done", hwDone());
  $("#hw1Count").textContent = `${S.hw1.length} / ${L.hw1.length}`;
  $("#hw2Count").textContent = `${Object.keys(S.hw2).length} / ${L.hw2.length}`;
  $("#hw3Count").textContent = `${Object.keys(S.hw3).length} / ${L.hw3.ok.length}`;
  drawDoors();
  const stars = MIDS.reduce((a,m) => a + (mDone(m) ? (S.err[m] ? 1 : 2) : 0), 0);
  const title = stars >= 11 ? "Идеальный пирог" : stars >= 8 ? "Золотистый пирог" : "Пирог с историей";
  $("#starsLine").textContent = `${n === 6 ? title + " · " : ""}${stars} / 12 звёзд`;
  if (allMissions()){ $("#codeVal").textContent = L.code; $("#codeNote").textContent = "Все шесть дверец открыты! Покажи код учителю. Домашняя миссия — дома 🏠"; $("#lessonMap a[data-map=final]").classList.add("done"); }
  else { $("#codeVal").textContent = "🔒 ••••••"; $("#codeNote").textContent = `Код откроется, когда будут открыты все шесть дверец (открыто: ${n} из 6).`; $("#lessonMap a[data-map=final]").classList.remove("done"); }
}
function drawDoors(){
  $("#doors").innerHTML = L.missions.map(m => `<a class="door${mDone(m.id)?" done":""}" href="#${m.id}"><span class="st" aria-hidden="true">${mDone(m.id)?"✓":"🔒"}</span><span class="n">${String(m.num).padStart(2,"0")}</span><div class="w">${m.door}</div><div class="p">${m.placeRu}</div></a>`).join("")
    + `<a class="door hw${hwDone()?" done":""}" href="#homework"><span class="st" aria-hidden="true">${hwDone()?"✓":"🏠"}</span><span class="n">HW</span><div class="w">HOME</div><div class="p">Домашняя миссия</div></a>`;
}

/* ---------- grammar drawer ---------- */
const drawer = $("#grammar"), bg = $("#drawerBg"); let lastFocus = null;
function openG(){ lastFocus = document.activeElement; drawer.classList.add("open"); bg.classList.add("open"); drawer.setAttribute("aria-hidden","false"); setTimeout(()=>$("[data-close-grammar]").focus(), 50); }
function closeG(){ drawer.classList.remove("open"); bg.classList.remove("open"); drawer.setAttribute("aria-hidden","true"); if (lastFocus) lastFocus.focus(); }
$$("[data-open-grammar]").forEach(b => b.addEventListener("click", openG));
$("[data-close-grammar]").addEventListener("click", closeG); bg.addEventListener("click", closeG);
document.addEventListener("keydown", e => { if (e.key === "Escape" && drawer.classList.contains("open")) closeG(); });

/* ---------- reset ---------- */
$("#resetBtn").addEventListener("click", () => {
  if (!window.confirm("Начать заново? Весь прогресс квеста и Домашней миссии будет стёрт.")) return;
  try { localStorage.removeItem(L.key); } catch(e){}
  location.hash = ""; location.reload();
});

/* ---------- snow (decor, behind content) ---------- */
(function(){
  const c = $("#snow"), x = c.getContext && c.getContext("2d"); if (!x) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W=0,H=0,F=[];
  function size(){ const r = Math.min(window.devicePixelRatio||1,2); W=innerWidth; H=innerHeight; c.width=W*r; c.height=H*r; c.style.width=W+"px"; c.style.height=H+"px"; x.setTransform(r,0,0,r,0,0); F = Array.from({length:Math.round(Math.min(110,Math.max(36,W*H/16000)))},()=>({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*3.2,s:.22+Math.random()*.7,d:Math.random()*6.3,o:.25+Math.random()*.5})); }
  function draw(){ x.clearRect(0,0,W,H); for (const f of F){ x.beginPath(); x.arc(f.x,f.y,f.r+.6,0,6.3); x.fillStyle=`rgba(122,106,88,${f.o*.35})`; x.fill(); x.beginPath(); x.arc(f.x,f.y,f.r,0,6.3); x.fillStyle=`rgba(255,255,255,${.55+f.o*.45})`; x.fill(); } }
  function step(){ for (const f of F){ f.d+=.008; f.y+=f.s*1.5; f.x+=Math.sin(f.d)*.7; if (f.y-f.r>H){ f.y=-10; f.x=Math.random()*W; } } draw(); requestAnimationFrame(step); }
  size(); addEventListener("resize", size); reduce ? draw() : requestAnimationFrame(step);
})();

updateName(); update();
})();
