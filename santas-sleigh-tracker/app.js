"use strict";

const TCK = "tutorcall-santas-sleigh-tracker-v1";
const TCCODE = "SST-THREE-BELLS";

const PLACES = {
  supermarket:{n:"the supermarket",i:"🛒"}, bookshop:{n:"the bookshop",i:"📖"},
  trainstation:{n:"the train station",i:"🚂"}, hospital:{n:"the hospital",i:"🏥"},
  bank:{n:"the bank",i:"🏦"}, park:{n:"the park",i:"🌳"},
  busstop:{n:"the bus stop",i:"🚌"}, zoo:{n:"the zoo",i:"🦁"},
  library:{n:"the library",i:"📚"}, pool:{n:"the swimming pool",i:"🏊"},
  shoppingcentre:{n:"the shopping centre",i:"🛍️"}, cafe:{n:"the café",i:"☕"}
};

/* Routes follow the course-book audio (AS3 CD1 Track 30), not the Arena invented wording. */
const ROUTES = {
  daisy:{
    name:"Aunt Daisy", short:"Aunt Daisy", key:"daisy", color:"var(--path-red)",
    img:"images/daisy.jpg", verb:"she was", parkIdx:0, parkName:"the park next to the bank",
    stops:["supermarket","bookshop","trainstation","hospital","bank","park"],
    labels:["the supermarket","the bookshop","the train station","the hospital","the bank","the park next to the bank"],
    seq:["Yesterday","Then","Then","Then","Then","And then"],
    seqAccept:[["Yesterday","First"],["Then"],["Then"],["Then"],["Then"],["And then","Then","Finally"]]
  },
  ella:{
    name:"Ella & Flo", short:"Ella and Flo", key:"ella", color:"var(--path-green)",
    img:"images/ella.jpg", img2:"images/flo.jpg", verb:"they were", parkIdx:1, parkName:"the park next to the shopping centre",
    stops:["busstop","zoo","library","pool","shoppingcentre","park"],
    labels:["the bus stop","the zoo","the library","the swimming pool","the shopping centre","the park next to the shopping centre"],
    seq:["First","Then","After that","Next","Then","After that"],
    seqAccept:[["First"],["Then"],["After that"],["Next"],["Then"],["After that","And after that"]]
  },
  narrator:{
    name:"The narrator", short:"the narrator", key:"narrator", color:"var(--path-gold)",
    img:"images/narrator.jpg", verb:"I was", parkIdx:2, parkName:"the park next to the zoo",
    stops:["supermarket","bookshop","cafe","library","zoo","park"],
    labels:["the supermarket","the bookshop","the café","the library","the zoo","the park next to the zoo"],
    seq:["In the morning","Then","In the afternoon","Then","After that","And after that"],
    seqAccept:[["In the morning","First"],["Then"],["In the afternoon","After that"],["Then"],["After that"],["And after that","After that","Finally"]]
  }
};
const PARKS = ["the park next to the bank","the park next to the shopping centre","the park next to the zoo"];
const M1_BANK = ["bank","supermarket","park","hospital","trainstation","bookshop","cafe","zoo","busstop"];
const M2 = [
  {t:"they were at the bus stop.", c:"First", why:"В записи первое слово — First."},
  {t:"they were at the zoo.", c:"Then", why:"После автобусной остановки в записи звучит Then."},
  {t:"they were at the library.", c:"After that", why:"В записи: After that they were at the library. (не Next)"},
  {t:"they were at the swimming pool.", c:"Next", why:"В записи: Next they were at the swimming pool."},
  {t:"they were at the shopping centre.", c:"Then", why:"Перед парком в записи снова Then."},
  {t:"they were at the park next to the shopping centre.", c:"After that", why:"В записи: And after that they were at the park next to the shopping centre."}
];
const M2_OPTS = ["First","Then","After that","Next","Finally"];
const M3_TILES = ["zoo","cafe","supermarket","park","library","bookshop","hospital","busstop","pool"];
const WW = [
  {t:"In the morning, I ______ at the supermarket.", c:"was", why:"I (один человек) → was. В записи: In the morning, I was at the supermarket."},
  {t:"And after the zoo, we ______ in that park.", c:"were", why:"we (двое и больше) → were. В записи: we were in that park."}
];
const HW1 = [
  {pre:"Aunt Daisy was at the supermarket. She", post:"at the park.", wrong:"were", correct:"was", why:"She — один человек, поэтому was."},
  {pre:"Ella and Flo went out this morning. They", post:"at the zoo.", wrong:"was", correct:"were", why:"They — двое, поэтому were."},
  {pre:"I walked past the bookshop. I", post:"at the café.", wrong:"were", correct:"was", why:"I → was."},
  {pre:"The cousins stayed for hot chocolate. We", post:"at the library.", wrong:"was", correct:"were", why:"We → were."},
  {pre:"Grandpa stopped on his walk. He", post:"at the hospital first.", wrong:"were", correct:"was", why:"He → was."},
  {pre:"You know all the routes, don't you? You", post:"at the swimming pool.", wrong:"was", correct:"were", why:"You всегда were."}
];
const HW2_SEQ = ["First","Then","After that","Next","Then","Finally"];
const HW2_SUBJ = [{k:"I",label:"I (me)",verb:0},{k:"she",label:"Aunt Daisy (she)",verb:0},{k:"they",label:"Ella & Flo (they)",verb:1}];
const HW2_PL = ["supermarket","bookshop","cafe","library","zoo","pool","shoppingcentre","park"];
const HW3 = [
  {t:"First she was at the supermarket. Then she was at the…", o:["the bookshop","the hospital","the bank"], c:"the bookshop"},
  {t:"Then she was at the bookshop. Next she was at the…", o:["the bank","the train station","the zoo"], c:"the train station"},
  {t:"First they were at the bus stop. Then they were at the…", o:["the library","the zoo","the park"], c:"the zoo"},
  {t:"After that they were at the library. Next they were at the…", o:["the shopping centre","the swimming pool","the zoo"], c:"the swimming pool"},
  {t:"In the morning I was at the supermarket. Then I was at the…", o:["the café","the zoo","the bookshop"], c:"the bookshop"},
  {t:"After that I was at the café. Next I was at the…", o:["the zoo","the park","the library"], c:"the library"}
];
const SEGMENTS = {
  all:[0, 111.5],
  daisy:[11.5, 44.0],
  ella:[44.5, 78.5],
  narrator:[78.5, 111.5]
};
const REPORT_BANK = [
  "Yesterday","First","Then","After that","Next","In the morning","In the afternoon",
  "And then","And after that","Finally",
  "I was","she was","they were","we were",
  "at the supermarket","at the bookshop","at the train station","at the hospital","at the bank",
  "at the bus stop","at the zoo","at the library","at the swimming pool","at the shopping centre","at the café",
  "at the park next to the bank","at the park next to the shopping centre","at the park next to the zoo",
  "We are safe, Santa!","I am safe, Santa!",
  "he were","they was","must to be"
];

