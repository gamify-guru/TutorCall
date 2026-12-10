/* The Castle Ghost Who Forgot Christmas — TutorCall port of the arena lesson.
   One storage key, seeded shuffles (reset reshuffles), no answer keys in the student page. */
(() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const STORE = 'tutorcall-castle-ghost-forgot-christmas-v1';
const CODE = 'FROSTY-1225';

/* ---------------- state ---------------- */
const blank = () => ({
  seed: Math.floor(Math.random() * 1e9),
  m0: [], m1: [], m2: [], m3: [], m4: { order: [], route: [], delivered: false },
  keys: [],
  hw: { t1: {}, t2: [], t3: [], t4: {} },
  refl: { checks: [], answer: '', text: '' }
});
let S = blank();
try {
  const raw = localStorage.getItem(STORE);
  if (raw) {
    const o = JSON.parse(raw), b = blank();
    S = Object.assign(b, o);
    S.m4 = Object.assign(b.m4, o.m4 || {});
    S.hw = Object.assign(blank().hw, o.hw || {});
    S.refl = Object.assign(blank().refl, o.refl || {});
    if (!Array.isArray(S.keys)) S.keys = [];
  }
} catch (e) { S = blank(); }
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) {} };

/* ---------------- helpers ---------------- */
const norm = s => (s || '').toLowerCase().replace(/[’‘`´']/g, "'").replace(/[.,!?;:]/g, '').replace(/\s+/g, ' ').trim();
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
function feedback(node, text, ok) { if (!node) return; node.textContent = text; node.className = 'feedback ' + (ok ? 'ok' : 'no'); }
function why(node, text) { if (!node) return; if (text) { node.innerHTML = '<strong>Почему?</strong> ' + text; node.hidden = false; } else { node.hidden = true; node.textContent = ''; } }
function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(salt) { let a = (S.seed ^ hash(salt)) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/* seeded shuffle of indices 0..n-1, never the identity order */
function order(n, salt) {
  const r = rng(salt), a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  if (n > 1 && a.every((v, i) => v === i)) a.push(a.shift());
  return a;
}
/* option order where the correct option is never shown first */
function optOrder(n, correct, salt) {
  const a = order(n, salt);
  if (a[0] === correct) { const k = 1 + Math.floor(rng(salt + '#')() * (n - 1)); [a[0], a[k]] = [a[k], a[0]]; }
  return a;
}
function shake(n) { n.classList.add('shake'); setTimeout(() => n.classList.remove('shake'), 480); }

/* ================= MISSION 0 — word matching ================= */
const M0 = [
  { w: 'hall', ru: 'зал, холл', ic: '🏛️' },
  { w: 'dining room', ru: 'столовая', ic: '🍽️' },
  { w: 'bedroom', ru: 'спальня', ic: '🛏️' },
  { w: 'garden', ru: 'сад', ic: '❄️🌳' },
  { w: 'hungry', ru: 'голодный', ic: '🍪' },
  { w: 'footprints', ru: 'следы на снегу', ic: '🐾' },
  { w: 'alone', ru: 'один, в одиночку', ic: '🕯️' },
  { w: 'Christmas', ru: 'Рождество', ic: '🎄' }
];
let m0Sel = null;
function buildM0() {
  const wBox = $('#m0Words'), pBox = $('#m0Pairs');
  wBox.innerHTML = ''; pBox.innerHTML = '';
  const left = order(M0.length, 'm0L' + S.m0shuffle), right = order(M0.length, 'm0R' + S.m0shuffle);
  left.forEach(i => {
    const b = el('button', 'chip', esc(M0[i].w)); b.type = 'button'; b.dataset.i = i;
    if (S.m0.includes(i)) b.classList.add('matched');
    b.onclick = () => {
      if (b.classList.contains('matched')) return;
      $$('#m0Words .chip').forEach(c => c.classList.remove('picked'));
      b.classList.add('picked'); m0Sel = i;
    };
    wBox.appendChild(b);
  });
  right.forEach(i => {
    const b = el('button', 'chip', M0[i].ic + ' ' + esc(M0[i].ru)); b.type = 'button'; b.dataset.i = i;
    if (S.m0.includes(i)) b.classList.add('matched');
    b.onclick = () => {
      if (b.classList.contains('matched')) return;
      if (m0Sel === null) { feedback($('#m0Fb'), 'Сначала нажми английское слово 👆', false); return; }
      if (m0Sel === i) {
        S.m0.push(i); save();
        $$(`#mission0 .chip[data-i="${i}"]`).forEach(c => { c.classList.remove('picked'); c.classList.add('matched'); });
        feedback($('#m0Fb'), `Отлично! «${M0[i].w}» = ${M0[i].ru} ✔`, true); why($('#m0Why'));
        m0Sel = null;
        if (S.m0.length === M0.length) feedback($('#m0Fb'), 'Все слова проснулись! Переходим к Миссии 1 →', true);
        renderProgress();
      } else {
        shake(b);
        feedback($('#m0Fb'), 'Пока не совпадает… Попробуй ещё раз, это нормально!', false);
        why($('#m0Why'), `«${M0[i].ru}» по-английски — <em>${esc(M0[i].w)}</em>, а не <em>${esc(M0[m0Sel].w)}</em>. Найди другую пару для «${esc(M0[m0Sel].w)}».`);
      }
    };
    pBox.appendChild(b);
  });
}
$('#m0Reset').onclick = () => { S.m0 = []; S.m0shuffle = (S.m0shuffle || 0) + 1; m0Sel = null; save(); buildM0(); why($('#m0Why')); feedback($('#m0Fb'), 'Карты перемешаны. Поехали!', true); renderProgress(); };

