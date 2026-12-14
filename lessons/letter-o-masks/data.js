/* Дело «O»: четыре маски и одна банда — данные урока (ENGLISHLAND, чтение буквы O) */
window.LESSON = {
  key: "tutorcall-letter-o-masks-v1",
  code: "O-GANG-KALITKA",
  masks: {
    closed: { n:1, title:"Закрытый слог", name:"Короткая O", sound:"[ɒ]", sign:"BOX", emoji:"📦", pattern:"o + согл.", hint:"согласная и стоп",
      rule:"Справа от O — согласная и стоп. O читается коротко: [ɒ].", examples:["box","dog","not","shop","fox"], say:"короткая O, как в box",
      why:"справа от O согласная, и слог на ней закрылся — короткая O [ɒ], как в box" },
    magic: { n:2, title:"Magic E / открытый", name:"O говорит имя", sound:"[əʊ]", sign:"ROPE", emoji:"🪢", pattern:"o_e / o", hint:"e на конце, r нет",
      rule:"Немая e на конце (и нет r) — O говорит имя: [əʊ]. Так же в открытом слоге: go, no.", examples:["rope","home","hope","note","stone"], say:"O говорит своё имя, как в rope",
      why:"на конце немая e (и нет r) или слог кончается на саму O — O говорит имя [əʊ], как в rope" },
    or: { n:3, title:"Слог с R", name:"Маска OR", sound:"[ɔː]", sign:"SHORT", emoji:"🩳", pattern:"or", hint:"r и стоп",
      rule:"Справа от O — буква R и стоп. Пара OR читается одним долгим [ɔː].", examples:["short","sport","fork","born","north"], say:"OR звучит долго, как в short",
      why:"справа от O стоит r, а немой e на конце нет — маска OR [ɔː], как в short" },
    ore: { n:4, title:"Слог с R + E", name:"Маска ORE", sound:"[ɔː]", sign:"MORE", emoji:"➕", pattern:"ore", hint:"r + e",
      rule:"После O идёт R, а за ней — немая E. Тройка ORE читается [ɔː].", examples:["more","shore","core","store","before"], say:"ORE тоже [ɔː], но справа r + немая e, как в more",
      why:"после O идут r и немая e — маска ORE [ɔː], как в more" },
    oo: { n:5, title:"Банда oo", name:"Банда oo", sound:"", sign:"BOOK", emoji:"📖", pattern:"oo", hint:"две o подряд",
      rule:"Две o подряд — другая банда. Сегодня не красим в общую схему.", examples:["book","look","good","wood"], say:"",
      why:"здесь две o подряд — это банда oo, а не маска O; сегодня её не красим" }
  },
  order: ["closed","magic","or","ore"],

  /* Этап 1 — 7 карточек: назови маску (5 вариантов, подсказка-сосед показывается только после ошибки) */
  m1: [
    { w:"rope", t:"magic", nb:"p…e — немая e, r нет" },
    { w:"box", t:"closed", nb:"x — согласная и стоп" },
    { w:"short", t:"or", nb:"r и стоп" },
    { w:"more", t:"ore", nb:"r + немая e" },
    { w:"book", t:"oo", nb:"две o подряд — не наша схема" },
    { w:"go", t:"magic", nb:"после O ничего нет — открытый слог" },
    { w:"fork", t:"or", nb:"r, потом k — e на конце нет" }
  ],

  /* Этап 2 — 8 улик по корзинам (по 2 на маску), порядок перемешивается */
  m2: [
    { w:"home", t:"magic" }, { w:"dog", t:"closed" }, { w:"sport", t:"or" }, { w:"shore", t:"ore" },
    { w:"not", t:"closed" }, { w:"hope", t:"magic" }, { w:"born", t:"or" }, { w:"core", t:"ore" }
  ],

  /* Этап 3 — 8 слов: настоящая маска / близнец rope (открытый слог) / банда oo */
  m3: [
    { w:"book", k:"oo" }, { w:"box", k:"mask" }, { w:"go", k:"open" }, { w:"look", k:"oo" },
    { w:"rope", k:"mask" }, { w:"no", k:"open" }, { w:"wood", k:"oo" }, { w:"fork", k:"mask" }
  ],
  m3kinds: {
    mask: { label:"Настоящая маска O", sub:"красим в схему" },
    open: { label:"Близнец rope", sub:"O говорит имя" },
    oo:   { label:"Банда oo", sub:"сегодня не красим" }
  },
  m3why: {
    mask:"справа от O есть сосед, который надевает на неё одну из четырёх масок — это настоящая маска O",
    open:"слог кончается на саму O — она говорит имя [əʊ], как в rope. Это близнец rope, а не пятое правило",
    oo:"две o подряд — банда oo. Это другая схема, сегодня её не красим"
  },

  /* Этап 4 — сад: 8 растений, по 2 на маску */
  m4: [
    { w:"shop", t:"closed" }, { w:"note", t:"magic" }, { w:"north", t:"or" }, { w:"store", t:"ore" },
    { w:"stone", t:"magic" }, { w:"fox", t:"closed" }, { w:"score", t:"ore" }, { w:"horse", t:"or" }
  ],

  /* Этап 5 — 7 строк со шпионом: найди шпиона и назови его маску */
  m5: [
    { words:["sofa","job","hope","note","go"], spy:"job", t:"closed", why:"«job» — короткая O [ɒ], а остальные говорят имя [əʊ]." },
    { words:["fox","dog","rope","shop","not"], spy:"rope", t:"magic", why:"«rope» — немая e на конце, O говорит имя; остальные — короткая O." },
    { words:["north","horse","shore","morning","born"], spy:"shore", t:"ore", why:"«shore» — маска ORE (e на конце), остальные — OR." },
    { words:["more","core","before","sport","store"], spy:"sport", t:"or", why:"«sport» — маска OR, e на конце нет; остальные — ORE." },
    { words:["box","fox","sock","book","rock"], spy:"book", t:"oo", why:"«book» — банда oo, а не короткая O." },
    { words:["home","stone","phone","fork","bone"], spy:"fork", t:"or", why:"«fork» — маска OR, а остальные говорят имя [əʊ]." },
    { words:["corn","born","fork","hot","north"], spy:"hot", t:"closed", why:"«hot» — короткая O, рядом нет r; остальные — маска OR." }
  ],

  /* Этап 6 — игра на пары (флип-карточки): 8 карточек, 4 пары одной маски */
  game: [
    { w:"box", t:"closed" }, { w:"dog", t:"closed" }, { w:"rope", t:"magic" }, { w:"home", t:"magic" },
    { w:"short", t:"or" }, { w:"sport", t:"or" }, { w:"more", t:"ore" }, { w:"shore", t:"ore" }
  ],

  /* Этап 7 — калитка: собери предложение или вопрос из слов (одно слово лишнее), потом назови маску выделенного слова */
  fin: [
    { ru:"Собака в коробке.", words:["The","dog","is","in","the","box."], target:"box", t:"closed", extra:"book" },
    { ru:"У Хоуп есть верёвка.", words:["Hope","has","a","rope."], target:"rope", t:"magic", extra:"box" },
    { ru:"Это коротко или длинно?", words:["Is","it","short","or","long?"], target:"short", t:"or", extra:"more" },
    { ru:"Нам нужно больше времени.", words:["We","need","more","time."], target:"more", t:"ore", extra:"sport" },
    { ru:"Том дома?", words:["Is","Tom","at","home?"], target:"home", t:"magic", extra:"not" },
    { ru:"Это мой любимый вид спорта.", words:["This","is","my","favourite","sport."], target:"sport", t:"or", extra:"store" },
    { ru:"Где мой носок?", words:["Where","is","my","sock?"], target:"sock", t:"closed", extra:"shore" }
  ],

  /* Рефлексия */
  ref: [
    { q:"Какая маска O далась сразу?", opts:["Короткая [ɒ]","Имя [əʊ]","OR [ɔː]","ORE [ɔː]"] },
    { q:"Где ты чуть не поверил шпиону?", opts:["book","job","sport","hot"] },
    { q:"Что смотришь первым?", opts:["всё слово","соседа справа от O"] }
  ],

  /* Домашняя миссия */
  hw1: [
    { s:"The fox hid behind a rock.", target:"fox", t:"closed", ru:"Лиса спряталась за камнем." },
    { s:"I hope you like my note.", target:"hope", t:"magic", ru:"Надеюсь, тебе понравится моя записка." },
    { s:"The fork is on the table.", target:"fork", t:"or", ru:"Вилка лежит на столе." },
    { s:"Let's go to the store.", target:"store", t:"ore", ru:"Пойдём в магазин." },
    { s:"My dog likes this shop.", target:"dog", t:"closed", ru:"Моя собака любит этот магазин." },
    { s:"This stone is not a bone.", target:"stone", t:"magic", ru:"Этот камень — не кость." },
    { s:"She was born in the north.", target:"born", t:"or", ru:"Она родилась на севере." },
    { s:"The shore is near our home.", target:"shore", t:"ore", ru:"Берег рядом с нашим домом." }
  ],
  hw2: [
    { ru:"надеяться", w:"hope", extra:"r" },
    { ru:"короткий", w:"short", extra:"e" },
    { ru:"записка", w:"note", extra:"r" },
    { ru:"вилка", w:"fork", extra:"e" },
    { ru:"магазин", w:"store", extra:"k" },
    { ru:"собака", w:"dog", extra:"e" }
  ],
  hw3: [
    { w:"box", ok:"fox", opts:["book","fox","bone"] },
    { w:"rope", ok:"hope", opts:["hope","rock","horse"] },
    { w:"short", ok:"sport", opts:["shore","sport","shot"] },
    { w:"more", ok:"store", opts:["store","moth","mood"] },
    { w:"book", ok:"look", opts:["box","look","bone"] },
    { w:"home", ok:"dome", opts:["horn","hot","dome"] }
  ],
  hwCheck: [
    "Повторил(-а) 4 маски O в «Досье»",
    "Пометил(-а) book как банду oo — не красил(-а) в схему",
    "Разобрал(-а) все 8 улик по корзинам",
    "Раскрасил(-а) сад и поймал(-а) всех шпионов",
    "Прочитал(-а) 8 предложений из Task 1 вслух 3 раза",
    "Придумал(-а) своё слово на каждую маску O"
  ]
};
