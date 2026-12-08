/* The Secret Santa Box Mystery — all tasks are built from Yulia's six recordings (audio/*.mp3).
   Transcripts were made with Whisper (small.en + medium.en agree word for word). */
window.SB = {
  STORAGE: "tutorcall-shadow-school-secret-santa-box-v1",
  CODE: "SANTA-BOX-7B",
  PEOPLE: ["Emily", "Oliver", "Mrs Green"],

  /* Voice notes. Parts: plain text or {p: phrase, ok: true/false}. ok = was/were + -ing. */
  NOTES: [
    { id: "e1", file: "audio/emily-1-standing.mp3", who: "Emily", sec: 5.5, parts: [
      ["I ", { id: "e1a", p: "was standing", ok: true, tag: "was standing near the bench" }, " near the bench after lunch."],
      ["I ", { id: "e1b", p: "was looking", ok: true, tag: "was looking at the cards" }, " at the cards, but the big box ", { id: "e1x", p: "wasn't", ok: false }, " there."]
    ], whyWho: "Это девочка-ученица: она стояла у скамейки и смотрела на открытки Тайного Санты. У миссис Грин голос взрослый, и она говорит про тележку и коробки." },
    { id: "e2", file: "audio/emily-2-putting-cards.mp3", who: "Emily", sec: 6.1, parts: [
      ["After lunch, I ", { id: "e2a", p: "was putting", ok: true, tag: "was putting cards on the bench" }, " cards on the bench, but the box ", { id: "e2x", p: "wasn't", ok: false }, " there."],
      ["I ", { id: "e2b", p: "was looking", ok: true, tag: "was looking for the box" }, " for it everywhere."]
    ], whyWho: "Тот же голос, что в записи про скамейку: девочка раскладывала открытки и искала коробку. Это Эмили." },
    { id: "o1", file: "audio/oliver-1-skis.mp3", who: "Oliver", sec: 5.8, parts: [
      ["I ", { id: "o1a", p: "was walking", ok: true, tag: "was walking past the bench" }, " past the bench."],
      ["I ", { id: "o1b", p: "was carrying", ok: true, tag: "was carrying skis" }, " my skis."],
      ["Mrs Green ", { id: "o1c", p: "was pushing", ok: true, tag: "was pushing a trolley" }, " a trolley."]
    ], whyWho: "Это мальчишеский голос, и он нёс лыжи. О миссис Грин он говорит «Mrs Green» — значит, это не она сама. Это Оливер." },
    { id: "o2", file: "audio/oliver-2-trolley-empty.mp3", who: "Oliver", sec: 5.2, parts: [
      ["While I ", { id: "o2a", p: "was walking", ok: true, tag: "was walking past" }, " past, Mrs Green ", { id: "o2b", p: "was pushing", ok: true, tag: "was pushing her trolley" }, " her trolley."],
      ["It ", { id: "o2x", p: "looked", ok: false }, " empty to me."]
    ], whyWho: "Снова мальчишеский голос, и он говорит о миссис Грин со стороны («Mrs Green was pushing her trolley»). Это Оливер." },
    { id: "g1", file: "audio/mrs-green-1-not-mopping.mp3", who: "Mrs Green", sec: 6.1, parts: [
      ["I ", { id: "g1a", p: "was taking", ok: true, tag: "was taking boxes to the fair" }, " boxes to the charity fair."],
      ["I ", { id: "g1b", p: "was not mopping", ok: true, tag: "was not mopping the floor" }, " the floor."],
      ["There ", { id: "g1x", p: "were", ok: false }, " three boxes on my trolley."]
    ], whyWho: "Говорит взрослая женщина про «my trolley» — свою тележку. Тележка у миссис Грин." },
    { id: "g2", file: "audio/mrs-green-2-three-boxes.mp3", who: "Mrs Green", sec: 7.7, parts: [
      ["I ", { id: "g2a", p: "was collecting", ok: true, tag: "was collecting boxes" }, " boxes for the charity fair."],
      ["My trolley ", { id: "g2x", p: "wasn't", ok: false }, " empty."],
      ["There ", { id: "g2y", p: "were", ok: false }, " three boxes on it."],
      ["I ", { id: "g2b", p: "was pushing", ok: true, tag: "was pushing it to the hall" }, " it to the hall."]
    ], whyWho: "Это голос взрослой женщины, она говорит про «my trolley» и ярмарку. Это миссис Грин." }
  ],

  /* Class 03 — was / were / wasn't / weren't (sentences heard in the notes) */
  AUX: [
    { id: "a1", note: "e1", t: "I ___ standing near the bench after lunch.", ok: "was", why: "I + was. Эмили говорит: «I was standing»." },
    { id: "a2", note: "e1", t: "I was looking at the cards, but the big box ___ there.", ok: "wasn't", why: "Коробки не было — нужно отрицание: wasn't = was not (the box — одна вещь)." },
    { id: "a3", note: "e2", t: "I ___ looking for it everywhere.", ok: "was", why: "I + was + looking. В записи: «I was looking for it everywhere»." },
    { id: "a4", note: "o1", t: "Mrs Green ___ pushing a trolley.", ok: "was", why: "Mrs Green — она (she), значит was." },
    { id: "a5", note: "o2", t: "While I ___ walking past, Mrs Green was pushing her trolley.", ok: "was", why: "I + was. Оливер говорит: «While I was walking past»." },
    { id: "a6", note: "g1", t: "I ___ not mopping the floor.", ok: "was", why: "Здесь уже есть not, поэтому нужно просто was: was not mopping." },
    { id: "a7", note: "g1", t: "There ___ three boxes on my trolley.", ok: "were", why: "Three boxes — много, поэтому there were." },
    { id: "a8", note: "g2", t: "My trolley ___ empty.", ok: "wasn't", why: "Миссис Грин спорит с Оливером: тележка НЕ была пустой — wasn't." },
    { id: "a9", note: "g2", t: "There ___ three boxes on it.", ok: "were", why: "Boxes — множественное число, значит were." }
  ],
  AUX_OPTS: ["was", "were", "wasn't", "weren't"],

  /* Class 04 — True / False / Not in the notes */
  TF: [
    { id: "t1", note: "e1", t: "Emily was standing near the bench after lunch.", ok: "True", why: "Эмили так и говорит: «I was standing near the bench after lunch»." },
    { id: "t2", note: "e2", t: "Emily was putting cards in the box.", ok: "False", why: "Она раскладывала открытки на скамейку (on the bench), а коробки там не было." },
    { id: "t3", note: "o1", t: "Oliver was carrying his skis.", ok: "True", why: "Оливер: «I was carrying my skis»." },
    { id: "t4", note: "o2", t: "Oliver thought the trolley looked full.", ok: "False", why: "Оливер сказал: «It looked empty to me» — тележка показалась ему пустой." },
    { id: "t5", note: "g1", t: "Mrs Green was mopping the floor.", ok: "False", why: "Миссис Грин: «I was not mopping the floor»." },
    { id: "t6", note: "g2", t: "There were three boxes on Mrs Green's trolley.", ok: "True", why: "Она говорит это в обеих записях: «There were three boxes»." },
    { id: "t7", note: "g2", t: "Mrs Green was pushing her trolley to the hall.", ok: "True", why: "Миссис Грин: «I was pushing it to the hall»." },
    { id: "t8", note: "o1", t: "Oliver was wearing a red hat.", ok: "Not in the notes", why: "Про шапку не говорит никто. Если в записях этого нет — выбирай «Not in the notes»." },
    { id: "t9", note: "e1", t: "Emily was talking to Oliver.", ok: "Not in the notes", why: "Эмили не упоминает Оливера, а он не упоминает её. В записях этого нет." }
  ],
  TF_OPTS: ["True", "False", "Not in the notes"],

  /* Class 05 — solve the case */
  WHERE: { q: "Where is the Secret Santa box now?", ok: "In the hall, with the charity fair boxes", opts: ["In the hall, with the charity fair boxes", "In Oliver's ski bag", "Under the bench", "In classroom 7B"],
    why: "Подумай: что двигалось мимо скамейки после обеда и куда это везли? Тележку миссис Грин везли в зал (to the hall)." },
  CLUES: [
    { id: "c1", t: "Mrs Green was pushing her trolley past the bench.", ok: true },
    { id: "c2", t: "There were three boxes on her trolley.", ok: true },
    { id: "c3", t: "Oliver was carrying his skis.", ok: false },
    { id: "c4", t: "Mrs Green was mopping the floor.", ok: false },
    { id: "c5", t: "Emily was looking at the cards.", ok: false }
  ],
  CLUES_WHY: "Нужны две улики про тележку: она проезжала мимо скамейки, и на ней были коробки. Лыжи Оливера ничего не доказывают, миссис Грин пол не мыла, а то, что Эмили смотрела на открытки, не говорит, куда делась коробка.",
  MY_LINE: { q: "Напиши своё предложение для отчёта: что делала миссис Грин? (Mrs Green was …)", why: "Нужно предложение о миссис Грин с was + глагол на -ing из записи: например, про тележку, коробки или зал." },

  /* Homework 01 — sort sentences from the notes (3 groups) */
  SORT: [
    { id: "s1", note: "e1", t: "I was standing near the bench after lunch.", ok: "Past Continuous", why: "was + standing (-ing) — это Past Continuous." },
    { id: "s2", note: "e1", t: "The big box wasn't there.", ok: "was / were (no -ing)", why: "После wasn't нет глагола с -ing — это просто was/were." },
    { id: "s3", note: "o1", t: "I was carrying my skis.", ok: "Past Continuous", why: "was + carrying (-ing) — Past Continuous." },
    { id: "s4", note: "o2", t: "It looked empty to me.", ok: "Past Simple", why: "looked — одно слово с -ed, это Past Simple." },
    { id: "s5", note: "g1", t: "There were three boxes on my trolley.", ok: "was / were (no -ing)", why: "There were + коробки — глагола с -ing нет." },
    { id: "s6", note: "g1", t: "I was not mopping the floor.", ok: "Past Continuous", why: "Отрицание тоже Past Continuous: was not + mopping." },
    { id: "s7", note: "g2", t: "My trolley wasn't empty.", ok: "was / were (no -ing)", why: "wasn't + empty — нет -ing, значит это не Past Continuous." },
    { id: "s8", note: "g2", t: "I was pushing it to the hall.", ok: "Past Continuous", why: "was + pushing — Past Continuous." }
  ],
  SORT_OPTS: ["Past Continuous", "Past Simple", "was / were (no -ing)"],

  /* Homework 02 — listen and type the -ing verb */
  GAPS: [
    { id: "g01", note: "e1", t: "I was ___ near the bench after lunch.", ok: "standing" },
    { id: "g02", note: "e2", t: "After lunch, I was ___ cards on the bench.", ok: "putting" },
    { id: "g03", note: "o1", t: "I was ___ my skis.", ok: "carrying" },
    { id: "g04", note: "g1", t: "I was ___ boxes to the charity fair.", ok: "taking" },
    { id: "g05", note: "g1", t: "I was not ___ the floor.", ok: "mopping" },
    { id: "g06", note: "g2", t: "I was ___ boxes for the charity fair.", ok: "collecting" }
  ],
  GAP_TRAPS: ["sitting", "playing", "cleaning"],

  /* Homework 03 — who was doing it? (drop-down match) */
  PEOPLE_MATCH: [
    { id: "p1", t: "standing near the bench", ok: "Emily" },
    { id: "p2", t: "pushing a trolley to the hall", ok: "Mrs Green" },
    { id: "p3", t: "carrying skis", ok: "Oliver" },
    { id: "p4", t: "putting cards on the bench", ok: "Emily" },
    { id: "p5", t: "collecting boxes for the charity fair", ok: "Mrs Green" },
    { id: "p6", t: "walking past the bench", ok: "Oliver" },
    { id: "p7", t: "looking for the box everywhere", ok: "Emily" }
  ],

  /* Homework 04 — build the report (word tiles + extra tiles) */
  BUILD: [
    { id: "b1", answer: "Emily was putting cards on the bench.", traps: ["were", "put"], ru: "Эмили раскладывала открытки на скамейке." },
    { id: "b2", answer: "While Oliver was walking past, Mrs Green was pushing her trolley.", traps: ["were", "pushed"], ru: "Пока Оливер проходил мимо, миссис Грин везла свою тележку." },
    { id: "b3", answer: "There were three boxes on her trolley.", traps: ["was", "empty"], ru: "На её тележке было три коробки." }
  ],

  /* Homework 05 — write your own sentences */
  WRITE_VERBS: ["standing", "looking", "putting", "walking", "carrying", "pushing", "taking", "collecting", "mopping"],
  WRITE_BANK: ["Emily", "Oliver", "Mrs Green", "was", "were", "standing", "carrying", "pushing", "collecting", "walked", "looked"],

  REFLECT: { q1: "Чья запись помогла тебе больше всего раскрыть дело и почему?", q2: "Что было трудно услышать в записях?" }
};