/* ================= word builder (tap words to compose) ================= */
function makeBuilder(host, words, extra, salt, ph) {
  const all = words.concat(extra);
  const built = el('div', 'tc-built'); built.dataset.ph = ph || 'Нажимай слова ниже…';
  built.setAttribute('aria-label', 'Твой вопрос'); built.setAttribute('aria-live', 'polite');
  const bank = el('div', 'chipline tc-bank');
  const bOrd = order(all.length, salt); if (all[bOrd[0]] === words[0]) bOrd.push(bOrd.shift());
  bOrd.forEach(k => {
    const c = el('button', 'chip', esc(all[k])); c.type = 'button';
    c.onclick = () => {
      if (c.classList.contains('used')) return;
      c.classList.add('used');
      const t = el('button', 'chip', esc(all[k])); t.type = 'button'; t.dataset.w = all[k];
      t.onclick = () => { if (host.classList.contains('done')) return; t.remove(); c.classList.remove('used'); };
      built.appendChild(t);
    };
    bank.appendChild(c);
  });
  return {
    built, bank,
    words: () => $$('.chip', built).map(c => c.dataset.w),
    text: () => $$('.chip', built).map(c => c.dataset.w).join(' '),
    clear: () => { built.innerHTML = ''; $$('.chip', bank).forEach(c => c.classList.remove('used')); },
    lock: (txt) => { built.innerHTML = ''; built.appendChild(el('span', 'tc-gapq', esc(txt))); }
  };
}
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
/* Russian explanation for a wrong question */
function whyQuestion(ws, item) {
  if (!ws.length) return 'Нажимай слова, чтобы собрать вопрос.';
  const lw = ws.map(w => w.toLowerCase());
  const want = item.words[0].toLowerCase();
  if (lw.includes('did')) return 'В вопросах с to be не нужен <em>did</em>: глагол <em>was / were</em> сам встаёт в начало.';
  if (lw.includes('is') || lw.includes('are')) return 'Это было вчера / прошлой ночью — нужен <em>was / were</em>, а не <em>is / are</em>.';
  if (want === 'were' && lw.includes('was')) return 'С <em>you / we / they</em> и с несколькими предметами нужен <em>were</em>, а не <em>was</em>.';
  if (want === 'was' && lw.includes('were')) return 'С <em>he / she / it</em>, с одним человеком или предметом нужен <em>was</em>, а не <em>were</em>.';
  if (lw[0] !== 'was' && lw[0] !== 'were') return 'В вопросе глагол <em>Was / Were</em> стоит первым — перед подлежащим.';
  if (ws.length < item.words.length) return 'Не хватает слов — вопрос ещё не закончен.';
  return 'Порядок такой: <em>Was / Were</em> → кто? → где / какой? Проверь, всё ли на месте.';
}
function buildFixTask(hostSel, data, stateArr, keyN, salt) {
  const host = $(hostSel); host.innerHTML = '';
  data.forEach((item, i) => {
    const card = el('div', 'task');
    card.innerHTML = `<div class="q"><span style="opacity:.75">Призрак сказал:</span> <em>${esc(item.bad)}</em></div>`;
    const B = makeBuilder(card, item.words, item.extra, salt + i, 'Собери правильный вопрос: нажимай слова ниже…');
    card.appendChild(B.built); card.appendChild(B.bank);
    const row = el('div', 'row');
    row.innerHTML = `<button class="btn sec hchk" type="button">Проверить</button><button class="btn sec hclr" type="button">Убрать слова</button>`;
    card.appendChild(row);
    const hint = el('div', 'hintline', '<div class="hint"></div>'), fb = el('div', 'feedback'), wy = el('div', 'tc-why'); wy.hidden = true;
    card.append(hint, fb, wy);
    let tries = 0;
    const finish = () => { card.classList.add('done'); B.lock(cap(item.words.join(' '))); row.hidden = true; };
    $('.hchk', card).onclick = () => {
      const ws = B.words();
      if (norm(ws.join(' ')) === norm(item.words.join(' '))) {
        finish(); hint.classList.remove('show'); why(wy);
        feedback(fb, item.praise || 'Верно! Вопрос построен правильно ✔', true);
        if (!stateArr.includes(i)) { stateArr.push(i); save(); if (stateArr.length >= data.length) grantKey(keyN); renderProgress(); }
        return;
      }
      tries++; shake(card);
      feedback(fb, ws.length ? 'Почти! Посмотри объяснение ниже.' : 'Собери вопрос из слов ✍️', false);
      why(wy, whyQuestion(ws, item));
      if (tries >= 2) { hint.classList.add('show'); $('.hint', card).innerHTML = `<span class="grumble">${item.grumble || 'Sir Frosty ворчит: «Глагол вперёд!»'}</span> Вопрос начинается с <strong>${esc(item.start)}</strong>`; }
    };
    $('.hclr', card).onclick = () => { B.clear(); why(wy); fb.textContent = ''; };
    if (stateArr.includes(i)) { finish(); feedback(fb, 'Уже решено ✔', true); }
    host.appendChild(card);
  });
}

/* ================= choice tasks (correct option is never first) ================= */
function buildChoiceTask(hostSel, data, stateArr, keyN, salt, opts = {}) {
  const host = $(hostSel); host.innerHTML = '';
  data.forEach((item, i) => {
    const card = el('div', 'task');
    card.innerHTML = `<div class="q">${item.q}</div><div class="opts"></div><div class="hintline"><div class="hint"></div></div><div class="feedback"></div><div class="tc-why" hidden></div>`;
    const fb = $('.feedback', card), hint = $('.hintline', card), box = $('.opts', card), wy = $('.tc-why', card);
    let tries = 0;
    const markDone = (silent) => {
      card.classList.add('done');
      $$('.opt', box).forEach(x => { if (Number(x.dataset.o) === item.correct) { x.classList.add('right'); x.classList.remove('dim'); } else x.classList.add('dim'); });
      feedback(fb, silent ? 'Уже решено ✔' : (item.praise || 'Правильно! ✔'), true);
    };
    optOrder(item.opts.length, item.correct, salt + i).forEach(oi => {
      const b = el('button', 'opt', esc(item.opts[oi])); b.type = 'button'; b.dataset.o = oi;
      b.onclick = () => {
        if (card.classList.contains('done')) return;
        if (oi === item.correct) {
          markDone(false); why(wy); hint.classList.remove('show');
          if (!stateArr.includes(i)) { stateArr.push(i); save(); if (keyN && stateArr.length >= data.length) grantKey(keyN); renderProgress(); if (opts.onSolve) opts.onSolve(); }
        } else {
          b.classList.add('wrong'); tries++; shake(card);
          setTimeout(() => b.classList.remove('wrong'), 900);
          feedback(fb, 'Не совсем. Попробуй ещё раз!', false);
          why(wy, item.why);
          if (tries >= 2) { hint.classList.add('show'); $('.hint', card).innerHTML = `<span class="grumble">${item.grumble || 'Мягкое ворчание…'}</span> Открой 🕯️ <strong>Question Cards</strong> — там правило.`; }
        }
      };
      box.appendChild(b);
    });
    if (stateArr.includes(i)) markDone(true);
    host.appendChild(card);
  });
}

