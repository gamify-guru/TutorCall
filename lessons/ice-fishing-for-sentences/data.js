/* Ice Fishing for Sentences — lesson data (Academy Stars 2 · Unit 2 · Lesson 2 · Grammar Time: Present Simple + / −) */
window.IF = {
  STORAGE: "tutorcall-ice-fishing-for-sentences-v1",
  CODE: "FISH-OF-TRUTH",

  INTRO_EN: "It's Christmas Eve! The snowstorm mixed up true and false sentences. Take the right fishing rod and catch the glowing fish of truth!",

  RODS: {
    blue: { label: "🎣 Голубая удочка: I / we / they", short: "I / we / they" },
    gold: { label: "🎣 Золотая удочка: he / she / it", short: "he / she / it" }
  },

  /* Missions 1–3: fishing holes. valid = grammatically correct sentence. why = Russian explanation shown after a wrong catch. */
  HOLES: [
    {
      id: "m1", rod: "blue", need: 6,
      rodWhy: "В этой проруби предложения про I / we / they — для них голубая удочка. Золотая — для he / she / it.",
      fish: [
        { t: "I play basketball on Wednesday.", ok: true },
        { t: "They do gymnastics on Monday.", ok: true },
        { t: "We go to school at eight.", ok: true },
        { t: "You read books every day.", ok: true },
        { t: "They swim in the pool on Tuesday.", ok: true },
        { t: "We watch cartoons on Friday.", ok: true },
        { t: "They goes to school on Saturday.", ok: false, why: "С they глагол без окончания: They go, а не goes." },
        { t: "I plays basketball on Wednesday.", ok: false, why: "С I не добавляем -s: I play basketball." },
        { t: "We does gymnastics on Friday.", ok: false, why: "С we глагол do остаётся do: We do gymnastics." }
      ]
    },
    {
      id: "m2", rod: "blue", need: 6,
      rodWhy: "Отрицания с don't — это снова I / we / they, значит голубая удочка.",
      fish: [
        { t: "They don't play basketball on Thursday.", ok: true },
        { t: "We don't go to school on Saturday.", ok: true },
        { t: "I don't skate on Monday.", ok: true },
        { t: "They don't swim in winter.", ok: true },
        { t: "We don't watch TV in the morning.", ok: true },
        { t: "I don't ride a bike in the snow.", ok: true },
        { t: "They doesn't play basketball.", ok: false, why: "С they нельзя doesn't, только don't: They don't play." },
        { t: "We not go to school on Sunday.", ok: false, why: "Пропущен помощник don't: We don't go to school." },
        { t: "I don't plays football.", ok: false, why: "После don't глагол без -s: I don't play football." }
      ]
    },
    {
      id: "m3", rod: "gold", need: 8,
      rodWhy: "Здесь he / she / it — для них золотая удочка.",
      fish: [
        { t: "He skates on Friday.", ok: true },
        { t: "She does gymnastics on Thursday.", ok: true },
        { t: "He plays football on Sunday.", ok: true },
        { t: "She watches cartoons in the evening.", ok: true },
        { t: "He doesn't play football on Wednesday.", ok: true },
        { t: "She doesn't skate on Tuesday.", ok: true },
        { t: "He doesn't go to school on Saturday.", ok: true },
        { t: "She doesn't eat fish on Monday.", ok: true },
        { t: "He don't skate on Friday.", ok: false, superTrap: true, why: "Главная ловушка! С he / she / it берём doesn't: He doesn't skate." },
        { t: "She doesn't plays basketball.", ok: false, why: "doesn't уже забрал -s себе, глагол без хвостика: She doesn't play." },
        { t: "He skate on Friday.", ok: false, why: "Для he нужен хвостик -s: He skates." },
        { t: "She do gymnastics on Monday.", ok: false, why: "Для she глагол do становится does: She does gymnastics." }
      ]
    }
  ],

  /* Mission 4: snow calendar. day = correct day; null = no day / wrong sentence */
  DAYS: [
    { key: "MON", en: "Monday", ru: "Понедельник" },
    { key: "TUE", en: "Tuesday", ru: "Вторник" },
    { key: "WED", en: "Wednesday", ru: "Среда" },
    { key: "THU", en: "Thursday", ru: "Четверг" },
    { key: "FRI", en: "Friday", ru: "Пятница" },
    { key: "SAT", en: "Saturday", ru: "Суббота" },
    { key: "SUN", en: "Sunday", ru: "Воскресенье" }
  ],
  CAL: [
    { t: "They do gymnastics on Monday.", day: "MON" },
    { t: "They swim in the pool on Tuesday.", day: "TUE" },
    { t: "I play basketball on Wednesday.", day: "WED" },
    { t: "She does gymnastics on Thursday.", day: "THU" },
    { t: "He skates on Friday.", day: "FRI" },
    { t: "We don't go to school on Saturday.", day: "SAT" },
    { t: "He plays football on Sunday.", day: "SUN" },
    { t: "He don't skate on Friday.", day: null, why: "Эта льдинка с ошибкой: правильно He doesn't skate. Ошибочные льдинки в календарь не кладём." },
    { t: "You read books every day.", day: null, why: "Здесь нет дня недели — every day значит «каждый день». Эту льдинку оставь в стороне." },
    { t: "She doesn't plays basketball on Monday.", day: null, why: "Ошибка: после doesn't глагол без -s (She doesn't play). Ошибочные льдинки не кладём." }
  ],

  /* Mission 5: compose the report yourself (word tiles + trap words), then say it aloud */
  BUILD: [
    { day: "MON", ru: "Они занимаются гимнастикой в понедельник.", answer: "They do gymnastics on Monday.", traps: ["does", "doesn't"], why: "They → do (без -es). Порядок: кто + что делает + что + on + день." },
    { day: "TUE", ru: "Они плавают в бассейне во вторник.", answer: "They swim in the pool on Tuesday.", traps: ["swims", "is"], why: "They → swim без -s. День в конце: on Tuesday." },
    { day: "WED", ru: "Я играю в баскетбол в среду.", answer: "I play basketball on Wednesday.", traps: ["plays", "am"], why: "I → play без -s. В Present Simple не нужно am перед глаголом." },
    { day: "THU", ru: "Она занимается гимнастикой в четверг.", answer: "She does gymnastics on Thursday.", traps: ["do", "don't"], why: "She → does (do + es)." },
    { day: "FRI", ru: "Он катается на коньках в пятницу.", answer: "He skates on Friday.", traps: ["skate", "don't"], why: "He → skates (skate + s)." },
    { day: "SAT", ru: "Мы не ходим в школу в субботу.", answer: "We don't go to school on Saturday.", traps: ["doesn't", "goes"], why: "We → don't + go. doesn't только для he / she / it." },
    { day: "SUN", ru: "Он играет в футбол в воскресенье.", answer: "He plays football on Sunday.", traps: ["play", "doesn't"], why: "He → plays (play + s)." }
  ],

  /* Illustrations between missions (Pixar-style, generated from the poster) */
  FIGS: {
    cabin: { after: "m1", jpg: "images/cabin.jpg", webp: "images/cabin.webp", say: "I read books by the warm fire on Sunday.", ru: "Я читаю книги у тёплого камина в воскресенье.", alt: "Мальчик-детектив в клетчатой шапке читает книгу у камина в бревенчатом домике, рядом в кресле сидит Капитан Фрост с кружкой какао, на спинке кресла — белая сова Оливия.", cap: "Каюта с книгами и камином" },
    kitchen: { after: "m2", jpg: "images/kitchen.jpg", webp: "images/kitchen.webp", say: "He bakes Christmas pies on Thursday.", ru: "Он печёт рождественские пироги по четвергам.", alt: "Капитан Фрост в фартуке достаёт из печи золотистый рождественский пирог, мальчик-детектив украшает имбирные пряники, сова Оливия сидит на столе рядом с кувшином какао.", cap: "Рождественская кухня" },
    deck: { after: "m3", jpg: "images/deck.jpg", webp: "images/deck.webp", say: "We don't sit on the cold deck in the evening.", ru: "Мы не сидим на холодной веранде вечером.", alt: "Вечер на заснеженной веранде домика с гирляндами: пустые стулья в снегу, мальчик-детектив с лупой и Капитан Фрост с удочкой у двери, сова Оливия на перилах, рядом прорубь с золотыми рыбками.", cap: "Веранда с огоньками" },
    lake: { after: "m4", jpg: "images/lake.jpg", webp: "images/lake.webp", say: "They skate on the frozen lake on Friday.", ru: "Они катаются на коньках по замёрзшему озеру в пятницу.", alt: "Дети катаются на коньках по замёрзшему озеру в сумерках, мальчик-детектив с лупой у проруби с золотыми рыбками, Капитан Фрост хлопает в ладоши на табурете, над ними летит сова Оливия.", cap: "Замёрзшее озеро" }
  },

  REFLECT: {
    q1: "Какая прорубь оказалась для тебя самой лёгкой, а где пряталась главная ловушка?",
    q2: "В чём секрет отрицаний с doesn't (что происходит с хвостиком -s у глагола)?",
    can: ["Я могу сказать, что делаю я и мои друзья: I play, they swim.", "Я добавляю -s / -es для he / she / it: he skates, she does.", "Я говорю don't с I / we / they и doesn't с he / she / it."]
  },

  /* Homework (arena had 3 tasks). HW1: choose words in each gap; any day is fine. */
  HW1: [
    { pre: "I", gaps: [{ ok: "play", opts: ["play", "plays", "playing"] }, { fixed: "basketball on" }, { any: true, opts: ["Monday", "Wednesday", "Friday"] }], why: "With I: play (no -s).", ru: "С I глагол без -s: I play." },
    { pre: "I", gaps: [{ ok: "don't", opts: ["don't", "doesn't"] }, { ok: "go", opts: ["go", "goes"] }, { fixed: "to school on" }, { any: true, opts: ["Saturday", "Sunday"] }], why: "I don't + go (no -es).", ru: "С I — don't, а после don't глагол без окончания: go." },
    { pre: "My friend Tom", gaps: [{ ok: "skates", opts: ["skates", "skate", "skating"] }, { fixed: "on" }, { any: true, opts: ["Tuesday", "Friday"] }], why: "He (Tom) → skates (+ s).", ru: "Том — это he, поэтому skates с -s." },
    { pre: "My friend Anna", gaps: [{ ok: "doesn't", opts: ["doesn't", "don't"] }, { ok: "play", opts: ["play", "plays"] }, { fixed: "football." }], why: "She (Anna) doesn't + play (no -s).", ru: "Анна — это she: doesn't + глагол без -s." },
    { pre: "We", gaps: [{ ok: "watch", opts: ["watch", "watches"] }, { fixed: "cartoons in the evening." }], why: "We → watch (no -es).", ru: "С we глагол без -es: watch." },
    { pre: "They", gaps: [{ ok: "don't", opts: ["don't", "doesn't"] }, { fixed: "skate on Monday." }], why: "They → don't.", ru: "С they только don't." }
  ],

  HW2: [
    { wrong: "He don't skate on Friday.", ok: "He doesn't skate on Friday.", bad: ["He not skate on Friday.", "He don't skates on Friday."], why: "He → doesn't + skate.", ru: "С he — doesn't, глагол без -s." },
    { wrong: "She doesn't plays basketball.", ok: "She doesn't play basketball.", bad: ["She don't play basketball.", "She doesn't playing basketball."], why: "After doesn't: play (no -s).", ru: "После doesn't глагол без -s." },
    { wrong: "They doesn't go to school on Saturday.", ok: "They don't go to school on Saturday.", bad: ["They not goes to school on Saturday.", "They doesn't goes to school on Saturday."], why: "They → don't.", ru: "С they — don't." },
    { wrong: "I plays basketball on Wednesday.", ok: "I play basketball on Wednesday.", bad: ["I playing basketball on Wednesday.", "I does play basketball on Wednesday."], why: "I → play (no -s).", ru: "С I глагол без -s." },
    { wrong: "He skate on Tuesday.", ok: "He skates on Tuesday.", bad: ["He is skate on Tuesday.", "He skateing on Tuesday."], why: "He → skates.", ru: "Для he нужен -s: skates." },
    { wrong: "She do gymnastics on Thursday.", ok: "She does gymnastics on Thursday.", bad: ["She don't gymnastics on Thursday.", "She dos gymnastics on Thursday."], why: "She → does.", ru: "Для she do превращается в does." },
    { wrong: "We doesn't watch cartoons in the evening.", ok: "We don't watch cartoons in the evening.", bad: ["We not watch cartoons in the evening.", "We doesn't watches cartoons in the evening."], why: "We → don't.", ru: "С we — don't." },
    { wrong: "He don't play football on Sunday.", ok: "He doesn't play football on Sunday.", bad: ["He doesn't plays football on Sunday.", "He don't plays football on Sunday."], why: "He → doesn't + play.", ru: "С he — doesn't + play без -s." }
  ],

  HW3: [
    { answer: "He skates on Friday.", traps: ["skate", "don't"] },
    { answer: "They don't play basketball.", traps: ["doesn't", "plays"] },
    { answer: "She doesn't skate on Tuesday.", traps: ["don't", "skates"] },
    { answer: "I do gymnastics on Wednesday.", traps: ["does", "am"] }
  ]
};
