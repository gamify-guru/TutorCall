/* Mr Ginger's Garland — lesson data (Present Simple: I / you / we / they + he / she / it, don't / doesn't) */
window.LESSON = {
  key: "tutorcall-mr-ginger-garland-v1",
  code: "GINGER-714",
  /* Stage 1 — build affirmative sentences. words = correct order; extra = wrong-form distractor tile */
  s1: [
    { en:"I play basketball on Wednesday.", ru:"Я играю в баскетбол в среду.", words:["I","play","basketball","on","Wednesday."], extra:"plays", subj:"I", p:"I" },
    { en:"Mr Ginger bakes cookies on Monday.", ru:"Mr Ginger печёт печенье в понедельник.", words:["Mr Ginger","bakes","cookies","on","Monday."], extra:"bake", subj:"Mr Ginger", p:"he" },
    { en:"They do gymnastics on Thursday.", ru:"Они занимаются гимнастикой в четверг.", words:["They","do","gymnastics","on","Thursday."], extra:"does", subj:"They", p:"they" },
    { en:"Nutmeg has a music lesson on Tuesday.", ru:"У Nutmeg урок музыки во вторник.", words:["Nutmeg","has","a","music","lesson","on","Tuesday."], extra:"have", subj:"Nutmeg", p:"she" },
    { en:"We go to school from Monday to Friday.", ru:"Мы ходим в школу с понедельника по пятницу.", words:["We","go","to","school","from","Monday","to","Friday."], extra:"goes", subj:"We", p:"we" },
    { en:"The bakery opens early on Saturday.", ru:"Пекарня открывается рано в субботу.", words:["The bakery","opens","early","on","Saturday."], extra:"open", subj:"The bakery", p:"it" },
    { en:"Mr Ginger watches TV on Sunday.", ru:"Mr Ginger смотрит телевизор в воскресенье.", words:["Mr Ginger","watches","TV","on","Sunday."], extra:"watchs", subj:"Mr Ginger", p:"he" },
    { en:"Nutmeg carries nuts on Friday.", ru:"Nutmeg носит орешки в пятницу.", words:["Nutmeg","carries","nuts","on","Friday."], extra:"carrys", subj:"Nutmeg", p:"she" }
  ],
  /* Stage 2 — make it negative: choose star (don't / doesn't / not), the gap after the subject, then the verb form */
  s2: [
    { pos:"I play football on Monday.", en:"I don't play football on Monday.", ru:"Я не играю в футбол в понедельник.", subj:"I", verbAff:"play", rest:["football","on","Monday."], star:"don't", verbs:["play","plays","to play"], ok:"play", p:"I" },
    { pos:"Mr Ginger bakes bread on Sunday.", en:"Mr Ginger doesn't bake bread on Sunday.", ru:"Mr Ginger не печёт хлеб в воскресенье.", subj:"Mr Ginger", verbAff:"bakes", rest:["bread","on","Sunday."], star:"doesn't", verbs:["bake","bakes","to bake"], ok:"bake", p:"he" },
    { pos:"We go to school on Saturday.", en:"We don't go to school on Saturday.", ru:"Мы не ходим в школу в субботу.", subj:"We", verbAff:"go", rest:["to","school","on","Saturday."], star:"don't", verbs:["go","goes","to go"], ok:"go", p:"we" },
    { pos:"Nutmeg eats nuts on Wednesday.", en:"Nutmeg doesn't eat nuts on Wednesday.", ru:"Nutmeg не ест орешки в среду.", subj:"Nutmeg", verbAff:"eats", rest:["nuts","on","Wednesday."], star:"doesn't", verbs:["eat","eats","to eat"], ok:"eat", p:"she" },
    { pos:"They do gymnastics on Friday.", en:"They don't do gymnastics on Friday.", ru:"Они не занимаются гимнастикой в пятницу.", subj:"They", verbAff:"do", rest:["gymnastics","on","Friday."], star:"don't", verbs:["do","does","to do"], ok:"do", p:"they" },
    { pos:"The oven works on Sunday.", en:"The oven doesn't work on Sunday.", ru:"Печь не работает в воскресенье.", subj:"The oven", verbAff:"works", rest:["on","Sunday."], star:"doesn't", verbs:["work","works","to work"], ok:"work", p:"it" },
    { pos:"You read books on Saturday.", en:"You don't read books on Saturday.", ru:"Ты не читаешь книги в субботу.", subj:"You", verbAff:"read", rest:["books","on","Saturday."], star:"don't", verbs:["read","reads","to read"], ok:"read", p:"you" },
    { pos:"Mr Ginger has a day off on Tuesday.", en:"Mr Ginger doesn't have a day off on Tuesday.", ru:"У Mr Ginger нет выходного во вторник.", subj:"Mr Ginger", verbAff:"has", rest:["a","day","off","on","Tuesday."], star:"doesn't", verbs:["have","has","to have"], ok:"have", p:"he" }
  ],
  /* Stage 3 — ribbons to day hooks */
  s3: [
    { en:"Mr Ginger bakes gingerbread on Monday.", day:"MON", ru:"Mr Ginger печёт пряники в понедельник." },
    { en:"They play basketball on Tuesday.", day:"TUE", ru:"Они играют в баскетбол во вторник." },
    { en:"Nutmeg brings nuts on Wednesday.", day:"WED", ru:"Nutmeg приносит орешки в среду." },
    { en:"I have a music lesson on Thursday.", day:"THU", ru:"У меня урок музыки в четверг." },
    { en:"We play football on Friday.", day:"FRI", ru:"Мы играем в футбол в пятницу." },
    { en:"The bakery opens late on Saturday.", day:"SAT", ru:"В субботу пекарня открывается поздно." },
    { en:"Mr Ginger doesn't work on Sunday.", day:"SUN", ru:"Mr Ginger не работает в воскресенье." }
  ],
  /* Stage 3 — True / False / Not in the schedule */
  tf: [
    { en:"Mr Ginger bakes gingerbread on Monday.", a:"True", why:"На крючке MON: Mr Ginger bakes gingerbread — всё совпадает." },
    { en:"Nutmeg brings nuts on Friday.", a:"False", why:"Nutmeg приносит орешки в среду (WED), а в пятницу мы играем в футбол." },
    { en:"The bakery doesn't open on Saturday.", a:"False", why:"В субботу пекарня открывается, только поздно: The bakery opens late." },
    { en:"Mr Ginger doesn't work on Sunday.", a:"True", why:"На крючке SUN так и написано: в воскресенье у него выходной." },
    { en:"They play basketball on Thursday.", a:"False", why:"Баскетбол — во вторник (TUE). В четверг у меня урок музыки." },
    { en:"Nutmeg likes snow.", a:"Not in the schedule", why:"В расписании ничего не сказано о том, любит ли Nutmeg снег." },
    { en:"We play football on Friday.", a:"True", why:"Крючок FRI: We play football — верно." }
  ],
  tfOpts: ["True","False","Not in the schedule"],
  /* Stage 4 — report with gaps (select) */
  s4: {
    text: [
      "Hi, Mr Ginger! My friend Nutmeg ", 0, " in your bakery on Monday. She ", 1, " work on Sunday. On Wednesday I ", 2,
      " an art lesson. My brothers ", 3, " hockey on Thursday. We ", 4, " go to school on Saturday. Your oven ", 5,
      " great! On Friday Nutmeg ", 6, " to the park. It ", 7, " close early."
    ],
    gaps: [
      { opts:["helps","help","helping"], ok:"helps", why:"Nutmeg = she. С he / she / it к глаголу добавляем -s." },
      { opts:["doesn't","don't","isn't"], ok:"doesn't", why:"She = he / she / it, поэтому отрицание с doesn't (don't — для I / you / we / they)." },
      { opts:["have","has","having"], ok:"have", why:"I — глагол без -s. Форма has только для he / she / it." },
      { opts:["play","plays","playing"], ok:"play", why:"My brothers = they (их несколько). С they глагол без -s." },
      { opts:["don't","doesn't","not"], ok:"don't", why:"We = I / you / we / they → don't. Одного not мало, нужен помощник do." },
      { opts:["smells","smell","smelling"], ok:"smells", why:"Your oven = it. С it глагол получает -s." },
      { opts:["goes","go","gos"], ok:"goes", why:"Nutmeg = she. Глагол go после she получает -es: так же, как do → does." },
      { opts:["doesn't","don't","isn't"], ok:"doesn't", why:"It = парк. С it отрицание doesn't, а глагол после него без -s." }
    ],
    full: "Hi, Mr Ginger! My friend Nutmeg helps in your bakery on Monday. She doesn't work on Sunday. On Wednesday I have an art lesson. My brothers play hockey on Thursday. We don't go to school on Saturday. Your oven smells great! On Friday Nutmeg goes to the park. It doesn't close early."
  },
  /* Homework 1 — find and fix */
  hw1: [
    { words:["Nutmeg","play","the","piano","on","Friday."], bad:1, opts:["plays","playes","playing"], ok:"plays", why:"Nutmeg = she, so the verb needs -s. По-русски: с he / she / it глагол получает -s." },
    { words:["They","goes","skating","on","Sunday."], bad:1, opts:["go","going","gos"], ok:"go", why:"They → no -s. С they глагол без -s и без -es." },
    { words:["Mr Ginger","don't","drink","coffee","on","Monday."], bad:1, opts:["doesn't","isn't","not"], ok:"doesn't", why:"Mr Ginger = he → doesn't. С he / she / it отрицание doesn't." },
    { words:["I","has","a","PE","lesson","on","Wednesday."], bad:1, opts:["have","haves","having"], ok:"have", why:"I → have. Has — только для he / she / it." },
    { words:["The","cat","doesn't","sleeps","on","the","oven."], bad:3, opts:["sleep","sleeping","to sleep"], ok:"sleep", why:"After doesn't the verb has no -s. После doesn't глагол без -s и без to." },
    { words:["We","doesn't","do","homework","on","Saturday."], bad:1, opts:["don't","not","isn't"], ok:"don't", why:"We → don't. Doesn't — только для he / she / it." },
    { words:["My","sister","washs","the","cups","on","Tuesday."], bad:2, opts:["washes","washing","wash"], ok:"washes", why:"Verbs ending in -sh get -es. После -sh, -ch, -s, -x, -o добавляем -es." }
  ],
  /* Homework 2 — sort */
  hw2: [
    { t:"plays chess", b:"hsi" }, { t:"watch cartoons", b:"iwy" }, { t:"doesn't swim", b:"hsi" }, { t:"don't cook", b:"iwy" },
    { t:"has a hamster", b:"hsi" }, { t:"have a parrot", b:"iwy" }, { t:"goes skiing", b:"hsi" }, { t:"draw comics", b:"iwy" }
  ],
  hw2Why: {
    hsi: "This form is for he / she / it: глагол с -s / -es, has или doesn't.",
    iwy: "This form is for I / you / we / they: глагол без -s, have или don't."
  },
  /* Homework 3 — Mia's planner + email, shared bank */
  hw3: {
    text: [
      "Hi Mr Ginger! On Monday I ", 0, " the piano and my brother Tom ", 1, " football. On Wednesday I ", 2,
      " go swimming, but Tom ", 3, " in the pool. He ", 4, " a new swimsuit! On Saturday we ", 5,
      " go to school. We ", 6, " gingerbread with Grandma. Her kitchen is small, but it ", 7, " great! Love, Mia"
    ],
    ok: ["play","plays","don't","swims","has","don't","bake","smells"],
    bank: ["play","plays","don't","doesn't","swim","swims","have","has","bake","bakes","smell","smells"],
    why: [
      "Mia writes about herself: I → verb without -s. (I → глагол без -s.)",
      "Tom = he → the verb gets -s. (he → глагол с -s.)",
      "Look at the planner: Mia ✗ swimming. I → don't. (I → don't.)",
      "Tom = he and he goes swimming (✓) → verb + s. (he → глагол с -s.)",
      "He → has, not have. (С he — has.)",
      "The planner says: no school on Saturday. We → don't. (We → don't.)",
      "We → verb without -s. (We → глагол без -s.)",
      "It (the kitchen) → verb + s. (It → глагол с -s.)"
    ],
    full: "Hi Mr Ginger! On Monday I play the piano and my brother Tom plays football. On Wednesday I don't go swimming, but Tom swims in the pool. He has a new swimsuit! On Saturday we don't go to school. We bake gingerbread with Grandma. Her kitchen is small, but it smells great! Love, Mia"
  }
};