/* ================= MISSION 1 ================= */
const M1 = [
  { bad: 'You were in the hall?', words: ['were', 'you', 'in', 'the', 'hall?'], extra: ['was', 'did'], start: 'Were you …?', grumble: 'Sir Frosty бормочет: «Глагол вперёд, пожалуйста!»' },
  { bad: 'Sir Frosty was in the dining room?', words: ['was', 'Sir Frosty', 'in', 'the', 'dining room?'], extra: ['were', 'is'], start: 'Was …?' },
  { bad: 'They was in the bedroom?', words: ['were', 'they', 'in', 'the', 'bedroom?'], extra: ['was', 'did'], start: 'Were they …?' },
  { bad: 'Was you hungry?', words: ['were', 'you', 'hungry?'], extra: ['was', 'are'], start: 'Were you …?', grumble: 'Помни: you всегда с were.' },
  { bad: 'The cat was in the garden?', words: ['was', 'the', 'cat', 'in', 'the', 'garden?'], extra: ['were', 'did'], start: 'Was …?' },
  { bad: 'You was alone?', words: ['were', 'you', 'alone?'], extra: ['was', 'is'], start: 'Were you …?' },
  { bad: 'Was there footprints in the snow?', words: ['were', 'there', 'footprints', 'in', 'the', 'snow?'], extra: ['was', 'did'], start: 'Were there …?', grumble: 'Много следов — значит were there.' },
  { bad: "She was in the Queen's bedroom?", words: ['was', 'she', 'in', 'the', "Queen's", 'bedroom?'], extra: ['were', 'are'], start: 'Was she …?' }
];
buildFixTask('#m1List', M1, S.m1, 1, 'm1-');
function statusMsg(hostSel, text, ok) { const host = $(hostSel); if (!host) return; $$('.status', host).forEach(n => n.remove()); host.appendChild(el('div', 'status feedback ' + (ok ? 'ok' : 'no'), text)); }
$('#m1CheckAll').onclick = () => {
  if (S.m1.length === M1.length) { statusMsg('#m1List', `Все ${M1.length} вопросов исправлены! Ключ 1 — твой 🗝️`, true); grantKey(1); setTimeout(() => jump('#mission2'), 650); }
  else statusMsg('#m1List', `Исправлено ${S.m1.length} из ${M1.length}. Собери остальные вопросы — и ключ будет твой.`, false);
};
$('#m1Next').onclick = () => jump('#mission2');

/* ================= MISSION 2 ================= */
const M2 = [
  { q: 'Was Sir Frosty in the dining room?', opts: ['Yes, he was. He was very hungry!', 'Yes, I was.', "No, we weren't."], correct: 0, why: 'Вопрос про Sir Frosty (he) — отвечаем <em>he was</em>, а не <em>I was</em> или <em>we weren\'t</em>.', praise: 'Да! Sir Frosty был в столовой и очень голоден.' },
  { q: "Were you in the Queen's bedroom?", opts: ['Yes, we were. It was huge!', "No, he wasn't.", 'Yes, it was.'], correct: 0, why: 'Ты спрашиваешь портреты (их двое): <em>Were you…?</em> → <em>Yes, we were.</em>', praise: 'Верно: Yes, we were. It was huge!' },
  { q: 'Was the ghost in the library at night?', opts: ["No, he wasn't. He was in the hall.", 'Yes, he was.', "No, I wasn't."], correct: 0, why: 'В библиотеке его не было — ночь он начал в зале (hall). Вопрос про he, поэтому <em>No, he wasn\'t.</em>, а не <em>I wasn\'t</em>.', praise: 'Правильно: нет, он был в зале.' },
  { q: 'Were the portraits in the hall?', opts: ['Yes, they were.', 'Yes, we was.', "No, it wasn't."], correct: 0, why: 'Портретов много — это <em>they</em>, значит <em>they were</em>. <em>We was</em> не бывает.', praise: 'Да, портреты висели в зале.' },
  { q: 'Was Snowball in the kitchen?', opts: ["No, she wasn't. She was in the garden.", 'Yes, she was.', "No, they weren't."], correct: 0, why: 'Кошка Snowball была в саду, а не на кухне. Она одна — <em>she wasn\'t</em>, не <em>they weren\'t</em>.', praise: 'Точно! Snowball была в саду.' },
  { q: 'Was the castle cold?', opts: ['Yes, it was.', 'Yes, he was.', "No, we weren't."], correct: 0, why: 'Castle — это предмет, значит <em>it</em>: <em>Yes, it was.</em>', praise: 'Да, в замке было холодно.' },
  { q: 'Were the gifts under the big Christmas tree?', opts: ['Yes, they were.', "No, it wasn't.", 'Yes, there was.'], correct: 0, why: 'Gifts — их много, это <em>they</em>: <em>Yes, they were.</em>', praise: 'Да, подарки лежали под ёлкой.' },
  { q: 'Was Sir Frosty alone last night?', opts: ["No, he wasn't. Snowball was with him.", 'Yes, he was alone.', 'Yes, I was.'], correct: 0, why: 'Кошка Snowball была рядом — значит не alone: <em>No, he wasn\'t.</em>', praise: 'Верно: кошка была с ним.' }
];
buildChoiceTask('#m2List', M2, S.m2, 2, 'm2-');
$('#m2CheckAll').onclick = () => {
  if (S.m2.length === M2.length) { statusMsg('#m2List', 'Портреты полностью ожили и улыбаются! Ключ 2 — твой 🗝️', true); grantKey(2); setTimeout(() => jump('#mission3'), 650); }
  else statusMsg('#m2List', `Отвечено ${S.m2.length} из ${M2.length}. Портреты ждут ещё пару вопросов…`, false);
};
$('#m2Next').onclick = () => jump('#mission3');

