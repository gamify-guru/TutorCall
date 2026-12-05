/* The Frozen Library Pages — lesson data (Academy Stars 3, Unit 3 Lesson 7, Writing) */
window.FL = {
  STORAGE: "tutorcall-frozen-library-pages-v1",
  CODE: "WARM-THE-PAGES",
  INTRO_EN: "It's Christmas Eve. At six o'clock the library opens the reading hour, but the last pages of the story are frozen to the table. Help us warm the words!",
  /* Mission 1: sort clues into the Mind Map */
  BRANCHES: [
    { id: "beginning", en: "Beginning", ru: "Начало", job: "who, where, what happens first" },
    { id: "middle", en: "Middle", ru: "Середина", job: "the problem and the actions" },
    { id: "end", en: "End", ru: "Конец", job: "how it finishes" },
    { id: "none", en: "Not for the map", ru: "Не для карты", job: "does not help the story" }
  ],
  CLUES: [
    { t: "Who is in the story?", b: "beginning", why: "Героев мы знакомим с читателем в самом начале — это Beginning." },
    { t: "Where does it happen?", b: "beginning", why: "Место действия называем сразу, в Beginning, чтобы читатель «увидел» картинку." },
    { t: "What happens first?", b: "beginning", why: "Первое событие открывает историю — это тоже Beginning." },
    { t: "What is the problem?", b: "middle", why: "Проблема появляется в середине истории — это Middle." },
    { t: "What does the hero do?", b: "middle", why: "Действия героя, который решает проблему, — это Middle." },
    { t: "How does everything finish?", b: "end", why: "Чем всё закончилось — это End, решение и финал." },
    { t: "What is your favourite colour?", b: "none", why: "Это вопрос о тебе, а не о героях истории. В Mind Map он не нужен." },
    { t: "How many pages are in the book?", b: "none", why: "Количество страниц не помогает рассказать историю. Это лишний вопрос." }
  ],
  /* Mission 2: plan */
  PLAN: {
    hero: [
      { v: "Aunt Daisy", n: 1 }, { v: "The twins", n: 2 }, { v: "Grandpa", n: 1 }, { v: "Miss Ivy and her friends", n: 2 }, { v: "own", n: 0, label: "My own character" }
    ],
    place: ["the little café", "the old cinema", "the city park", "the town library"],
    problem: ["the hot chocolate was cold", "the last ticket was missing", "the snowman was melting", "the story pages were frozen"],
    solution: ["a warm lamp helped", "a small clue led the way", "friends worked together", "a kind stranger helped"]
  },
  /* Mission 3a: was / were */
  WW: [
    { t: "Aunt Daisy ___ at the little café.", ok: "was", why: "Aunt Daisy — один человек (she), поэтому was." },
    { t: "The twins ___ by the old cinema.", ok: "were", why: "The twins — двое (they), поэтому were." },
    { t: "The last pages ___ frozen to the table.", ok: "were", why: "Pages — много страниц (они), поэтому were." },
    { t: "Miss Ivy ___ beside the warm lamp.", ok: "was", why: "Miss Ivy — одна (she), поэтому was." },
    { t: "The library windows ___ white with frost.", ok: "were", why: "Windows — много окон, поэтому were." },
    { t: "The little mouse ___ on the Mind Map.", ok: "was", why: "Mouse — одна мышка (it), поэтому was." },
    { t: "Everyone ___ excited about the reading hour.", ok: "was", why: "Ловушка! Everyone — «каждый», грамматически это один, поэтому was." },
    { t: "Miss Ivy and the boy ___ in the library.", ok: "were", why: "Miss Ivy and the boy — двое (они), поэтому were." }
  ],
  /* Mission 3b: build the model Beginning */
  BUILD: [
    { ru: "Мисс Айви была в старой библиотеке.", answer: "Miss Ivy was in the old library.", traps: ["were", "is"], why: "Miss Ivy — одна, нужен was. Is — настоящее время, а история в прошлом." },
    { ru: "Последние страницы примёрзли к столу.", answer: "The last pages were frozen to the table.", traps: ["was", "are"], why: "Pages — много, нужен were. Are — настоящее время, а история в прошлом." }
  ],
  /* Mission 4a: events in order */
  EVENTS: [
    "we found the unfinished story.",
    "Miss Ivy held the warm lamp close.",
    "the icy letters began to shine.",
    "everyone read the last page together."
  ],
  SEQ_OK: [["First"], ["Then", "After that"], ["After that", "Then"], ["Finally"]],
  SEQ_WORDS: ["First", "Then", "After that", "Finally"],
  SEQ_TRAPS: [
    { w: "Because", why: "Because значит «потому что» — оно объясняет причину, а не показывает порядок событий." },
    { w: "But", why: "But значит «но» — оно противопоставляет, а не показывает порядок событий." }
  ],
  SEQ_WHY: [
    "Это самое первое событие — его открывает First.",
    "Это второй шаг — подходит Then или After that.",
    "Это ещё один шаг в середине — подходит After that или Then.",
    "Это последнее событие — его закрывает Finally."
  ],
  /* Mission 5: name each branch */
  QUIZ: [
    { q: "Beginning tells…", ok: "who, where and the first event", bad: ["the problem and the actions", "how it finishes"], why: "В начале мы знакомим с героем, местом и первым событием." },
    { q: "Middle tells…", ok: "the problem and the actions", bad: ["who, where and the first event", "how it finishes"], why: "В середине появляется проблема, и герой действует." },
    { q: "End tells…", ok: "how it finishes", bad: ["who, where and the first event", "the problem and the actions"], why: "Конец рассказывает, чем всё закончилось." },
    { q: "The best word for the last event…", ok: "Finally", bad: ["First", "Then", "Because"], why: "Finally ставим перед последним событием истории." },
    { q: "Past form for one person or thing…", ok: "was", bad: ["were", "is"], why: "Для одного (I, he, she, it) — was." },
    { q: "Past form for many people or things…", ok: "were", bad: ["was", "are"], why: "Для нескольких (we, you, they) — were." }
  ],
  /* Illustrations between missions */
  FIGS: {
    afterM1: { img: "map", say: "The Mind Map has three branches: Beginning, Middle and End.", ru: "У карты истории три ветки: начало, середина и конец.", alt: "Мальчик рисует ледяную карту истории с тремя хрустальными шарами-ветками, девушка в зелёном шарфе светит фонарём, мышка в красной шапке сидит у карты.", cap: "Три ветки — три части истории" },
    afterM2: { img: "window", say: "The town was white with snow. The café windows were warm and bright.", ru: "Город был белым от снега. Окна кафе были тёплыми и яркими.", alt: "Девушка с фонарём и мальчик смотрят в заснеженное окно библиотеки на кафе, кинотеатр и парк со снеговиком, мышка сидит на подоконнике.", cap: "Выбираем место для своей истории" },
    afterM3: { img: "thaw", say: "The pages were frozen. The lantern was warm, and the ice began to melt.", ru: "Страницы были замёрзшими. Фонарь был тёплым, и лёд начал таять.", alt: "Девушка держит тёплый фонарь над замёрзшей книгой на ледяном подносе, лёд тает искорками, мальчик и мышка в красной шапке смотрят с восторгом.", cap: "Тёплые слова растапливают лёд" },
    afterM4: { img: "reading", say: "Finally, at six o'clock, everyone was in the library for the reading hour.", ru: "Наконец, в шесть часов все собрались в библиотеке на час чтения.", alt: "Мальчик читает вслух оттаявшую книгу детям на подушках, девушка с фонарём улыбается, мышка в красной шапке сидит на стопке книг, часы показывают шесть.", cap: "Шесть часов — час чтения открыт!" }
  },
  REFLECT: {
    q1: "Какая часть истории — Beginning, Middle или End — получилась у тебя лучше всего? Почему?",
    q2: "Когда ты пишешь was, а когда were? Объясни своими словами.",
    can: [
      "Я могу разложить историю на Beginning, Middle и End.",
      "Я выбираю was для одного и were для нескольких.",
      "Я веду читателя словами First, Then, After that, Finally."
    ]
  },
  /* Homework A: map detective */
  HW_STORY: "Leo and Nora were at the city station. They wanted to visit Aunt May. First, the train was late. Then, they found a little dog under a bench. After that, a kind worker called Aunt May. Finally, the cousins were in a warm café together.",
  HWA: [
    { t: "Leo and Nora were at the city station.", b: "beginning", why: "Who and where — the heroes and the place. Это Beginning." },
    { t: "They wanted to visit Aunt May.", b: "beginning", why: "This is the heroes' plan at the start. Это ещё Beginning: что они хотели." },
    { t: "First, the train was late.", b: "middle", why: "The train was late — this is the problem. Проблема — это Middle." },
    { t: "Then, they found a little dog under a bench.", b: "middle", why: "Something happens while they wait — an action in the Middle." },
    { t: "After that, a kind worker called Aunt May.", b: "middle", why: "Someone helps — still an action in the Middle, the story is not finished yet." },
    { t: "Finally, the cousins were in a warm café together.", b: "end", why: "Finally + a happy result — this is the End." }
  ],
  /* Homework B: unfreeze the sentences (error hunt) */
  HWB: [
    { wrong: "The fox were near the gate.", ok: "The fox was near the gate.", bad: ["The fox are near the gate.", "The foxs was near the gate."], why: "One fox → was.", ru: "Одна лиса — was." },
    { wrong: "The pages was wet after the snow.", ok: "The pages were wet after the snow.", bad: ["The pages is wet after the snow.", "The page were wet after the snow."], why: "Many pages → were.", ru: "Много страниц — were." },
    { wrong: "Finally, Mina opened the old book. Then, she read it.", ok: "First, Mina opened the old book. Then, she read it.", bad: ["Because, Mina opened the old book. Then, she read it.", "Finally, Mina opened the old book. First, she read it."], why: "The first action needs First, not Finally.", ru: "Первое действие открываем словом First, а Finally — для последнего." },
    { wrong: "The children was ready to read.", ok: "The children were ready to read.", bad: ["The children is ready to read.", "The childrens were ready to read."], why: "Children = many → were.", ru: "Children — это много детей, поэтому were." },
    { wrong: "Grandpa were at the old cinema.", ok: "Grandpa was at the old cinema.", bad: ["Grandpa are at the old cinema.", "Grandpa is at the old cinema yesterday."], why: "Grandpa = one person → was.", ru: "Дедушка — один, поэтому was." },
    { wrong: "First, the last page was read aloud. That was the end.", ok: "Finally, the last page was read aloud. That was the end.", bad: ["But, the last page was read aloud. That was the end.", "First, the last page were read aloud. That was the end."], why: "The last event needs Finally.", ru: "Последнее событие закрываем словом Finally." }
  ]
};
