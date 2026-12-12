/* Mr Ginger's Garland — TutorCall port. One storage key, no timers, no autoplay; correct option never first. */
(function(){
"use strict";
const L = window.LESSON;
const HSI = ["he","she","it"];
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ap = s => String(s).replace(/'/g, "’");
function shuffle(a){ const r=[...a]; for(let i=r.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [r[i],r[j]]=[r[j],r[i]]; } return r; }
/* shuffle so that the first element is not "correct" */
function shuffleNotFirst(a, isCorrect){ let r, n=0; do { r = shuffle(a); n++; } while (isCorrect(r[0]) && n < 50); if (isCorrect(r[0])) r.push(r.shift()); return r; }

/* ---------- state ---------- */
const blank = () => ({ s1:[], s2:[], s3:{}, tf:{}, speak:[], s4:{}, done4:false, hw1:[], hw2:{}, hw3:{}, ref:{ easy:"", hard:"", can:[] }, finished:false });
let S = blank();
try { const d = JSON.parse(localStorage.getItem(L.key) || "null"); if (d && typeof d === "object") S = Object.assign(blank(), d); } catch(e) {}
function save(){ try { localStorage.setItem(L.key, JSON.stringify(S)); } catch(e) {} }

/* ---------- small helpers ---------- */
let toastT;
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove("show"), 3200); }
function why(el, msg){ el.innerHTML = "<b>Почему?</b> " + msg; el.classList.add("show"); }
function hideWhy(el){ el.classList.remove("show"); el.textContent=""; }
function speak(text){
  try { const u = new SpeechSynthesisUtterance(text); u.lang="en-GB"; u.rate=0.9; speechSynthesis.cancel(); speechSynthesis.speak(u); }
  catch(e){ toast("Звук недоступен в этом браузере — прочитай вслух сам."); }
}
const isHSI = p => HSI.includes(p);
const pronName = p => isHSI(p) ? "he / she / it" : "I / you / we / they";

/* ---------- garland & progress ---------- */
const NB = 16;
function buildGarland(){
  const g = $("#bulbs"); g.innerHTML = "";
  for (let i=0;i<NB;i++){
    const x = 30 + (i/(NB-1))*940, y = 18 + Math.sin(i/(NB-1)*Math.PI*2.2)*14 + 14;
    const w = document.createElementNS("http://www.w3.org/2000/svg","line");
    w.setAttribute("x1",x); w.setAttribute("y1",y-14); w.setAttribute("x2",x); w.setAttribute("y2",y-8); w.setAttribute("stroke","#8A6A3A"); w.setAttribute("stroke-width","2"); g.appendChild(w);
    const c = document.createElementNS("http://www.w3.org/2000/svg","circle");
    c.setAttribute("cx",x); c.setAttribute("cy",y); c.setAttribute("r",9); c.setAttribute("class","bulb off"); g.appendChild(c);
  }
  const fg = $("#finaleGarland"); fg.innerHTML = "";
  for (let i=0;i<NB;i++){ const d=document.createElement("div"); d.className="mini-bulb"; const col = ["#FF6B5E","#FFD166","#6FE3A5"][i%3]; d.style.background=col; d.style.boxShadow="0 0 12px "+col; d.style.animationDelay=(i*0.08)+"s"; fg.appendChild(d); }
  $("#miniGarland").innerHTML = "<span></span>".repeat(8);
}
const st3Done = () => Object.keys(S.s3).length === L.s3.length && L.tf.every((t,i) => S.tf[i] === t.a);
const s4Ok = () => L.s4.gaps.filter((g,i) => S.s4[i] === g.ok).length;
function stageDone(n){
  if (n===1) return S.s1.length === L.s1.length;
  if (n===2) return S.s2.length === L.s2.length;
  if (n===3) return st3Done();
  if (n===4) return S.done4;
  return false;
}
function updateProgress(){
  const lit = Math.min(NB, S.s1.length + S.s2.length);
  $$("#bulbs circle").forEach((c,i) => c.setAttribute("class", "bulb " + (i < lit ? ["lit-red","lit-gold","lit-green"][i%3] : "off")));
  $("#lightsCount").textContent = lit + " / " + NB;
  const tfOk = L.tf.filter((t,i) => S.tf[i] === t.a).length;
  const total = L.s1.length + L.s2.length + L.s3.length + L.tf.length + L.s4.gaps.length;
  const got = S.s1.length + S.s2.length + Object.keys(S.s3).length + tfOk + s4Ok();
  const pct = Math.round(got/total*100);
  $("#progressFill").style.width = pct + "%"; $("#progressPct").textContent = pct + "%"; $("#progressBarWrap").setAttribute("aria-valuenow", pct);
  $("#progressLabel").textContent = S.done4 ? "Гирлянда горит целиком! ★" : lit === 0 ? "Гирлянда ещё тёмная — собери первое предложение" : lit < NB ? "Горит огоньков: " + lit + " — продолжай!" : "Все огоньки горят — развесь ленты и напиши письмо";
  const set = (id, n, of) => { $("#"+id+"Count").textContent = n + " / " + of; $("#"+id+"Fill").style.width = (n/of*100) + "%"; };
  set("s1", S.s1.length, L.s1.length); set("s2", S.s2.length, L.s2.length); set("s3", Object.keys(S.s3).length, L.s3.length); set("s4", s4Ok(), L.s4.gaps.length);
  set("hw1", S.hw1.length, L.hw1.length); set("hw2", Object.keys(S.hw2).length, L.hw2.length); set("hw3", L.hw3.ok.filter((w,i) => S.hw3[i] === w).length, L.hw3.ok.length);
  const map = { s1:stageDone(1), s2:stageDone(2), s3:stageDone(3), s4:stageDone(4), hw: S.hw1.length===L.hw1.length && Object.keys(S.hw2).length===L.hw2.length && L.hw3.ok.every((w,i)=>S.hw3[i]===w), ref: S.finished };
  $$("#lessonMap a[data-map]").forEach(a => a.classList.toggle("done", !!map[a.dataset.map]));
  $("#miniGarland").classList.toggle("on", S.done4);
  if (S.done4) { $("#codeVal").textContent = L.code; $("#codeNote").textContent = "Покажи этот код учителю."; $("#finaleCode").textContent = L.code; }
  else { $("#codeVal").textContent = "🔒 ••••••"; }
}

/* ---------- Stage 1: build affirmatives ---------- */
function extraWhy(it){
  const e = it.extra;
  if (/(ch|sh|s|x|o)s$/.test(e) && isHSI(it.p)) return `пряник «${esc(e)}» написан неверно: после -ch, -sh, -s, -x, -o добавляем не -s, а <b>-es</b>.`;
  if (/[^aeiou]ys$/.test(e)) return `пряник «${esc(e)}» написан неверно: если глагол кончается на согласную + y, то y → <b>ies</b>.`;
  if (isHSI(it.p)) return `${esc(it.subj)} = <b>${it.p}</b>. С he / she / it глагол нужен с <b>-s</b> (а have → has). Пряник «${esc(e)}» здесь лишний.`;
  return `${esc(it.subj)} — это <b>${pronName(it.p)}</b>. С ними глагол без -s (have, а не has). Пряник «${esc(e)}» здесь лишний.`;
}
function renderS1(){
  const list = $("#stage1List"); list.innerHTML = "";
  L.s1.forEach((it, idx) => {
    let done = S.s1.includes(idx);
    const toks = [...it.words.map((w,i)=>({w, i})), {w:it.extra, i:-1}];
    const order = shuffleNotFirst(toks, t => t.i === 0);
    const task = document.createElement("div"); task.className = "task" + (done ? " done" : ""); task.id = "s1-" + idx; task.dataset.p = it.p;
    task.innerHTML = `<div class="task-top"><div style="display:flex; gap:10px; align-items:flex-start"><div class="task-num">${idx+1}</div><div>
      <div class="task-title">Собери предложение <span class="pron-chip${isHSI(it.p)?" hsi":""}">${it.p}</span></div><div class="task-ru">«${esc(it.ru)}»</div></div></div></div>
      <div class="answer-line" data-answer aria-label="Твоё предложение"></div><div class="word-pool" data-pool aria-label="Рассыпанные пряники"></div>
      <div class="task-actions"><button class="btn btn-green btn-sm" type="button" data-check>Проверить ★</button><button class="btn btn-ghost btn-sm" type="button" data-reset>Сбросить</button></div>
      <div class="why" data-why aria-live="polite"></div><div class="ok-line" data-ok></div>`;
    list.appendChild(task);
    const ans = $("[data-answer]",task), pool = $("[data-pool]",task), w = $("[data-why]",task), okl = $("[data-ok]",task);
    let placed = [];
    function draw(){
      pool.innerHTML = ""; ans.innerHTML = "";
      if (done){ ans.innerHTML = it.words.map(x=>`<span class="ginger-word placed">${esc(x)}</span>`).join(""); okl.innerHTML = "✓ " + esc(ap(it.en)) + " — " + esc(it.ru); okl.classList.add("show"); $$("button[data-check],button[data-reset]",task).forEach(b=>b.disabled=true); return; }
      order.forEach((t,k) => { if (placed.includes(k)) return; const b=document.createElement("button"); b.type="button"; b.className="ginger-word"; b.textContent=t.w; b.dataset.k=k; b.addEventListener("click",()=>{ placed.push(k); hideWhy(w); draw(); }); pool.appendChild(b); });
      if (!placed.length) ans.innerHTML = `<span class="placeholder">Лента пуста — нажми на первый пряник…</span>`;
      placed.forEach((k,pos) => { const b=document.createElement("button"); b.type="button"; b.className="ginger-word placed"; b.textContent=order[k].w; b.title="Нажми, чтобы вернуть пряник"; b.addEventListener("click",()=>{ placed.splice(pos,1); draw(); }); ans.appendChild(b); });
    }
    $("[data-reset]",task).addEventListener("click",()=>{ placed=[]; hideWhy(w); draw(); });
    $("[data-check]",task).addEventListener("click",()=>{
      const got = placed.map(k=>order[k]);
      if (!got.length){ why(w, "лента пустая. Нажимай на пряники по порядку: кто? → что делает? → когда?"); return; }
      if (got.some(t=>t.i===-1)){ why(w, extraWhy(it)); task.classList.add("shake"); setTimeout(()=>task.classList.remove("shake"),500); return; }
      if (got.length < it.words.length){ why(w, "предложение не закончено: используй все пряники, кроме одного лишнего."); return; }
      if (!got.every((t,i)=>t.w===it.words[i])){ why(w, "порядок слов в английском строгий: <b>кто?</b> → <b>что делает?</b> → что / куда? → <b>когда</b> (on + день)."); return; }
      S.s1.push(idx); save(); done = true; hideWhy(w); task.classList.add("done"); draw(); updateProgress();
      toast(S.s1.length===L.s1.length ? "Этап 1 готов! 8 огоньков горят ★" : "Огонёк зажёгся! ★");
    });
    draw();
  });
}

/* ---------- Stage 2: don't / doesn't ---------- */
function renderS2(){
  const list = $("#stage2List"); list.innerHTML = "";
  L.s2.forEach((it, idx) => {
    let done = S.s2.includes(idx);
    const stars = shuffleNotFirst(["don't","doesn't","not"], s => s === it.star);
    const verbs = shuffleNotFirst(it.verbs, v => v === it.ok);
    const toks = [it.subj, it.verbAff, ...it.rest];
    const task = document.createElement("div"); task.className = "task" + (done ? " done" : ""); task.id = "s2-" + idx; task.dataset.p = it.p;
    task.innerHTML = `<div class="task-top"><div style="display:flex; gap:10px; align-items:flex-start"><div class="task-num">${idx+1}</div><div>
      <div class="task-title">Сделай отрицание <span class="pron-chip${isHSI(it.p)?" hsi":""}">${it.p}</span></div>
      <div class="s2-pos">${esc(ap(it.pos))}<small>Нужно сказать: «${esc(it.ru)}»</small></div></div></div></div>
      <div class="star-tray" data-tray><span>Звёздочки:</span>${stars.map(s=>`<button class="dont-cookie" type="button" data-star="${s}">${ap(s)}</button>`).join("")}<span data-trayhint>Выбери звёздочку, потом место ↓</span></div>
      <div class="sentence-gaps" data-sent></div>
      <div class="verb-step" data-vstep><p>Какой глагол идёт после звёздочки?</p><div class="opt-row">${verbs.map(v=>`<button class="opt" type="button" data-verb="${esc(v)}">${esc(v)}</button>`).join("")}</div></div>
      <div class="why" data-why aria-live="polite"></div><div class="ok-line" data-ok></div>`;
    list.appendChild(task);
    const sent = $("[data-sent]",task), w = $("[data-why]",task), okl = $("[data-ok]",task), vstep = $("[data-vstep]",task);
    let sel = null, placedGap = -1;
    function drawSent(){
      sent.innerHTML = "";
      const verbShown = done ? it.ok : it.verbAff;
      const parts = [it.subj, verbShown, ...it.rest];
      parts.forEach((t,i) => {
        if (i <= 3 && !done) {
          const g = document.createElement("button"); g.type="button"; g.className="gap-slot" + (placedGap===i ? " correct filled" : ""); g.dataset.gap=i;
          g.textContent = placedGap===i ? ap(it.star) : "＋"; g.setAttribute("aria-label", "Место " + (i+1));
          g.disabled = placedGap >= 0; g.addEventListener("click", () => tryPlace(i)); sent.appendChild(g);
        }
        if (done && i===1){ const s=document.createElement("span"); s.className="gap-slot correct filled"; s.textContent=ap(it.star); sent.appendChild(s); }
        const sp = document.createElement("span"); sp.className="tok"; sp.textContent = t; sent.appendChild(sp);
      });
    }
    function finish(){
      done = true; S.s2.push(idx); save(); task.classList.add("done"); vstep.classList.remove("show"); hideWhy(w);
      $$("button",task).forEach(b=>b.disabled=true); drawSent();
      okl.innerHTML = "✓ " + esc(ap(it.en)) + " — " + esc(it.ru); okl.classList.add("show"); updateProgress();
      toast(S.s2.length===L.s2.length ? "Этап 2 готов! Все 16 огоньков горят ★" : "Звёздочка на месте! ★");
    }
    function tryPlace(gi){
      if (done) return;
      if (!sel){ why(w, "сначала выбери звёздочку: don’t, doesn’t или not."); return; }
      if (sel === "not"){ why(w, "одного <b>not</b> мало. В Present Simple отрицание строим с помощником do: <b>don’t</b> или <b>doesn’t</b>."); return; }
      if (sel !== it.star){
        if (isHSI(it.p)) why(w, `${esc(it.subj)} = <b>${it.p}</b>, а для he / she / it помощник — <b>does</b>. Значит, и звёздочка нужна с does внутри.`);
        else why(w, `${esc(it.subj)} — это <b>${pronName(it.p)}</b>. Doesn’t — только для he / she / it; с I / you / we / they говорим <b>don’t</b>.`);
        return;
      }
      if (gi !== 1){ why(w, `звёздочка встаёт <b>сразу после того, кто действует</b> (${esc(it.subj)}), — перед глаголом.`); return; }
      placedGap = 1; hideWhy(w); $$("[data-star]",task).forEach(b=>b.disabled=true); drawSent(); vstep.classList.add("show");
    }
    $$("[data-star]",task).forEach(b => b.addEventListener("click", () => { sel = b.dataset.star; $$("[data-star]",task).forEach(x=>x.classList.toggle("sel", x===b)); hideWhy(w); }));
    $$("[data-verb]",task).forEach(b => b.addEventListener("click", () => {
      const v = b.dataset.verb;
      if (v === it.ok){ b.classList.add("is-ok"); finish(); return; }
      b.classList.add("is-bad"); setTimeout(()=>b.classList.remove("is-bad"), 900);
      if (/^to /.test(v)) why(w, `после ${ap(it.star)} глагол идёт <b>без to</b>.`);
      else if (it.star === "doesn't") why(w, `после <b>doesn’t</b> глагол <b>без -s</b>: -s уже «спряталось» в does. Не говорим «doesn’t ${esc(v)}».`);
      else why(w, `с ${esc(it.subj)} глагол и так без -s, а после don’t — тем более.`);
    }));
    if (done){ $$("button",task).forEach(b=>b.disabled=true); okl.innerHTML = "✓ " + esc(ap(it.en)) + " — " + esc(it.ru); okl.classList.add("show"); }
    drawSent();
  });
}

/* ---------- Stage 3: ribbons + TF + speaking ---------- */
const DAYS = ["MON","TUE","WED","THU","FRI","SAT","SUN"];
const DAY_RU = {MON:"Пн",TUE:"Вт",WED:"Ср",THU:"Чт",FRI:"Пт",SAT:"Сб",SUN:"Вс"};
let selRibbon = null;
function renderS3(){
  const pool = $("#ribbonPool"), grid = $("#hooksGrid"), w = $("#s3Why");
  const idxs = shuffleNotFirst(L.s3.map((_,i)=>i), i => i === 0);
  pool.innerHTML = idxs.map(i => `<button class="ribbon" type="button" data-r="${i}"><p>${esc(ap(L.s3[i].en))}</p></button>`).join("");
  grid.innerHTML = DAYS.map(d => `<button class="hook" type="button" data-day="${d}"><span class="hook-day">${d} · ${DAY_RU[d]}</span><span class="hook-drop">Повесь ленту</span></button>`).join("");
  function draw(){
    $$(".ribbon",pool).forEach(r => { const i=+r.dataset.r; r.classList.toggle("hung", Object.values(S.s3).includes(i)); r.classList.toggle("selected", selRibbon===i); });
    $$(".hook",grid).forEach(h => { const d=h.dataset.day; const i=S.s3[d]; h.classList.toggle("filled", i!==undefined); $(".hook-drop",h).textContent = i!==undefined ? ap(L.s3[i].en) : "Повесь ленту"; });
  }
  pool.addEventListener("click", e => { const r = e.target.closest(".ribbon"); if (!r) return; selRibbon = +r.dataset.r; hideWhy(w); draw(); });
  grid.addEventListener("click", e => {
    const h = e.target.closest(".hook"); if (!h) return;
    if (selRibbon === null){ why(w, "сначала нажми на ленту с фразой, потом на крючок."); return; }
    const d = h.dataset.day, it = L.s3[selRibbon];
    if (S.s3[d] !== undefined) return;
    if (it.day !== d){ why(w, `в этой фразе другой день. Найди в ней <b>on + день недели</b>: ${d} — это ${DAY_RU[d]}.`); const r=$(`.ribbon[data-r="${selRibbon}"]`,pool); r.classList.add("wrong-try"); setTimeout(()=>r.classList.remove("wrong-try"),500); return; }
    S.s3[d] = selRibbon; selRibbon = null; save(); hideWhy(w); draw(); updateProgress(); checkS3();
  });
  draw();
  /* TF */
  const tg = $("#tfGrid");
  tg.innerHTML = L.tf.map((t,i) => {
    const opts = shuffleNotFirst(L.tfOpts, o => o === t.a);
    return `<div class="tf-card" id="tf-${i}"><p>${i+1}. ${esc(ap(t.en))}</p><div class="tf-btns">${opts.map(o=>`<button class="tf-btn" type="button" data-tf="${i}" data-v="${o}">${o}</button>`).join("")}</div><div class="why" aria-live="polite"></div><div class="ok-line"></div></div>`;
  }).join("");
  function drawTF(i){
    const card = $("#tf-"+i), t = L.tf[i];
    if (S.tf[i] === t.a){ $$(".tf-btn",card).forEach(b=>{ b.disabled=true; b.classList.toggle("is-ok", b.dataset.v===t.a); }); const o=$(".ok-line",card); o.textContent = "✓ " + t.a + ": " + t.why; o.classList.add("show"); hideWhy($(".why",card)); }
  }
  L.tf.forEach((_,i)=>drawTF(i));
  tg.addEventListener("click", e => {
    const b = e.target.closest(".tf-btn"); if (!b) return;
    const i = +b.dataset.tf, t = L.tf[i], card = $("#tf-"+i);
    if (b.dataset.v === t.a){ S.tf[i] = t.a; save(); drawTF(i); updateProgress(); checkS3(); }
    else { b.classList.add("is-bad"); setTimeout(()=>b.classList.remove("is-bad"),900); why($(".why",card), "сравни с крючками. " + (t.a==="Not in the schedule" ? "Подумай: есть ли вообще в расписании такая информация?" : t.a==="True" ? "Найди этот день на крючках и прочитай фразу ещё раз — внимательно, кто и что делает." : "Найди на крючках, в какой день это происходит на самом деле — или делается ли это вообще.")); }
  });
  /* speaking (optional) */
  const sl = $("#speakList");
  sl.innerHTML = L.s3.map((t,i) => `<div class="speak-row${S.speak.includes(i)?" read":""}" data-sp="${i}"><span class="en">${esc(ap(t.en))}</span><button class="speak-btn" type="button" data-listen="${i}">▶ Слушать</button><button class="speak-btn" type="button" data-read="${i}">${S.speak.includes(i)?"✓ Прочитал":"Прочитал"}</button></div>`).join("");
  sl.addEventListener("click", e => {
    const l = e.target.closest("[data-listen]"); if (l){ speak(L.s3[+l.dataset.listen].en); return; }
    const r = e.target.closest("[data-read]"); if (r){ const i=+r.dataset.read; if (!S.speak.includes(i)) S.speak.push(i); save(); r.textContent="✓ Прочитал"; r.closest(".speak-row").classList.add("read"); }
  });
}
function checkS3(){ if (st3Done()) { toast("Этап 3 готов! Расписание висит на крючках ★"); updateProgress(); } }

/* ---------- Stage 4: report ---------- */
function renderS4(){
  const box = $("#reportText"), w = $("#s4Why");
  let html = "";
  L.s4.text.forEach(part => {
    if (typeof part === "number"){
      const g = L.s4.gaps[part]; const opts = shuffleNotFirst(g.opts, o => o === g.ok);
      const ok = S.s4[part] === g.ok;
      html += `<span class="gnum">${part+1}</span><select data-g="${part}" aria-label="Пропуск ${part+1}" class="${ok?"is-ok":""}" ${ok?"disabled":""}><option value="">— выбери —</option>${opts.map(o=>`<option value="${esc(o)}"${ok&&o===g.ok?" selected":""}>${esc(ap(o))}</option>`).join("")}</select>`;
    } else html += esc(ap(part));
  });
  box.innerHTML = html;
  box.addEventListener("change", e => {
    const s = e.target.closest("select"); if (!s) return;
    const i = +s.dataset.g, g = L.s4.gaps[i];
    if (!s.value) return;
    if (s.value === g.ok){ S.s4[i] = g.ok; save(); s.classList.remove("is-bad"); s.classList.add("is-ok"); s.disabled = true; hideWhy(w); }
    else { s.classList.add("is-bad"); why(w, `пропуск ${i+1}: ` + g.why); }
    drawS4(); updateProgress();
  });
  $("#reportBtn").addEventListener("click", () => {
    const fb = $("#reportFeedback");
    const need = [1,2,3].filter(n => !stageDone(n));
    if (need.length){ fb.className = "feedback err"; fb.textContent = "Чтобы гирлянда загорелась целиком, закончи этап" + (need.length>1?"ы ":" ") + need.join(", ") + "."; return; }
    S.done4 = true; save(); fb.className = "feedback ok"; fb.textContent = "Mr Ginger всё услышал! Гирлянда горит ★"; updateProgress(); openFinale();
  });
  $("#reportListen").addEventListener("click", () => { if (s4Ok() === L.s4.gaps.length) speak(L.s4.full); else toast("Сначала заполни все пропуски — потом послушаем письмо целиком."); });
  drawS4();
}
function drawS4(){
  const all = s4Ok() === L.s4.gaps.length;
  $("#reportBtn").disabled = !all || S.done4;
  if (S.done4){ const fb=$("#reportFeedback"); fb.className="feedback ok"; fb.textContent="Mr Ginger всё услышал! Гирлянда горит ★"; }
  else if (all){ const fb=$("#reportFeedback"); fb.className="feedback ok"; fb.textContent="Письмо верное! Прочитай его вслух и нажми «Рассказать Mr Ginger»."; }
}
function openFinale(){ $("#finaleModal").classList.add("open"); }

/* ---------- Homework 1: find and fix ---------- */
function renderHW1(){
  const list = $("#hw1List"); list.innerHTML = "";
  L.hw1.forEach((it, idx) => {
    const done = S.hw1.includes(idx);
    const opts = shuffleNotFirst(it.opts, o => o === it.ok);
    const d = document.createElement("div"); d.className = "fix-item" + (done ? " done" : ""); d.id = "hw1-" + idx;
    d.innerHTML = `<div class="fix-words">${it.words.map((x,i)=>`<button class="fix-word${done&&i===it.bad?" fixed":""}" type="button" data-w="${i}" ${done?"disabled":""}>${esc(done&&i===it.bad?ap(it.ok):ap(x))}</button>`).join("")}</div>
      <div class="fix-opts opt-row" data-opts>${opts.map(o=>`<button class="opt" type="button" data-o="${esc(o)}">${esc(ap(o))}</button>`).join("")}</div>
      <div class="why" aria-live="polite"></div>`;
    list.appendChild(d);
    const w = $(".why",d);
    d.addEventListener("click", e => {
      if (S.hw1.includes(idx)) return;
      const fw = e.target.closest(".fix-word");
      if (fw){ const i=+fw.dataset.w; if (i===it.bad){ fw.classList.add("picked"); $("[data-opts]",d).classList.add("show"); hideWhy(w); } else why(w, `«${esc(ap(it.words[i]))}» here is correct. Look at <b>who</b> does the action and at the verb. (Это слово верное — ищи то, что не подходит к подлежащему.)`); return; }
      const o = e.target.closest(".opt");
      if (o){ if (o.dataset.o === it.ok){ S.hw1.push(idx); save(); d.classList.add("done"); const b=$(`.fix-word[data-w="${it.bad}"]`,d); b.textContent=ap(it.ok); b.classList.remove("picked"); b.classList.add("fixed"); $$("button",d).forEach(x=>x.disabled=true); $("[data-opts]",d).classList.remove("show"); hideWhy(w); updateProgress(); }
        else { o.classList.add("is-bad"); setTimeout(()=>o.classList.remove("is-bad"),900); why(w, it.why); } }
    });
  });
}

/* ---------- Homework 2: sort ---------- */
let selCard = null;
function renderHW2(){
  const pool = $("#sortPool"), w = $("#hw2Why");
  const order = shuffle(L.hw2.map((_,i)=>i));
  function draw(){
    pool.innerHTML = order.filter(i => S.hw2[i] === undefined).map(i => `<button class="sort-card${selCard===i?" sel":""}" type="button" data-c="${i}">${esc(ap(L.hw2[i].t))}</button>`).join("") || `<span style="font-size:13.5px;color:#1F5C3D;font-weight:800">All sorted! ✓</span>`;
    $$(".basket").forEach(b => { $(".in",b).innerHTML = L.hw2.map((c,i)=>S.hw2[i]===b.dataset.basket ? `<span>${esc(ap(c.t))}</span>` : "").join(""); });
  }
  pool.addEventListener("click", e => { const c=e.target.closest(".sort-card"); if (!c) return; selCard=+c.dataset.c; hideWhy(w); draw(); });
  $$(".basket").forEach(b => b.addEventListener("click", () => {
    if (selCard === null){ why(w, "Tap a gingerbread card first. (Сначала нажми на пряник.)"); return; }
    const c = L.hw2[selCard];
    if (c.b === b.dataset.basket){ S.hw2[selCard] = c.b; selCard = null; save(); hideWhy(w); draw(); updateProgress(); }
    else why(w, c.b === "hsi" ? `«${esc(ap(c.t))}»: the verb has -s / has / doesn’t — we don’t use it with I / you / we / they. (С I / you / we / they так не говорят.)` : `«${esc(ap(c.t))}»: no -s, have or don’t — this is not for he / she / it. (Для he / she / it нужна форма с -s, has или doesn’t.)`);
  }));
  draw();
}

/* ---------- Homework 3: planner email ---------- */
let selSlot = null;
function renderHW3(){
  const em = $("#hw3Email"), bank = $("#hw3Bank"), w = $("#hw3Why");
  const words = shuffleNotFirst(L.hw3.bank, x => x === L.hw3.ok[0]);
  bank.innerHTML = words.map(x => `<button class="chip" type="button" data-word="${esc(x)}">${esc(ap(x))}</button>`).join("");
  function draw(){
    em.innerHTML = L.hw3.text.map(p => {
      if (typeof p !== "number") return esc(ap(p));
      const ok = S.hw3[p] === L.hw3.ok[p];
      return `<button class="slot${ok?" is-ok":""}${selSlot===p?" sel":""}" type="button" data-slot="${p}" aria-label="Gap ${p+1}" ${ok?"disabled":""}>${ok?esc(ap(L.hw3.ok[p])):(p+1)+" ____"}</button>`;
    }).join("");
  }
  em.addEventListener("click", e => { const s=e.target.closest(".slot"); if (!s) return; selSlot=+s.dataset.slot; hideWhy(w); draw(); });
  bank.addEventListener("click", e => {
    const c = e.target.closest(".chip"); if (!c) return;
    if (selSlot === null){ const first = L.hw3.ok.findIndex((x,i)=>S.hw3[i]!==x); if (first < 0) return; selSlot = first; }
    const i = selSlot, v = c.dataset.word;
    if (v === L.hw3.ok[i]){ S.hw3[i] = v; save(); selSlot = null; hideWhy(w); draw(); updateProgress(); }
    else { why(w, `gap ${i+1}: «${esc(ap(v))}» doesn’t fit. ` + L.hw3.why[i]); draw(); const s=$(`.slot[data-slot="${i}"]`,em); if (s){ s.classList.add("is-bad"); setTimeout(()=>s.classList.remove("is-bad"),900); } }
  });
  draw();
}

/* ---------- reflection ---------- */
function renderRef(){
  $$('input[name="easy"]').forEach(r => { r.checked = S.ref.easy === r.value; r.addEventListener("change", () => { S.ref.easy = r.value; save(); }); });
  $$('input[name="hard"]').forEach(r => { r.checked = S.ref.hard === r.value; r.addEventListener("change", () => { S.ref.hard = r.value; save(); }); });
  $$('input[name="can"]').forEach(r => { r.checked = (S.ref.can||[]).includes(r.value); r.addEventListener("change", () => { S.ref.can = $$('input[name="can"]:checked').map(x=>x.value); save(); }); });
  $("#finishBtn").addEventListener("click", () => {
    const fb = $("#refFeedback");
    if (!S.ref.easy || !S.ref.hard){ fb.className="feedback err"; fb.textContent="Ответь на вопросы 1 и 2 — это займёт минуту."; return; }
    S.finished = true; save(); updateProgress();
    fb.className="feedback ok"; fb.textContent = S.done4 ? "Спасибо! Урок завершён. Твой код: " + L.code : "Спасибо за ответы! Код откроется, когда гирлянда загорится (этапы 1–4).";
  });
}

/* ---------- modals, reset, reveal ---------- */
function bindUI(){
  $$("[data-open-rules]").forEach(b => b.addEventListener("click", () => $("#rulesModal").classList.add("open")));
  $$("[data-close-rules]").forEach(b => b.addEventListener("click", () => $("#rulesModal").classList.remove("open")));
  $$("[data-close-finale]").forEach(b => b.addEventListener("click", () => $("#finaleModal").classList.remove("open")));
  $$(".modal-overlay").forEach(m => m.addEventListener("click", e => { if (e.target === m) m.classList.remove("open"); }));
  document.addEventListener("keydown", e => { if (e.key === "Escape") $$(".modal-overlay.open").forEach(m => m.classList.remove("open")); });
  $("#resetBtn").addEventListener("click", () => {
    if (!window.confirm("Начать заново? Весь прогресс урока и домашней миссии будет стёрт.")) return;
    try { localStorage.removeItem(L.key); } catch(e) {}
    try { speechSynthesis.cancel(); } catch(e) {}
    location.hash = ""; location.reload();
  });
  if ("IntersectionObserver" in window){
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting){ en.target.classList.add("visible"); io.unobserve(en.target); } }), { threshold: 0.05 });
    $$(".reveal").forEach(el => io.observe(el));
  } else $$(".reveal").forEach(el => el.classList.add("visible"));
}

buildGarland(); renderS1(); renderS2(); renderS3(); renderS4(); renderHW1(); renderHW2(); renderHW3(); renderRef(); bindUI(); updateProgress();
})();