/* ================= MISSION 3 ================= */
const M3 = [
  { q: 'Snowball, were you in the garden?', opts: ['Yes, I was.', 'Yes, I were.', "No, he wasn't."], correct: 0, why: 'Кошка отвечает за себя — <em>I was</em>. <em>I were</em> не бывает.', praise: 'Мяу! Yes, I was.' },
  { q: 'Were there footprints in the snow?', opts: ['Yes, there were.', 'Yes, there was.', 'No, there was.'], correct: 0, why: 'Footprints — много следов, значит <em>there were</em>.', praise: 'Да, следы были — и они большие!' },
  { q: 'Was someone with you?', opts: ['Yes, Sir Frosty was.', 'Yes, Sir Frosty were.', "No, there weren't."], correct: 0, why: 'Sir Frosty — один (he), поэтому <em>was</em>.', praise: 'Да, призрак был рядом с кошкой.' },
  { q: 'True or False? <em>The snow was deep.</em> — Was the snow deep?', opts: ['True — Yes, it was.', "False — No, it wasn't."], correct: 0, why: 'Следы остались в снегу — значит снег был глубокий: <em>Yes, it was.</em>', praise: 'True! Снег был глубокий.' },
  { q: 'True or False? <em>Sir Frosty was happy in the morning.</em>', opts: ["False — No, he wasn't. He forgot Christmas.", 'True — Yes, he was.'], correct: 0, why: 'Утром Sir Frosty всё забыл и расстроился — <em>No, he wasn\'t.</em>', praise: 'False — он был расстроен, потому что забыл.' },
  { q: 'True or False? <em>The footprints were small.</em>', opts: ["False — No, they weren't. They were big!", 'True — Yes, they were.'], correct: 0, why: 'Посмотри на картинку из сада: следы большие и круглые.', praise: 'False! Следы были большие.' },
  { q: 'Was it sunny in the garden?', opts: ["No, it wasn't. It was night.", 'Yes, it was.', 'Yes, there were.'], correct: 0, why: 'Всё случилось ночью — солнца не было: <em>No, it wasn\'t.</em>', praise: 'Верно: было ночью.' },
  { q: 'Was there a gift near the Christmas tree?', opts: ['Yes, there was.', 'Yes, there were.', "No, there weren't."], correct: 0, why: 'Один подарок — <em>there was</em>.', praise: 'Да, подарок лежал у ёлки.' }
];
buildChoiceTask('#m3List', M3, S.m3, 3, 'm3-');
$('#m3CheckAll').onclick = () => {
  if (S.m3.length === M3.length) { statusMsg('#m3List', 'Snowball показала следы! Ключ 3 — твой 🗝️', true); grantKey(3); setTimeout(() => jump('#mission4'), 650); }
  else statusMsg('#m3List', `Ещё ${M3.length - S.m3.length} вопрос(ов) — и следы появятся.`, false);
};
$('#m3Next').onclick = () => jump('#mission4');

