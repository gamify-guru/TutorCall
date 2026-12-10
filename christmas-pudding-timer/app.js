/* The Christmas Pudding Timer — TutorCall engine (rewritten so every task matches the audio: Mrs Pudding's message, 1 speaker) */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const STORE = 'tutorcall-christmas-pudding-timer-v1';
const CODE = 'PUDDING-630';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const why = t => '<div class="tc-why"><b>Почему?</b> ' + t + '</div>';

/* ---------- state ---------- */
const blank = () => ({ m0: { done: false, matched: [] }, m1: { done: false, ok: [] }, m2: { done: false }, m3: { done: false, ok: [] },
  m4: { done: false, ok: [] }, m5: { done: false, ok: [] }, lit: false,
  hw: { t1: [], t2: [], t3: [], t4: null }, ref: { chips: [], h: '', m: '' } });
let state = blank();
try { const raw = localStorage.getItem(STORE); if (raw) { const s = JSON.parse(raw); state = Object.assign(blank(), s); state.hw = Object.assign(blank().hw, s.hw || {}); state.ref = Object.assign(blank().ref, s.ref || {}); } } catch (e) { state = blank(); }
function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} }

/* ---------- seeded order (stable between reloads; correct answer never first) ---------- */
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = hash(seed); return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function sshuffle(arr, seed) { const a = arr.slice(), r = rng(seed); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
/* indices 0..n-1 shuffled so that index `bad` is not first */
function order(n, bad, seed) { let o = sshuffle([...Array(n).keys()], seed); if (o[0] === bad) { const k = 1 + (hash(seed + 'x') % (n - 1)); [o[0], o[k]] = [o[k], o[0]]; } return o; }

/* ---------- toast ---------- */
function toast(msg) { const w = $('#toasts'); const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = msg; w.appendChild(t);
  setTimeout(() => { t.style.transition = 'all .35s ease'; t.style.opacity = '0'; setTimeout(() => t.remove(), 380); }, 3000); }

/* ---------- audio players: click only, never autoplay ---------- */
let current = null;
const fmt = s => isFinite(s) ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '0:00';
function player(src, label, mini) {
  return '<div class="tc-player' + (mini ? ' tc-player--mini' : '') + '" data-src="' + src + '" data-label="' + esc(label) + '"></div>';
}
function mountPlayers(root = document) {
  $$('.tc-player', root).forEach(el => {
    if (el.dataset.ready) return; el.dataset.ready = '1';
    const label = el.dataset.label || 'Слушать';
    el.innerHTML = '<button class="tc-play" type="button" aria-label="Слушать: ' + esc(label) + '">▶ ' + esc(label) + '</button><span class="tc-bar" aria-hidden="true"><i></i></span><span class="tc-time">0:00</span>';
    const btn = $('.tc-play', el), bar = $('.tc-bar', el), fill = $('i', bar), tm = $('.tc-time', el);
    let au = null;
    const ensure = () => { if (au) return au; au = new Audio(); au.preload = 'none'; au.src = el.dataset.src;
      au.addEventListener('timeupdate', () => { fill.style.width = (au.duration ? au.currentTime / au.duration * 100 : 0) + '%'; tm.textContent = fmt(au.currentTime); });
      au.addEventListener('ended', () => { btn.classList.remove('on'); btn.textContent = '▶ ' + label; fill.style.width = '0%'; if (current === au) current = null; });
      au.addEventListener('pause', () => { btn.classList.remove('on'); btn.textContent = '▶ ' + label; });
      au.addEventListener('play', () => { btn.classList.add('on'); btn.textContent = '❚❚ Пауза'; });
      return au; };
    btn.addEventListener('click', () => { const a = ensure(); if (!a.paused) { a.pause(); return; } if (current && current !== a) current.pause(); current = a; a.play().catch(() => {}); });
    bar.addEventListener('click', e => { const a = ensure(); const r = bar.getBoundingClientRect(); const go = () => { a.currentTime = Math.max(0, (e.clientX - r.left) / r.width) * a.duration; };
      if (a.readyState >= 1) go(); else { a.addEventListener('loadedmetadata', go, { once: true }); a.load(); } });
  });
}
const SEG = {
  full: ['audio/mrs-pudding-full.mp3', 'Вся запись'],
  p1: ['audio/part1-intro.mp3', 'Начало'],
  p2: ['audio/part2-garden.mp3', 'Кусочек 1'],
  p3: ['audio/part3-kitchen.mp3', 'Кусочек 2'],
  p4: ['audio/part4-sir-frosty.mp3', 'Кусочек 3'],
  p5: ['audio/part5-ready.mp3', 'Кусочек 4'],
  p6: ['audio/part6-raisins.mp3', 'Кусочек 5'],
  p7: ['audio/part7-help-me.mp3', 'Конец']
};
const seg = (k, mini = true) => player(SEG[k][0], SEG[k][1], mini);

/* ---------- clock (from the arena) ---------- */
const NUM = ["twelve","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
function timeText(h, m){
  const hh = NUM[((h % 12) + 12) % 12 === 0 ? 12 : ((h % 12) + 12) % 12];
  return m === 0 ? "It’s " + hh + " o’clock." : "It’s half past " + hh + ".";
}
function timeLabel(h, m){ return m === 0 ? h + ":00" : h + ":30"; }

/* ---------- SVG clock ---------- */
let uid = 0;
function clockSVG(h, m, size = 120){
  const id = "c" + (uid++);
  const hour = ((h % 12) * 30) + (m * 0.5);
  const min  = m * 6;
  let ticks = "", nums = "";
  for(let i = 0; i < 60; i++){
    const a = (i * 6) * Math.PI / 180;
    const big = i % 5 === 0;
    const r1 = big ? 33.5 : 36, r2 = 39;
    ticks += '<line x1="' + (50 + r1 * Math.sin(a)).toFixed(2) + '" y1="' + (50 - r1 * Math.cos(a)).toFixed(2) +
             '" x2="' + (50 + r2 * Math.sin(a)).toFixed(2) + '" y2="' + (50 - r2 * Math.cos(a)).toFixed(2) +
             '" stroke="' + (big ? "#4A2F1C" : "#9C7A55") + '" stroke-width="' + (big ? 1.6 : .7) + '" stroke-linecap="round"/>';
  }
  for(let n = 1; n <= 12; n++){
    const a = (n * 30) * Math.PI / 180, r = 27;
    nums += '<text x="' + (50 + r * Math.sin(a)).toFixed(2) + '" y="' + (50 - r * Math.cos(a) + 3.1).toFixed(2) +
            '" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="8.2" font-weight="600" fill="#2A1A10">' + n + '</text>';
  }
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 100 100" role="img" aria-label="Часы показывают ' + timeLabel(h, m) + '">' +
    '<defs><radialGradient id="w' + id + '" cx="34%" cy="28%" r="80%">' +
    '<stop offset="0" stop-color="#9A6B41"/><stop offset="1" stop-color="#4C2F1B"/></radialGradient>' +
    '<radialGradient id="f' + id + '" cx="38%" cy="30%" r="78%">' +
    '<stop offset="0" stop-color="#FFF9EC"/><stop offset="1" stop-color="#EADBBE"/></radialGradient></defs>' +
    '<circle cx="50" cy="50" r="48" fill="url(#w' + id + ')"/>' +
    '<circle cx="50" cy="50" r="48" fill="none" stroke="#2A1A10" stroke-opacity=".55" stroke-width="1.4"/>' +
    '<circle cx="50" cy="50" r="41.5" fill="url(#f' + id + ')"/>' +
    '<circle cx="50" cy="50" r="41.5" fill="none" stroke="#B9832F" stroke-opacity=".5" stroke-width="1"/>' +
    ticks + nums +
    '<g transform="rotate(' + hour + ' 50 50)"><rect x="48" y="27" width="4" height="26" rx="2" fill="#2A1A10"/></g>' +
    '<g transform="rotate(' + min + ' 50 50)"><rect x="48.7" y="17" width="2.6" height="36" rx="1.3" fill="#4A2F1C"/></g>' +
    '<circle cx="50" cy="50" r="3.4" fill="#B9832F"/><circle cx="50" cy="50" r="1.5" fill="#2A1A10"/>' +
    '</svg>';
}

/* ---------- SVG icons ---------- */

/* =========================================================
   DATA — every listening item is taken from the recording
   ========================================================= */
const M0 = [
  { en: 'garden', ru: 'сад' }, { en: 'kitchen', ru: 'кухня' }, { en: 'oranges', ru: 'апельсины' }, { en: 'raisins', ru: 'изюм' },
  { en: 'flour', ru: 'мука' }, { en: 'sugar', ru: 'сахар' }, { en: 'mixed', ru: 'смешала, перемешал' }, { en: 'delicious', ru: 'очень вкусный' }
];
const M1 = [[9, 0], [10, 30], [3, 0], [6, 30], [2, 30], [4, 30], [7, 0], [12, 0]];
/* M2: the four sequence steps exactly as told (First / Then / After that / Finally) + 2 lines that are NOT in the recording */
const M2 = ['Mrs Pudding was in the garden. She picked oranges.', 'Mrs Pudding was in the kitchen. She mixed the pudding.',
  'Sir Frosty was in the kitchen. He mixed everything again.', 'The pudding was ready. It was delicious.'];
const M2X = ['Snowball washed the oranges in the kitchen.', 'Mrs Pudding put the pudding into the pot.'];
const M2LAB = ['First', 'Then', 'After that', 'Finally'];
/* M3: [segment, event, said, correct time, distractors, hint] */
const M3 = [
  { seg: 'p2', ev: 'Mrs Pudding was in the garden. She picked oranges.', said: 'First, at nine o’clock, I was in the garden.', t: [9, 0], x: [[9, 30], [10, 0]],
    hint: 'Слушай сразу после слова <i>First</i>: там «… o’clock» — ровно, длинная стрелка на 12. Какой час назван?' },
  { seg: 'p3', ev: 'Mrs Pudding was in the kitchen. She mixed the pudding.', said: 'Then, at half past ten, I was in the kitchen.', t: [10, 30], x: [[10, 0], [11, 30]],
    hint: 'После <i>Then</i> звучит «half past …» — длинная стрелка на 6, а короткая — сразу после названного часа.' },
  { seg: 'p4', ev: 'Sir Frosty was in the kitchen.', said: 'After that, at three o’clock, Sir Frosty was in the kitchen.', t: [3, 0], x: [[3, 30], [2, 0]],
    hint: 'После <i>After that</i> звучит «… o’clock» — значит ровно: длинная стрелка на 12.' },
  { seg: 'p5', ev: 'The pudding was ready.', said: 'Finally, at half past six, the pudding was ready.', t: [6, 30], x: [[6, 0], [7, 30]],
    hint: 'После <i>Finally</i> звучит «half past …» — половина: длинная стрелка на 6.' },
  { seg: 'p6', ev: 'The raisins were on the table.', said: 'At half past two, the raisins were on the table.', t: [2, 30], x: [[2, 0], [3, 30]],
    hint: 'После «But wait» звучит «half past …» — длинная стрелка на 6. Послушай, какой час.' },
  { seg: 'p6', ev: 'The raisins weren’t there.', said: 'At three o’clock, they weren’t there.', t: [3, 0], x: [[2, 30], [12, 0]],
    hint: 'Изюма не стало «at … o’clock» — ровно, длинная стрелка на 12. Слушай вторую фразу кусочка.' }
];
/* board lines (chronological), revealed by M3 rows */
const BOARD = [[0, 'Сад: picked oranges'], [1, 'Кухня: mixed the pudding'], [4, 'Изюм на столе'], [2, 'Sir Frosty на кухне'], [5, 'Изюма нет!'], [3, 'Пудинг готов']];
/* M4: raisin mystery — q, segment, options (first = correct in data; shown shuffled, correct never first), why */
const M4 = [
  { seg: 'p3', q: 'What was there in the pudding?', o: ['Flour, sugar and raisins.', 'Butter, eggs and oranges.', 'Flour, milk and apples.'],
    why: 'В кусочке 2 Mrs Pudding перечисляет: «There was flour, sugar, and …». Апельсины она собирала в саду, а молока и яблок в записи нет.' },
  { seg: 'p4', q: 'Why was Sir Frosty in the kitchen?', o: ['He wanted to help.', 'He wanted to sleep.', 'He wanted to eat oranges.'],
    why: 'Слушай фразу после «Sir Frosty was in the kitchen»: «He wanted to …». Глагол <i>help</i> — помогать.' },
  { seg: 'p4', q: 'What did Sir Frosty do?', o: ['He mixed everything again.', 'He picked oranges.', 'He washed the bowl.'],
    why: 'В записи: «He … everything again. Oh no!» — он снова всё перемешал. Апельсины собирала сама Mrs Pudding, в саду.' },
  { seg: 'p6', q: 'Where were the raisins at half past two?', o: ['On the table.', 'In the garden.', 'In the pudding.'],
    why: '«At half past two, the raisins were on the …» — <i>table</i> значит «стол».' },
  { seg: 'p6', q: 'At three o’clock, the raisins…', o: ['weren’t there.', 'were on the table.', 'were in the garden.'],
    why: '«At three o’clock, they <b>weren’t</b> there» — weren’t = were not: изюма уже не было.' },
  { seg: 'p4', q: 'Who was in the kitchen at three o’clock?', o: ['Sir Frosty.', 'Snowball the cat.', 'Nobody.'],
    why: 'В кусочке 3: «After that, at three o’clock, Sir Frosty was in the kitchen.» Кошку Mrs Pudding в записи вообще не называет.' },
  { seg: null, q: 'So who is the main suspect?', o: ['Sir Frosty — he was in the kitchen at three o’clock.', 'Snowball — the cat was in the kitchen at three o’clock.', 'Mrs Pudding — she was in the garden at three o’clock.'],
    why: 'Сложи улики: в half past two изюм был на столе, в three o’clock его уже не было — и именно в three o’clock в кухне был Sir Frosty. Про кошку в записи ни слова, а Mrs Pudding была в саду в nine o’clock, а не в три.' }
];
/* M5: build the schedule sentences — chunks in correct order + 2 wrong chunks */
const M5 = [
  { ru: 'Шаг 1 · сад', ok: ['First,', 'at nine o’clock,', 'I was', 'in the garden.'], x: ['Finally,', 'at half past nine,'] },
  { ru: 'Шаг 2 · кухня, пудинг', ok: ['Then,', 'at half past ten,', 'I was', 'in the kitchen.'], x: ['After that,', 'at ten o’clock,'] },
  { ru: 'Шаг 3 · Sir Frosty', ok: ['After that,', 'at three o’clock,', 'Sir Frosty was', 'in the kitchen.'], x: ['First,', 'at half past three,'] },
  { ru: 'Шаг 4 · пудинг готов', ok: ['Finally,', 'at half past six,', 'the pudding', 'was ready.'], x: ['Then,', 'at six o’clock,'] }
];
const M5WHY = {
  'Finally,': '<i>Finally</i> — это самый последний шаг. Какое слово-подсказку Mrs Pudding говорит в этом шаге?',
  'First,': '<i>First</i> — самый первый шаг (сад). Этот шаг был позже — послушай слово-подсказку перед ним.',
  'Then,': '<i>Then</i> — второй шаг (кухня). Последний шаг Mrs Pudding начинает другим словом.',
  'After that,': '<i>After that</i> — третий шаг, когда пришёл Sir Frosty. Второй шаг начинается другим словом.',
  'at half past nine,': 'В записи для сада звучит «o’clock», а не «half past». Half past = половина.',
  'at ten o’clock,': 'В записи для кухни звучит «half past …», а не «o’clock».',
  'at half past three,': 'Для Sir Frosty звучит «o’clock» — ровно, без половины.',
  'at six o’clock,': 'Пудинг был готов в «half past …», а не ровно в шесть o’clock.'
};
/* Homework */
const HW1 = [
  { a: 'First, at ', b: ' o’clock, I was in the garden.', w: 'nine', hint: 'Это первое время в записи. Посчитай: one, two … какое число звучит после «at»?' },
  { a: 'I picked ', b: '.', w: 'oranges', hint: 'В саду растут фрукты. Какие фрукты собирала Mrs Pudding?' },
  { a: 'Then, at half past ', b: ', I was in the kitchen.', w: 'ten', hint: 'После «half past» звучит число. Это не eleven — послушай кусочек ещё раз.' },
  { a: 'There was flour, sugar, and ', b: '.', w: 'raisins', hint: 'Третий продукт в пудинге — то, что потом пропало со стола.' },
  { a: 'He ', b: ' everything again.', w: 'mixed', hint: 'Sir Frosty снова всё … — глагол в прошедшем времени с окончанием -ed.' },
  { a: 'Finally, at half past six, the pudding was ', b: '.', w: 'ready', hint: 'В конце пудинг стал готов. Какое слово значит «готовый»?' },
  { a: 'It was ', b: '.', w: 'delicious', hint: 'Какой был пудинг на вкус? Слово значит «очень вкусный».' }
];
const HW1X = ['eleven', 'apples', 'cold'];
const TF = ['True', 'False', 'Not in the message'];
const HW2 = [
  { s: 'Mrs Pudding picked oranges in the kitchen.', a: 1, why: 'Апельсины она собирала в саду: «I was in the garden. I picked oranges.» Значит, False.' },
  { s: 'At half past two, the raisins were on the table.', a: 0, why: 'Так и сказано: «At half past two, the raisins were on the table.» Значит, True.' },
  { s: 'At three o’clock, Sir Frosty was in the garden.', a: 1, why: 'В три часа Sir Frosty был на кухне: «Sir Frosty was in the kitchen.» Значит, False.' },
  { s: 'The pudding was ready at half past six.', a: 0, why: '«Finally, at half past six, the pudding was ready.» Значит, True.' },
  { s: 'Mrs Pudding made the pudding today.', a: 1, why: 'В начале: «<b>Yesterday</b> I made a Christmas pudding» — вчера, а не сегодня. Значит, False.' },
  { s: 'Snowball the cat ate the raisins.', a: 2, why: 'Кошку Mrs Pudding в записи не упоминает — она только спрашивает «Who ate the raisins?». Значит, Not in the message.' }
];
const HW3 = [[8, 0], [11, 30], [5, 0], [1, 30], [4, 0]];
const HW4SEQ = ['First,', 'Then,', 'After that,', 'Finally,'];
const HW4TIME = ['at seven o’clock', 'at half past eight', 'at three o’clock', 'at half past four', 'at eight o’clock', 'at half past nine', 'at seven half past', 'at o’clock eight'];
const HW4TV = { 'at seven o’clock': 7, 'at half past eight': 8.5, 'at three o’clock': 15, 'at half past four': 16.5, 'at eight o’clock': 20, 'at half past nine': 21.5 };
const HW4ACT = ['I got up.', 'I had breakfast.', 'I went to school.', 'I did my homework.', 'I played with my friends.', 'I went to bed.'];
const REF = ['Понимать время на слух', 'Слова First / Then / After that / Finally', 'o’clock и half past', 'Новые слова', 'Найти, кто съел изюм', 'Всё было понятно'];

/* =========================================================
   BOARD + MAP
   ========================================================= */
const MISSIONS = ['m0', 'm1', 'm2', 'm3', 'm4', 'm5'];
const keysCount = () => ['m2', 'm3', 'm4', 'm5'].filter(m => state[m].done).length;
const hwCount = () => state.hw.t1.length + state.hw.t2.length + state.hw.t3.length + (state.hw.t4 ? 3 : 0);
function renderBoard() {
  $('#progressDots').innerHTML = MISSIONS.map(m => '<span class="pdot" data-dot="' + m + '"></span>').join('');
  sync();
}
function sync() {
  MISSIONS.forEach(m => {
    const d = $('[data-dot="' + m + '"]'); if (d) d.classList.toggle('done', !!state[m].done);
    const b = $('[data-badge="' + m + '"]'); if (b && state[m].done) { b.textContent = '✓ Готово'; b.className = 'mission__badge done'; }
    const a = $('[data-map="' + m + '"]'); if (a) a.classList.toggle('done', !!state[m].done);
  });
  $('#recipeList').innerHTML = BOARD.map(([r, t], i) => {
    const on = state.m3.ok.includes(r), x = M3[r].t;
    return '<li class="' + (on ? 'on' : '') + '"><span class="n">' + (i + 1) + '</span><span>' + (on ? t : '· · ·') + '</span><span class="t"></span><span class="time">' + (on ? timeLabel(x[0], x[1]) : '?:??') + '</span></li>';
  }).join('');
  const k = keysCount();
  $$('#keysRow .key-chip').forEach((c, i) => c.classList.toggle('got', i < k));
  const st = $('#boardStatus');
  if (state.lit) { st.innerHTML = '🔥 <b>Огонёк горит!</b> The pudding was ready. It was delicious!'; ignite(false); }
  else if (k >= 4) st.innerHTML = 'Все 4 ключа у тебя — <b>зажги огонёк</b> внизу страницы!';
  else st.innerHTML = 'Собери 4 ключа, чтобы <b>зажечь огонёк</b> на пудинге. Ключей сейчас: ' + k + '.';
  const hb = $('[data-badge="hw"]'), n = hwCount();
  if (hb) { hb.textContent = n >= 21 ? '✓ Готово' : n + ' / 21'; hb.className = 'mission__badge' + (n >= 21 ? ' done' : ''); }
  $('[data-map="hw"]').classList.toggle('done', n >= 21);
  $('[data-map="finale"]').classList.toggle('done', !!state.lit);
  $('[data-map="story"]').classList.add('done');
  const open = k >= 4 && n >= 21;
  $('#codeVal').textContent = open ? CODE : '🔒 ещё закрыт';
  $('#codeHint').textContent = open ? 'Покажи код учителю. Great job, Time Detective!' : 'Ключей: ' + k + ' / 4 · Домашняя миссия: ' + n + ' / 21';
  const cb = $('[data-badge="code"]'); cb.textContent = open ? '✓ Открыт' : '🔒'; cb.className = 'mission__badge' + (open ? ' done' : '');
  $('[data-map="code"]').classList.toggle('done', open);
}
function ignite(sparks) {
  const stage = $('#puddingStage'); if (!stage) return;
  stage.classList.add('is-lit'); $('#board').classList.add('is-lit');
  if (sparks && !reduceMotion) for (let i = 0; i < 18; i++) { const s = document.createElement('span'); s.className = 'spark'; s.style.left = (28 + Math.random() * 140) + 'px';
    s.style.animation = 'rise ' + (1.8 + Math.random() * 1.6) + 's ease-out ' + (Math.random() * 1.2) + 's forwards'; stage.appendChild(s); setTimeout(() => s.remove(), 4200); }
}
function complete(m, msg) {
  if (state[m].done) return; state[m].done = true; save(); sync(); toast(msg);
  if (['m2', 'm3', 'm4', 'm5'].includes(m) && keysCount() === 4) toast('🔑 Все 4 ключа собраны! Огонёк ждёт внизу.');
}

/* generic 3-option card: item opts in data order (index 0 = correct), shown so the correct one is never first */
function choiceCard({ id, html, opts, correct = 0, done, onOk, whyText, cls = '' }) {
  const ord = order(opts.length, correct, id);
  return '<div class="qcard ' + cls + (done ? ' solved' : '') + '" data-q="' + id + '">' + html +
    '<div class="opts">' + ord.map(i => '<button class="opt' + (done && i === correct ? ' is-ok' : '') + '" type="button" data-i="' + i + '"' + (done ? ' disabled' : '') + '>' + esc(opts[i]) + '<span class="mark" aria-hidden="true"></span></button>').join('') +
    '</div><div class="fb"></div></div>';
}
function wireChoice(root, getItem) {
  root.addEventListener('click', e => {
    const b = e.target.closest('.opt'); if (!b || b.disabled) return;
    const card = b.closest('.qcard'); const it = getItem(card.dataset.q); if (!it) return;
    const i = +b.dataset.i;
    if (i === it.correct) {
      b.classList.add('is-ok'); b.querySelector('.mark').textContent = '✓';
      $$('.opt', card).forEach(o => o.disabled = true); card.classList.add('solved');
      $('.fb', card).innerHTML = it.good ? '<div class="tc-good">' + it.good + '</div>' : '';
      it.onOk();
    } else {
      b.classList.remove('is-bad'); void b.offsetWidth; b.classList.add('is-bad'); b.querySelector('.mark').textContent = '✗';
      $('.fb', card).innerHTML = why(it.why);
      setTimeout(() => { b.classList.remove('is-bad'); b.querySelector('.mark').textContent = ''; }, 900);
    }
  });
}

/* ---------- M0 · words ---------- */
function initM0() {
  const body = $('#m0-body');
  const L = sshuffle([...M0.keys()], 'm0L'); let R, n = 0;
  do { R = sshuffle([...M0.keys()], 'm0R' + n++); } while (L.some((v, i) => R[i] === v));
  body.innerHTML = '<div class="match" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div id="m0left" style="display:flex;flex-direction:column;gap:10px">' +
    L.map(i => '<button class="wcard" type="button" data-i="' + i + '"><span class="en">' + M0[i].en + '<span class="tick">✓</span></span></button>').join('') +
    '</div><div id="m0right" style="display:flex;flex-direction:column;gap:10px">' +
    R.map(i => '<button class="wcard" type="button" data-i="' + i + '"><span class="ru" style="font-size:1rem;color:var(--ink);font-weight:700">' + M0[i].ru + '</span></button>').join('') +
    '</div></div><div class="fb"></div>';
  const paint = () => $$('.wcard', body).forEach(c => c.classList.toggle('matched', state.m0.matched.includes(+c.dataset.i)));
  paint();
  let sel = null;
  body.addEventListener('click', e => {
    const c = e.target.closest('.wcard'); if (!c || c.classList.contains('matched')) return;
    const left = !!c.closest('#m0left'), i = +c.dataset.i;
    if (left) { $$('#m0left .wcard').forEach(x => x.classList.remove('sel')); c.classList.add('sel'); sel = i; return; }
    if (sel === null) { $('.fb', body).innerHTML = why('Сначала нажми на английское слово слева, потом на перевод справа.'); return; }
    if (i === sel) {
      state.m0.matched.push(i); save(); sel = null; paint(); $('.fb', body).innerHTML = '';
      if (state.m0.matched.length === M0.length) complete('m0', '✓ Все слова найдены!');
    } else {
      c.classList.add('shake'); setTimeout(() => c.classList.remove('shake'), 450);
      $('.fb', body).innerHTML = why('<b>' + M0[sel].en + '</b> — это не «' + M0[i].ru + '». «' + M0[i].ru + '» по-английски — <i>' + M0[i].en + '</i>. Попробуй другой перевод.');
    }
  });
}

/* ---------- M1 · clocks ---------- */
const NUMW = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const nx = h => h % 12 + 1, pv = h => (h + 10) % 12 + 1;
function clockOpts(h, m) { return m === 0 ? [timeText(h, 0), timeText(h, 30), timeText(nx(h), 0)] : [timeText(h, 30), timeText(nx(h), 30), timeText(h, 0)]; }
function initM1() {
  const body = $('#m1-body');
  const items = M1.map(([h, m], k) => ({ id: 'm1-' + k, h, m, opts: clockOpts(h, m), correct: 0,
    why: m === 0 ? 'Длинная стрелка смотрит на 12 — значит ровно: <i>o’clock</i>. Короткая стрелка показывает час. Half past — это когда длинная стрелка на 6.'
      : 'Длинная стрелка на 6 — это <i>half past</i> (половина). Короткая стрелка стоит <b>между</b> двумя числами: называем меньшее, которое она уже прошла.',
    onOk() { if (!state.m1.ok.includes(k)) state.m1.ok.push(k); save(); if (state.m1.ok.length === M1.length) complete('m1', '⏰ Все часы заведены!'); } }));
  body.innerHTML = '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:14px">' + items.map((it, k) =>
    choiceCard({ id: it.id, opts: it.opts, done: state.m1.ok.includes(k), cls: '',
      html: '<div class="tc-clockq"><div>' + clockSVG(it.h, it.m, 96) + '</div><div><p class="caps">Часы ' + (k + 1) + '</p><h3>What time is it?</h3></div></div>' })).join('') + '</div>';
  wireChoice(body, id => items.find(x => x.id === id));
}

/* ---------- M2 · order (key 1) ---------- */
function initM2() {
  const body = $('#m2-body');
  const all = M2.map((t, i) => ({ t, i })).concat(M2X.map((t, j) => ({ t, i: 10 + j })));
  let chips = sshuffle(all, 'm2chips'); if (chips[0].i === 0) chips = chips.slice(1).concat(chips[0]);
  let filled = state.m2.done ? [0, 1, 2, 3] : [];
  body.innerHTML = '<div class="tc-audio-card" style="margin:0 0 18px">' + seg('full', false) + '</div>' +
    '<div class="slots" id="m2slots"></div><p class="caps" style="margin-bottom:.5rem">Фразы (2 лишние)</p><div class="chipwrap" id="m2chips"></div>' +
    '<div class="toolbar" style="margin-top:16px"><button class="btn btn--green" id="m2check" type="button">Проверить порядок</button><button class="btn btn--ghost btn--sm" id="m2clear" type="button">Стереть</button></div><div class="fb"></div>';
  const txt = i => (all.find(x => x.i === i) || {}).t;
  const paint = () => {
    $('#m2slots').innerHTML = M2LAB.map((lab, k) => '<button type="button" class="slot' + (filled[k] !== undefined ? ' filled' : '') + (state.m2.done ? ' ok' : '') + '" data-k="' + k + '"><span class="num">' + (k + 1) + '</span><span class="lab">' + lab + '…</span>' +
      (filled[k] !== undefined ? '<span class="txt">' + esc(txt(filled[k])) + '</span>' : '<span class="ph">нажми фразу ниже</span>') + '</button>').join('');
    $('#m2chips').innerHTML = chips.map(c => '<button type="button" class="pchip' + (filled.includes(c.i) ? ' used' : '') + '" data-i="' + c.i + '">' + esc(c.t) + '</button>').join('');
  };
  paint(); mountPlayers(body);
  body.addEventListener('click', e => {
    if (state.m2.done) return;
    const c = e.target.closest('.pchip'), s = e.target.closest('.slot');
    if (c && filled.length < 4) { filled.push(+c.dataset.i); paint(); }
    else if (s && filled[+s.dataset.k] !== undefined) { filled.splice(+s.dataset.k, 1); paint(); }
    else if (e.target.closest('#m2clear')) { filled = []; paint(); $('.fb', body).innerHTML = ''; }
    else if (e.target.closest('#m2check')) {
      if (filled.length < 4) { $('.fb', body).innerHTML = why('Нужно поставить 4 фразы — по одной на First, Then, After that и Finally.'); return; }
      const bad = filled.map((v, k) => v !== k);
      if (!bad.some(Boolean)) { complete('m2', '🔑 Ключ 1: порядок восстановлен!'); paint(); $('.fb', body).innerHTML = '<div class="tc-good">Порядок верный! First → Then → After that → Finally. 🔑 Ключ 1</div>'; return; }
      const x = filled.find(v => v >= 10);
      $('.fb', body).innerHTML = why(x !== undefined ? '«' + esc(txt(x)) + '» — этого в записи нет. ' + (x === 10 ? 'Кошку Mrs Pudding не называет, а апельсины она собирала в саду.' : 'Mrs Pudding не говорит про кастрюлю (pot).') + ' Убери эту фразу.'
        : 'Слушай слово-подсказку перед каждым шагом: <i>First</i> — сад, потом <i>Then…</i>, <i>After that…</i>, <i>Finally…</i>. Включи запись ещё раз и проверь, кто и где был после каждого слова.');
      $$('#m2slots .slot').forEach((el, k) => { if (bad[k]) el.classList.add('bad'); });
      setTimeout(() => { if (state.m2.done) return; filled = []; paint(); }, 1300);
    }
  });
}

/* ---------- M3 · times (key 2) ---------- */
function initM3() {
  const body = $('#m3-body');
  body.innerHTML = '<div style="display:flex;flex-direction:column;gap:12px">' + M3.map((r, k) => {
    const opts = [r.t].concat(r.x), ord = order(3, 0, 'm3-' + k), done = state.m3.ok.includes(k);
    return '<div class="row-q tc-row' + (done ? ' solved' : '') + '" data-k="' + k + '"><span class="idx">' + (k + 1) + '</span><div class="tc-rowbody">' +
      '<div class="label"><span class="en">' + esc(r.ev) + '</span><span class="tc-said"' + (done ? '' : ' hidden') + '>🎧 “' + esc(r.said) + '”</span></div>' + seg(r.seg) +
      '<div class="clock-opts">' + ord.map(i => '<button type="button" class="cbtn' + (done && i === 0 ? ' is-ok' : '') + '" data-i="' + i + '"' + (done ? ' disabled' : '') + '>' + clockSVG(opts[i][0], opts[i][1], 64) + '</button>').join('') +
      '</div><div class="fb"></div></div></div>';
  }).join('') + '</div>';
  mountPlayers(body);
  body.addEventListener('click', e => {
    const b = e.target.closest('.cbtn'); if (!b || b.disabled) return;
    const row = b.closest('.row-q'), k = +row.dataset.k;
    if (+b.dataset.i === 0) {
      b.classList.add('is-ok'); row.classList.add('solved'); $$('.cbtn', row).forEach(x => x.disabled = true); $('.tc-said', row).hidden = false; $('.fb', row).innerHTML = '';
      if (!state.m3.ok.includes(k)) state.m3.ok.push(k); save(); sync();
      if (state.m3.ok.length === M3.length) complete('m3', '🔑 Ключ 2: время каждого шага найдено!');
    } else { b.classList.remove('is-bad'); void b.offsetWidth; b.classList.add('is-bad'); $('.fb', row).innerHTML = why(M3[k].hint); }
  });
}

/* ---------- M4 · mystery (key 3) ---------- */
function initM4() {
  const body = $('#m4-body');
  const items = M4.map((q, k) => ({ id: 'm4-' + k, correct: 0, why: q.why,
    good: k === 6 ? 'Верно! Sir Frosty был в кухне в three o’clock — как раз тогда изюм исчез. А ещё он «wanted to help»… 😉' : '',
    onOk() { if (!state.m4.ok.includes(k)) state.m4.ok.push(k); save(); if (state.m4.ok.length === M4.length) complete('m4', '🔑 Ключ 3: подозреваемый найден!'); } }));
  body.innerHTML = '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px">' + M4.map((q, k) =>
    choiceCard({ id: 'm4-' + k, opts: q.o, done: state.m4.ok.includes(k), cls: k === 6 ? 'tc-final' : '',
      html: '<p class="caps">' + (k === 6 ? 'Вывод детектива' : 'Улика ' + (k + 1)) + '</p>' + (q.seg ? seg(q.seg) : '') + '<h3>' + esc(q.q) + '</h3>' })).join('') + '</div>';
  mountPlayers(body); wireChoice(body, id => items.find(x => x.id === id));
}

/* ---------- M5 · build the schedule (key 4) ---------- */
function initM5() {
  const body = $('#m5-body');
  body.innerHTML = '<div class="tc-audio-card" style="margin:0 0 18px">' + seg('full', false) + '</div><div style="display:flex;flex-direction:column;gap:16px">' + M5.map((s, k) => {
    const all = s.ok.concat(s.x); let bank = sshuffle([...all.keys()], 'm5-' + k); if (bank[0] === 0) bank = bank.slice(1).concat(bank[0]);
    const done = state.m5.ok.includes(k);
    return '<div class="qcard tc-build' + (done ? ' solved' : '') + '" data-k="' + k + '"><p class="caps">' + s.ru + '</p><div class="tc-line' + (done ? ' ok' : '') + '">' + (done ? s.ok.map(c => '<span class="pchip">' + esc(c) + '</span>').join('') : '') + '</div>' +
      '<div class="tc-bank"' + (done ? ' hidden' : '') + '>' + bank.map(i => '<button type="button" class="pchip" data-c="' + i + '">' + esc(all[i]) + '</button>').join('') + '</div>' +
      '<div class="toolbar" style="margin:0"' + (done ? ' hidden' : '') + '><button class="btn btn--green btn--sm" data-act="check" type="button">Проверить</button><button class="btn btn--ghost btn--sm" data-act="clear" type="button">Стереть</button></div><div class="fb"></div></div>';
  }).join('') + '</div>';
  mountPlayers(body);
  const picked = {};
  body.addEventListener('click', e => {
    const card = e.target.closest('.tc-build'); if (!card || card.classList.contains('solved')) return;
    const k = +card.dataset.k, s = M5[k], all = s.ok.concat(s.x); picked[k] = picked[k] || [];
    const paint = () => { $('.tc-line', card).innerHTML = picked[k].map((c, j) => '<button type="button" class="pchip" data-back="' + j + '">' + esc(all[c]) + '</button>').join('');
      $$('.tc-bank .pchip', card).forEach(b => b.classList.toggle('used', picked[k].includes(+b.dataset.c))); };
    const c = e.target.closest('[data-c]'), back = e.target.closest('[data-back]'), act = e.target.closest('[data-act]');
    if (c) { picked[k].push(+c.dataset.c); paint(); }
    else if (back) { picked[k].splice(+back.dataset.back, 1); paint(); }
    else if (act && act.dataset.act === 'clear') { picked[k] = []; paint(); $('.fb', card).innerHTML = ''; }
    else if (act && act.dataset.act === 'check') {
      const p = picked[k];
      if (p.length === 4 && p.every((v, j) => v === j)) {
        card.classList.add('solved'); $('.tc-line', card).classList.add('ok'); $('.tc-bank', card).hidden = true; act.parentElement.hidden = true;
        $('.fb', card).innerHTML = '<div class="tc-good">Верно! Прочитай вслух.</div>';
        if (!state.m5.ok.includes(k)) state.m5.ok.push(k); save();
        if (state.m5.ok.length === M5.length) complete('m5', '🔑 Ключ 4: расписание собрано!');
        return;
      }
      const x = p.map(v => all[v]).find(t => s.x.includes(t));
      $('.fb', card).innerHTML = why(x ? M5WHY[x] : p.length < 4 ? 'В предложении 4 кусочка: слово-подсказка, время, кто, где/что. Добавь недостающие.'
        : 'Порядок кусочков: сначала слово-подсказка (First / Then / After that / Finally), потом время (at …), потом кто (I was / Sir Frosty was / the pudding), а в конце — где или какой.');
    }
  });
}

/* ---------- finale ---------- */
function initFinale() {
  $('#lightFlame').addEventListener('click', () => {
    const k = keysCount();
    if (k < 4) { $('#flameNote').textContent = 'Огонёк зажигается только с 4 ключами. Сейчас ключей: ' + k + ' из 4 — вернись к миссиям 2–5.'; return; }
    state.lit = true; save(); sync(); ignite(true); $('#flameNote').textContent = '🔥 Огонёк горит! “It was delicious!”';
    $('#board').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  });
}

/* =========================================================
   ДОМАШНЯЯ МИССИЯ (21 items)
   ========================================================= */
function initHW() {
  const body = $('#hw-body');
  const bank = sshuffle(HW1.map(x => x.w).concat(HW1X), 'hw1bank');
  const tfOrd = HW2.map((q, k) => order(3, q.a, 'hw2-' + k));
  const hw3 = HW3.map(([h, m], k) => { const o = clockOpts(h, m); return { o, ord: order(3, 0, 'hw3-' + k) }; });
  const selSeq = sshuffle(HW4SEQ, 'h4s'), selTime = sshuffle(HW4TIME, 'h4t'), selAct = sshuffle(HW4ACT, 'h4a');
  const sel = (cls, list, v) => '<select class="' + cls + '"><option value="">— choose —</option>' + list.map(x => '<option' + (v === x ? ' selected' : '') + '>' + esc(x) + '</option>').join('') + '</select>';
  const t4 = state.hw.t4 || [['', '', ''], ['', '', ''], ['', '', '']];
  body.innerHTML =
    '<div class="hw-task" id="hw1"><p class="caps">Task 1 · 7 gaps</p><h3>Listen and complete</h3><p class="ins"><b lang="en">Listen to the message. Tap a gap, then tap the word you hear. Three words are extra.</b><br>Послушай запись, нажми на пропуск, потом на слово. Три слова лишние.</p>' + seg('full', false) +
      HW1.map((g, k) => '<p class="gapline">' + (k + 1) + '. ' + esc(g.a) + '<button type="button" class="gap' + (state.hw.t1.includes(k) ? ' ok' : '') + '" data-g="' + k + '">' + (state.hw.t1.includes(k) ? g.w : '_____') + '</button>' + esc(g.b) + '</p>').join('') +
      '<div class="tc-bank" style="margin-top:12px">' + bank.map(w => '<button type="button" class="pchip' + (HW1.some((g, k) => g.w === w && state.hw.t1.includes(k)) ? ' used' : '') + '" data-w="' + esc(w) + '">' + esc(w) + '</button>').join('') + '</div><div class="fb"></div></div>' +
    '<div class="hw-task" id="hw2"><p class="caps">Task 2 · 6 sentences</p><h3>True, false or not in the message?</h3><p class="ins"><b lang="en">Listen again. Is the sentence true or false? Or does Mrs Pudding not say it?</b><br>Верно, неверно или в записи этого нет?</p>' + seg('full', false) +
      HW2.map((q, k) => { const done = state.hw.t2.includes(k); return '<div class="tf-row" data-k="' + k + '"><p>' + (k + 1) + '. ' + esc(q.s) + '</p><div class="tf-opts">' + tfOrd[k].map(i => '<button type="button" class="opt' + (done && i === q.a ? ' is-ok' : '') + '" data-i="' + i + '"' + (done ? ' disabled' : '') + '>' + TF[i] + '<span class="mark" aria-hidden="true"></span></button>').join('') + '</div><div class="fb"></div></div>'; }).join('') + '</div>' +
    '<div class="hw-task" id="hw3"><p class="caps">Task 3 · 5 clocks</p><h3>Read the clock</h3><p class="ins"><b lang="en">Look at each clock. Choose the right words.</b><br>Посмотри на часы и выбери правильную фразу.</p>' +
      HW3.map(([h, m], k) => { const done = state.hw.t3.includes(k); return '<div class="clockrow" data-k="' + k + '">' + clockSVG(h, m, 70) + '<div style="flex:1;min-width:0"><select class="' + (done ? 'ok' : '') + '"' + (done ? ' disabled' : '') + ' aria-label="Clock ' + (k + 1) + '"><option value="">— choose —</option>' + hw3[k].ord.map(i => '<option value="' + i + '"' + (done && i === 0 ? ' selected' : '') + '>' + hw3[k].o[i] + '</option>').join('') + '</select><div class="fb"></div></div></div>'; }).join('') + '</div>' +
    '<div class="hw-task" id="hw4"><p class="caps">Task 4 · 3 sentences</p><h3>My day yesterday</h3><p class="ins"><b lang="en">Tell about your day yesterday, like Mrs Pudding. Choose a word, a time and an action for each line. Start with “First,” and end with “Finally,”.</b><br>Расскажи про свой вчерашний день, как Mrs Pudding: выбери слово-подсказку, время и действие.</p>' +
      ['Morning', 'Afternoon', 'Evening'].map((lab, r) => '<div class="dayrow" data-r="' + r + '"><span class="lab">' + lab + '</span>' + sel('s', selSeq, t4[r][0]) + sel('t', selTime, t4[r][1]) + sel('a', selAct, t4[r][2]) + '</div>').join('') +
      '<div class="toolbar" style="margin:12px 0 0"><button class="btn btn--green btn--sm" id="hw4check" type="button">Check my day</button></div><div class="fb"></div><div class="tc-out" id="hw4out"></div></div>';
  mountPlayers(body);
  if (state.hw.t4) $('#hw4out').textContent = state.hw.t4.map(r => r.join(' ')).join(' ');
  let active = null;
  const done1 = () => { state.hw.t1.length === HW1.length && toast('✓ Task 1 готово!'); };
  body.addEventListener('click', e => {
    const g = e.target.closest('.gap');
    if (g && !g.classList.contains('ok')) { $$('#hw1 .gap').forEach(x => x.classList.remove('active')); g.classList.add('active'); active = +g.dataset.g; return; }
    const w = e.target.closest('#hw1 .pchip');
    if (w) {
      let k = active; if (k === null || state.hw.t1.includes(k)) k = HW1.findIndex((_, i) => !state.hw.t1.includes(i)); if (k < 0) return;
      const gap = $('#hw1 .gap[data-g="' + k + '"]');
      if (HW1[k].w === w.dataset.w) { gap.textContent = HW1[k].w; gap.classList.remove('active', 'bad'); gap.classList.add('ok'); w.classList.add('used'); state.hw.t1.push(k); active = null; save(); sync(); $('#hw1 > .fb').innerHTML = ''; done1(); }
      else { gap.classList.remove('bad'); void gap.offsetWidth; gap.classList.add('bad'); $('#hw1 > .fb').innerHTML = why('Пропуск ' + (k + 1) + ': «' + esc(w.dataset.w) + '» здесь не звучит. ' + HW1[k].hint); }
      return;
    }
    const o = e.target.closest('#hw2 .opt');
    if (o && !o.disabled) {
      const row = o.closest('.tf-row'), k = +row.dataset.k;
      if (+o.dataset.i === HW2[k].a) { o.classList.add('is-ok'); o.querySelector('.mark').textContent = '✓'; $$('.opt', row).forEach(x => x.disabled = true); $('.fb', row).innerHTML = ''; if (!state.hw.t2.includes(k)) state.hw.t2.push(k); save(); sync(); }
      else { o.classList.remove('is-bad'); void o.offsetWidth; o.classList.add('is-bad'); $('.fb', row).innerHTML = why(HW2[k].why.replace(/Значит, .*$/, 'Подумай ещё раз и выбери другой ответ.')); setTimeout(() => o.classList.remove('is-bad'), 900); }
      return;
    }
    if (e.target.closest('#hw4check')) {
      const rows = $$('#hw4 .dayrow').map(r => ['s', 't', 'a'].map(c => $('select.' + c, r).value));
      const fb = $('#hw4 > .fb'); let msg = '';
      if (rows.some(r => r.some(v => !v))) msg = 'Выбери все три части в каждой строке: слово-подсказку, время и действие.';
      else if (rows[0][0] !== 'First,') msg = 'Первая строка — первое дело дня. Начни её со слова <i>First,</i>.';
      else if (rows[2][0] !== 'Finally,') msg = 'Последняя строка — последнее дело дня. Начни её со слова <i>Finally,</i>.';
      else if (!['Then,', 'After that,'].includes(rows[1][0])) msg = 'В середине говорим <i>Then,</i> или <i>After that,</i>.';
      else if (rows.some(r => !(r[1] in HW4TV))) { const bad = rows.find(r => !(r[1] in HW4TV))[1]; msg = '«' + esc(bad) + '» — так не говорят. Правильно: <i>at seven o’clock</i> (число + o’clock) или <i>at half past eight</i> (half past + число).'; }
      else if (new Set(rows.map(r => r[1])).size < 3) msg = 'Время в каждой строке должно быть разным.';
      else if (new Set(rows.map(r => r[2])).size < 3) msg = 'Выбери разные действия для утра, дня и вечера.';
      if (msg) { fb.innerHTML = why(msg); return; }
      state.hw.t4 = rows; save(); sync(); fb.innerHTML = '<div class="tc-good">Great! Прочитай свой рассказ вслух.</div>'; $('#hw4out').textContent = rows.map(r => r.join(' ')).join(' ');
    }
  });
  body.addEventListener('change', e => {
    const s = e.target.closest('#hw3 select'); if (!s || !s.value) return;
    const row = s.closest('.clockrow'), k = +row.dataset.k, [h, m] = HW3[k];
    if (s.value === '0') { s.className = 'ok'; s.disabled = true; $('.fb', row).innerHTML = ''; if (!state.hw.t3.includes(k)) state.hw.t3.push(k); save(); sync(); }
    else { s.className = 'bad'; $('.fb', row).innerHTML = why(m === 0 ? 'Длинная стрелка на 12 — значит <i>o’clock</i>. Посмотри, на какое число показывает короткая стрелка.' : 'Длинная стрелка на 6 — <i>half past</i>. Короткая стрелка уже прошла одно число, но ещё не дошла до следующего — называем то, которое она прошла.'); }
  });
}

/* ---------- reflection ---------- */
function initRef() {
  const body = $('#ref-body');
  const H = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  body.innerHTML = '<div class="hw-task"><p class="caps">Рефлексия 1</p><h3>Что было сложнее всего?</h3><p class="ins">Можно выбрать несколько.</p><div class="chip-set">' +
    REF.map(c => '<button type="button" class="chip-pick' + (state.ref.chips.includes(c) ? ' on' : '') + '" data-c="' + esc(c) + '">' + esc(c) + '</button>').join('') + '</div></div>' +
    '<div class="hw-task"><p class="caps">Рефлексия 2</p><h3>What time is it now?</h3><p class="ins">Посмотри на часы и скажи по-английски — примерно, до получаса.</p><div class="dayrow" style="border:0"><span class="lab">It’s</span>' +
    '<select id="refM"><option value="">— choose —</option>' + ['o’clock', 'half past'].map(x => '<option' + (state.ref.m === x ? ' selected' : '') + '>' + x + '</option>').join('') + '</select>' +
    '<select id="refH"><option value="">— hour —</option>' + H.map(x => '<option' + (state.ref.h === x ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></div><div class="tc-out" id="refOut"></div></div>';
  const out = () => { const { h, m } = state.ref; $('#refOut').textContent = h && m ? (m === 'o’clock' ? 'It’s ' + h + ' o’clock.' : 'It’s half past ' + h + '.') : ''; };
  out();
  body.addEventListener('click', e => { const c = e.target.closest('.chip-pick'); if (!c) return; const v = c.dataset.c, i = state.ref.chips.indexOf(v); if (i < 0) state.ref.chips.push(v); else state.ref.chips.splice(i, 1); c.classList.toggle('on'); save(); });
  body.addEventListener('change', () => { state.ref.h = $('#refH').value; state.ref.m = $('#refM').value; save(); out(); });
}

/* ---------- chrome: drawer, reset, snow, reveal ---------- */
function initChrome() {
  const open = () => { $('#drawer').classList.add('open'); $('#drawer').setAttribute('aria-hidden', 'false'); $('#scrim').classList.add('show'); };
  const close = () => { $('#drawer').classList.remove('open'); $('#drawer').setAttribute('aria-hidden', 'true'); $('#scrim').classList.remove('show'); $('#modal').classList.remove('open'); };
  $('#openCards').addEventListener('click', open); $('#closeDrawer').addEventListener('click', close); $('#scrim').addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  $('#resetBtn').addEventListener('click', () => { $('#modal').classList.add('open'); $('#scrim').classList.add('show'); });
  $('#cancelReset').addEventListener('click', close);
  $('#confirmReset').addEventListener('click', () => { try { localStorage.removeItem(STORE); } catch (e) {} location.reload(); });
  const snow = $('#snow');
  if (snow && !reduceMotion) for (let i = 0; i < 34; i++) { const f = document.createElement('i'); f.className = 'flake'; const z = 2 + Math.random() * 5; f.style.width = f.style.height = z + 'px'; f.style.left = Math.random() * 100 + '%';
    f.style.opacity = (0.25 + Math.random() * 0.6).toFixed(2); f.style.animationDuration = (11 + Math.random() * 16).toFixed(1) + 's'; f.style.animationDelay = (-Math.random() * 20).toFixed(1) + 's'; snow.appendChild(f); }
  const items = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) { const io = new IntersectionObserver(en => en.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .08 }); items.forEach(i => io.observe(i)); }
  else items.forEach(i => i.classList.add('in'));
}

/* ---------- init ---------- */
renderBoard(); initM0(); initM1(); initM2(); initM3(); initM4(); initM5(); initFinale(); initHW(); initRef(); initChrome(); mountPlayers(); sync();
save();
