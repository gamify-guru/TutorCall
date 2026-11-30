/* The Frozen Tape — interaction */
(function(){
  const FT = window.FT;
  if (!FT) return;

  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  function shuffle(arr){
    const a = arr.slice();
    for (let i=a.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  function norm(s){
    return (s||"").toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9. ]+/g," ").replace(/\s+/g," ").trim();
  }
  function esc(s){
    return String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  }

  function defaultOrders(){
    const o = { c1:{}, c2:{}, c2t:[], c3d:[], hw2:{}, c4:[], hw3:[], hw4:{s1:[],s2:[]} };
    FT.C1.forEach(it => { o.c1[it.id] = shuffle(it.options); });
    FT.C2.forEach(it => { o.c2[it.id] = shuffle(FT.C2_VOICES.map(v=>v.id)); });
    o.c2t = shuffle(FT.C2_TURN.options.map(x=>x.id));
    o.c3d = shuffle(FT.C3_DED.options.map(x=>x.id));
    FT.HW2.forEach(it => { o.hw2[it.id] = shuffle(it.options.map(x=>x.id)); });
    o.c4 = shuffle(FT.C4.map(x=>x.id));
    o.hw3 = shuffle(FT.HW3.map(x=>x.id));
    FT.HW4.forEach(s => { o.hw4[s.id] = shuffle(s.correctOrder.concat(s.distractors)); });
    return o;
  }

  function defaultState(){
    return {
      schema: FT.SCHEMA || 3,
      c1:{}, c2:{}, c2t:null, c3:{}, c3d:null,
      c4:{}, note:[], hw1:{}, hw2:{}, hw3:{},
      hw4:{ s1:[], s2:[] },
      orders: defaultOrders(),
      ref1:'', ref2:'',
      pick: null
    };
  }

  function loadState(){
    try{
      const raw = localStorage.getItem(FT.STORAGE_KEY);
      if (!raw) return defaultState();
      const p = JSON.parse(raw);
      if ((p.schema || 0) !== (FT.SCHEMA || 3)) return defaultState();
      const d = defaultState();
      const st = {
        ...d, ...p,
        c1:{...p.c1||{}}, c2:{...p.c2||{}}, c3:{...p.c3||{}},
        c4:{...p.c4||{}}, hw1:{...p.hw1||{}}, hw2:{...p.hw2||{}}, hw3:{...p.hw3||{}},
        hw4:{ s1:[], s2:[], ...(p.hw4||{}) },
        note: Array.isArray(p.note) ? p.note.slice() : [],
        orders: { ...d.orders, ...(p.orders||{}), c1:{...d.orders.c1, ...((p.orders||{}).c1||{})}, c2:{...d.orders.c2, ...((p.orders||{}).c2||{})}, hw2:{...d.orders.hw2, ...((p.orders||{}).hw2||{})}, hw4:{...d.orders.hw4, ...((p.orders||{}).hw4||{})} }
      };
      if (!st.orders.c4 || !st.orders.c4.length) st.orders.c4 = d.orders.c4;
      if (!st.orders.hw3 || !st.orders.hw3.length) st.orders.hw3 = d.orders.hw3;
      if (!st.orders.c2t || !st.orders.c2t.length) st.orders.c2t = d.orders.c2t;
      if (!st.orders.c3d || !st.orders.c3d.length) st.orders.c3d = d.orders.c3d;
      return st;
    }catch(e){
      return defaultState();
    }
  }

  let state = loadState();
  let hw1Pick = null;
  let sortPick = null;
  let segEnd = null;
  let toastTimer = null;

  function save(){
    try{
      const { pick, ...rest } = state;
      localStorage.setItem(FT.STORAGE_KEY, JSON.stringify(rest));
    }catch(e){}
    updateProgress();
  }

  /* ----- audio ----- */
  const audio = $('#track');
  function stopAudio(){
    if (!audio) return;
    try{ audio.pause(); }catch(e){}
    try{ audio.currentTime = 0; }catch(e){}
    segEnd = null;
    $$('.seg-btns .btn').forEach(b => b.classList.remove('on'));
  }
  function playSeg(id){
    const seg = FT.SEGMENTS[id];
    if (!audio || !seg) return;
    $$('.seg-btns .btn[data-seg]').forEach(b => b.classList.toggle('on', b.getAttribute('data-seg')===id));
    const start = () => {
      try{ audio.currentTime = seg.start; }catch(e){}
      segEnd = seg.end;
      audio.play().catch(()=>{});
    };
    if (audio.readyState >= 1) start();
    else audio.addEventListener('loadedmetadata', start, { once:true });
    if (audio.readyState < 1) audio.load();
  }
  if (audio){
    audio.addEventListener('timeupdate', () => {
      if (segEnd != null && audio.currentTime >= segEnd - 0.05){
        audio.pause();
        try{ audio.currentTime = segEnd; }catch(e){}
        segEnd = null;
        $$('.seg-btns .btn').forEach(b => b.classList.remove('on'));
      }
    });
    audio.addEventListener('ended', () => {
      segEnd = null;
      $$('.seg-btns .btn').forEach(b => b.classList.remove('on'));
    });
  }

  /* ----- toast / why ----- */
  function toast(msg){
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  /* ----- scoring ----- */
  function c1Score(){ return FT.C1.filter(it => state.c1[it.id] === it.answer).length; }
  function c2Score(){
    const a = FT.C2.filter(it => state.c2[it.id] === it.answer).length;
    const b = state.c2t === FT.C2_TURN.answer ? 1 : 0;
    return a + b;
  }
  function c3Score(){
    const a = FT.C3.filter(it => state.c3[it.id] === it.answer).length;
    const b = state.c3d === FT.C3_DED.answer ? 1 : 0;
    return a + b;
  }
  function c4Score(){ return FT.C4.filter(it => state.c4[it.id] === it.category).length; }
  function hw1Score(){ return FT.HW1.filter(it => state.hw1[it.id] === it.answer).length; }
  function hw2Score(){ return FT.HW2.filter(it => state.hw2[it.id] === it.answer).length; }
  function hw3Score(){ return FT.HW3.filter(it => state.hw3[it.id] === it.category).length; }
  function hw4Score(){
    return FT.HW4.filter(s => {
      const got = state.hw4[s.id] || [];
      if (got.length !== s.correctOrder.length) return false;
      return got.every((x,i) => x === s.correctOrder[i]);
    }).length;
  }
  function classMax(){ return 9+10+9+9; }
  function classScore(){ return c1Score()+c2Score()+c3Score()+c4Score(); }
  function hwMax(){ return 8+8+10+2; }
  function hwScore(){ return hw1Score()+hw2Score()+hw3Score()+hw4Score(); }
  function classPct(){ return Math.round(classScore()/classMax()*100); }

  function updateProgress(){
    const pct = classPct();
    const bar = $('#hudBar'), lab = $('#hudPct');
    if (bar) bar.style.width = pct + '%';
    if (lab) lab.textContent = pct + '%';
    const set = (id, n, m) => { const el=$(id); if(el) el.textContent = n+' / '+m; };
    set('#c1Badge', c1Score(), 9);
    set('#c2Badge', c2Score(), 10);
    set('#c3Badge', c3Score(), 9);
    set('#c4Badge', c4Score(), 9);
    set('#hw1Badge', hw1Score(), 8);
    set('#hw2Badge', hw2Score(), 8);
    set('#hw3Badge', hw3Score(), 10);
    set('#hw4Badge', hw4Score(), 2);
    const end = $('#endBadge');
    if (end) end.textContent = 'Class ' + pct + '%';
    const done = $('#c4Done');
    if (done) done.classList.toggle('show', c4Score()===9);
    renderOpen();
    renderEnding();
  }

  /* ----- open questions ----- */
  function renderOpen(){
    const el = $('#openQuestions');
    if (!el) return;
    const q1bits = [
      state.c1.c1_1==='freezing', state.c1.c1_3==='three days ago', state.c1.c1_4==='locked',
      state.c3.c3_1===true, state.c3.c3_4===false
    ];
    const q2bits = [
      state.c1.c1_6==='8.45', state.c2.c2_5==='v2', state.c2.c2_6==='v3',
      state.c3.c3_6===false, state.c4.c4_2==='clue'
    ];
    const q3bits = [
      state.c1.c1_7==='carefully', state.c2.c2_8==='v3', state.c3.c3_7===true,
      state.c3.c3_8===false, state.c3d===FT.C3_DED.answer, state.c4.c4_3==='clue'
    ];
    const pct = bits => Math.round(bits.filter(Boolean).length / bits.length * 100);
    const p1=pct(q1bits), p2=pct(q2bits), p3=pct(q3bits);
    const status = (p, low, mid, hi) => p>=75?hi:p>=45?mid:low;
    const qs = [
      {
        title:'1. The East Wing',
        q:'Why is the east wing so cold, and should anyone be inside?',
        p:p1,
        s:status(p1,
          'Послушай первую часть ленты: холод, отопление и двери.',
          'Отопление не работает третьи сутки, трубы холодные, двери заперты — но шаги всё равно слышны.',
          'Крыло freezing, отопление сломалось three days ago, двери locked, и всё же кто-то ходит ночью.')
      },
      {
        title:'2. The Bell',
        q:'Why did a long-silent bell ring at 8.45?',
        p:p2,
        s:status(p2,
          'Во второй части ленты появляются странные звуки.',
          'Старый колокол не работал years, но его слышали. Раньше он звонил в 9.',
          'Колокол давно молчал, но вчера прозвенел один раз в 8.45 — раньше обычных 9.')
      },
      {
        title:'3. The Eye Symbol',
        q:'What is on the note from the door, and where is it now?',
        p:p3,
        s:status(p3,
          'В конце записи говорят не только о ветре.',
          'У двери нашли записку со странным символом глаза и положили её в стол.',
          'Записка с strange eye symbol лежит in a desk. Её хотят рассмотреть carefully, но Voice 1 требует закрыть крыло tonight.')
      }
    ];
    el.innerHTML = qs.map(q => `
      <article class="qcard frost">
        <h3>${esc(q.title)}</h3>
        <p>${esc(q.q)}</p>
        <p class="qstatus">${esc(q.s)}</p>
        <div class="bar" aria-hidden="true"><i style="width:${q.p}%"></i></div>
      </article>`).join('');
  }

  function itemClass(got, answer){
    if (got == null || got === '') return '';
    return got === answer ? 'ok' : 'bad';
  }
  function whyHtml(it, got){
    if (got == null || got === '') return '';
    const ok = got === it.answer;
    return `<div class="why">${esc(ok ? it.whyOk : it.whyBad)}</div>`;
  }

  function playMini(seg){
    return `<div class="seg-btns" style="margin:0 0 6px"><button class="btn btn-ghost" type="button" data-action="seg" data-seg="${esc(seg)}" style="padding:4px 10px;font-size:12px">▶ Listen</button></div>`;
  }

  /* ----- class 1 ----- */
  function renderC1(){
    const box = $('#c1List'); if(!box) return;
    box.innerHTML = FT.C1.map((it,i) => {
      const opts = state.orders.c1[it.id] || it.options;
      const got = state.c1[it.id];
      const tone = it.tone ? `<p class="hint">Это вопрос про тон (how?), не про слово с ленты.</p>` : '';
      return `<div class="item ${itemClass(got,it.answer)}" data-id="${it.id}">
        <div class="item-h"><span class="n">${i+1}</span><div class="quote">${esc(it.before)}<span class="blank">${got?esc(got):'…'}</span>${esc(it.after)}</div></div>
        ${tone}
        <div class="opts">${opts.map(o => {
          const sel = got===o ? (o===it.answer?'sel':'wrong') : '';
          return `<button type="button" class="opt ${sel}" data-action="c1" data-id="${it.id}" data-val="${esc(o)}">${esc(o)}</button>`;
        }).join('')}</div>
        ${whyHtml(it, got)}
      </div>`;
    }).join('');
  }

  /* ----- class 2 ----- */
  function renderC2(){
    const box = $('#c2List'); if(!box) return;
    box.innerHTML = FT.C2.map((it,i) => {
      const ids = state.orders.c2[it.id] || ['v1','v2'];
      const got = state.c2[it.id];
      const fake = { answer: it.answer, whyOk: it.whyOk, whyBad: it.whyBad };
      return `<div class="item ${itemClass(got,it.answer)}">
        <div class="item-h"><span class="n">${i+1}</span><div class="quote">${esc(it.quote)}</div></div>
        <div class="opts">${ids.map(id => {
          const lab = FT.C2_VOICES.find(v=>v.id===id).label;
          const sel = got===id ? (id===it.answer?'sel':'wrong') : '';
          return `<button type="button" class="opt ${sel}" data-action="c2" data-id="${it.id}" data-val="${id}">${esc(lab)}</button>`;
        }).join('')}</div>
        ${whyHtml(fake, got)}
      </div>`;
    }).join('');

    const turn = $('#c2Turn');
    const T = FT.C2_TURN;
    const got = state.c2t;
    const opts = (state.orders.c2t||[]).map(id => T.options.find(o=>o.id===id)).filter(Boolean);
    turn.innerHTML = `<div class="item ${itemClass(got,T.answer)}">
      <div class="item-h"><span class="n">★</span><div class="quote">${esc(T.prompt)}</div></div>
      <div class="opts" style="flex-direction:column;align-items:stretch">${opts.map(o => {
        const sel = got===o.id ? (o.id===T.answer?'sel':'wrong') : '';
        return `<button type="button" class="opt ${sel}" data-action="c2t" data-val="${o.id}" style="border-radius:12px;text-align:left">${esc(o.text)}</button>`;
      }).join('')}</div>
      ${whyHtml(T, got)}
    </div>`;
  }

  /* ----- class 3 ----- */
  function renderC3(){
    const box = $('#c3List'); if(!box) return;
    box.innerHTML = FT.C3.map((it,i) => {
      const got = state.c3[it.id];
      const has = got === true || got === false;
      return `<div class="item ${has ? itemClass(got,it.answer) : ''}">
        <div class="item-h"><span class="n">${i+1}</span><div class="quote">${esc(it.text)}</div></div>
        <div class="opts">
          <button type="button" class="opt ${got===true?(it.answer===true?'sel':'wrong'):''}" data-action="c3" data-id="${it.id}" data-val="true">True</button>
          <button type="button" class="opt ${got===false?(it.answer===false?'sel':'wrong'):''}" data-action="c3" data-id="${it.id}" data-val="false">False</button>
        </div>
        ${has ? whyHtml(it, got) : ''}
      </div>`;
    }).join('');

    const D = FT.C3_DED;
    const got = state.c3d;
    const opts = (state.orders.c3d||[]).map(id => D.options.find(o=>o.id===id)).filter(Boolean);
    $('#c3Ded').innerHTML = `<div class="item ${itemClass(got,D.answer)}">
      <div class="item-h"><span class="n">★</span><div class="quote">${esc(D.prompt)}</div></div>
      <div class="opts" style="flex-direction:column;align-items:stretch">${opts.map(o => {
        const sel = got===o.id ? (o.id===D.answer?'sel':'wrong') : '';
        return `<button type="button" class="opt ${sel}" data-action="c3d" data-val="${o.id}" style="border-radius:12px;text-align:left"><b>${o.id}.</b> ${esc(o.text)}</button>`;
      }).join('')}</div>
      ${whyHtml(D, got)}
    </div>`;
  }

  /* ----- sort boards ----- */
  function renderSort(kind){
    const isC4 = kind==='c4';
    const items = isC4 ? FT.C4 : FT.HW3;
    const order = isC4 ? state.orders.c4 : state.orders.hw3;
    const placed = isC4 ? state.c4 : state.hw3;
    const leftKey = isC4 ? 'clue' : 'important';
    const rightKey = isC4 ? 'everyday' : 'notImportant';
    const leftTitle = isC4 ? 'Clue' : 'Important';
    const rightTitle = isC4 ? 'Everyday' : 'Not important';
    const poolTitle = isC4 ? 'Snowflakes' : 'Complaints';
    const target = isC4 ? '#c4Board' : '#hw3Board';
    const byId = Object.fromEntries(items.map(x=>[x.id,x]));

    const card = (id) => {
      const it = byId[id];
      const where = placed[id] || 'pool';
      const wrong = where!=='pool' && where!==it.category;
      const cls = where==='pool' ? '' : (wrong ? 'bad' : 'ok');
      const sel = sortPick && sortPick.kind===kind && sortPick.id===id ? 'sel' : '';
      return `<button type="button" class="flake ${cls} ${sel}" data-action="sort-pick" data-kind="${kind}" data-id="${id}">${esc(it.text)}</button>`;
    };
    const inZone = (zone) => order.filter(id => (placed[id]||'pool')===zone).map(card).join('') || '<p class="hint">Tap a card, then tap this column.</p>';

    const why = (() => {
      if (!sortPick || sortPick.kind!==kind) return '';
      const it = byId[sortPick.id];
      const where = placed[it.id]||'pool';
      if (where==='pool') return '';
      if (where===it.category){
        return `<div class="why" style="margin-top:10px;color:var(--ok)">${isC4?(it.category==='clue'?'Да, это улика с записи.':'Да, это обычная деталь, не главная тайна.'):(it.category==='important'?'Да, это важная улика с ленты.':'Да, это обычная деталь, не главная улика.')}</div>`;
      }
      return `<div class="why" style="margin-top:10px;color:var(--bad)">${isC4?(it.category==='clue'?'Это улика с записи, не просто бытовая жалоба. Переложи карточку.':'Это обычная деталь (холод, буря, усталость), не главная улика. Переложи карточку.'):(it.category==='important'?'Это важная улика с ленты. Переложи карточку.':'Это не главная улика — обычная деталь. Переложи карточку.')}</div>`;
    })();

    $(target).innerHTML = `
      <div class="col" data-action="sort-drop" data-kind="${kind}" data-zone="pool">
        <h4>${poolTitle}</h4>${inZone('pool')}
      </div>
      <div class="col keep" data-action="sort-drop" data-kind="${kind}" data-zone="${leftKey}">
        <h4>${leftTitle}</h4>${inZone(leftKey)}
      </div>
      <div class="col melt" data-action="sort-drop" data-kind="${kind}" data-zone="${rightKey}">
        <h4>${rightTitle}</h4>${inZone(rightKey)}
      </div>
      ${why}`;
  }

  /* ----- note ----- */
  function renderNote(){
    const bank = $('#noteBank'), slots = $('#noteSlots'), prev = $('#notePreview');
    if (!bank) return;
    bank.innerHTML = FT.NOTE_BANK.map((w,i) =>
      `<button type="button" class="chip" data-action="note-add" data-i="${i}">${esc(w)}</button>`
    ).join('');
    slots.innerHTML = (state.note||[]).map((w,i) =>
      `<button type="button" class="slot-chip" data-action="note-del" data-i="${i}">${esc(w)}</button>`
    ).join('') || '<span class="hint">Нажми слова из банка, чтобы собрать заметку. Лишние фразы (brass key, 03:07, Professor Voss) на этой записи не звучат.</span>';
    if (prev) prev.textContent = (state.note||[]).join(' ') || '';
  }

  /* ----- HW1 ----- */
  function renderHw1(){
    const bank = $('#hw1Bank'), list = $('#hw1List');
    if (!bank) return;
    bank.innerHTML = FT.HW1_BANK.map(w =>
      `<button type="button" class="chip ${hw1Pick===w?'sel':''}" data-action="hw1-pick" data-val="${esc(w)}">${esc(w)}</button>`
    ).join('');
    list.innerHTML = FT.HW1.map((it,i) => {
      const got = state.hw1[it.id];
      return `<div class="item ${itemClass(got,it.answer)}">
        <div class="item-h"><span class="n">${i+1}</span><div class="quote">${esc(it.before)}<button type="button" class="blank" data-action="hw1-gap" data-id="${it.id}" style="background:transparent;border:0;border-bottom:2px dashed #7dd3fc99;color:var(--lamp-200);font-weight:800;cursor:pointer">${got?esc(got):'…'}</button>${esc(it.after)}</div></div>
        ${whyHtml(it, got)}
      </div>`;
    }).join('');
  }

  /* ----- HW2 ----- */
  function renderHw2(){
    const list = $('#hw2List'); if(!list) return;
    list.innerHTML = FT.HW2.map((it,i) => {
      const got = state.hw2[it.id];
      const opts = (state.orders.hw2[it.id]||[]).map(id => it.options.find(o=>o.id===id)).filter(Boolean);
      return `<div class="item ${itemClass(got,it.answer)}">
        <div class="item-h"><span class="n">${i+1}</span><div class="quote">${esc(it.prompt)}</div></div>
        <div class="opts" style="flex-direction:column;align-items:stretch">${opts.map(o => {
          const sel = got===o.id ? (o.id===it.answer?'sel':'wrong') : '';
          return `<button type="button" class="opt ${sel}" data-action="hw2" data-id="${it.id}" data-val="${o.id}" style="border-radius:12px;text-align:left">${esc(o.text)}</button>`;
        }).join('')}</div>
        ${whyHtml(it, got)}
      </div>`;
    }).join('');
  }

  /* ----- HW4 ----- */
  function renderHw4(){
    const list = $('#hw4List'); if(!list) return;
    list.innerHTML = FT.HW4.map(s => {
      const built = state.hw4[s.id] || [];
      const bank = (state.orders.hw4[s.id]||[]).filter(w => !built.includes(w));
      const ok = built.length===s.correctOrder.length && built.every((x,i)=>x===s.correctOrder[i]);
      const tried = built.length>0;
      const wrong = tried && built.length===s.correctOrder.length && !ok;
      let why = '';
      if (ok) why = `<div class="why">Да, предложение собрано верно и совпадает с записью.</div>`;
      else if (wrong) why = `<div class="why">Порядок или лишний кусок неверный. На этой ленте нет brass key, 03:07 и Professor Voss. Нажми кусок в предложении, чтобы вернуть его.</div>`;
      return `<div class="item ${ok?'ok':(wrong?'bad':'')}" style="margin-bottom:14px">
        <div class="item-h"><span class="n">▸</span><div class="quote">${esc(s.title)}</div></div>
        <div class="slots" data-action="hw4-none">${built.map((w,i)=>`<button type="button" class="slot-chip" data-action="hw4-del" data-sid="${s.id}" data-i="${i}">${esc(w)}</button>`).join('')||'<span class="hint">Собери предложение из банка.</span>'}</div>
        <div class="bank">${bank.map(w=>`<button type="button" class="chip" data-action="hw4-add" data-sid="${s.id}" data-val="${esc(w)}">${esc(w)}</button>`).join('')}</div>
        ${why}
      </div>`;
    }).join('');
  }

  function renderEnding(){
    const sum = $('#classSummary'), box = $('#codeBox');
    if (!sum) return;
    sum.innerHTML = `<p>Класс: <b>${classScore()} / ${classMax()}</b> · Тетрадь: <b>${hwScore()} / ${hwMax()}</b></p>
      <ul style="margin:8px 0 0 18px;color:var(--muted)">
        <li>Этап 1 — факты и наречия: ${c1Score()}/9</li>
        <li>Этап 2 — голоса и поворот: ${c2Score()}/10</li>
        <li>Этап 3 — правда / вывод: ${c3Score()}/9</li>
        <li>Этап 4 — улики: ${c4Score()}/9</li>
      </ul>`;
    if (classScore() === classMax()){
      box.innerHTML = `<div class="code-box"><div class="kicker">Ending code</div><div class="code">${esc(FT.CODE)}</div><p style="margin-top:8px;color:var(--muted)">Запиши код: кассета оттаяла, записка с глазом — в столе.</p></div>`;
    } else {
      box.innerHTML = `<p class="locked-note">Собери все четыре классных этапа (36 верных ответов), и здесь появится код.</p>`;
    }
  }

  function renderAll(){
    renderC1(); renderC2(); renderC3();
    renderSort('c4'); renderSort('hw3');
    renderNote(); renderHw1(); renderHw2(); renderHw4();
    updateProgress();
    const r1=$('#ref1'), r2=$('#ref2');
    if (r1) r1.value = state.ref1||'';
    if (r2) r2.value = state.ref2||'';
  }

  /* ----- events ----- */
  function onClick(e){
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const act = btn.getAttribute('data-action');

    if (act==='menu'){ $('.hud').classList.toggle('nav-open'); return; }
    if (act==='nav'){ $('.hud').classList.remove('nav-open'); return; }
    if (act==='grammar'){ openModal('#grammarModal'); return; }
    if (act==='close-grammar'){ closeModal('#grammarModal'); return; }
    if (act==='restart'){ openModal('#resetModal'); return; }
    if (act==='close-reset'){ closeModal('#resetModal'); return; }
    if (act==='confirm-reset'){ doReset(); return; }
    if (act==='seg'){ playSeg(btn.getAttribute('data-seg')); return; }

    if (act==='c1'){
      const id=btn.dataset.id, val=btn.dataset.val;
      const it=FT.C1.find(x=>x.id===id);
      state.c1[id]=val;
      save(); renderC1();
      if (val!==it.answer) toast(it.whyBad);
      return;
    }
    if (act==='c2'){
      const id=btn.dataset.id, val=btn.dataset.val;
      const it=FT.C2.find(x=>x.id===id);
      state.c2[id]=val;
      save(); renderC2();
      if (val!==it.answer) toast(it.whyBad);
      return;
    }
    if (act==='c2t'){
      state.c2t = btn.dataset.val;
      save(); renderC2();
      if (state.c2t!==FT.C2_TURN.answer) toast(FT.C2_TURN.whyBad);
      return;
    }
    if (act==='c3'){
      const id=btn.dataset.id;
      const val = btn.dataset.val === 'true';
      const it=FT.C3.find(x=>x.id===id);
      state.c3[id]=val;
      save(); renderC3();
      if (val!==it.answer) toast(it.whyBad);
      return;
    }
    if (act==='c3d'){
      state.c3d = btn.dataset.val;
      save(); renderC3();
      if (state.c3d!==FT.C3_DED.answer) toast(FT.C3_DED.whyBad);
      return;
    }
    if (act==='sort-pick'){
      const kind=btn.dataset.kind, id=btn.dataset.id;
      if (sortPick && sortPick.kind===kind && sortPick.id===id){
        sortPick = null;
      } else {
        sortPick = { kind, id };
      }
      renderSort(kind);
      return;
    }
    if (act==='sort-drop'){
      const kind=btn.dataset.kind, zone=btn.dataset.zone;
      if (!sortPick || sortPick.kind!==kind) return;
      const bag = kind==='c4' ? state.c4 : state.hw3;
      bag[sortPick.id] = zone;
      save();
      const items = kind==='c4'?FT.C4:FT.HW3;
      const it = items.find(x=>x.id===sortPick.id);
      renderSort(kind);
      if (zone!=='pool' && it && zone!==it.category){
        toast(kind==='c4'
          ? (it.category==='clue'?'Это улика с записи, не бытовая жалоба.':'Это обычная деталь, не главная улика.')
          : (it.category==='important'?'Это важная улика с ленты.':'Это не главная улика.'));
      }
      return;
    }
    if (act==='note-add'){
      state.note.push(FT.NOTE_BANK[Number(btn.dataset.i)]);
      save(); renderNote(); return;
    }
    if (act==='note-del'){
      state.note.splice(Number(btn.dataset.i),1);
      save(); renderNote(); return;
    }
    if (act==='hw1-pick'){
      hw1Pick = btn.dataset.val;
      renderHw1(); return;
    }
    if (act==='hw1-gap'){
      if (!hw1Pick){ toast('Сначала нажми наречие в банке, потом пропуск.'); return; }
      const id=btn.dataset.id;
      const it=FT.HW1.find(x=>x.id===id);
      state.hw1[id]=hw1Pick;
      save(); renderHw1();
      if (hw1Pick!==it.answer) toast(it.whyBad);
      return;
    }
    if (act==='hw2'){
      const id=btn.dataset.id, val=btn.dataset.val;
      const it=FT.HW2.find(x=>x.id===id);
      state.hw2[id]=val;
      save(); renderHw2();
      if (val!==it.answer) toast(it.whyBad);
      return;
    }
    if (act==='hw4-add'){
      const sid=btn.dataset.sid, val=btn.dataset.val;
      const s=FT.HW4.find(x=>x.id===sid);
      const cur=(state.hw4[sid]||[]).slice();
      if (cur.length >= s.correctOrder.length + 2) return;
      cur.push(val);
      state.hw4[sid]=cur;
      save(); renderHw4(); return;
    }
    if (act==='hw4-del'){
      const sid=btn.dataset.sid, i=Number(btn.dataset.i);
      const cur=(state.hw4[sid]||[]).slice();
      cur.splice(i,1);
      state.hw4[sid]=cur;
      save(); renderHw4(); return;
    }
  }

  document.addEventListener('click', onClick);

  ['#ref1','#ref2'].forEach(sel => {
    const el = $(sel);
    if (!el) return;
    el.addEventListener('input', () => {
      state[sel===('#ref1')?'ref1':'ref2'] = el.value;
      save();
    });
  });

  /* ----- modals ----- */
  function openModal(sel){
    const m=$(sel); if(!m) return;
    m.classList.add('show');
    m.setAttribute('aria-hidden','false');
    const card=m.querySelector('.modal-card');
    if (card){ card.focus(); }
  }
  function closeModal(sel){
    const m=$(sel); if(!m) return;
    m.classList.remove('show');
    m.setAttribute('aria-hidden','true');
  }
  document.addEventListener('keydown', (e) => {
    if (e.key==='Escape'){ closeModal('#grammarModal'); closeModal('#resetModal'); }
  });

  function doReset(){
    stopAudio();
    hw1Pick=null; sortPick=null;
    try{ localStorage.removeItem(FT.STORAGE_KEY); }catch(e){}
    state = defaultState();
    save();
    renderAll();
    closeModal('#resetModal');
    document.querySelector('.hud')?.classList.remove('nav-open');
    toast('Урок начат заново. Варианты перемешаны, звук остановлен.');
    window.scrollTo(0,0);
  }

  /* ----- snow ----- */
  function initSnow(){
    const c = document.getElementById('snow');
    if (!c) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      c.remove();
      return;
    }
    const ctx = c.getContext('2d');
    let w=0,h=0,flakes=[];
    function resize(){
      w=c.width=window.innerWidth;
      h=c.height=window.innerHeight;
      const n = Math.min(42, Math.max(18, Math.floor(w*h/40000)));
      flakes = Array.from({length:n}, () => ({
        x: Math.random()*w,
        y: Math.random()*h,
        r: Math.random()*1.8+0.4,
        s: Math.random()*0.6+0.2,
        a: Math.random()*0.35+0.15
      }));
    }
    resize();
    window.addEventListener('resize', resize);
    function tick(){
      ctx.clearRect(0,0,w,h);
      ctx.fillStyle = '#e0f2fe';
      flakes.forEach(f => {
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI*2);
        ctx.fill();
        f.y += f.s;
        f.x += Math.sin(f.y*0.02)*0.3;
        if (f.y>h){ f.y=-4; f.x=Math.random()*w; }
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  renderAll();
  initSnow();
})();