function shuffle(arr){
  const z=[...arr];
  for(let i=z.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[z[i],z[j]]=[z[j],z[i]];}
  return z;
}

function defaultState(){
  return {
    missions:{
      daisy:{placed:[],park:null,done:false},
      ella:{answers:{},park:null,done:false},
      narrator:{order:[],ww:[null,null],park:null,done:false}
    },
    final:{route:null, lines:["","","","","","",""], parks:{daisy:null,ella:null,narrator:null}, done:false},
    hw:{repair:{}, build:{subject:null, sents:[{v:null,p:null},{v:null,p:null},{v:null,p:null},{v:null,p:null},{v:null,p:null},{v:null,p:null}]}, next:{}},
    m1Bank:shuffle(M1_BANK),
    m2Opts:M2.map(()=>shuffle(M2_OPTS)),
    m3Tiles:shuffle(M3_TILES),
    wwOpts:WW.map(()=>shuffle(["was","were"])),
    hw1Opts:HW1.map(it=>shuffle([it.correct,it.wrong])),
    hw3Opts:HW3.map(it=>shuffle(it.o))
  };
}

function loadState(){
  const d=defaultState();
  try{
    const r=localStorage.getItem(TCK);
    if(!r) return d;
    const p=JSON.parse(r);
    d.missions={...d.missions,...(p.missions||{})};
    Object.keys(d.missions).forEach(k=>{d.missions[k]={...d.missions[k],...((p.missions||{})[k]||{})};});
    d.final={...d.final,...(p.final||{})};
    if(!Array.isArray(d.final.lines)||d.final.lines.length!==7) d.final.lines=["","","","","","",""];
    d.hw={...d.hw,...(p.hw||{})};
    d.hw.build={...d.hw.build,...((p.hw||{}).build||{})};
    if(!Array.isArray(d.hw.build.sents)||d.hw.build.sents.length!==6) d.hw.build.sents=defaultState().hw.build.sents;
    if(Array.isArray(p.m1Bank)&&p.m1Bank.length===M1_BANK.length) d.m1Bank=p.m1Bank;
    if(Array.isArray(p.m2Opts)&&p.m2Opts.length===M2.length) d.m2Opts=p.m2Opts;
    if(Array.isArray(p.m3Tiles)&&p.m3Tiles.length===M3_TILES.length) d.m3Tiles=p.m3Tiles;
    if(Array.isArray(p.wwOpts)&&p.wwOpts.length===WW.length) d.wwOpts=p.wwOpts;
    if(Array.isArray(p.hw1Opts)&&p.hw1Opts.length===HW1.length) d.hw1Opts=p.hw1Opts;
    if(Array.isArray(p.hw3Opts)&&p.hw3Opts.length===HW3.length) d.hw3Opts=p.hw3Opts;
  }catch(e){}
  return d;
}
let S=loadState();
function save(){try{localStorage.setItem(TCK, JSON.stringify(S));}catch(e){}}