/* ================= MISSION 4 ================= */
const M4LINES = [
  'Good morning, Sir Frosty! Were you in the hall last night?',
  'Yes, I was. I left a gift there.',
  'Was the gift under the big clock?',
  'Yes, it was. Then I went to the dining room.',
  'Were you hungry?',
  'Yes, I was! I ate a little pudding.',
  'Were you in the garden too?',
  'Yes, I was. Snowball was with me.'
];
function buildDialogue() {
  const host = $('#m4Dialogue'); host.innerHTML = '';
  const dOrd = order(M4LINES.length, 'm4d'); if (dOrd[0] === 0) dOrd.push(dOrd.shift());
  dOrd.forEach(i => {
    const line = el('button', 'stackline'); line.type = 'button';
    line.style.textAlign = 'left'; line.style.width = '100%';
    line.innerHTML = `<span class="idx">··</span><span>${esc(M4LINES[i])}</span>`;
    line.dataset.i = i;
    line.onclick = () => {
      const expect = S.m4.order.length;
      if (i === expect) {
        S.m4.order.push(i); save();
        line.classList.add('tc-done'); $('.idx', line).textContent = String(expect + 1).padStart(2, '0');
        feedback($('#m4Fb'), 'Верная реплика! Продолжай…', true); why($('#m4Why'));
        if (S.m4.order.length === M4LINES.length) feedback($('#m4Fb'), 'Диалог готов! Sir Frosty кивает: «Yes, that is right!»', true);
      } else {
        shake(line);
        feedback($('#m4Fb'), 'Эта реплика идёт в другом месте.', false);
        why($('#m4Why'), expect === 0 ? 'Диалог начинается с приветствия и первого вопроса <em>Were you…?</em>'
          : expect % 2 === 1 ? `После вопроса «${esc(M4LINES[expect - 1])}» нужен короткий ответ: <em>Yes, I was / Yes, it was</em>.`
          : 'После ответа идёт следующий вопрос — ищи реплику, которая начинается с <em>Was / Were</em> и продолжает историю.');
      }
    };
    host.appendChild(line);
  });
  S.m4.order.forEach((i, n) => { const l = $(`#m4Dialogue .stackline[data-i="${i}"]`); if (l) { l.classList.add('tc-done'); $('.idx', l).textContent = String(n + 1).padStart(2, '0'); } });
}
const ROUTE = ['Hall', 'Dining room', "Queen's bedroom", 'Garden', 'Tower room'];
const ROOMS = ROUTE.concat(['Kitchen', 'Library']);
const CLUES = [
  'Was Sir Frosty in the hall first? — Yes, he was.',
  "Was he in the garden after the hall? — No, he wasn't. He was in the dining room.",
  "Was he in the Queen's bedroom after dinner? — Yes, he was.",
  'Were Sir Frosty and Snowball in the garden before the tower? — Yes, they were.',
  'Was the tower room his last stop? — Yes, it was.',
  "Was he in the kitchen or in the library? — No, he wasn't."
];
const ROUTE_WHY = [
  'Подсказка: «Was Sir Frosty in the hall first? — Yes, he was.» — маршрут начинается с зала.',
  "«No, he wasn't. He was in the dining room.» — после зала была столовая, а не сад.",
  "«Was he in the Queen's bedroom after dinner? — Yes, he was.» — после ужина он был в спальне королевы.",
  '«…in the garden before the tower? — Yes, they were.» — сад идёт перед башней.',
  '«Was the tower room his last stop? — Yes, it was.» — башня последняя.'
];
function buildRoute() {
  const cl = $('#m4Clues'); cl.innerHTML = '';
  order(CLUES.length, 'm4c').forEach(k => cl.appendChild(el('div', 'stackline', `<span class="idx">✦</span><span>${esc(CLUES[k])}</span>`)));
  const host = $('#m4Route'); host.innerHTML = '';
  let ord = order(ROOMS.length, 'm4r');
  if (ord[0] === 0) ord.push(ord.shift());
  ord.forEach(i => {
    const b = el('button', 'stop', esc(ROOMS[i])); b.type = 'button'; b.dataset.r = i;
    const pos = S.m4.route.indexOf(i);
    b.dataset.n = pos >= 0 ? String(pos + 1) : '?';
    if (pos >= 0) b.classList.add('hit');
    b.onclick = () => {
      if (b.classList.contains('hit')) return;
      const expect = S.m4.route.length;
      if (expect >= ROUTE.length) return;
      if (i === expect) {
        S.m4.route.push(i); save(); b.classList.add('hit'); b.dataset.n = String(expect + 1);
        feedback($('#m4RouteFb'), `${ROOMS[i]} — правильно! Следующая комната…`, true); why($('#m4RouteWhy'));
        if (S.m4.route.length === ROUTE.length) {
          feedback($('#m4RouteFb'), "Маршрут собран: Hall → Dining room → Queen's bedroom → Garden → Tower room. Все портреты улыбаются! Ключ 4 — твой 🗝️", true);
          grantKey(4);
        }
      } else {
        b.classList.add('miss'); setTimeout(() => b.classList.remove('miss'), 480);
        feedback($('#m4RouteFb'), 'Не та комната. Перечитай подсказки!', false);
        why($('#m4RouteWhy'), i >= ROUTE.length ? `В подсказке: «Was he in the kitchen or in the library? — No, he wasn't.» Значит, в ${i === 5 ? 'кухню' : 'библиотеку'} он не заходил.` : ROUTE_WHY[expect]);
      }
    };
    host.appendChild(b);
  });
}
$('#deliverBtn').onclick = () => {
  if (S.m4.route.length < ROUTE.length) {
    feedback($('#finalFb'), 'Сначала собери маршрут — нажми комнаты по порядку 🗺️', false);
    $('#m4Route').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    return;
  }
  S.m4.delivered = true; save();
  grantKey(4);
  $('#bloom').classList.add('on');
  feedback($('#finalFb'), 'Подарок доставлен! Sir Frosty улыбается: «Thank you! Were you a great detective? — Yes, you were!» 🎁', true);
  celebrate(); renderProgress();
};
function celebrate() {
  if (reduced) return;
  const host = $('#finale');
  for (let i = 0; i < 26; i++) {
    const s = el('span', 'spark');
    s.style.left = (20 + Math.random() * 60) + '%'; s.style.top = (30 + Math.random() * 40) + '%';
    s.style.setProperty('--dx', (Math.random() * 420 - 210) + 'px'); s.style.setProperty('--dy', (-Math.random() * 320 - 40) + 'px');
    s.style.animationDelay = (Math.random() * .9) + 's';
    host.appendChild(s); requestAnimationFrame(() => s.classList.add('fly')); setTimeout(() => s.remove(), 4200);
  }
}

