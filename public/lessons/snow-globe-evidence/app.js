'use strict';
const SGE = window.SGE;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = (str) => String(str ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STORAGE = SGE.STORAGE;
const MISSIONS = ['warmup','settle','evidence','report','verify','speaking'];
const MISSION_LABELS = {
  warmup:'Лаборатория', settle:'Снег оседает', evidence:'Улики',
  report:'Отчёт', verify:'Встряхиваем шар', speaking:'Голос'
};

function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}
function sentenceCount(text){
  return (String(text).match(/[^.!?\n]+[.!?]+(?=\s|$)|[^.!?\n]+$/g)||[]).map(s=>s.trim()).filter(s=>s.length>1).length;
}
function wordCount(text){
  return (String(text).trim().match(/[\w’'’-]+/g)||[]).length;
}
function formatTime(sec){
  return `${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`;
}
function norm(v){
  return String(v).trim().toLowerCase().replace(/[.!]$/,'').replace(/,/g,'').replace(/[–—]/g,'-').replace(/\s+/g,' ');
}

function reportBankItems(topic){
  const reals = SGE.reportSentences[topic].map((text,i)=>({id:'r'+i, text, kind:'real', index:i}));
  const dists = SGE.reportDistractors[topic].map((text,i)=>({id:'d'+i, text, kind:'distractor'}));
  return reals.concat(dists);
}

function freshState(){
  return {
    schema: SGE.SCHEMA,
    elapsed:0, timerRunning:false, activeMission:'warmup',
    warmup:{index:0,easy:false,answers:{},correct:{},attempts:{},optionOrder:{},customParts:[[],[]],reflectionParts:[[],[]]},
    settle:{active:'bath',chart:'water',answers:{},solved:{},attempts:{},optionOrder:{}},
    evidence:{answers:{},checked:{},attempts:{},mistakes:{}},
    report:{topic:'water',mode:'build',bankOrder:{water:null,river:null},orders:{water:[],river:[]},written:[],complete:false},
    verify:{active:0,solved:{},bonusSolved:{},attempts:{},shaken:false},
    speaking:{report:[],complete:false,teleprompter:0},
    homework:{hw1:{},hw1ok:{},hw2:{},hw2ok:{},hw3Bank:null,hw3:[],hw3ok:false},
    bonuses:{perfect:false,rapid:false,river:false},
    rapidBest:0,
    reflect:{q1:'',q2:''}
  };
}
function loadState(){
  try{
    const raw = JSON.parse(localStorage.getItem(STORAGE)||'null');
    if(!raw || raw.schema !== SGE.SCHEMA) return freshState();
    return Object.assign(freshState(), raw, {
      warmup: Object.assign(freshState().warmup, raw.warmup||{}),
      settle: Object.assign(freshState().settle, raw.settle||{}),
      evidence: Object.assign(freshState().evidence, raw.evidence||{}),
      report: Object.assign(freshState().report, raw.report||{}, {
        bankOrder: Object.assign({water:null,river:null}, raw.report&&raw.report.bankOrder||{}),
        orders: Object.assign({water:[],river:[]}, raw.report&&raw.report.orders||{})
      }),
      verify: Object.assign(freshState().verify, raw.verify||{}),
      speaking: Object.assign(freshState().speaking, raw.speaking||{}),
      homework: Object.assign(freshState().homework, raw.homework||{}),
      bonuses: Object.assign(freshState().bonuses, raw.bonuses||{}),
      reflect: Object.assign(freshState().reflect, raw.reflect||{})
    });
  }catch(e){ return freshState(); }
}
let state = loadState();
let resetting = false;
function save(){
  try{ localStorage.setItem(STORAGE, JSON.stringify(state)); }
  catch(e){ toast('Браузер не разрешил сохранение. Не закрывай страницу.','bad'); }
}

function toast(message, type=''){
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.innerHTML = `<span>${esc(message)}</span>`;
  $('#toastStack').append(el);
  setTimeout(()=>{ el.remove(); }, 3800);
}

function classComplete(){
  return {
    warmup: Object.keys(state.warmup.correct).length === SGE.warmupItems.length,
    settle: Object.keys(state.settle.solved).length === SGE.settleItems.length,
    evidence: SGE.evidenceItems.every(x => state.evidence.checked[x.id] === true),
    report: !!state.report.complete,
    verify: SGE.verifyItems.filter(x=>!x.bonus).every(x => state.verify.solved[x.id]),
    speaking: !!state.speaking.complete
  };
}
function starTotal(){
  const c = classComplete();
  return MISSIONS.filter(k => c[k]).length;
}

function syncStickyNav(){
  const nav = $('#missionNav'), bar = $('#topbar');
  if(nav && bar) nav.style.top = bar.offsetHeight + 'px';
}
window.addEventListener('resize', syncStickyNav);

function showMission(id, scroll=true){
  if(!$(`[data-view="${id}"]`)) id = 'warmup';
  state.activeMission = id;
  save();
  $$('.mission-view').forEach(v => v.classList.toggle('hidden', v.dataset.view !== id));
  $$('.mission-tab').forEach(t => t.classList.toggle('active', t.dataset.mission === id));
  if(id==='settle') renderSettle();
  if(id==='evidence') renderEvidence();
  if(id==='report') renderReport();
  if(id==='verify') renderVerify();
  if(id==='speaking') renderSpeaking();
  if(id==='homework') renderHomework();
  if(id==='ending') renderEnding();
  if(id==='warmup'){ renderWarmup(); renderCustom(); renderReflection(); }
  syncStickyNav();
  if(scroll){
    const paper = $('#casePaper');
    const bar = $('#topbar');
    const nav = $('#missionNav');
    const offset = ((bar && bar.offsetHeight) || 56) + ((nav && nav.offsetHeight) || 48) + 8;
    if(paper){
      paper.style.scrollMarginTop = offset + 'px';
      paper.scrollIntoView({behavior:'auto', block:'start'});
    }
  }
}

function renderStars(){
  const done = classComplete();
  const n = starTotal();
  $('#starRow').innerHTML = MISSIONS.map((id,i)=>{
    const earned = done[id];
    return `<span class="star-circle ${earned?'earned':''}" title="${esc(MISSION_LABELS[id])}" aria-label="${esc(MISSION_LABELS[id])}: ${earned?'звезда получена':'ещё не зажжена'}">${earned?'★':(i+1)}</span>`;
  }).join('');
  $('#starCaption').textContent = n===6 ? 'Все 6 звёзд получены — дело можно закрыть!' : `${n} из 6 звёзд`;
  $$('.mission-tab').forEach(t=>{
    const id = t.dataset.mission;
    t.classList.toggle('done', !!(done[id] || (id==='homework' && homeworkDone()===3) || (id==='ending' && n===6)));
  });
  $('#factStat').textContent = `${Object.keys(state.settle.solved).length} / 8`;
  const evOk = SGE.evidenceItems.filter(x => state.evidence.checked[x.id]===true).length;
  $('#accuracyStat').textContent = `${evOk} / 8`;
  $('#missionStat').textContent = `${n} / 6`;
}

function renderProgress(){
  renderStars();
  const w = Object.keys(state.warmup.correct).length;
  const ws = $('#warmupStatus');
  if(ws){ ws.textContent = `Решено ${w} из 8`; ws.classList.toggle('complete', w===8); }
  const f = Object.keys(state.settle.solved).length;
  const ss = $('#settleStatus'), sc = $('#settleCount');
  if(sc) sc.textContent = f;
  if(ss){ ss.textContent = f===8 ? 'Все 8 фактов пойманы — снег осел!' : `Найдено ${f} из 8 фактов`; ss.classList.toggle('complete', f===8); }
  const ev = SGE.evidenceItems.filter(x => state.evidence.checked[x.id]===true).length;
  const es = $('#evidenceStatus');
  if(es){ es.textContent = ev===8 ? 'Все улики подтверждены' : `Подтверждено ${ev} из 8 улик`; es.classList.toggle('complete', ev===8); }
  const rs = $('#reportStatus');
  if(rs){ rs.textContent = state.report.complete ? 'Отчёт принят' : 'Отчёт пока не принят'; rs.classList.toggle('complete', state.report.complete); }
  const v6 = SGE.verifyItems.filter(x=>!x.bonus && state.verify.solved[x.id]).length;
  const vs = $('#verifyStatus');
  if(vs){ vs.textContent = v6===6 ? 'Все 6 фактов подтверждены' : `${v6} из 6 фактов подтверждено`; vs.classList.toggle('complete', v6===6); }
  const sp = $('#speakingStatus');
  if(sp){ sp.textContent = state.speaking.complete ? 'Отчёт сдан. Можно читать его вслух.' : 'Отчёт ещё не сдан'; sp.classList.toggle('complete', state.speaking.complete); }
  const hd = homeworkDone();
  const hs = $('#homeworkStatus'), hp = $('#homeworkProgressText');
  if(hs){ hs.textContent = `Готово ${hd} из 3 частей`; hs.classList.toggle('complete', hd===3); }
  if(hp) hp.textContent = `Done: ${hd} / 3 parts`;
}

/* ---------- Warm-up ---------- */
function warmupSentence(item, answers){
  const result = answers?.result || '…';
  const reason = answers?.reason || '…';
  const start = state.warmup.easy
    ? `If you put ${item.item} ${item.place},`
    : `What happens if you put ${item.item} ${item.place}? If you put ${item.item} ${item.place},`;
  return `${start} ${result} because ${reason}${reason.endsWith('.')?'':'.'}`;
}
function ensureWarmupOrder(item){
  if(!state.warmup.optionOrder[item.id]){
    state.warmup.optionOrder[item.id] = {results:shuffle(item.results), reasons:shuffle(item.reasons)};
  }
}
function renderWarmup(){
  const idx = Math.min(state.warmup.index, SGE.warmupItems.length-1);
  const item = SGE.warmupItems[idx];
  ensureWarmupOrder(item);
  const ans = state.warmup.answers[item.id] || {};
  const order = state.warmup.optionOrder[item.id];
  const solved = !!state.warmup.correct[item.id];
  $('#easyMode').checked = !!state.warmup.easy;
  $('#warmupSteps').innerHTML = SGE.warmupItems.map((x,i)=>`
    <button type="button" class="warmup-dot ${i===idx?'active':''} ${state.warmup.correct[x.id]?'solved':''}" data-warmup-index="${i}" aria-label="Эксперимент ${i+1}">${state.warmup.correct[x.id]?'✓':(i+1)}</button>`).join('');
  const starter = state.warmup.easy
    ? `<div class="sentence-preview" style="margin-top:0">If you put ${esc(item.item)} ${esc(item.place)}, …</div>` : '';
  const resultOpts = ['', ...order.results].map(r=>`<option value="${esc(r)}" ${ans.result===r?'selected':''}>${r?esc(r):'Choose the result…'}</option>`).join('');
  const reasonOpts = ['', ...order.reasons].map(r=>`<option value="${esc(r)}" ${ans.reason===r?'selected':''}>${r?esc(r):'Choose because…'}</option>`).join('');
  $('#warmupCard').innerHTML = `<article class="experiment-card">
    <div class="experiment-number">Christmas experiment ${idx+1} / 8 ${solved?'· solved':''}</div>
    <h3>${esc(item.item)}</h3>
    <div class="question-en">What happens if you put ${esc(item.item)} ${esc(item.place)}?</div>
    ${starter}
    <div class="sentence-builder">
      <div><label class="field-label" for="warmupResult">Result · что происходит?</label>
        <select class="select-input ${solved?'field-success':''}" id="warmupResult">${resultOpts}</select></div>
      <div><label class="field-label" for="warmupReason">Reason · почему?</label>
        <select class="select-input ${solved?'field-success':''}" id="warmupReason">${reasonOpts}</select></div>
    </div>
    <div class="sentence-preview" id="warmupPreview">${esc(warmupSentence(item,ans))}</div>
    <div class="experiment-actions">
      <button type="button" class="btn btn-dark" id="checkWarmup">Проверить предложение</button>
      <button type="button" class="btn btn-outline btn-small" id="speakWarmup">Озвучить</button>
      <span class="feedback ${solved?'good':''}" id="warmupFeedback">${solved?'Верно! Прочитай полное предложение вслух.':'Выбери результат и причину.'}</span>
    </div>
    <div id="warmupWhy"></div>
  </article>`;
}
function checkWarmup(){
  const item = SGE.warmupItems[state.warmup.index];
  const ans = state.warmup.answers[item.id] || {};
  state.warmup.attempts[item.id] = (state.warmup.attempts[item.id]||0)+1;
  if(!ans.result || !ans.reason){ toast('Выбери и результат, и объяснение because.','bad'); save(); return; }
  const resultOK = ans.result === item.correctResult;
  const reasonOK = ans.reason === item.correctReason;
  $('#warmupResult').classList.toggle('field-error', !resultOK);
  $('#warmupResult').classList.toggle('field-success', resultOK);
  $('#warmupReason').classList.toggle('field-error', !reasonOK);
  $('#warmupReason').classList.toggle('field-success', reasonOK);
  const why = $('#warmupWhy');
  if(resultOK && reasonOK){
    state.warmup.correct[item.id] = true;
    $('#warmupFeedback').textContent = 'Верно! Zero Conditional и объяснение точные.';
    $('#warmupFeedback').className = 'feedback good';
    why.innerHTML = `<div class="why good">Потому что так происходит всегда: ${esc(item.correctResult)} — и причина ${esc(item.correctReason)}.</div>`;
    toast('Улика записана. Теперь скажи предложение вслух.','good');
  }else{
    delete state.warmup.correct[item.id];
    $('#warmupFeedback').textContent = !resultOK ? 'Проверь результат. Что реально происходит с предметом?' : 'Результат верный. Теперь найди научную причину после because.';
    $('#warmupFeedback').className = 'feedback bad';
    why.innerHTML = `<div class="why bad">${esc(!resultOK ? item.whyWrongResult : item.whyWrongReason)}</div>`;
  }
  save(); renderProgress();
}

function renderChipBuilder(container, parts, groups, prefix){
  const used = new Set(parts);
  const banks = Object.entries(groups).map(([key, list])=>{
    return `<div class="bank" data-bank="${esc(key)}">${list.map(t=>`<button type="button" class="chip ${used.has(t)?'used':''}" data-add-part="${esc(prefix)}" data-part="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
  }).join('');
  const built = parts.length
    ? parts.map((t,i)=>`<span class="chip">${esc(t)}</span>`).join(' ')
    : '<span style="color:#3d4a45">Нажми на фразы, чтобы собрать предложение.</span>';
  container.innerHTML = `${banks}<div class="built-line" id="${prefix}Line">${built}</div>
    <div class="experiment-actions">
      <button type="button" class="btn btn-ghost btn-small" data-undo-part="${esc(prefix)}">Убрать последнее</button>
      <button type="button" class="btn btn-ghost btn-small" data-clear-part="${esc(prefix)}">Очистить</button>
    </div>`;
}
function renderCustom(){
  const box = $('#customBuilders');
  const g = {
    starters:SGE.customBank.starters, objects:SGE.customBank.objects, places:SGE.customBank.places,
    results:SGE.customBank.results, reasons:SGE.customBank.reasons
  };
  box.innerHTML = [0,1].map(i=>`<div class="experiment-card" id="customBox${i}"><div class="field-label">My experiment ${i+1}</div><div class="custom-slot" data-custom="${i}"></div></div>`).join('');
  [0,1].forEach(i=>{
    renderChipBuilder(box.querySelector(`[data-custom="${i}"]`), state.warmup.customParts[i], g, 'custom'+i);
  });
}
function renderReflection(){
  const box = $('#reflectionBuilders');
  box.innerHTML = `<div class="experiment-card"><label class="field-label">1. Which Christmas object always sinks in your experiment? Explain with because.</label><div data-ref="0"></div></div>
    <div class="experiment-card"><label class="field-label">2. Invent an object that floats at first and then sinks. What happens and why?</label><div data-ref="1"></div></div>`;
  renderChipBuilder(box.querySelector('[data-ref="0"]'), state.warmup.reflectionParts[0], {p:SGE.reflectionBanks.r1}, 'ref0');
  renderChipBuilder(box.querySelector('[data-ref="1"]'), state.warmup.reflectionParts[1], {p:SGE.reflectionBanks.r2}, 'ref1');
}
function getParts(prefix){
  if(prefix==='custom0') return state.warmup.customParts[0];
  if(prefix==='custom1') return state.warmup.customParts[1];
  if(prefix==='ref0') return state.warmup.reflectionParts[0];
  if(prefix==='ref1') return state.warmup.reflectionParts[1];
  return null;
}
function zeroStructure(text){
  const t = text.trim(), lower = t.toLowerCase(), issues=[];
  if(!/\bif\b/.test(lower)) issues.push('добавь if');
  if(!/\bbecause\b/.test(lower)) issues.push('добавь because');
  if(/\bwill\b/.test(lower)) issues.push('убери will');
  if(wordCount(t)<8) issues.push('напиши полное предложение');
  return {valid:issues.length===0, issues};
}
function checkCustom(){
  const results = state.warmup.customParts.map(p => zeroStructure(p.join(' ')+ (p.length?'.':'')));
  const ok = results.every(x=>x.valid);
  $('#customFeedback').textContent = ok
    ? 'Оба предложения имеют структуру Zero Conditional. Прочитай их вслух!'
    : results.map((r,i)=> r.valid ? `№${i+1}: готово` : `№${i+1}: ${r.issues.join(', ')}`).join(' · ');
  $('#customFeedback').className = 'feedback '+(ok?'good':'bad');
}

/* ---------- Diagrams / settle ---------- */
function waterChart(prefix='settle'){
  const bars = [['bath','Bath','80 l',82,'#4b8491'],['shower','Shower','30–34 l',39,'#60989b'],['dishwasher','Dishwasher','≈12 l',20,'#779b86'],['washing','Washing machine','60–80 l',76,'#4b7766']];
  return `<div class="chart-title">WATER USE AT HOME · litres per use</div>
    <div class="water-chart">${bars.map(([id,label,val,h,c])=>`
      <button type="button" class="water-bar ${state.settle.active===id&&prefix==='settle'?'active':''}" data-${prefix}-fact="${id}" style="--h:${h}%;--bar:${c}" aria-label="${label}: ${val}">
        <span class="bar-value">${val}</span><span class="bar-fill"></span><span class="bar-label">${label}</span>
      </button>`).join('')}</div>`;
}
function riverMap(prefix='settle'){
  const active = id => state.settle.active===id && prefix==='settle' ? 'active' : '';
  return `<div class="chart-title">THE YANGTZE · course and facts</div>
    <div class="river-map"><svg viewBox="0 0 450 250" role="img" aria-label="Схематичная карта течения Янцзы по Китаю">
      <path d="M35 60 82 26 145 35 180 18 224 40 276 30 328 56 374 48 420 88 401 141 420 184 362 219 291 207 239 231 186 209 131 219 83 183 42 148Z" fill="#9faa68" stroke="#65764c" stroke-width="2"/>
      <path d="M73 92Q111 70 143 107T208 121T268 141T326 153T392 181" fill="none" stroke="#3698ad" stroke-width="13" stroke-linecap="round"/>
      <path d="M73 92Q111 70 143 107T208 121T268 141T326 153T392 181" fill="none" stroke="#b8e4df" stroke-width="2"/>
      <text x="215" y="77" text-anchor="middle" font-family="Roboto Slab, Georgia, serif" font-weight="700" font-size="17" fill="#1c3a2e">CHINA</text>
      <text x="25" y="61" font-size="10" fill="#1c3a2e">Tibetan Plateau</text>
      <text x="337" y="211" font-size="10" fill="#12323a">East China Sea</text>
      <g class="map-point ${active('china')}" data-${prefix}-fact="china" role="button" tabindex="0" aria-label="China location"><circle cx="215" cy="87" r="9" fill="#d1a947" stroke="#fff1b9" stroke-width="2"/><text x="215" y="109" text-anchor="middle" font-size="9" fill="#1c3a2e">LOCATION</text></g>
      <g class="map-point ${active('length')}" data-${prefix}-fact="length" role="button" tabindex="0" aria-label="Length 6300 kilometres"><circle cx="257" cy="105" r="9" fill="#d1a947" stroke="#fff1b9" stroke-width="2"/><text x="257" y="88" text-anchor="middle" font-size="9" fill="#1c3a2e">≈6,300 km</text></g>
      <g class="map-point ${active('asia')}" data-${prefix}-fact="asia" role="button" tabindex="0" aria-label="Longest river in Asia"><circle cx="187" cy="164" r="9" fill="#d1a947" stroke="#fff1b9" stroke-width="2"/><text x="178" y="186" text-anchor="middle" font-size="9" fill="#1c3a2e">LONGEST IN ASIA</text></g>
      <g class="map-point ${active('mouth')}" data-${prefix}-fact="mouth" role="button" tabindex="0" aria-label="East China Sea"><circle cx="392" cy="181" r="9" fill="#d1a947" stroke="#fff1b9" stroke-width="2"/></g>
      <g fill="#5a3e12" aria-hidden="true"><circle cx="153" cy="114" r="3"/><circle cx="221" cy="127" r="3"/><circle cx="282" cy="147" r="3"/><circle cx="341" cy="162" r="3"/></g>
    </svg></div>`;
}
function renderSettle(){
  const item = SGE.settleItems.find(x=>x.id===state.settle.active) || SGE.settleItems[0];
  state.settle.chart = item.chart;
  $$('#settleTabs .diagram-tab').forEach(b=>b.classList.toggle('active', b.dataset.chart===item.chart));
  $('#settleDiagram').innerHTML = item.chart==='water' ? waterChart() : riverMap();
  const solvedCount = Object.keys(state.settle.solved).length;
  $('#settlingSnow').style.setProperty('--snow', `${Math.max(8, 62-solvedCount*7)}%`);
  $('#settlingSnow').style.opacity = String(Math.max(.08, .72-solvedCount*.085));
  if(!state.settle.optionOrder[item.id]) state.settle.optionOrder[item.id] = shuffle(item.options);
  const opts = state.settle.optionOrder[item.id];
  const val = state.settle.answers[item.id] || '';
  const solved = !!state.settle.solved[item.id];
  $('#factScanner').innerHTML = `<h3>Fact scanner</h3>
    <p>Выбрано: ${esc(item.source)}</p>
    <div class="fact-prompt">${esc(item.before)} <strong>${solved?esc(item.answers[0]):'_____'}</strong> ${esc(item.after)}</div>
    <p class="field-label">Выбери пропущенные данные</p>
    <div class="option-grid">${opts.map(o=>`<button type="button" class="option-btn ${val===o?'selected':''} ${solved&&item.answers.map(norm).includes(norm(o))?'correct':''}" data-settle-opt="${esc(o)}" ${solved?'disabled':''}>${esc(o)}</button>`).join('')}</div>
    <div class="experiment-actions">
      <button type="button" class="btn btn-dark" id="checkSettle" ${solved?'disabled':''}>Осадить снег</button>
      <button type="button" class="text-button" id="settleHint">Подсказка</button>
      <button type="button" class="text-button" id="nextUnsettled">Следующий факт</button>
    </div>
    <div class="feedback ${solved?'good':''}" id="settleFeedback">${solved?'Факт сохранён в записной книжке.':'Выбери данные по подписи на диаграмме.'}</div>
    <div id="settleWhy"></div>`;
  $('#factLog').innerHTML = SGE.settleItems.filter(x=>state.settle.solved[x.id]).map(x=>`<li>${esc(x.fact)}</li>`).join('') || '<li class="empty-log">Пока пусто. Выбери первую улику на диаграмме.</li>';
}
function checkSettle(){
  const item = SGE.settleItems.find(x=>x.id===state.settle.active);
  const val = state.settle.answers[item.id] || '';
  state.settle.attempts[item.id] = (state.settle.attempts[item.id]||0)+1;
  const why = $('#settleWhy');
  if(item.answers.map(norm).includes(norm(val))){
    state.settle.solved[item.id] = true;
    save(); toast('Снег оседает: точный факт записан!','good');
    renderSettle(); renderProgress();
    if(why) why.innerHTML = `<div class="why good">${esc(item.why)}</div>`;
  }else{
    const fb = $('#settleFeedback');
    if(fb){ fb.textContent = 'Пока не совпадает с диаграммой. Сверь подпись и выбери ещё раз.'; fb.className='feedback bad'; }
    if(why) why.innerHTML = `<div class="why bad">${esc(item.why)}</div>`;
    save();
  }
}

/* ---------- Evidence ---------- */
function renderEvidence(filterIds=null){
  const list = filterIds ? SGE.evidenceItems.filter(x=>filterIds.includes(x.id)) : SGE.evidenceItems;
  $('#evidenceGrid').innerHTML = list.map(item=>{
    const ans = state.evidence.answers[item.id];
    const checked = state.evidence.checked[item.id];
    const attempted = (state.evidence.attempts[item.id]||0)>0;
    const cls = checked===true?'correct':(attempted?'incorrect':'');
    const why = attempted ? `<div class="evidence-explain">${esc(item.explain)}</div><div class="why ${checked?'good':'bad'}">${esc(item.why)}${checked?'':' Исправь ответ, если он неверный.'}</div>` : '';
    return `<article class="evidence-card ${cls}">
      <div class="evidence-meta"><span>Evidence ${String(SGE.evidenceItems.indexOf(item)+1).padStart(2,'0')}</span><span>${esc(item.topic)}</span></div>
      <div class="evidence-statement">${esc(item.statement)}</div>
      <div class="tf-actions">
        <button type="button" class="tf-btn true ${ans===true?'selected':''}" data-evidence="${item.id}" data-value="true">TRUE</button>
        <button type="button" class="tf-btn false ${ans===false?'selected':''}" data-evidence="${item.id}" data-value="false">FALSE</button>
      </div>${why}
    </article>`;
  }).join('');
}
function answerEvidence(id, value){
  const item = SGE.evidenceItems.find(x=>x.id===id);
  const answer = value==='true';
  state.evidence.answers[id] = answer;
  state.evidence.attempts[id] = (state.evidence.attempts[id]||0)+1;
  if(answer===item.answer){
    state.evidence.checked[id] = true;
    delete state.evidence.mistakes[id];
    toast('Улика подтверждена.','good');
  }else{
    state.evidence.checked[id] = false;
    state.evidence.mistakes[id] = true;
    toast('Это противоречит диаграмме. Прочитай объяснение и исправь.','bad');
  }
  if(SGE.evidenceItems.every(x=>state.evidence.checked[x.id]===true) && SGE.evidenceItems.every(x=>(state.evidence.attempts[x.id]||0)===1) && !state.bonuses.perfect){
    state.bonuses.perfect = true;
    toast('Дополнительная отметка: все улики с первой попытки!','good');
  }
  save(); renderEvidence(); renderProgress();
}

/* ---------- Report ---------- */
function ensureReportBank(topic){
  if(!Array.isArray(state.report.bankOrder[topic]) || !state.report.bankOrder[topic].length){
    state.report.bankOrder[topic] = shuffle(reportBankItems(topic).map(x=>x.id));
  }
}
function renderReport(){
  const topic = state.report.topic;
  ensureReportBank(topic);
  const items = reportBankItems(topic);
  const byId = Object.fromEntries(items.map(x=>[x.id,x]));
  const order = state.report.orders[topic] || [];
  $('#reportTopic').value = topic;
  $$('[data-report-mode]').forEach(b=>b.classList.toggle('active', b.dataset.reportMode===state.report.mode));
  $('#buildReport').classList.toggle('hidden', state.report.mode!=='build');
  $('#writeReport').classList.toggle('hidden', state.report.mode!=='write');
  if(state.report.mode==='build'){
    const bankHtml = state.report.bankOrder[topic].map(id=>{
      if(order.includes(id)) return '';
      const it = byId[id]; if(!it) return '';
      return `<button type="button" class="sentence-chip" data-add-sentence="${id}">${esc(it.text)}</button>`;
    }).join('') || '<p class="feedback good">Все карточки из банка уже в отчёте. Проверь, не попала ли туда ловушка.</p>';
    $('#sentenceBank').innerHTML = bankHtml;
    $('#reportSequence').innerHTML = order.map((id,pos)=>{
      const it = byId[id]; if(!it) return '';
      return `<div class="sentence-chip" data-report-pos="${pos}" data-sentence-id="${id}">
        <span class="chip-num">${pos+1}</span><span>${esc(it.text)}</span>
        <span class="sequence-actions">
          <button type="button" data-move="-1" data-pos="${pos}" aria-label="Переместить вверх">↑</button>
          <button type="button" data-move="1" data-pos="${pos}" aria-label="Переместить вниз">↓</button>
          <button type="button" data-remove-sentence="${pos}" aria-label="Убрать">×</button>
        </span>
      </div>`;
    }).join('') || '<p class="feedback">Нажимай на предложения слева в нужном порядке.</p>';
  }else{
    renderWriteBank();
  }
}
function renderWriteBank(){
  const used = new Set(state.report.written);
  $('#writeBank').innerHTML = SGE.writeBank.map(t=>`<button type="button" class="chip ${used.has(t)?'used':''}" data-add-written="${esc(t)}">${esc(t)}</button>`).join('');
  $('#writtenBuilt').innerHTML = state.report.written.length
    ? state.report.written.map(t=>`<div>${esc(t)}</div>`).join('')
    : '<span style="color:#3d4a45">Нажми на фразы, чтобы собрать отчёт.</span>';
  renderWrittenStats();
}
function writtenText(arr){ return (arr||[]).join(' '); }
function validateFactual(text, phrases){
  const count = sentenceCount(text);
  const numberMentions = (text.match(/\d+(?:[,.]\d+)?/g)||[]).length;
  const knownFigure = /\b80\b|30\s*[–-]\s*34|\b12\b|60\s*[–-]\s*80|6[,. ]?300/i.test(text);
  const riverData = numberMentions>=1 && /Yangtze/i.test(text) && /China/i.test(text) && knownFigure;
  const opinion = /\b(i think|i believe|in my opinion|beautiful|terrible|my favourite|i like|i love)\b/i.test(text);
  const falseFact = (phrases||[]).some(p => SGE.writeFalse.includes(p));
  const enough = count>=6 && count<=8;
  const hasNumbers = (numberMentions>=2 && knownFigure) || riverData;
  const hasEnding = /in conclusion|overall|the (diagram|map) shows/i.test(text);
  return {count, enough, hasNumbers, noOpinion:!opinion && !falseFact, hasEnding, valid:enough && hasNumbers && !opinion && !falseFact};
}
function renderWrittenStats(){
  const text = writtenText(state.report.written);
  const v = validateFactual(text, state.report.written);
  $('#writtenSentences').textContent = v.count;
  $('#writtenWords').textContent = wordCount(text);
  $('#writingRules').innerHTML = `
    <span class="rule-pill ${v.enough?'pass':'fail'}">${v.enough?'✓':'○'} 6–8 предложений</span>
    <span class="rule-pill ${v.hasNumbers?'pass':'fail'}">${v.hasNumbers?'✓':'○'} Точные данные</span>
    <span class="rule-pill ${v.noOpinion?'pass':'fail'}">${v.noOpinion?'✓':'○'} Без мнений и ложных фактов</span>
    <span class="rule-pill ${v.hasEnding?'pass':''}">${v.hasEnding?'✓':'○'} Нейтральный вывод</span>`;
}
function checkOrder(){
  const topic = state.report.topic;
  const items = reportBankItems(topic);
  const byId = Object.fromEntries(items.map(x=>[x.id,x]));
  const order = state.report.orders[topic] || [];
  const chips = $$('#reportSequence .sentence-chip');
  const expected = SGE.reportSentences[topic];
  let firstWrong = -1;
  if(order.length !== expected.length) firstWrong = order.length < expected.length ? order.length : 0;
  else{
    for(let i=0;i<order.length;i++){
      const it = byId[order[i]];
      if(!it || it.kind!=='real' || it.index!==i){ firstWrong=i; break; }
    }
  }
  chips.forEach((el,pos)=>{
    const it = byId[order[pos]];
    const ok = it && it.kind==='real' && it.index===pos;
    el.classList.toggle('slot-right', ok);
    el.classList.toggle('slot-wrong', !ok);
  });
  if(firstWrong===-1){
    state.report.complete = true;
    $('#orderFeedback').textContent = 'Отлично! Тема, факты, сравнения и вывод стоят в логичном порядке, ловушек нет.';
    $('#orderFeedback').className = 'feedback good';
    toast('Отчёт собран. Теперь подтверди его источники!','good');
  }else{
    state.report.complete = false;
    const it = byId[order[firstWrong]];
    let msg = `Проверь предложение №${firstWrong+1}.`;
    if(!order.length) msg = 'Добавь верные предложения из банка.';
    else if(it && it.kind==='distractor') msg = `Предложение №${firstWrong+1} — ловушка: мнение или неверный факт. Убери его.`;
    else if(firstWrong===0) msg = 'Сначала назови тему отчёта.';
    else if(order.length===expected.length && firstWrong===expected.length-1) msg = 'Нейтральный вывод должен быть в конце.';
    else if(order.length!==expected.length) msg = `В верном отчёте ровно ${expected.length} предложений. Ловушки оставь в банке.`;
    else msg = `Проверь предложение №${firstWrong+1}. Сначала факты, затем сравнения, в конце вывод.`;
    $('#orderFeedback').textContent = msg;
    $('#orderFeedback').className = 'feedback bad';
  }
  save(); renderProgress();
}
function checkWritten(){
  const v = validateFactual(writtenText(state.report.written), state.report.written);
  state.report.complete = !!v.valid;
  $('#writtenFeedback').textContent = v.valid
    ? 'Отчёт принят: объём, данные и нейтральный тон подходят, ловушек нет.'
    : (!v.enough?'Нужно 6–8 законченных предложений.':!v.hasNumbers?'Добавь точные числа с диаграммы.':'Убери мнения и неверные факты (I think, beautiful, Indian Ocean и т.п.).');
  $('#writtenFeedback').className = 'feedback '+(v.valid?'good':'bad');
  save(); renderWrittenStats(); renderProgress();
}

/* ---------- Verify ---------- */
function renderVerify(){
  let idx = state.verify.active;
  if(idx<0 || idx>=SGE.verifyItems.length) idx = 0;
  const item = SGE.verifyItems[idx];
  const isSolved = item.bonus ? !!state.verify.bonusSolved[item.id] : !!state.verify.solved[item.id];
  const shaken = !!state.verify.shaken;
  $('#verifyQuestion').innerHTML = `<div class="experiment-number">Fact ${idx+1} / 8 ${item.bonus?'· bonus':''}</div>
    <h3>Where is it on the diagram?</h3>
    <blockquote>${esc(item.fact)}</blockquote>
    <p>${isSolved?'Источник подтверждён.':'Укажи источник справа. Можно назвать его вслух: “It is on the …”.'}</p>
    ${isSolved?`<div class="notice good">Подтверждено: ${esc(item.label)}</div>`:''}`;
  const waterSources = [['bath','Bath','80 litres'],['shower','Shower','30–34 litres'],['dishwasher','Dishwasher','about 12 litres'],['washing','Washing machine','60–80 litres']];
  const riverSources = [['location','Country label','CHINA'],['length','Length marker','≈6,300 km'],['start','Source marker','Tibetan Plateau'],['sea','Mouth marker','East China Sea']];
  const sources = item.chart==='water' ? waterSources : riverSources;
  $('#sourceDiagram').innerHTML = `<h3 style="font-family:var(--font-display);color:var(--ink);margin:0 0 8px">${item.chart==='water'?'WATER AT HOME · choose a column':'THE YANGTZE · choose a map marker'}</h3>
    <div class="source-grid">${sources.map(([id,title,sub])=>`<button type="button" class="source-button" data-source="${id}" ${isSolved?'disabled':''}><strong>${esc(title)}</strong>${shaken?'':esc(sub)}</button>`).join('')}</div>`;
  $('#verifyFactsNav').innerHTML = SGE.verifyItems.map((x,i)=>{
    const solved = x.bonus ? state.verify.bonusSolved[x.id] : state.verify.solved[x.id];
    return `<button type="button" class="verify-dot ${i===idx?'active':''} ${solved?'solved':''}" data-verify-index="${i}" aria-label="Факт ${i+1}${solved?', подтверждён':''}">${solved?'★':(i+1)}</button>`;
  }).join('');
  const v6 = SGE.verifyItems.filter(x=>!x.bonus && state.verify.solved[x.id]).length;
  const bonusDone = SGE.verifyItems.filter(x=>x.bonus).every(x=>state.verify.bonusSolved[x.id]);
  $('#bonusVerifyNotice').className = 'notice '+(state.bonuses.river?'good':'');
  $('#bonusVerifyNotice').textContent = bonusDone
    ? 'Бонусный уровень пройден: источник и устье Янцзы подтверждены.'
    : (v6===6 ? 'Бонусные факты 7 и 8 тоже открыты: источник и устье Янцзы.' : 'Факты 7 и 8 — бонус про течение Янцзы. Их можно решить в любой момент.');
  $('#shakeHint').textContent = shaken ? 'Подписи с цифрами скрыты. Выбери источник по памяти или встряхни шар ещё раз, чтобы вернуть подписи.' : 'Кнопка «Встряхнуть шар» прячет цифры на кнопках источника.';
}
function verifySource(source, button){
  const item = SGE.verifyItems[state.verify.active];
  if(!item) return;
  state.verify.attempts[item.id] = (state.verify.attempts[item.id]||0)+1;
  if(source===item.source){
    if(item.bonus) state.verify.bonusSolved[item.id] = true;
    else state.verify.solved[item.id] = true;
    button.classList.add('correct-flash');
    if(SGE.verifyItems.filter(x=>x.bonus).every(x=>state.verify.bonusSolved[x.id]) && !state.bonuses.river){
      state.bonuses.river = true;
      toast('Дополнительная отметка за карту Янцзы!','good');
    }else{
      toast(item.bonus ? 'Дополнительная улика подтверждена!' : 'Источник верный.','good');
    }
    save(); renderProgress();
    setTimeout(()=>{
      const next = SGE.verifyItems.findIndex(x => x.bonus ? !state.verify.bonusSolved[x.id] : !state.verify.solved[x.id]);
      if(next>=0) state.verify.active = next;
      save(); renderVerify();
    }, 500);
  }else{
    button.classList.add('wrong-flash');
    setTimeout(()=>button.classList.remove('wrong-flash'), 650);
    toast('Эта часть диаграммы доказывает другой факт. Сверь подпись.','bad');
    save();
  }
}

/* ---------- Speaking ---------- */
function sourcePhrases(){
  if(state.report.mode==='write' && state.report.written.length) return state.report.written.slice();
  const topic = state.report.topic;
  const items = reportBankItems(topic);
  const byId = Object.fromEntries(items.map(x=>[x.id,x]));
  const order = state.report.orders[topic]||[];
  const expected = SGE.reportSentences[topic];
  if(order.length===expected.length && order.every((id,i)=>byId[id] && byId[id].kind==='real' && byId[id].index===i)){
    return expected.slice();
  }
  return [];
}
function renderSpeaking(){
  const used = new Set(state.speaking.report);
  $('#finalBank').innerHTML = SGE.writeBank.map(t=>`<button type="button" class="chip ${used.has(t)?'used':''}" data-add-final="${esc(t)}">${esc(t)}</button>`).join('');
  $('#finalBuilt').innerHTML = state.speaking.report.length
    ? state.speaking.report.map(t=>`<div>${esc(t)}</div>`).join('')
    : '<span style="color:#3d4a45">Нажми на фразы или перенеси отчёт из этапа 4.</span>';
  const text = writtenText(state.speaking.report);
  const v = validateFactual(text, state.speaking.report);
  $('#finalSentences').textContent = v.count;
  $('#finalWords').textContent = wordCount(text);
  $('#finalValidity').textContent = v.valid ? 'Объём подходит' : v.count<6 ? 'Нужно ещё предложения' : v.count>8 ? 'Сократи до 8 предложений' : 'Добавь точные числа и убери ловушки';
  const sentences = state.speaking.report;
  const pos = Math.min(state.speaking.teleprompter, Math.max(0, sentences.length-1));
  $('#teleprompter').textContent = sentences.length ? `${pos+1}/${sentences.length} · ${sentences[pos]}` : 'Сначала собери 6–8 предложений в отчёте выше.';
}
function saveFinal(){
  const v = validateFactual(writtenText(state.speaking.report), state.speaking.report);
  if(v.valid){
    state.speaking.complete = true;
    $('#finalFeedback').textContent = 'Отчёт принят: 6–8 предложений, числовые данные, нейтральный тон.';
    $('#finalFeedback').className = 'feedback good';
    toast('Отчёт детектива сдан! Теперь его можно зачитать.','good');
  }else{
    state.speaking.complete = false;
    $('#finalFeedback').textContent = !v.enough ? 'Нужно ровно 6–8 законченных предложений.' : !v.hasNumbers ? 'Добавь хотя бы два точных числа с диаграммы.' : 'Убери мнения и неверные факты.';
    $('#finalFeedback').className = 'feedback bad';
  }
  save(); renderProgress(); renderSpeaking();
}

/* ---------- Homework ---------- */
function homeworkDone(){
  const h1 = SGE.hw1.every(x => state.homework.hw1ok[x.id]);
  const h2 = SGE.hw2.every(x => state.homework.hw2ok[x.id]);
  const h3 = !!state.homework.hw3ok;
  return [h1,h2,h3].filter(Boolean).length;
}
function renderHomework(){
  $('#hw1Grid').innerHTML = SGE.hw1.map((item,i)=>{
    const ans = state.homework.hw1[item.id];
    const ok = state.homework.hw1ok[item.id];
    const tried = ans!=null;
    return `<article class="evidence-card ${ok?'correct':(tried?'incorrect':'')}">
      <div class="evidence-meta">Item ${i+1}</div>
      <div class="evidence-statement">${esc(item.statement)}</div>
      <div class="tf-actions">
        <button type="button" class="tf-btn ${ans==='fact'?'selected true':''}" data-hw1="${item.id}" data-value="fact">FACT</button>
        <button type="button" class="tf-btn ${ans==='opinion'?'selected false':''}" data-hw1="${item.id}" data-value="opinion">OPINION</button>
      </div>
      ${tried?`<div class="why ${ok?'good':'bad'}">${esc(item.why)}</div>`:''}
    </article>`;
  }).join('');
  $('#hw2Grid').innerHTML = SGE.hw2.map((item,i)=>{
    if(!state.homework.hw2Order) state.homework.hw2Order = {};
    if(!state.homework.hw2Order[item.id]) state.homework.hw2Order[item.id] = shuffle(item.options);
    const opts = state.homework.hw2Order[item.id];
    const ans = state.homework.hw2[item.id];
    const ok = state.homework.hw2ok[item.id];
    const tried = ans!=null;
    return `<article class="experiment-card">
      <div class="experiment-number">Sentence ${i+1} / 8</div>
      <p class="question-en">${esc(item.prompt)}</p>
      <div class="option-grid">${opts.map(o=>`<button type="button" class="option-btn ${ans===o?'selected':''} ${ok&&o===item.answer?'correct':''} ${tried&&ans===o&&!ok?'wrong':''}" data-hw2="${item.id}" data-value="${esc(o)}">${esc(o)}</button>`).join('')}</div>
      ${tried?`<div class="why ${ok?'good':'bad'}">${esc(item.why)}</div>`:''}
    </article>`;
  }).join('');
  if(!Array.isArray(state.homework.hw3Bank) || !state.homework.hw3Bank.length){
    state.homework.hw3Bank = shuffle(SGE.hw3.correctOrder.concat(SGE.hw3.distractors));
  }
  const chosen = state.homework.hw3 || [];
  $('#hw3Bank').innerHTML = state.homework.hw3Bank.map(t=> chosen.includes(t)?'':`<button type="button" class="sentence-chip" data-hw3-add="${esc(t)}">${esc(t)}</button>`).join('') || '<p class="feedback">Все фразы уже в заметке. Проверь ловушки.</p>';
  $('#hw3Seq').innerHTML = chosen.map((t,pos)=>`<div class="sentence-chip" data-hw3-pos="${pos}">
    <span class="chip-num">${pos+1}</span><span>${esc(t)}</span>
    <span class="sequence-actions">
      <button type="button" data-hw3-move="-1" data-pos="${pos}" aria-label="Up">↑</button>
      <button type="button" data-hw3-move="1" data-pos="${pos}" aria-label="Down">↓</button>
      <button type="button" data-hw3-remove="${pos}" aria-label="Remove">×</button>
    </span></div>`).join('') || '<p class="feedback">Tap the four factual sentences in order.</p>';
  renderProgress();
}
function checkHw3(){
  const expected = SGE.hw3.correctOrder;
  const got = state.homework.hw3 || [];
  const chips = $$('#hw3Seq .sentence-chip');
  const ok = got.length===expected.length && got.every((t,i)=>t===expected[i]);
  chips.forEach((el,i)=> {
    const right = got[i]===expected[i];
    el.classList.toggle('slot-right', right);
    el.classList.toggle('slot-wrong', !right);
  });
  state.homework.hw3ok = ok;
  if(ok){
    $('#hw3Feedback').textContent = 'Yes! The note is clear, factual and in a good order.';
    $('#hw3Feedback').className = 'feedback good';
  }else{
    const hasDist = got.some(t=>SGE.hw3.distractors.includes(t));
    $('#hw3Feedback').textContent = hasDist
      ? 'Leave the opinion and the sentence with will in the bank.'
      : 'Use all four factual sentences, in this order: what you investigated, what you found, what you confirmed, and a short conclusion.';
    $('#hw3Feedback').className = 'feedback bad';
  }
  save(); renderProgress();
}

/* ---------- Ending ---------- */
function renderEnding(){
  const n = starTotal();
  const done = classComplete();
  const codeReady = n===6;
  const report = state.speaking.report.length ? state.speaking.report.join(' ') : sourcePhrases().join(' ');
  $('#finalContent').innerHTML = `
    <div class="certificate">
      <picture>
        <source type="image/webp" srcset="images/hero.webp">
        <img src="images/hero.jpg" alt="Постер The Snow Globe Evidence: детектив, снежные шары и бланк на шесть звёзд.">
      </picture>
      <div class="eyebrow">Junior Detective Bureau · ${codeReady?'Case closed':'Case in progress'}</div>
      <h2 id="finalTitle">The Detective’s Secret Report</h2>
      <div class="cert-sub">The Snow Globe Evidence · Water Facts</div>
      <div class="star-row">${MISSIONS.map((id,i)=>`<span class="star-circle ${done[id]?'earned':''}">${done[id]?'★':(i+1)}</span>`).join('')}</div>
      ${codeReady
        ? `<div class="code-box"><div class="kicker">Ending code</div><div class="code">${esc(SGE.CODE)}</div><p style="margin-top:8px;color:var(--cream)">Запиши код: все шесть звёзд на бланке зажжены, факты пойманы.</p></div>
           <p>Младший детектив поймал факты, проверил их по диаграммам и собрал точный отчёт. Снег может снова скрыть улики, но отчёт сохранён.</p>`
        : `<div class="locked-note"><strong>Код ещё скрыт под снегом.</strong> Он откроется, когда зажгутся все шесть звёзд классной работы (лаборатория, факты, улики, отчёт, источники и финальный текст). Сейчас горит ${n} из 6. Домашку для кода сдавать не нужно — её можно доделать позже.</div>`}
      ${report?`<div class="final-report-paper experiment-card" style="text-align:left"><h3 style="font-family:var(--font-display);margin:0 0 8px">Final factual report</h3><div>${esc(report)}</div></div>`:''}
      <div class="reflection-lab" style="text-align:left">
        <h3>Короткая рефлексия</h3>
        <p class="reflect-q">1. Что в этом деле было самым полезным?</p>
        <div class="bank" id="reflect1">
          ${['Факты на диаграмме','Zero Conditional без will','Сборка отчёта без мнений'].map(t=>`<button type="button" class="chip ${state.reflect.q1===t?'selected':''}" style="${state.reflect.q1===t?'border-color:#2f6a4d;background:#d7eadc':''}" data-reflect="q1" data-value="${esc(t)}">${esc(t)}</button>`).join('')}
        </div>
        <p class="reflect-q">2. Что возьмёшь в следующий английский текст?</p>
        <div class="bank" id="reflect2">
          ${['Точные числа и единицы','Никакого I think','Present Simple и because'].map(t=>`<button type="button" class="chip ${state.reflect.q2===t?'selected':''}" style="${state.reflect.q2===t?'border-color:#2f6a4d;background:#d7eadc':''}" data-reflect="q2" data-value="${esc(t)}">${esc(t)}</button>`).join('')}
        </div>
      </div>
    </div>`;
}

/* ---------- Rapid bonus ---------- */
let rapid = {active:false,time:60,score:0,answered:0,current:null,timer:null};
function startRapid(){
  clearInterval(rapid.timer);
  rapid = {active:true,time:60,score:0,answered:0,current:null,timer:null};
  $('#rapidTimer').textContent = '01:00';
  nextRapid();
  rapid.timer = setInterval(()=>{
    rapid.time--;
    $('#rapidTimer').textContent = formatTime(rapid.time);
    if(rapid.time<=0) endRapid();
  },1000);
}
function nextRapid(){
  if(!rapid.active) return;
  rapid.current = SGE.evidenceItems[Math.floor(Math.random()*SGE.evidenceItems.length)];
  $('#rapidGame').innerHTML = `<div class="eyebrow">Score ${rapid.score} · Answers ${rapid.answered}</div>
    <div class="rapid-question">${esc(rapid.current.statement)}</div>
    <div class="rapid-actions">
      <button type="button" class="btn btn-dark" data-rapid="true">TRUE</button>
      <button type="button" class="btn btn-outline" data-rapid="false">FALSE</button>
    </div>`;
}
function answerRapid(value){
  if(!rapid.active) return;
  rapid.answered++;
  if((value==='true')===rapid.current.answer) rapid.score++;
  else rapid.score = Math.max(0, rapid.score-1);
  nextRapid();
}
function endRapid(){
  if(!rapid.active) return;
  rapid.active = false;
  clearInterval(rapid.timer);
  state.rapidBest = Math.max(state.rapidBest, rapid.score);
  if(rapid.score>=6 && !state.bonuses.rapid){ state.bonuses.rapid = true; toast('Дополнительная отметка за скорость!','good'); }
  save(); renderProgress();
  $('#rapidTimer').textContent = '00:00';
  $('#rapidGame').innerHTML = `<h3 style="font-family:var(--font-display);color:var(--ink)">Время вышло!</h3>
    <p>Верных очков: <strong>${rapid.score}</strong> · ответов: ${rapid.answered}<br>Лучший результат: ${state.rapidBest}</p>
    <button type="button" class="btn btn-gold" id="restartRapid">Ещё одна попытка</button>`;
}

/* ---------- TTS ---------- */
function pickVoice(){
  const voices = speechSynthesis.getVoices() || [];
  return voices.find(v=>/^en-GB/i.test(v.lang) && /female|woman|samantha|serena|libby|mais|sonia/i.test(v.name))
    || voices.find(v=>/^en-GB/i.test(v.lang))
    || voices.find(v=>/^en/i.test(v.lang))
    || null;
}
function speak(text){
  if(!('speechSynthesis' in window)){ toast('Озвучка не поддерживается браузером. Прочитай текст вслух самостоятельно.','bad'); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(String(text||'').replace(/…/g,''));
  u.lang = 'en-GB';
  u.rate = 0.86;
  const voice = pickVoice();
  if(voice) u.voice = voice;
  speechSynthesis.speak(u);
}
if('speechSynthesis' in window) speechSynthesis.addEventListener('voiceschanged', ()=>{});

/* ---------- Timer: click only ---------- */
function updateTimer(){
  $('#timerValue').textContent = formatTime(state.elapsed);
  const btn = $('#timerToggle');
  btn.textContent = !state.elapsed && !state.timerRunning ? 'Запустить таймер' : state.timerRunning ? 'Пауза' : 'Продолжить';
}
setInterval(()=>{
  if(state.timerRunning && !document.hidden){
    state.elapsed++;
    if(state.elapsed%5===0) save();
    updateTimer();
    if(state.elapsed===2700) toast('45 минут прошло. Можно закрывать дело.','good');
  }
},1000);

/* ---------- Snow ---------- */
function makeSnow(){
  const count = matchMedia('(max-width:560px)').matches ? 18 : 36;
  $('#snowField').innerHTML = Array.from({length:count},(_,i)=>
    `<i class="snowflake" style="left:${(i*37)%100}%;width:${2+i%4}px;height:${2+i%4}px;animation-duration:${8+i%9}s;animation-delay:-${i%12}s;--drift:${(i%2?-1:1)*(20+i%50)}px;opacity:${.25+(i%6)*.1}"></i>`
  ).join('');
}

/* ---------- Events ---------- */
function openDialog(id, rule){
  const dialog = $('#'+id);
  if(!dialog) return;
  dialog.showModal();
  document.body.classList.add('modal-open');
  if(rule) switchRule(rule);
  if(id==='bonusDialog' && $('#rapidBest')) $('#rapidBest').textContent = `Лучший результат: ${state.rapidBest}`;
}
function closeDialog(dialog){
  dialog?.close();
}
function switchRule(id){
  $$('[data-rule-tab]').forEach(b=>b.classList.toggle('active', b.dataset.ruleTab===id));
  $$('[data-rule-card]').forEach(c=>c.classList.toggle('active', c.dataset.ruleCard===id));
}

document.addEventListener('click', e=>{
  const open = e.target.closest('[data-open]');
  if(open){ openDialog(open.dataset.open, open.dataset.rule); return; }

  if(e.target.closest('[data-close]')){
    closeDialog(e.target.closest('dialog'));
    return;
  }

  const go = e.target.closest('[data-go],[data-next]');
  if(go){ showMission(go.dataset.go || go.dataset.next); return; }

  const tab = e.target.closest('[data-mission]');
  if(tab){ showMission(tab.dataset.mission); return; }

  const wi = e.target.closest('[data-warmup-index]');
  if(wi){ state.warmup.index = +wi.dataset.warmupIndex; save(); renderWarmup(); return; }

  const addPart = e.target.closest('[data-add-part]');
  if(addPart){
    const parts = getParts(addPart.dataset.addPart);
    if(parts){ parts.push(addPart.dataset.part); save(); renderCustom(); renderReflection(); }
    return;
  }
  const undoPart = e.target.closest('[data-undo-part]');
  if(undoPart){ const p=getParts(undoPart.dataset.undoPart); if(p){ p.pop(); save(); renderCustom(); renderReflection(); } return; }
  const clearPart = e.target.closest('[data-clear-part]');
  if(clearPart){ const p=getParts(clearPart.dataset.clearPart); if(p){ p.length=0; save(); renderCustom(); renderReflection(); } return; }

  const chartTab = e.target.closest('[data-chart]');
  if(chartTab){
    const next = SGE.settleItems.find(x=>x.chart===chartTab.dataset.chart && !state.settle.solved[x.id]) || SGE.settleItems.find(x=>x.chart===chartTab.dataset.chart);
    state.settle.active = next.id; state.settle.chart = next.chart; save(); renderSettle(); return;
  }
  const sf = e.target.closest('[data-settle-fact]');
  if(sf){ state.settle.active = sf.dataset.settleFact; save(); renderSettle(); return; }
  const so = e.target.closest('[data-settle-opt]');
  if(so){ state.settle.answers[state.settle.active] = so.dataset.settleOpt; save(); renderSettle(); return; }

  const ev = e.target.closest('[data-evidence]');
  if(ev){ answerEvidence(ev.dataset.evidence, ev.dataset.value); return; }

  const add = e.target.closest('[data-add-sentence]');
  if(add){ state.report.orders[state.report.topic].push(add.dataset.addSentence); state.report.complete=false; save(); renderReport(); renderProgress(); return; }
  const rem = e.target.closest('[data-remove-sentence]');
  if(rem){ state.report.orders[state.report.topic].splice(+rem.dataset.removeSentence,1); state.report.complete=false; save(); renderReport(); renderProgress(); return; }
  const move = e.target.closest('[data-move]');
  if(move){
    const pos=+move.dataset.pos, to=pos+ +move.dataset.move, order=state.report.orders[state.report.topic];
    if(to>=0 && to<order.length){ [order[pos],order[to]]=[order[to],order[pos]]; state.report.complete=false; save(); renderReport(); renderProgress(); }
    return;
  }
  const rm = e.target.closest('[data-report-mode]');
  if(rm){ state.report.mode = rm.dataset.reportMode; save(); renderReport(); return; }
  const aw = e.target.closest('[data-add-written]');
  if(aw){ state.report.written.push(aw.dataset.addWritten); state.report.complete=false; save(); renderWriteBank(); renderProgress(); return; }

  const source = e.target.closest('[data-source]');
  if(source){ verifySource(source.dataset.source, source); return; }
  const vi = e.target.closest('[data-verify-index]');
  if(vi){ state.verify.active = +vi.dataset.verifyIndex; save(); renderVerify(); return; }

  const af = e.target.closest('[data-add-final]');
  if(af){ state.speaking.report.push(af.dataset.addFinal); state.speaking.complete=false; save(); renderSpeaking(); renderProgress(); return; }

  const hw1 = e.target.closest('[data-hw1]');
  if(hw1){
    const item = SGE.hw1.find(x=>x.id===hw1.dataset.hw1);
    state.homework.hw1[item.id] = hw1.dataset.value;
    state.homework.hw1ok[item.id] = hw1.dataset.value===item.answer;
    save(); renderHomework(); return;
  }
  const hw2 = e.target.closest('[data-hw2]');
  if(hw2){
    const item = SGE.hw2.find(x=>x.id===hw2.dataset.hw2);
    state.homework.hw2[item.id] = hw2.dataset.value;
    state.homework.hw2ok[item.id] = hw2.dataset.value===item.answer;
    save(); renderHomework(); return;
  }
  const h3a = e.target.closest('[data-hw3-add]');
  if(h3a){ state.homework.hw3.push(h3a.dataset.hw3Add); state.homework.hw3ok=false; save(); renderHomework(); return; }
  const h3r = e.target.closest('[data-hw3-remove]');
  if(h3r){ state.homework.hw3.splice(+h3r.dataset.hw3Remove,1); state.homework.hw3ok=false; save(); renderHomework(); return; }
  const h3m = e.target.closest('[data-hw3-move]');
  if(h3m){
    const pos=+h3m.dataset.pos, to=pos+ +h3m.dataset.hw3Move, order=state.homework.hw3;
    if(to>=0 && to<order.length){ [order[pos],order[to]]=[order[to],order[pos]]; state.homework.hw3ok=false; save(); renderHomework(); }
    return;
  }

  const ref = e.target.closest('[data-reflect]');
  if(ref){ state.reflect[ref.dataset.reflect] = ref.dataset.value; save(); renderEnding(); return; }

  const rt = e.target.closest('[data-rule-tab]');
  if(rt){ switchRule(rt.dataset.ruleTab); return; }
  const rv = e.target.closest('[data-rapid]');
  if(rv){ answerRapid(rv.dataset.rapid); return; }
  if(e.target.closest('#startRapid') || e.target.closest('#restartRapid')){ startRapid(); return; }

  if(e.target.closest('#checkWarmup')){ checkWarmup(); return; }
  if(e.target.closest('#speakWarmup')){
    const item=SGE.warmupItems[state.warmup.index];
    speak(warmupSentence(item, state.warmup.answers[item.id]||{})); return;
  }
  if(e.target.closest('#checkCustom')){ checkCustom(); return; }
  if(e.target.closest('#speakCustom')){ speak(state.warmup.customParts.map(p=>p.join(' ')+'.').join(' ')); return; }
  if(e.target.closest('#checkSettle')){ checkSettle(); return; }
  if(e.target.closest('#settleHint')){
    const item=SGE.settleItems.find(x=>x.id===state.settle.active);
    $('#settleFeedback').textContent = item.hint; $('#settleFeedback').className='feedback'; return;
  }
  if(e.target.closest('#nextUnsettled')){
    const next=SGE.settleItems.find(x=>!state.settle.solved[x.id]) || SGE.settleItems[(SGE.settleItems.findIndex(x=>x.id===state.settle.active)+1)%8];
    state.settle.active=next.id; save(); renderSettle(); return;
  }
  if(e.target.closest('#reviewMistakes')){
    const ids=Object.keys(state.evidence.mistakes);
    if(!ids.length){ $('#reviewFeedback').textContent='Ошибок для повторения нет.'; return; }
    renderEvidence(ids);
    $('#reviewFeedback').textContent=`Показаны карточки для повторения: ${ids.length}.`;
    return;
  }
  if(e.target.closest('#checkOrder')){ checkOrder(); return; }
  if(e.target.closest('#shuffleSentences')){
    const topic=state.report.topic;
    state.report.orders[topic]=[];
    state.report.bankOrder[topic]=shuffle(reportBankItems(topic).map(x=>x.id));
    state.report.complete=false; save(); renderReport(); renderProgress(); return;
  }
  if(e.target.closest('#checkWritten')){ checkWritten(); return; }
  if(e.target.closest('#speakWritten')){ speak(writtenText(state.report.written)); return; }
  if(e.target.closest('#undoWritten')){ state.report.written.pop(); state.report.complete=false; save(); renderWriteBank(); renderProgress(); return; }
  if(e.target.closest('#clearWritten')){ state.report.written=[]; state.report.complete=false; save(); renderWriteBank(); renderProgress(); return; }
  if(e.target.closest('#shakeGlobe')){
    state.verify.shaken = !state.verify.shaken;
    $('#shakeScene').classList.remove('shake-on');
    void $('#shakeScene').offsetWidth;
    $('#shakeScene').classList.add('shake-on');
    save(); renderVerify();
    toast(state.verify.shaken ? 'Шар встряхнут! Подписи с цифрами скрыты.' : 'Подписи снова видны.','good');
    return;
  }
  if(e.target.closest('#loadReport')){
    const phrases = sourcePhrases();
    if(!phrases.length){ toast('Сначала заверши отчёт в этапе 4.','bad'); return; }
    state.speaking.report = phrases.slice();
    state.speaking.complete = false;
    save(); renderSpeaking(); renderProgress();
    toast('Отчёт перенесён в редактор.','good'); return;
  }
  if(e.target.closest('#listenReport')){ speak(writtenText(state.speaking.report)); return; }
  if(e.target.closest('#saveFinalReport')){ saveFinal(); return; }
  if(e.target.closest('#undoFinal')){ state.speaking.report.pop(); state.speaking.complete=false; save(); renderSpeaking(); renderProgress(); return; }
  if(e.target.closest('#clearFinal')){ state.speaking.report=[]; state.speaking.complete=false; save(); renderSpeaking(); renderProgress(); return; }
  if(e.target.closest('#nextSentence')){
    const count=state.speaking.report.length;
    state.speaking.teleprompter = count ? (state.speaking.teleprompter+1)%count : 0;
    save(); renderSpeaking(); return;
  }
  if(e.target.closest('#speakPrompt')){
    const sentences=state.speaking.report;
    if(sentences[state.speaking.teleprompter]) speak(sentences[state.speaking.teleprompter]);
    return;
  }
  if(e.target.closest('#checkHw3')){ checkHw3(); return; }
  if(e.target.closest('#shuffleHw3')){
    state.homework.hw3=[]; state.homework.hw3ok=false;
    state.homework.hw3Bank=shuffle(SGE.hw3.correctOrder.concat(SGE.hw3.distractors));
    save(); renderHomework(); return;
  }
  if(e.target.closest('#timerToggle')){ state.timerRunning=!state.timerRunning; save(); updateTimer(); return; }
  if(e.target.closest('#confirmReset')){
    resetting=true;
    try{ speechSynthesis.cancel(); }catch(err){}
    clearInterval(rapid.timer);
    localStorage.removeItem(STORAGE);
    location.reload();
    return;
  }
});

document.addEventListener('change', e=>{
  if(e.target.matches('#warmupResult, #warmupReason')){
    const item=SGE.warmupItems[state.warmup.index];
    state.warmup.answers[item.id] = {result:$('#warmupResult').value, reason:$('#warmupReason').value};
    delete state.warmup.correct[item.id];
    save();
    $('#warmupPreview').textContent = warmupSentence(item, state.warmup.answers[item.id]);
    $('#warmupFeedback').textContent = 'Ответ изменён — нажми «Проверить предложение».';
    $('#warmupFeedback').className = 'feedback';
    const why=$('#warmupWhy'); if(why) why.innerHTML='';
    renderProgress();
  }
  if(e.target.matches('#easyMode')){ state.warmup.easy=e.target.checked; save(); renderWarmup(); }
  if(e.target.matches('#reportTopic')){
    state.report.topic=e.target.value; state.report.complete=false; save(); renderReport(); renderProgress();
  }
});

document.addEventListener('keydown', e=>{
  if((e.key==='Enter'||e.key===' ') && e.target.matches('.map-point')){
    e.preventDefault();
    state.settle.active = e.target.dataset.settleFact;
    save(); renderSettle();
  }
});

$$('dialog').forEach(d=>{
  d.addEventListener('close', ()=>{
    document.body.classList.remove('modal-open');
    if(d.id==='bonusDialog') endRapid();
  });
  d.addEventListener('click', e=>{
    if(e.target!==d) return;
    const top = document.elementFromPoint(e.clientX, e.clientY);
    if(top && top.closest('[data-close]')){ d.close(); return; }
    if(!top || !top.closest('.modal')) d.close();
  });
});

window.addEventListener('beforeunload', ()=>{ if(!resetting) save(); });

makeSnow();
syncStickyNav();
updateTimer();
renderWarmup();
renderCustom();
renderReflection();
renderSettle();
renderEvidence();
renderReport();
renderVerify();
renderSpeaking();
renderHomework();
renderProgress();
showMission(state.activeMission || 'warmup', false);