const $=(s,c=document)=>c.querySelector(s);
const $$=(s,c=document)=>Array.from(c.querySelectorAll(s));
let toastTimer=null;
function toast(msg,ic){
  const t=$("#toast"); if(!t) return;
  $("#toastTx").innerHTML=msg; $("#toastIc").textContent=ic||"🔔";
  t.classList.add("show"); clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>t.classList.remove("show"), 2800);
}
function shake(el){if(!el)return;el.classList.remove("wrong");void el.offsetWidth;el.classList.add("wrong");setTimeout(()=>el.classList.remove("wrong"),500);}
const doneCount=()=>["daisy","ella","narrator"].filter(r=>S.missions[r].done).length;
const allRoutesDone=()=>doneCount()===3;

/* ===== audio ===== */
let segEnd=null, segName=null;
function track(){return $("#track");}
function stopAudio(){
  const a=track();
  if(a){try{a.pause();}catch(e){}}
  segEnd=null; segName=null;
  try{window.speechSynthesis&&window.speechSynthesis.cancel();}catch(e){}
  $$(".seg-btns .btn").forEach(b=>b.classList.remove("btn-gold"));
}
function playSeg(name){
  const a=track(); if(!a) return;
  const [start,end]=SEGMENTS[name];
  if(segName===name && !a.paused){a.pause();segEnd=null;segName=null;return;}
  stopAudio();
  segEnd=end; segName=name;
  const go=()=>{try{a.currentTime=start;}catch(e){} a.play().catch(()=>{});};
  if(a.readyState>=1) go(); else a.addEventListener("loadedmetadata", go, {once:true});
  const btn=$(`.seg-btns [data-seg="${name}"]`);
  if(btn) btn.classList.add("btn-gold");
}
function onTime(){
  const a=track();
  if(segEnd!=null && a && a.currentTime>=segEnd-0.05){a.pause();segEnd=null;segName=null;$$(".seg-btns .btn").forEach(b=>b.classList.remove("btn-gold"));}
}
function speak(text){
  try{
    window.speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text);
    u.lang="en-GB"; u.rate=0.85;
    window.speechSynthesis.speak(u);
  }catch(e){}
}

/* ===== HUD ===== */
function renderHUD(){
  const n=doneCount(), pct=Math.round(n/3*100);
  $("#hudClarityBar").style.width=pct+"%";
  $("#hudClarityPct").textContent=pct+"%";
  ["daisy","ella","narrator"].forEach((r,i)=>$("#bell"+i).classList.toggle("on", S.missions[r].done));
}
function renderBoard(){
  const rows={daisy:["#bc-daisy","Mission 1"],ella:["#bc-ella","Mission 2"],narrator:["#bc-narrator","Mission 3"]};
  Object.keys(rows).forEach(r=>{
    const m=S.missions[r], el=$(rows[r][0]);
    if(m.done){el.className="st ok";el.textContent="✅ Restored — bell ringing!";}
    else {el.className="st wip";el.textContent="🔧 Ready — open any time";}
  });
  badge("#mb-daisy", S.missions.daisy.done?"Done ✅":"Open", S.missions.daisy.done?"done":"ready");
  badge("#mb-ella", S.missions.ella.done?"Done ✅":"Open", S.missions.ella.done?"done":"ready");
  badge("#mb-narrator", S.missions.narrator.done?"Done ✅":"Open", S.missions.narrator.done?"done":"ready");
  badge("#mb-final", S.final.done?"Report sent 📜":(allRoutesDone()?"Open — write it!":"Open — you can start"), S.final.done?"done":"ready");
}
function badge(id,text,cls){const e=$(id); if(!e)return; e.textContent=text; e.className="m-badge "+(cls||"");}

function parkQHTML(route){
  const R=ROUTES[route];
  return `<div class="park-q"><p class="park-q-title">📡 Santa asks: <b>Which park was ${R.short} in?</b></p>
    <div class="park-opts">${PARKS.map((p,i)=>`<button class="park-opt" data-action="park" data-route="${route}" data-idx="${i}">🌳 ${p}</button>`).join("")}</div></div>`;
}
function parkBadgeHTML(route){
  const R=ROUTES[route];
  return `<div class="park-badge">🔔 <b>${R.name}</b> finished in <b>${R.parkName}</b>.</div>`;
}
function afterParkAnswer(route){
  const R=ROUTES[route];
  S.missions[route].park=R.parkIdx; S.missions[route].done=true; save();
  renderAll();
  toast(`Bell earned! <b>${R.name}</b> finished in ${R.parkName}.`,"🔔");
}