/* ================= HOMEWORK — Домашняя миссия ================= */
const HW1 = [
  { p: 'you / at home / yesterday', words: ['were', 'you', 'at', 'home', 'yesterday?'], extra: ['was', 'did'], answers: ['Yes, I was.', "No, I wasn't.", 'Yes, you were.'], ok: [0, 1], whyA: 'Ты отвечаешь про себя: <em>Yes, I was.</em> или <em>No, I wasn\'t.</em>' },
  { p: 'your mum / in the kitchen / this morning', words: ['was', 'your', 'mum', 'in', 'the', 'kitchen', 'this morning?'], extra: ['were', 'did'], answers: ['Yes, she was.', "No, she wasn't.", 'Yes, she were.'], ok: [0, 1], whyA: 'Mum — это <em>she</em>, а с she нужен <em>was / wasn\'t</em>.' },
  { p: 'your friends / at school / on Monday', words: ['were', 'your', 'friends', 'at', 'school', 'on Monday?'], extra: ['was', 'is'], answers: ['Yes, they were.', "No, they weren't.", 'Yes, they was.'], ok: [0, 1], whyA: 'Friends — это <em>they</em>, с they нужен <em>were / weren\'t</em>.' },
  { p: 'the weather / cold / yesterday', words: ['was', 'the', 'weather', 'cold', 'yesterday?'], extra: ['were', 'did'], answers: ['Yes, it was.', "No, it wasn't.", 'Yes, it were.'], ok: [0, 1], whyA: 'Weather — это <em>it</em>, с it нужен <em>was / wasn\'t</em>.' },
  { p: 'you / hungry / after school', words: ['were', 'you', 'hungry', 'after', 'school?'], extra: ['was', 'are'], answers: ['Yes, I was.', "No, I wasn't.", 'Yes, we was.'], ok: [0, 1], whyA: 'Про себя: <em>I was / I wasn\'t</em>. <em>We was</em> не бывает.' }
];
const HW2 = [
  { q: 'Ask about: <em>you / at school</em>', opts: ['Were you at school?', 'You was at school?', 'Was you at school?'], correct: 0, why: 'С <em>you</em> всегда <em>were</em>, и глагол стоит первым.' },
  { q: 'Ask about: <em>your mum / in the kitchen</em>', opts: ['Was your mum in the kitchen?', 'Your mum was in the kitchen?', 'Were your mum in the kitchen?'], correct: 0, why: 'Mum — одна (she) → <em>was</em>, и <em>was</em> идёт в начало вопроса.' },
  { q: 'Ask about: <em>they / in the park</em>', opts: ['Were they in the park?', 'Was they in the park?', 'They were in the park?'], correct: 0, why: '<em>They</em> → <em>were</em>; в вопросе <em>were</em> стоит первым.' },
  { q: 'Ask about: <em>the weather / cold</em>', opts: ['Was the weather cold?', 'The weather was cold?', 'Were the weather cold?'], correct: 0, why: 'Weather — это <em>it</em> → <em>was</em>, и глагол впереди.' },
  { q: 'Ask about: <em>you / hungry</em>', opts: ['Were you hungry?', 'You were hungry?', 'Was you hungry?'], correct: 0, why: 'Вопрос начинается с глагола: <em>Were you…?</em> <em>Was you</em> не бывает.' },
  { q: 'Ask about: <em>we / at home</em>', opts: ['Were we at home?', 'Was we at home?', 'We were at home?'], correct: 0, why: '<em>We</em> → <em>were</em>, и <em>were</em> идёт первым.' }
];
const HW3 = [
  { q: 'Were you in the garden last night?', a: ['Yes, I', '.'], opts: ['was', 'were', "wasn't"], correct: 0, why: '<em>I</em> → <em>was</em>. Snowball была в саду — значит <em>Yes, I was.</em>' },
  { q: 'Were there footprints in the snow?', a: ['Yes, there', '.'], opts: ['were', 'was', "weren't"], correct: 0, why: 'Footprints — много следов, поэтому <em>there were</em>.' },
  { q: 'Was Sir Frosty with you?', a: ['Yes, he', '.'], opts: ['was', 'were', "wasn't"], correct: 0, why: 'Sir Frosty = <em>he</em> → <em>was</em>. Он был рядом с кошкой.' },
  { q: 'Was it cold in the garden?', a: ['Yes, it', '. It was snowy!'], opts: ['was', 'were', "weren't"], correct: 0, why: '<em>It</em> → <em>was</em>. Зимней ночью в саду холодно.' },
  { q: 'Were you alone in the garden?', a: ['No, I', '. Sir Frosty was with me.'], opts: ["wasn't", "weren't", 'was'], correct: 0, why: 'Snowball была не одна (с Sir Frosty) → <em>No, I wasn\'t.</em> С I — <em>wasn\'t</em>, не <em>weren\'t</em>.' },
  { q: 'Was the last gift under the tree?', a: ['No, it', '. It was in the tower room.'], opts: ["wasn't", "weren't", 'was'], correct: 0, why: 'Последний подарок был в башне → <em>No, it wasn\'t.</em>' }
];
const HW4Q = [
  { q: 'Were you in the tower last night, Sir Frosty?', a: 0, why: 'Вопрос <em>Were you…?</em> к Sir Frosty → он отвечает про себя: <em>Yes, I was.</em>' },
  { q: 'Was the gift for Snowball?', a: 1, why: 'Gift — это <em>it</em>: <em>No, it wasn\'t.</em> Подарок был для мышонка.' },
  { q: 'Was the mouse happy?', a: 2, why: 'Mouse — <em>he</em>: <em>Yes, he was!</em>' },
  { q: 'Were the candles in the tower warm?', a: 3, why: 'Candles — их много (<em>they</em>): <em>Yes, they were.</em>' }
];
const HW4A = ['Yes, I was. I put the last gift there.', "No, it wasn't. It was for the little mouse.", 'Yes, he was! Happy Christmas!', 'Yes, they were. The room was cosy.', 'Yes, she were.'];
const HW_TOTAL = HW1.length + HW2.length + HW3.length + HW4Q.length;
function hwDone() {
  const t1 = HW1.filter((it, i) => { const s = S.hw.t1[i]; return s && s.q && it.ok.includes(s.a); }).length;
  const t4 = HW4Q.filter((it, i) => S.hw.t4[i] === it.a).length;
  return t1 + S.hw.t2.length + S.hw.t3.length + t4;
}
function buildHW1() {
  const host = $('#hw1'); host.innerHTML = '';
  HW1.forEach((it, i) => {
    const st = S.hw.t1[i] || (S.hw.t1[i] = { q: false, a: null });
    const card = el('div', 'task');
    card.innerHTML = `<div class="q" style="font-size:.98rem">Topic: <em>${esc(it.p)}</em></div>`;
    const B = makeBuilder(card, it.words, it.extra, 'hw1-' + i, 'Build the question: tap the words below…');
    card.append(B.built, B.bank);
    const row = el('div', 'row', '<button class="btn sec hchk" type="button">Check</button><button class="btn sec hclr" type="button">Clear</button>');
    const ans = el('div', 'tc-ans'); ans.innerHTML = '<div class="lbl">Your short answer (true for you):</div><div class="chipline"></div>'; ans.hidden = true;
    const fb = el('div', 'feedback'), wy = el('div', 'tc-why'); wy.hidden = true;
    card.append(row, ans, fb, wy);
    const showAns = () => {
      ans.hidden = false; const line = $('.chipline', ans); line.innerHTML = '';
      [2, 0, 1].forEach(k => {
        const c = el('button', 'chip' + (st.a === k ? ' picked' : ''), esc(it.answers[k])); c.type = 'button';
        c.onclick = () => {
          st.a = k; save();
          $$('.chip', line).forEach(x => x.classList.remove('picked')); c.classList.add('picked');
          if (it.ok.includes(k)) { card.classList.add('done'); feedback(fb, 'Great! Question and answer are both correct ✔', true); why(wy); }
          else { card.classList.remove('done'); shake(card); feedback(fb, 'Not quite — try another answer.', false); why(wy, it.whyA); }
          renderHW();
        };
        line.appendChild(c);
      });
    };
    const qDone = () => { B.lock(cap(it.words.join(' '))); row.hidden = true; card.classList.add('qdone'); B.bank.hidden = true; showAns(); };
    $('.hchk', row).onclick = () => {
      const ws = B.words();
      if (norm(ws.join(' ')) === norm(it.words.join(' '))) { st.q = true; save(); qDone(); feedback(fb, 'The question is correct ✔ Now choose your answer.', true); why(wy); renderHW(); }
      else { shake(card); feedback(fb, ws.length ? 'Not yet — read the tip below.' : 'Tap the words to build a question ✍️', false); why(wy, whyQuestion(ws, it)); }
    };
    $('.hclr', row).onclick = () => { B.clear(); why(wy); fb.textContent = ''; };
    if (st.q) { qDone(); if (it.ok.includes(st.a)) { card.classList.add('done'); feedback(fb, 'Done ✔', true); } }
    host.appendChild(card);
  });
}
function buildHW3() {
  const host = $('#hw3'); host.innerHTML = '';
  HW3.forEach((it, i) => {
    const card = el('div', 'task');
    card.innerHTML = `<div class="q">${esc(it.q)}</div><div class="tc-gapq">— ${esc(it.a[0])} <span class="tc-gap">___</span>${esc(it.a[1])}</div><div class="chipline"></div><div class="feedback"></div><div class="tc-why" hidden></div>`;
    const line = $('.chipline', card), gap = $('.tc-gap', card), fb = $('.feedback', card), wy = $('.tc-why', card);
    const done = () => { card.classList.add('done'); gap.textContent = it.opts[it.correct]; line.hidden = true; };
    optOrder(it.opts.length, it.correct, 'hw3-' + i).forEach(k => {
      const c = el('button', 'chip', esc(it.opts[k])); c.type = 'button';
      c.onclick = () => {
        if (card.classList.contains('done')) return;
        if (k === it.correct) { done(); feedback(fb, 'Meow! Correct ✔', true); why(wy); if (!S.hw.t3.includes(i)) { S.hw.t3.push(i); save(); } renderHW(); }
        else { shake(c); gap.textContent = it.opts[k]; feedback(fb, 'Not quite — try again.', false); why(wy, it.why); }
      };
      line.appendChild(c);
    });
    if (S.hw.t3.includes(i)) { done(); feedback(fb, 'Done ✔', true); }
    host.appendChild(card);
  });
}
function buildHW4() {
  const host = $('#hw4'); host.innerHTML = '';
  HW4Q.forEach((it, i) => {
    const card = el('div', 'task');
    card.innerHTML = `<div class="q">${esc(it.q)}</div><select class="tc-sel" aria-label="Answer for question ${i + 1}"><option value="">— choose an answer —</option></select><div class="feedback"></div><div class="tc-why" hidden></div>`;
    const sel = $('select', card), fb = $('.feedback', card), wy = $('.tc-why', card);
    optOrder(HW4A.length, it.a, 'hw4-' + i).forEach(k => { const o = el('option', null, esc(HW4A[k])); o.value = k; sel.appendChild(o); });
    const apply = (silent) => {
      const v = sel.value === '' ? null : Number(sel.value);
      if (v === null) { card.classList.remove('done'); fb.textContent = ''; why(wy); return; }
      if (v === it.a) { card.classList.add('done'); feedback(fb, silent ? 'Done ✔' : 'Correct ✔', true); why(wy); }
      else { card.classList.remove('done'); if (!silent) shake(card); feedback(fb, 'This answer does not fit. Try another one.', false); why(wy, it.why); }
    };
    if (S.hw.t4[i] != null) sel.value = String(S.hw.t4[i]);
    sel.onchange = () => { S.hw.t4[i] = sel.value === '' ? null : Number(sel.value); save(); apply(false); renderHW(); };
    apply(true);
    host.appendChild(card);
  });
}
function renderHW() {
  const d = hwDone();
  $('#hwCount').textContent = `${d} / ${HW_TOTAL}`;
  $('#hwBar').style.width = (d / HW_TOTAL * 100) + '%';
  if (d === HW_TOTAL) feedback($('#hwFb'), 'Домашняя миссия выполнена! Загляни в раздел «Код и рефлексия» ниже 🔑', true);
  renderProgress();
}

