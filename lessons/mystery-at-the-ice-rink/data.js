/* Mystery at the Ice Rink — lesson data (Grade 5: Past Simple, usually vs now, possessives) */
window.IR = {
  STORAGE: "tutorcall-mystery-at-the-ice-rink-v1",
  CODE: "SKATES-ARE-BACK",
  STORY: [
    "It is the evening of the Christmas show at the festive ice rink. Lights shine in the trees. The little wooden cafe is warm. People are ready to watch Ice Queen Ella, the young skating champion.",
    "But Ella is standing on the ice in her boots. Her special champion skates are gone. She left them on the rack by the cafe yesterday at five, and now the rack is empty. Three people were at the rink: Max the hockey boy, Zoe from the cafe, and Mr Frost, the coach. One of them knows the truth."
  ],
  MISSION: [
    { k: "THE PROBLEM", t: "Ella's champion skates vanished yesterday at 5 p.m. The Christmas show starts soon. She cannot skate in her boots." },
    { k: "THE STUDENT", t: "A young detective. Ask questions, watch the cameras, label the evidence — and name the person who took the skates." },
    { k: "THE SUSPECTS", t: "Max has a cheeky grin. Zoe looks nervous. Mr Frost is kind, but he is also strict. Listen carefully. Do not guess." },
    { k: "THE PRIZE", t: "Find the skates, name the person, and prove it with language — Past Simple, now vs usually, and possessives." }
  ],
  CHARS: [
    { id: "ella", name: "Ice Queen Ella", role: "SKATING CHAMPION / THE VICTIM", ru: "чемпионка по фигурному катанию, пострадавшая", desc: "Ella is 13 and the star of the Christmas show. Her special skates are missing. She is upset and stands on the ice in her boots.", quote: "My skates! I left them on the rack. Now they are gone!", photoAlt: "Ice Queen Ella: девочка с платиновыми волосами и серебряной диадемой, в блестящем голубом платье для катания и зимних ботинках, растерянно разводит руками на вечернем катке." },
    { id: "max", name: "Max", role: "HOCKEY BOY / A SUSPECT", ru: "хоккеист, подозреваемый", desc: "Max is 12. He plays hockey and has a cheeky smile. Yesterday he went to the cafe at five. Is he only a funny boy, or does he know a secret?", quote: "I didn't take them. I just bought a drink. Why is everyone looking at me?", photoAlt: "Max: мальчик в красной шапке, красном худи и тёмно-синем жилете с хоккейной клюшкой на плече хитро улыбается на катке." },
    { id: "zoe", name: "Zoe", role: "CAFE HELPER / A SUSPECT", ru: "помощница в кафе, подозреваемая", desc: "Zoe is 12. She helps in the rink cafe. She wears a big scarf, mittens and glasses. She looks shy and a little nervous.", quote: "I... I stayed in the cafe. I didn't took anything. Honestly.", photoAlt: "Zoe: кудрявая девочка в круглых очках, розовой шапке с помпоном и полосатом шарфе держит кружку какао у кафе на катке." },
    { id: "mr-frost", name: "Mr Frost", role: "RINK COACH / A SUSPECT", ru: "тренер катка, подозреваемый", desc: "Mr Frost is the coach. He is kind, but he is also strict. He has a frosty grey beard, a whistle and a clipboard. He wants the truth before the show.", quote: "The show starts soon. We need those skates — and we need the truth.", photoAlt: "Mr Frost: седобородый тренер в тёмно-синей парке с меховым капюшоном, со свистком и планшетом для записей, серьёзно смотрит в сторону." }
  ],
  /* Mission 1 (Station 1A + 1B) */
  VERBS: [
    { base: "go", past: "went", opts: ["goed", "went", "gone"], why: "go — неправильный глагол: go → went. Формы goed не бывает, а gone — третья форма (только с have)." },
    { base: "buy", past: "bought", opts: ["buyed", "bought", "buy"], why: "buy → bought. Buyed — «замёрзшая» форма, такой нет." },
    { base: "see", past: "saw", opts: ["seed", "saw", "seen"], why: "see → saw. Seen — третья форма (I have seen), а seed — это «семечко»." },
    { base: "take", past: "took", opts: ["taked", "took", "taken"], why: "take → took. Taken — третья форма, taked не бывает." },
    { base: "leave", past: "left", opts: ["leaved", "left", "lefted"], why: "leave → left. Окончание -ed к left не добавляем." },
    { base: "hide", past: "hid", opts: ["hided", "hid", "hidden"], why: "hide → hid. Hidden — третья форма." },
    { base: "find", past: "found", opts: ["finded", "found", "founded"], why: "find → found. Founded — это от другого глагола (found — основать)." },
    { base: "come", past: "came", opts: ["comed", "came", "come"], why: "come → came. Come — это начальная (и третья) форма." }
  ],
  FROZEN: [
    { frozen: "I goed to the cafe at five.", fixed: "I went to the cafe at five.", traps: ["goed", "go"], why: "Прошедшее от go — went. В утверждении did нет, поэтому нужна вторая форма." },
    { frozen: "Did you buyed a drink?", fixed: "Did you buy a drink?", traps: ["buyed", "bought"], why: "После did глагол в начальной форме: Did you buy…? Прошедшее время уже показывает did." },
    { frozen: "I didn't took anything.", fixed: "I didn't take anything.", traps: ["took", "taked"], why: "После didn't — начальная форма: didn't take." },
    { frozen: "She taked the skates.", fixed: "She took the skates.", traps: ["taked", "take"], why: "take → took. В утверждении без did нужна вторая форма." },
    { frozen: "We didn't saw Max.", fixed: "We didn't see Max.", traps: ["saw", "seed"], why: "После didn't — начальная форма: didn't see." },
    { frozen: "He goed to the rack.", fixed: "He went to the rack.", traps: ["goed", "goes"], why: "go → went. Goes — настоящее время, а история про вчера." }
  ],
  /* Mission 2 (Station 1C + 1D) */
  STATEMENTS: [
    { who: "Max", text: "I went to the cafe at five. I bought a drink. I didn't see the skates." },
    { who: "Mr Frost", text: "I was on the ice at five. I saw Zoe in the cafe." },
    { who: "Zoe", text: "I goed to the cafe at five. I didn't took anything. I buyed a drink, but I didn't saw the skates." }
  ],
  ZOE_ERRORS: { goed: { fix: "went", opts: ["went", "go", "gone"] }, took: { fix: "take", opts: ["take", "taken", "took"] }, buyed: { fix: "bought", opts: ["bought", "buy", "buyed"] }, saw: { fix: "see", opts: ["see", "seen", "saw"] } },
  QUESTIONS: [
    { ru: "Ты ходил в кафе в пять?", answer: "Did you go to the cafe at five?", traps: ["went", "goed"], why: "В вопросе с did глагол в начальной форме: Did you go…?" },
    { ru: "Ты видел коньки?", answer: "Did you see the skates?", traps: ["saw", "seed"], why: "После did — начальная форма: Did you see…?" },
    { ru: "Ты взял коньки?", answer: "Did you take the skates?", traps: ["took", "taked"], why: "После did — начальная форма: Did you take…?" }
  ],
  ANSWERS: [
    { who: "Max", q: "Did you buy a drink?", ok: "Yes, I did.", why: "Макс сказал: «I bought a drink». Значит, Yes, I did." },
    { who: "Max", q: "Did you see the skates?", ok: "No, I didn't.", why: "Макс сказал: «I didn't see the skates». Значит, No, I didn't." },
    { who: "Mr Frost", q: "Did you see Zoe?", ok: "Yes, I did.", why: "Мистер Фрост сказал: «I saw Zoe in the cafe». Значит, Yes, I did." },
    { who: "Zoe", q: "Did you take anything?", ok: "No, I didn't.", why: "Зои говорит, что ничего не брала: «I didn't take anything». Значит, она отвечает No, I didn't." }
  ],
  SHORT_OPTS: ["Yes, I did.", "No, I didn't.", "Yes, I took.", "No, I didn't took."],
  SHORT_WHY: { "Yes, I took.": "Краткий ответ строим с did: Yes, I did. Глагол не повторяем.", "No, I didn't took.": "Краткий ответ: No, I didn't. Глагол после didn't в кратком ответе не нужен." },
  /* Mission 3 (Station 2) */
  SCREENS: [
    { person: "Ella", img: "ella", usually: "practises jumps and dances on the ice", now: "stands in her boots by the empty rack" },
    { person: "Max", img: "max", usually: "plays hockey at the rink", now: "buys a drink at the cafe" },
    { person: "Zoe", img: "zoe", usually: "works behind the cafe counter", now: "carries a box near the skate rack" },
    { person: "Mr Frost", img: "mr-frost", usually: "coaches skaters on the ice", now: "checks his clipboard by the cafe door" }
  ],
  FORMS: [
    { s: "He usually ___ at six.", ok: "trains", opts: ["trains", "is training"], why: "Usually = привычка → Present Simple: trains." },
    { s: "Now he ___ in his bag.", ok: "is looking", opts: ["is looking", "looks"], why: "Now = прямо сейчас → Present Continuous: is looking." },
    { s: "Zoe usually ___ behind the counter.", ok: "works", opts: ["works", "is working"], why: "Usually = обычно → Present Simple: works." },
    { s: "Look! Zoe ___ a box.", ok: "is carrying", opts: ["is carrying", "carries"], why: "Look! = смотри, это происходит сейчас → is carrying." },
    { s: "Max usually ___ hockey.", ok: "plays", opts: ["plays", "is playing"], why: "Usually → Present Simple: plays." },
    { s: "Mr Frost ___ his clipboard now.", ok: "is checking", opts: ["is checking", "checks"], why: "Now → Present Continuous: is checking." }
  ],
  ONE: [
    { who: "Ella", ru: "Элла обычно катается, но сейчас стоит в ботинках.", answer: "Ella usually skates, but now she is standing in her boots.", traps: ["stands", "skating"], why: "Сначала привычка (usually skates), потом то, что происходит сейчас: is standing." },
    { who: "Max", ru: "Макс обычно играет в хоккей, но сейчас покупает напиток.", answer: "Max usually plays hockey, but now he is buying a drink.", traps: ["buys", "playing"], why: "Usually plays — привычка, now he is buying — прямо сейчас." },
    { who: "Zoe", ru: "Зои обычно работает за стойкой, но сейчас несёт коробку.", answer: "Zoe usually works behind the counter, but now she is carrying a box.", traps: ["carries", "working"], why: "Usually works — привычка, now she is carrying — прямо сейчас." },
    { who: "Mr Frost", ru: "Мистер Фрост обычно тренирует на льду, но сейчас проверяет планшет.", answer: "Mr Frost usually coaches on the ice, but now he is checking his clipboard.", traps: ["checks", "coaching"], why: "Usually coaches — привычка, now he is checking — прямо сейчас." }
  ],
  STRANGE: [
    { t: "Zoe says she stayed in the cafe, but the camera shows her near the skate rack with a box.", ok: true, why: "" },
    { t: "Max is buying a drink at the cafe, and he said he bought a drink.", ok: false, why: "Это не странно: слова Макса совпадают с камерой." },
    { t: "Ella is standing in her boots because her skates are gone.", ok: false, why: "Это мы знали с самого начала — это не новая улика." }
  ],
  /* Mission 4 (Station 3) */
  OWNERS: ["Max", "Zoe", "Mr Frost", "Ella", "the twins", "the girls"],
  PRONOUNS: ["his", "hers", "theirs", "ours", "mine", "yours"],
  OBJECTS: [
    { item: "red glove", found: "by the skate rack", owner: "Max", pron: "his", sentence: "It's Max's glove. It's his.", why: "Красная хоккейная перчатка — как красная шапка и худи хоккеиста Макса. Макс — он, значит his." },
    { item: "silver whistle", found: "on the ice", owner: "Mr Frost", pron: "his", sentence: "It's Mr Frost's whistle. It's his.", why: "Свисток носит тренер — мистер Фрост. Он — значит his." },
    { item: "pink mitten", found: "by the skate rack", owner: "Zoe", pron: "hers", sentence: "It's Zoe's mitten. It's hers.", why: "Варежки носит Зои (она в шарфе, варежках и очках). Она — значит hers." },
    { item: "wooden box", found: "behind the cafe counter", owner: "Zoe", pron: "hers", sentence: "It's Zoe's box. It's hers.", why: "За стойкой кафе работает Зои — коробка её. Она — значит hers." },
    { item: "hockey stick", found: "by the bench", owner: "Max", pron: "his", sentence: "It's Max's hockey stick. It's his.", why: "Клюшка у хоккеиста — у Макса. Он — значит his." },
    { item: "sledge", found: "by the cafe door", owner: "the twins", pron: "theirs", sentence: "It's the twins' sledge. It's theirs.", why: "Санки принадлежат близнецам — их несколько, значит theirs." }
  ],
  APOS: [
    { ok: "Max's hockey stick", bad: "Maxs' hockey stick", why: "Один хозяин → 's: Max's." },
    { ok: "the twins' sledge", bad: "twins's sledge", why: "Хозяев несколько и слово уже кончается на -s → только апостроф: the twins'." },
    { ok: "the girls' locker", bad: "girl's locker", why: "Шкафчик нескольких девочек → the girls'. Girl's — это одна девочка." },
    { ok: "Zoe's mitten", bad: "Zoes' mitten", why: "Один хозяин → 's: Zoe's." },
    { ok: "Mr Frost's whistle", bad: "Mr Frosts' whistle", why: "Один хозяин → 's: Mr Frost's." },
    { ok: "Ella's box", bad: "Ellas' box", why: "Один хозяин → 's: Ella's." }
  ],
  GAPS: [
    { s: "The hockey stick is Max's. It is ____.", ok: "his", opts: ["his", "hers", "theirs"], why: "Max — он → his." },
    { s: "The mitten is Zoe's. It is ____.", ok: "hers", opts: ["his", "hers", "ours"], why: "Zoe — она → hers." },
    { s: "The whistle is Mr Frost's. It is ____.", ok: "his", opts: ["hers", "his", "yours"], why: "Mr Frost — он → his." },
    { s: "The sledge is the twins'. It is ____.", ok: "theirs", opts: ["his", "hers", "theirs"], why: "Близнецов двое → theirs." },
    { s: "The locker is the girls'. It is ____.", ok: "theirs", opts: ["ours", "theirs", "mine"], why: "Девочек несколько, и это не мы → theirs." },
    { s: "____ Ella's box, and ____ lid is open.", ok: "It's / its", opts: ["It's / its", "Its / it's", "Its / its"], why: "It's = it is (это коробка Эллы), its = «её/его» для предмета (крышка коробки)." },
    { s: "This box is ____. It is Zoe's.", ok: "hers", opts: ["mine", "hers", "yours"], why: "Zoe — она → hers." }
  ],
  /* Mission 5 */
  SUSPECTS: [
    { n: "Max", ok: false, why: "Перчатку Макса легко объяснить: он ходил в кафе за напитком, и его рассказ без ошибок совпадает с камерой. Посмотри на улики ещё раз." },
    { n: "Zoe", ok: true, why: "" },
    { n: "Mr Frost", ok: false, why: "Рассказ мистера Фроста без ошибок, а свисток на льду — это нормально для тренера. Кто сказал неправду и чья коробка за стойкой?" }
  ],
  SOLUTION: "Zoe took the skates. Yesterday she said she stayed in the cafe, but the camera shows her carrying a box at the skate rack. Her pink mitten was by the rack, and the skates were hidden in her wooden box behind the cafe counter.",
  /* Illustrations between missions */
  FIGS: {
    afterM1: { img: "rack", say: "Ella left her skates on the rack yesterday at five. Now the rack is empty.", ru: "Элла оставила коньки на стойке вчера в пять. Теперь стойка пустая.", alt: "Элла в голубом платье и зимних ботинках показывает на пустую деревянную стойку для коньков у кафе, рядом хмурится тренер мистер Фрост с планшетом.", cap: "Вчера в пять: стойка опустела" },
    afterM2: { img: "alibis", say: "Three people were at the rink at five: Max, Zoe and Mr Frost.", ru: "В пять часов на катке были трое: Макс, Зои и мистер Фрост.", alt: "В уютном кафе катка стоят трое подозреваемых: Макс с бумажным стаканчиком пожимает плечами, Зои нервно закусила губу, мистер Фрост скрестил руки.", cap: "Трое подозреваемых в кафе" },
    afterM3: { img: "cctv", say: "Look! Zoe is carrying a box near the skate rack.", ru: "Смотри! Зои несёт коробку возле стойки для коньков.", alt: "Вид как с камеры: Зои в розовой шапке и полосатом шарфе несёт деревянную коробку мимо пустой стойки у кафе и оглядывается.", cap: "Камера 3: что делает Зои?" },
    afterM4: { img: "evidence", say: "The skates are in the wooden box. Whose box is it? It's Zoe's. It's hers.", ru: "Коньки в деревянной коробке. Чья это коробка? Зои. Её.", alt: "На столе улики: розовые варежки, красная перчатка, серебряный свисток и деревянная коробка с белыми коньками. Мистер Фрост держит варежку, Элла радуется конькам, Макс показывает на перчатку.", cap: "Улики на столе" }
  },
  REFLECT: {
    q1: "Какая станция была для тебя самой трудной и почему?",
    q2: "Когда мы говорим usually + Present Simple, а когда now + Present Continuous? Объясни своими словами.",
    can: ["Я знаю прошедшие формы went, bought, saw, took, left, hid, found, came.", "Я различаю usually (обычно) и now (сейчас).", "Я говорю, чьё это: Zoe's, the twins', his, hers, theirs."]
  },
  IRREGULAR: ["went", "bought", "saw", "took", "left", "hid", "found", "came", "had", "got", "said", "made", "was", "were", "ate", "drank", "gave", "ran", "sat", "met", "wrote", "read", "told", "thought", "knew", "began", "swam", "rode", "fell", "felt", "kept", "slept", "won", "lost", "brought", "caught", "taught", "flew", "drove", "sang", "spoke", "stood", "wore", "woke", "threw", "heard"]
};