/* ===== M1 ===== */
let selM1=null;
function renderM1(){
  const m=S.missions.daisy;
  const left=S.m1Bank.filter(id=>!m.placed.includes(id));
  $("#m1-bank").innerHTML='<span class="lab">📦 Place cards (some do not belong on Daisy\'s route)</span>'+
    left.map(id=>`<button class="chip ${selM1===id?"sel":""}" data-action="chip" data-id="${id}" draggable="true" data-drag="${id}">${PLACES[id].i} ${PLACES[id].n}</button>`).join("");
  $("#m1-slots").innerHTML=ROUTES.daisy.stops.map((id,i)=>{
    const filled=m.placed[i]===id;
    return `<button class="slot ${filled?"filled":""}" data-action="slot" data-idx="${i}"><span class="slot-num">${i+1}</span>${filled?(PLACES[id].i+" "+PLACES[id].n):""}</button>`;
  }).join("");
  const box=$("#m1-park");
  if(m.done) box.innerHTML=parkBadgeHTML("daisy");
  else if(m.placed.filter(Boolean).length===6) box.innerHTML=parkQHTML("daisy");
  else box.innerHTML=`<p class="hint" style="margin-top:12px">Listen to Aunt Daisy's part, then put the six places on the line in order.</p>`;
  $("#m1-done").classList.toggle("show", m.done);
}
function placeM1(idx, id){
  const m=S.missions.daisy; if(m.done) return;
  const want=ROUTES.daisy.stops[idx];
  if(m.placed[idx]===want) return;
  if(id!==want){
    shake(document.querySelector('.chip[data-id="'+id+'"]'));
    toast("Почему: это не место №"+(idx+1)+" у Дейзи. Послушай аудио ещё раз.","🚦");
    return;
  }
  m.placed[idx]=want; selM1=null; save(); renderM1();
  const cnt=m.placed.filter(Boolean).length;
  if(cnt===6) toast("All six places are on the line! Now — which park was Aunt Daisy in?","📡");
  else toast(`Yes! ${ROUTES.daisy.seq[idx]} she was at ${ROUTES.daisy.labels[idx]}.`,"✅");
}

/* ===== M2 ===== */
function renderM2(){
  const m=S.missions.ella;
  $("#m2-rows").innerHTML=M2.map((s,i)=>{
    const done=m.answers[i]!==undefined;
    const why=done?`<span class="why">${m.answers[i]===s.c?"":"Почему: "}${s.why}</span>`:"";
    return `<div class="srow"><span class="snum">${i+1}</span>
      <p class="stext">${done?`<span class="seq-w">${s.c}</span>`:'<span class="blank">______</span>'} ${s.t}${why}</p>
      <span class="opts">${S.m2Opts[i].map(o=>{
        const cls=done?(o===s.c?"lock":"dim"):"";
        return `<button class="chip ${cls}" data-action="seq" data-idx="${i}" data-val="${o}" ${done?"disabled":""}>${o}</button>`;
      }).join("")}</span></div>`;
  }).join("");
  const box=$("#m2-park");
  if(m.done) box.innerHTML=parkBadgeHTML("ella");
  else if(Object.keys(m.answers).length===6) box.innerHTML=parkQHTML("ella");
  else box.innerHTML=`<p class="hint">Choose the sequence word from the audio for all six sentences, then answer the park question.</p>`;
  $("#m2-done").classList.toggle("show", m.done);
}

/* ===== M3 ===== */
function renderM3(){
  const m=S.missions.narrator;
  $("#m3-tiles").innerHTML=S.m3Tiles.map(id=>{
    const pos=m.order.indexOf(id); const got=pos>-1;
    return `<button class="ptile ${got?"got":""}" data-action="ptile" data-id="${id}">${PLACES[id].i} ${PLACES[id].n}${got?`<span class="ptile-pos">${pos+1}</span>`:""}</button>`;
  }).join("");
  const wwOpen=m.order.length===6;
  $("#m3-ww").hidden=!wwOpen;
  if(wwOpen){
    WW.forEach((q,qi)=>{
      const done=m.ww[qi]!==null;
      const why=done?`<span class="why">${m.ww[qi]===q.c?"":"Почему: "}${q.why}</span>`:"";
      $("#m3-ww"+qi).innerHTML=`<span class="snum">${qi+1}</span><p class="stext">${q.t.replace("______", done?`<span class="seq-w">${q.c}</span>`:'<span class="blank">______</span>')}${why}</p>
        <span class="opts">${S.wwOpts[qi].map(o=>{
          const cls=done?(o===q.c?"lock":"dim"):"";
          return `<button class="chip ${cls}" data-action="ww" data-q="${qi}" data-val="${o}" ${done?"disabled":""}>${o}</button>`;
        }).join("")}</span>`;
    });
  }
  const box=$("#m3-park");
  const ready=m.order.length===6 && m.ww[0]!==null && m.ww[1]!==null;
  if(m.done) box.innerHTML=parkBadgeHTML("narrator");
  else if(ready) box.innerHTML=parkQHTML("narrator");
  else if(m.order.length===6) box.innerHTML=`<p class="hint">Now fix the two was/were sentences from the audio.</p>`;
  else box.innerHTML=`<p class="hint">Listen to part 3, then tap the six places in the order you hear (some tiles are distractors).</p>`;
  $("#m3-done").classList.toggle("show", m.done);
}