/* ================= keys, map, code ================= */
function grantKey(n) { if (!S.keys.includes(n)) { S.keys.push(n); save(); } renderProgress(); }
function renderProgress() {
  const k = S.keys.length;
  $$('.keydot').forEach(d => d.classList.toggle('on', Number(d.dataset.k) <= k));
  $('#progressBar').style.width = (k / 4 * 100) + '%';
  $('#progressText').textContent = `Ключи собраны: ${k} из 4`;
  const names = ['Статус: спит', 'Статус: живой', 'Статус: улыбается'];
  $$('.portrait').forEach(p => {
    const on = k >= Number(p.dataset.p);
    p.classList.toggle('on', on);
    $('.st', p).textContent = on ? (k >= 4 ? names[2] : names[1]) : names[0];
    p.style.transform = on ? 'translateX(4px)' : 'none';
  });
  const d = hwDone(), open = k === 4 && d === HW_TOTAL;
  const marks = { m0: S.m0.length === M0.length, m1: S.keys.includes(1), m2: S.keys.includes(2), m3: S.keys.includes(3), m4: S.keys.includes(4) && S.m4.delivered, hw: d === HW_TOTAL, code: open };
  $$('.tc-map a').forEach(a => a.classList.toggle('done', !!marks[a.dataset.m]));
  const box = $('#codeBox');
  box.classList.toggle('open', open);
  $('#codeVal').textContent = open ? CODE : '🔒 ••••••';
  $('#codeHint').textContent = open ? 'Покажи этот код учителю. Sir Frosty говорит: «Thank you, detective!»'
    : `Осталось: ключи ${k} из 4 · Домашняя миссия ${d} из ${HW_TOTAL}.`;
}
function jump(sel) { const t = $(sel); if (t) t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); }

/* ================= REFLECTION ================= */
const REFL = ['Вопросы Were you…? / Was he…?', 'Короткие ответы', 'Слова и новая лексика', 'Диалог и говорение'];
function buildRefl() {
  const host = $('#reflChecks'); host.innerHTML = '';
  REFL.forEach((t, i) => {
    const b = el('button', 'chip' + (S.refl.checks.includes(i) ? ' picked' : ''), esc(t)); b.type = 'button';
    b.style.display = 'block'; b.style.width = '100%'; b.style.textAlign = 'left'; b.style.marginBottom = '.55rem';
    b.onclick = () => { b.classList.toggle('picked'); S.refl.checks = S.refl.checks.includes(i) ? S.refl.checks.filter(x => x !== i) : S.refl.checks.concat(i); save(); };
    host.appendChild(b);
  });
  const ans = $('#reflAnswer'); ans.innerHTML = '';
  ['Yes, I was.', "No, I wasn't.", "Yes, I was. I was at my grandma's."].forEach(t => {
    const b = el('button', 'chip' + (S.refl.answer === t ? ' picked' : ''), esc(t)); b.type = 'button';
    b.onclick = () => { S.refl.answer = t; save(); $$('#reflAnswer .chip').forEach(c => c.classList.remove('picked')); b.classList.add('picked'); feedback($('#reflFb'), 'Отличный короткий ответ! Можно добавить полный: «Yes, I was. I was at home.»', true); };
    ans.appendChild(b);
  });
  const txt = $('#reflText'); txt.value = S.refl.text || '';
  txt.oninput = () => { S.refl.text = txt.value; save(); };
}
$('#reflSave').onclick = () => { save(); feedback($('#reflFb'), 'Спасибо! Урок завершён. 🎄', true); };

/* ================= modals ================= */
const rules = $('#rulesOverlay'), reset = $('#resetOverlay');
const openRules = () => { rules.classList.add('open'); document.body.style.overflow = 'hidden'; };
const closeRules = () => { rules.classList.remove('open'); document.body.style.overflow = ''; };
['#openRules', '#openRules2', '#openRules3'].forEach(s => { const b = $(s); if (b) b.onclick = openRules; });
$('#closeRules').onclick = closeRules;
rules.addEventListener('click', e => { if (e.target === rules) closeRules(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeRules(); reset.classList.remove('open'); document.body.style.overflow = ''; } });
const askReset = () => { reset.classList.add('open'); document.body.style.overflow = 'hidden'; };
['#resetBtn', '#resetBtn2'].forEach(s => { const b = $(s); if (b) b.onclick = askReset; });
$('#resetNo').onclick = () => { reset.classList.remove('open'); document.body.style.overflow = ''; };
$('#resetYes').onclick = () => { try { localStorage.removeItem(STORE); } catch (e) {} location.reload(); };
reset.addEventListener('click', e => { if (e.target === reset) { reset.classList.remove('open'); document.body.style.overflow = ''; } });
$('#startQuest').onclick = () => jump('#mission0');

/* ================= scroll reveal ================= */
if ('IntersectionObserver' in window && !reduced) {
  const io = new IntersectionObserver(entries => { entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { threshold: .12, rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(n => io.observe(n));
} else $$('.rv').forEach(n => n.classList.add('in'));

/* ================= snow canvas ================= */
(function snowfall() {
  const c = $('#snow'); if (!c) return;
  const ctx = c.getContext('2d');
  let w = 0, h = 0, flakes = [], raf = null;
  function size() {
    const r = c.getBoundingClientRect();
    w = c.width = Math.max(320, Math.floor(r.width)); h = c.height = Math.max(240, Math.floor(r.height));
    const count = Math.min(120, Math.floor(w / 11));
    flakes = Array.from({ length: count }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2.6 + .8, s: Math.random() * .55 + .18, d: Math.random() * Math.PI * 2, o: Math.random() * .55 + .35 }));
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      ctx.globalAlpha = f.o; ctx.fillStyle = '#FFFDF6';
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      f.d += .012; f.y += f.s; f.x += Math.sin(f.d) * .55;
      if (f.y > h + 6) { f.y = -8; f.x = Math.random() * w; }
      if (f.x > w + 8) f.x = -8; if (f.x < -8) f.x = w + 8;
    }
    ctx.globalAlpha = 1;
    if (!reduced) raf = requestAnimationFrame(draw);
  }
  const img = $('#heroImg');
  if (img && !img.complete) img.addEventListener('load', size, { once: true });
  size(); draw();
  let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(size, 180); });
})();

/* ================= init ================= */
buildM0();
buildDialogue();
buildRoute();
buildHW1(); buildChoiceTask('#hw2', HW2, S.hw.t2, 0, 'hw2-', { onSolve: renderHW }); buildHW3(); buildHW4();
buildRefl();
renderHW();
if (S.m4.delivered) $('#bloom').classList.add('on');
save();
})();