/* ===== FINAL ===== */
function renderFinal(){
  const f=S.final;
  $("#fin-pick").innerHTML=Object.keys(ROUTES).map(r=>{
    const R=ROUTES[r];
    return `<button class="pick ${f.route===r?"sel":""}" data-action="pickroute" data-route="${r}">
      <img src="${R.img}" alt="${R.name}">${R.name}<small>${r==="daisy"?"the red route":r==="ella"?"the green route":"the gold route"}</small></button>`;
  }).join("");
  const rep=$("#fin-report");
  if(!f.route){rep.innerHTML=`<p class="hint">Choose a route. Then build 6 sentences and a closing line from the phrase bank — do not copy a ready-made report.</p>`;}
  else{
    const R=ROUTES[f.route];
    const labels=["1","2","3","4","5","6","Closing"];
    rep.innerHTML=`<p class="hint">Build ${R.name}'s report. Use the audio wording. Tap chips to add words, then you can edit the line.</p>
      <div class="phrase-bank">${REPORT_BANK.map(w=>`<button type="button" class="chip" data-action="bankadd" data-val="${w.replace(/"/g,"&quot;")}">${w}</button>`).join("")}</div>
      ${labels.map((lab,i)=>`<div class="rep-line"><span class="lab">${lab}</span>
        <textarea data-action="repline" data-idx="${i}" rows="2" placeholder="Write sentence ${i+1}…">${f.lines[i]||""}</textarea>
        <button class="btn btn-ghost" data-action="ttslines" data-idx="${i}" type="button">🔊 Listen</button>
      </div>`).join("")}`;
  }
  $("#fin-parks").innerHTML=Object.keys(ROUTES).map(r=>{
    const chosen=f.parks[r];
    return `<div class="fp-row" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0">
      <span class="who"><img src="${ROUTES[r].img}" alt="" style="width:36px;height:46px;object-fit:cover;vertical-align:middle;border-radius:6px"> ${ROUTES[r].name}</span>
      ${PARKS.map((p,i)=>`<button class="fp-park ${chosen===i?"lock":""}" data-action="fpark" data-route="${r}" data-idx="${i}" ${chosen===i?"disabled":""}>${p}</button>`).join("")}
    </div>`;
  }).join("");
  const ok=finalOk();
  const box=$("#fin-done");
  if(f.done){
    box.innerHTML=`<div class="finale-box solved"><h3 class="banner-title">Report sent to the North Pole</h3>
      <p>Santa says: “Well done, Path Tracker! The sleigh will fly perfectly tomorrow night.”</p>
      <p>Рефлексия: когда ты ставишь <b>was</b>, а когда <b>were</b>? Какое слово порядка (First / Then / After that / Next) тебе больше всего помогло?</p>
      <span class="ending-code">${TCCODE}</span></div>`;
  } else if(allRoutesDone()){
    box.innerHTML=`<div class="finale-box"><p>Код появится, когда доклад будет собран и все три парка названы верно.</p></div>`;
  } else {
    box.innerHTML=`<div class="finale-box"><p>Можно писать доклад уже сейчас. Колокольчики за миссии загорятся, когда маршруты будут восстановлены.</p></div>`;
  }
}
function norm(s){return (s||"").toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();}
function lineHas(line, token){return norm(line).includes(norm(token));}
function finalLinesOk(){
  const f=S.final; if(!f.route) return false;
  const R=ROUTES[f.route];
  for(let i=0;i<6;i++){
    const line=f.lines[i]||"";
    if(!line.trim()) return false;
    if(!lineHas(line, R.labels[i]) && !lineHas(line, R.labels[i].replace(/^the /,""))) return false;
    const verbOk = R.key==="ella" ? (lineHas(line,"they were")||lineHas(line,"were"))
                 : R.key==="narrator" && i===5 ? (lineHas(line,"we were")||lineHas(line,"I was")||lineHas(line,"were"))
                 : (lineHas(line,R.verb)||lineHas(line,"was")||lineHas(line,"were"));
    // tighter verb check
    if(R.key==="ella"){ if(!/\bwere\b/i.test(line) || /\bwas\b/i.test(line)) return false; }
    else if(R.key==="narrator" && i===5){ if(!/\bwere\b/i.test(line)) return false; }
    else if(R.key==="narrator"){ if(!/\bwas\b/i.test(line) || /\bwere\b/i.test(line)) return false; }
    else { if(!/\bwas\b/i.test(line) || /\bwere\b/i.test(line)) return false; }
  }
  return !!(f.lines[6]||"").trim();
}
function parksOk(){const f=S.final; return ["daisy","ella","narrator"].every(r=>f.parks[r]===ROUTES[r].parkIdx);}
function finalOk(){return finalLinesOk() && parksOk();}
function checkFinal(){
  const f=S.final;
  if(f.done) return;
  if(!f.route){toast("Сначала выбери маршрут для доклада.","📜");return;}
  if(!finalLinesOk()){toast("Собери 6 предложений по аудио (правильные места и was/were) и закрывающую фразу.","📝");return;}
  if(!parksOk()){toast("Назови, в каком парке закончил каждый помощник.","🌳");return;}
  f.done=true; save(); renderAll(); openCele();
}

function openCele(){
  $("#celeBody").innerHTML=Object.keys(ROUTES).map(r=>
    `<div class="cele-route"><b>${ROUTES[r].name}</b> finished in ${ROUTES[r].parkName}.</div>`).join("")
    +`<p style="margin-top:10px">Код для учителя:</p><span class="ending-code">${TCCODE}</span>`;
  $("#celeModal").classList.add("show");
}

/* ===== HW ===== */
const hw1Done=()=>Object.keys(S.hw.repair).length===6;
const hw2Done=()=>{
  const b=S.hw.build; if(b.subject===null) return false;
  const need=HW2_SUBJ[b.subject].verb;
  return b.sents.every(s=>s.v!==null&&s.p!==null&&s.v===need);
};
const hw3Done=()=>Object.keys(S.hw.next).length===6;

function renderHW(){
  $("#hw1-list").innerHTML=HW1.map((it,i)=>{
    const done=S.hw.repair[i]!==undefined;
    const ok=S.hw.repair[i]===it.correct;
    const why=done?`<span class="why">${ok?"":"Почему: "}${it.why}</span>`:"";
    return `<div class="fix-row"><span class="snum">${i+1}</span>
      <p class="ft">${it.pre} <span class="${done?(ok?"seq-w":"bad-word") : "bad-word"}">${done?it.correct:it.wrong}</span> ${it.post}${why}</p>
      <span class="opts">${S.hw1Opts[i].map(o=>{
        const cls=done?(o===it.correct?"lock":"dim"):"";
        return `<button class="chip ${cls}" data-action="hwfix" data-idx="${i}" data-val="${o}" ${done?"disabled":""}>${o}</button>`;
      }).join("")}</span></div>`;
  }).join("");
  const b=S.hw.build;
  $("#hw2-subj").innerHTML='<span class="lab">Who is walking?</span>'+HW2_SUBJ.map((s,i)=>
    `<button class="chip ${b.subject===i?"sel":""}" data-action="hwsubj" data-subj="${i}">${s.label}</button>`).join("");
  $("#hw2-rows").innerHTML=b.sents.map((s,i)=>{
    const complete=s.v!==null&&s.p!==null;
    const ok=complete&&b.subject!==null&&s.v===HW2_SUBJ[b.subject].verb;
    const subjWord=b.subject===null?"____":HW2_SUBJ[b.subject].k;
    return `<div class="build-row"><span class="blab">${i+1}. <span class="seq-w">${HW2_SEQ[i]}</span> ${subjWord}</span>
      ${s.v===0?`<span class="seq-w">was</span>`:s.v===1?`<span class="seq-w">were</span>`:'<span class="blank" style="min-width:44px">____</span>'}
      <span class="opts">${["was","were"].map((v,vi)=>`<button class="chip ${s.v===vi?"lock":""}" data-action="hwverb" data-idx="${i}" data-val="${vi}">${v}</button>`).join("")}</span>
      at
      <span class="opts">${HW2_PL.map((pid,pi)=>`<button class="chip ${s.p===pi?"lock":""}" data-action="hwplace" data-idx="${i}" data-val="${pi}">${PLACES[pid].i} ${PLACES[pid].n.replace("the ","")}</button>`).join("")}</span>
      <span class="bstat ${!complete?"wait":ok?"ok":"bad"}">${!complete?"choose was/were + a place":ok?"✓ sentence OK":"✗ check was / were!"}</span></div>`;
  }).join("");
  $("#hw3-list").innerHTML=HW3.map((it,i)=>{
    const done=S.hw.next[i]!==undefined;
    const why=done?`<span class="why">${S.hw.next[i]===it.c?"":"Почему: "}Следующая остановка в этом маршруте — ${it.c}.</span>`:"";
    return `<div class="fix-row"><span class="snum">${i+1}</span><p class="ft">${it.t}${why}</p>
      <span class="opts">${S.hw3Opts[i].map(o=>{
        const cls=done?(o===it.c?"lock":"dim"):"";
        return `<button class="chip ${cls}" data-action="hwnext" data-idx="${i}" data-val="${o}" ${done?"disabled":""}>${o}</button>`;
      }).join("")}</span></div>`;
  }).join("");
  [["#hw1-gift",hw1Done()],["#hw2-gift",hw2Done()],["#hw3-gift",hw3Done()]].forEach(([sel,d])=>$(sel).classList.toggle("on",d));
  $("#hw-count").textContent=( [hw1Done(),hw2Done(),hw3Done()].filter(Boolean).length )+" / 3";
  const hwBox=$("#hw-finale");
  if(hwBox){
    if(hw1Done()&&hw2Done()&&hw3Done()) hwBox.innerHTML=`<div class="finale-box solved"><p>Все три домашних подарка собраны.</p><span class="ending-code">${TCCODE}</span></div>`;
    else hwBox.innerHTML=`<div class="finale-box"><p>Код также появится здесь, когда будут собраны все 3 подарка.</p></div>`;
  }
}

function renderAll(){
  renderHUD(); renderBoard(); renderM1(); renderM2(); renderM3(); renderFinal(); renderHW();
}

/* ===== events ===== */
document.addEventListener("click", e=>{
  const t=e.target.closest("[data-action]");
  if(!t) return;
  const a=t.dataset.action;
  switch(a){
    case "cards": $("#drawer").classList.add("open"); $("#scrim").classList.add("show"); break;
    case "closecards": $("#drawer").classList.remove("open"); $("#scrim").classList.remove("show"); break;
    case "start": $("#board").scrollIntoView({behavior:"instant", block:"start"}); break;
    case "goroute":{
      const map={daisy:"#m1sec",ella:"#m2sec",narrator:"#m3sec"};
      $(map[t.dataset.route]).scrollIntoView({behavior:"instant", block:"start"}); break;
    }
    case "restart": $("#confirmModal").classList.add("show"); break;
    case "closeconfirm": $("#confirmModal").classList.remove("show"); break;
    case "confirmrestart":{
      stopAudio();
      try{localStorage.removeItem(TCK);}catch(e){}
      S=defaultState(); save(); selM1=null;
      $("#confirmModal").classList.remove("show");
      $("#celeModal").classList.remove("show");
      renderAll();
      toast("Радар снова в тумане. Можно начать сначала. 🎄","");
      break;
    }
    case "closecele": $("#celeModal").classList.remove("show"); break;
    case "menu": $("#hudNav").classList.toggle("open"); break;
    case "nav": $("#hudNav").classList.remove("open"); break;
    case "seg": playSeg(t.dataset.seg); break;
    case "chip": selM1 = selM1===t.dataset.id ? null : t.dataset.id; renderM1(); break;
    case "slot": placeM1(+t.dataset.idx, selM1); break;
    case "seq":{
      const i=+t.dataset.idx, s=M2[i];
      if(t.dataset.val===s.c){ S.missions.ella.answers[i]=s.c; save(); renderM2();
        toast("Верно!","🟢");
        if(Object.keys(S.missions.ella.answers).length===6) toast("All six sentences fixed! Now the park question.","📡");
      } else { shake(t); toast("Почему: "+s.why,"🧩"); }
      break;
    }
    case "ptile":{
      const m=S.missions.narrator; if(m.done) break;
      if(m.order.includes(t.dataset.id)) break;
      const want=ROUTES.narrator.stops[m.order.length];
      if(t.dataset.id===want){
        m.order.push(t.dataset.id); save(); renderM3();
        if(m.order.length===6) toast("Route marked! Now fix was / were.","📝");
        else toast("Yes — stop "+m.order.length+"!","🟡");
      } else { shake(t); toast("Почему: это не следующая остановка рассказчика. Послушай часть 3.","📻"); }
      break;
    }
    case "ww":{
      const qi=+t.dataset.q, q=WW[qi];
      if(t.dataset.val===q.c){ S.missions.narrator.ww[qi]=t.dataset.val; save(); renderM3(); toast("Верно — "+q.c+"!","🟡"); }
      else { shake(t); toast("Почему: "+q.why,"📝"); }
      break;
    }
    case "park":{
      const route=t.dataset.route, i=+t.dataset.idx;
      if(i===ROUTES[route].parkIdx) afterParkAnswer(route);
      else { shake(t); toast("Почему: парк в конце этого маршрута другой. Послушай вопрос Which park…?","🔍"); }
      break;
    }
    case "pickroute": S.final.route=t.dataset.route; save(); renderFinal(); break;
    case "bankadd":{
      if(!S.final.route) break;
      const ta=document.querySelector("#fin-report textarea:focus") || document.querySelector("#fin-report textarea");
      if(!ta) break;
      const i=+ta.dataset.idx;
      const cur=S.final.lines[i]||"";
      S.final.lines[i]=(cur?cur+" ":"")+t.dataset.val;
      save(); renderFinal();
      const again=document.querySelector(`#fin-report textarea[data-idx="${i}"]`);
      if(again){again.focus(); again.setSelectionRange(again.value.length, again.value.length);}
      break;
    }
    case "ttslines":{
      const i=+t.dataset.idx; speak(S.final.lines[i]||""); break;
    }
    case "checkfinal": checkFinal(); break;
    case "fpark":{
      const route=t.dataset.route, i=+t.dataset.idx;
      if(i===ROUTES[route].parkIdx){ S.final.parks[route]=i; save(); renderFinal(); }
      else { shake(t); toast("Почему: проверь конец этого маршрута ещё раз.","🔍"); }
      break;
    }
    case "hwfix":{
      const i=+t.dataset.idx, it=HW1[i];
      if(t.dataset.val===it.correct){ S.hw.repair[i]=it.correct; save(); renderHW(); if(hw1Done()) toast("Gift 1 wrapped!","🎁"); }
      else { shake(t); toast("Почему: "+it.why,"🛠️"); }
      break;
    }
    case "hwsubj": S.hw.build.subject=+t.dataset.subj; save(); renderHW(); break;
    case "hwverb":{
      const i=+t.dataset.idx, vi=+t.dataset.val, s=S.hw.build.sents[i];
      s.v = s.v===vi?null:vi; save(); renderHW(); if(hw2Done()) toast("Gift 2 wrapped!","🎁");
      break;
    }
    case "hwplace":{
      const i=+t.dataset.idx, pi=+t.dataset.val, s=S.hw.build.sents[i];
      s.p=pi; save(); renderHW(); if(hw2Done()) toast("Gift 2 wrapped!","🎁");
      break;
    }
    case "hwnext":{
      const i=+t.dataset.idx, it=HW3[i];
      if(t.dataset.val===it.c){ S.hw.next[i]=it.c; save(); renderHW();
        if(hw3Done()) toast("Gift 3 wrapped!","🎁"); else toast("Correct — that's the next stop!","🧭");
      } else { shake(t); toast("Почему: следующая остановка — "+it.c+".","🧭"); }
      break;
    }
  }
});
document.addEventListener("input", e=>{
  const ta=e.target.closest("textarea[data-idx]");
  if(!ta || !ta.closest("#fin-report")) return;
  const i=+ta.dataset.idx;
  S.final.lines[i]=ta.value; save();
});
document.addEventListener("dragstart", e=>{
  const t=e.target.closest("[data-drag]"); if(!t) return;
  e.dataTransfer.setData("text/plain", t.dataset.drag); e.dataTransfer.effectAllowed="move";
});
document.addEventListener("dragover", e=>{
  const s=e.target.closest(".slot"); if(!s||s.classList.contains("filled")) return;
  e.preventDefault(); s.classList.add("dragover");
});
document.addEventListener("dragleave", e=>{const s=e.target.closest(".slot"); if(s) s.classList.remove("dragover");});
document.addEventListener("drop", e=>{
  const s=e.target.closest(".slot"); if(!s||s.classList.contains("filled")) return;
  e.preventDefault(); s.classList.remove("dragover");
  const id=e.dataTransfer.getData("text/plain"); if(id) placeM1(+s.dataset.idx, id);
});
document.addEventListener("keydown", e=>{
  if(e.key==="Escape"){
    $("#drawer").classList.remove("open"); $("#scrim").classList.remove("show");
    $("#confirmModal").classList.remove("show"); $("#celeModal").classList.remove("show");
  }
});

document.addEventListener("DOMContentLoaded", ()=>{
  const a=track();
  if(a){ a.addEventListener("timeupdate", onTime); a.addEventListener("ended", ()=>{segEnd=null;segName=null;}); }
  // snow
  const box=$("#snow");
  if(box && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    for(let i=0;i<28;i++){
      const s=document.createElement("span");
      s.textContent=Math.random()>.4?"❄":"•";
      s.style.left=Math.random()*100+"vw";
      s.style.fontSize=(7+Math.random()*11)+"px";
      s.style.opacity=(.15+Math.random()*.35).toFixed(2);
      s.style.animationDuration=(9+Math.random()*14)+"s";
      s.style.animationDelay=(-Math.random()*20)+"s";
      box.appendChild(s);
    }
  }
  renderAll();
  try{localStorage.setItem(TCK, JSON.stringify(S));}catch(e){}
});

window.__SST = {
  key:TCK, code:TCCODE, routes:ROUTES, parks:PARKS, m2:M2, ww:WW, hw1:HW1, hw3:HW3,
  state:()=>S
};
