/* The Midnight Chalkboard — Shadow School, Classroom 13 (A2: must / might / could / can't) */
window.MC = {
  STORAGE: "tutorcall-shadow-school-midnight-chalkboard-v1",
  CODE: "MIDNIGHT-CHALK-13",
  PAGES: [
    { short: "Cover", title: "Enter Classroom 13", ru: "Начало" },
    { short: "Meet", title: "Mira and Coal", ru: "Знакомство" },
    { short: "Message", title: "The first message", ru: "Послание" },
    { short: "Corridor", title: "The North Corridor", ru: "Коридор" },
    { short: "Desk", title: "The locked desk", ru: "Парта" },
    { short: "Archive", title: "The archive", ru: "Архив" },
    { short: "Exam", title: "The midnight exam", ru: "Экзамен" },
    { short: "Question", title: "A question for Mira", ru: "Вопрос" },
    { short: "Morning", title: "Morning", ru: "Утро" },
    { short: "Reflect", title: "Think again", ru: "Итог" }
  ],
  INTRO_RU: "Ночью мел сам пишет на доске в классе 13. Помоги Мире и живому мелку Коулу узнать правду и научись говорить, насколько ты уверен(а): <b>must</b> — точно, <b>might / could</b> — может быть, <b>can't</b> — не может быть.",
  HOWTO_RU: "Как проходить: читай историю (кнопка 🔊 включает озвучку), выполняй задания. После ошибки появится подсказка «почему». Страница засчитывается сама, когда все задания решены, — переходи кнопкой «Дальше». На странице 10 тебя ждёт код.",
  STORY: {
    2: "This is Mira Leen. She is curious, stubborn and honest. She thinks first, then she acts. If she does not know, she says, “I am not sure.” This is Coal, a piece of living chalk. He gives short clues: “This is must.” “This is only might.” When he is wrong, chalk dust falls. The place is Classroom 13 in the North Wing of Shadow School. By day it is a normal classroom. After midnight the chalkboard becomes a map.",
    3: "After the last bell Mira stays in the classroom. Tomorrow there is an exam. She must clean the chalkboard. The room is quiet. Then the chalk moves. Nobody holds it. A message appears: “Finish my last lesson.” New equations shine on the board. Mira does not shout. She looks and thinks. “They may say I wrote this,” she whispers. Coal jumps into her hand. “This is a mystery. We need deduction, not noise.” Mira nods. She wants the truth before morning.",
    4: "The chalkboard becomes a living map: corridor, locked desk, archive, midnight exam. Mira walks into the North Corridor. Wet footprints go from Classroom 13 to an old picture. The picture shows Mr Grey, a teacher from long ago. A bell rings once. The lights are off. Coal says, “It must be him!” Mira shakes her head. “We have footprints and a picture. That is not enough. It might be Mr Grey. I am not sure.” Coal makes a little cloud of dust.",
    5: "At the locked desk Mira listens. Tick, tick. The desk is too small for a school bag. “It can’t be a bag,” she says. Coal jumps. “Must! A phantom watch!” Dust falls. Mira opens her notebook. She writes one theory: it could be a watch. She does not write “this is true.” She checks the size of the desk, the sound, and the keyhole. “Coal, you were too fast,” she says softly. Coal is quiet. The mystery is still open, but the deduction is better now.",
    6: "In the archive Mira finds an old exam and a yellow note: “Finish my last lesson.” She wants a quick answer. Her pencil almost writes MUST: Mr Grey. The quest door starts to close. The chalkboard grows darker. Coal whispers, “Too fast.” Mira stops. She looks at the note again. It is a request, not a name. “I am not sure,” she says. “It could be Mr Grey. It might be someone who needs help.” The door opens a little. The map on the chalkboard returns.",
    7: "They stand at the midnight exam. A puzzle waits on the chalkboard. A warm voice speaks. It is not scary. “I do not want to take you away. I want a student to finish my last lesson.” Mira looks at the strong clues: the same equation in the diary, the kind note, the empty classroom. “The writer must know this puzzle,” she says. “It can’t be a student at home. The phantom might be Mr Grey.” She does not shout. She thinks, then she writes the missing number.",
    8: "The chalkboard writes: “Well done, Mira.” The classroom feels warm. Mira still has one honest question. She looks at the light on the board. Coal waits and does not rush. Mira is curious, but she is not loud. She wants a question with must, might, could or can’t — a question that fits the clues, not a story about monsters.",
    9: "Mira finishes the puzzle. She puts Coal back on the desk. He becomes a normal piece of chalk again. The first page of her notebook stays: must, might, could, can’t. Morning comes. Classroom 13 is ordinary: desks, chalkboard, chalk, no map. At the exam Mira does not say “This is sure” when it is only a theory. A classmate asks, “Is this the answer?” Mira smiles a little. “It might be. Let’s check.”"
  },
  /* page 2 */
  WHO: [
    { q: "Who says “I am not sure”?", ok: "Mira", opts: ["Coal", "Mira", "Mr Grey"], why: "В тексте: «If she does not know, she says, “I am not sure.”» — это Мира." },
    { q: "Who makes chalk dust when he is too fast?", ok: "Coal", opts: ["Mira", "the desk", "Coal"], why: "«When he is wrong, chalk dust falls» — это живой мелок Коул." },
    { q: "Where is the quest map?", ok: "on the chalkboard", opts: ["on the beach", "on the chalkboard", "on the bus"], why: "«After midnight the chalkboard becomes a map» — карта на доске." },
    { q: "What is tomorrow?", ok: "an exam", opts: ["a party", "an exam", "a match"], why: "На следующей странице: «Tomorrow there is an exam»." }
  ],
  GLOSSARY: [
    ["classroom", "a school room"], ["chalkboard", "a board for writing"], ["phantom", "a ghost-like visitor"],
    ["deduction", "a careful idea from clues"], ["theory", "an idea you are not sure about"], ["mystery", "something secret"],
    ["puzzle", "a problem to solve"], ["chalk", "a white stick for the board"], ["desk", "a table for a student"], ["exam", "a big school test"]
  ],
  /* page 3 */
  SHADOWS: [
    { label: "a tall teacher", icon: "user-round" }, { label: "a boy with a ball", icon: "clock-3" },
    { label: "a girl with a scarf, notebook and chalk", icon: "sparkles", ok: true }, { label: "a cat", icon: "cat" },
    { label: "a cleaner with a bucket", icon: "user-round" }, { label: "a girl with a sword and no scarf", icon: "sword" }
  ],
  SHADOW_WHY: "Мира — девочка с шарфом, блокнотом и мелом (Коулом). Посмотри на подписи ещё раз.",
  DETAILS: [{ t: "scarf", ok: true }, { t: "notebook", ok: true }, { t: "chalk", ok: true }, { t: "a sword", ok: false }, { t: "a ball", ok: false }],
  DETAIL_WHY: "У Миры нет меча и мяча. Выбери то, что у неё точно есть: шарф, блокнот или мел.",
  PLACES: [
    { t: "Moon Garden", why: "В саду нет колокола. Нужна школьная комната, где звонит колокол в полночь." },
    { t: "Sports Bus", why: "Автобус — не место в школе, и колокола там нет." },
    { t: "Bell Tower Room", ok: true },
    { t: "Beach Hut", why: "Пляж не в школе и не подходит к полуночному колоколу." },
    { t: "Sweet Shop", why: "Магазин — не школьная комната." },
    { t: "Clock Loft", why: "Часы подходят к полуночи, но колокола там нет. Ищи комнату с колоколом (bell)." },
    { t: "Castle Kitchen", why: "Кухня замка — не место в Shadow School и без колокола." }
  ],
  REASONS: [{ t: "It fits midnight and a bell.", ok: true }, { t: "It fits the sea.", why: "Море тут ни при чём — история в школе ночью." }, { t: "It fits a shop.", why: "Магазин не связан с уликами. Вспомни: ночь и колокол." }],
  /* page 4 */
  PREDICT: [
    { t: "a loud chase", ok: "no", why: "Эта история тихая: Мира думает, а не бегает." },
    { t: "a quiet talk at the desk", ok: "yes", why: "Мира говорит тихо и думает — тихий разговор у парты вполне может быть." },
    { t: "a puzzle on the chalkboard", ok: "yes", why: "Доска — карта квеста, на ней появляются задачи. Да." },
    { t: "a fight", ok: "no", why: "Мира не дерётся: она ищет правду спокойно." },
    { t: "Coal shouts “must” with no check", ok: "yes", why: "Коул уже крикнул «It must be him!» без проверки — это снова может случиться." },
    { t: "Mira says “I am not sure”", ok: "yes", why: "Это любимая фраза Миры — она скажет её снова." },
    { t: "a day at the beach", ok: "no", why: "Пляж не подходит к ночной школе." }
  ],
  PROOF: { ok: "Mira says the picture is not enough. She is not sure.", opts: ["The lights are off.", "Wet footprints go to a picture.", "“It must be him!” Coal says.", "Mira says the picture is not enough. She is not sure.", "Tomorrow there is an exam.", "The bell rings once."], why: "Нужна фраза, где Мира НЕ соглашается с «must» Коула. Это: «That is not enough… I am not sure»." },
  /* page 5 — 4×4 maze, start top-left, finish bottom-right */
  MAZE: ["classroom", "football", "beach", "dragon", "chalkboard", "chalk", "desk", "mystery", "pizza", "airport", "puzzle", "deduction", "dragon", "football", "exam", "chalk"],
  MAZE_SAFE: ["classroom", "chalkboard", "chalk", "desk", "mystery", "puzzle", "deduction", "exam"],
  MAZE_LETTER: "C",
  NOTICE: [
    { t: "tick-tick", ok: true }, { t: "a school bag in the desk", ok: false, why: "Сумки в парте нет: «The desk is too small for a school bag»." },
    { t: "a small desk", ok: true }, { t: "a keyhole", ok: true },
    { t: "children shouting", ok: false, why: "В тексте никто не кричит — в классе тихо." },
    { t: "chalk dust from Coal", ok: true }, { t: "sea waves", ok: false, why: "Моря в истории нет." }
  ],
  /* page 6 */
  CODES: [["3–8–1–12–11", "chalk"], ["4–5–19–11", "desk"], ["5–24–1–13", "exam"], ["16–8–1–14–20–15–13", "phantom"], ["16–21–26–26–12–5", "puzzle"], ["20–8–5–15–18–25", "theory"]],
  SAY: [{ t: "must now", ok: false, why: "Мира как раз НЕ пишет MUST — она останавливается." }, { t: "I am not sure", ok: true }, { t: "could / might", ok: true }, { t: "fight", ok: false, why: "Мира не дерётся — она думает." }],
  /* page 7 — build sentences from mixed tiles */
  BUILD7: [
    { ru: "Автор (писатель) точно знает эту задачу.", answer: "The writer must know this puzzle.", traps: ["might", "can’t"], why: "Сильные улики (то же уравнение в дневнике) → must." },
    { ru: "Это не может быть ученик, который дома.", answer: "It can’t be a student at home.", traps: ["must", "might"], why: "Школа заперта ночью — это невозможно → can’t." },
    { ru: "Призрак, может быть, мистер Грей.", answer: "The phantom might be Mr Grey.", traps: ["must", "can’t"], why: "Улик только часть — мы не уверены → might." }
  ],
  /* page 8 */
  MODALS: ["Must", "Might", "Could", "Can’t"],
  TAILS: [
    { t: "a phantom?", ok: false, why: "Мира не хочет историю про монстров. Выбери хвост, который подходит к уликам." },
    { t: "a student in the locked school?", ok: true },
    { t: "Mr Grey?", ok: true },
    { t: "a bag in the small desk?", ok: false, why: "Парта слишком маленькая для сумки — это уже известно." },
    { t: "today’s exam from 1954?", ok: false, why: "Сегодняшний экзамен не может быть из 1954 года." },
    { t: "a kind request?", ok: true }
  ],
  MODAL_WHY: { "Must": "Must — это «точно». У Миры не все улики, а вопрос честный: используй Might или Could.", "Can’t": "«Can’t it be…?» звучит как спор, а не как честный вопрос. Используй Might или Could." },
  /* page 9 */
  HELPERS: [
    { t: "rubber", job: "it can rub out a false must" }, { t: "clock hand", job: "it checks the time of a clue" }, { t: "window light", job: "it shows what you can still see" },
    { t: "football", job: "it plays in the lesson", bad: "Мяч не поможет детективу думать." }, { t: "pizza", job: "it feeds the class", bad: "Пицца не помогает искать улики." }, { t: "skateboard", job: "it leaves the school", bad: "Скейтборд увезёт из школы, а не поможет с уликами." }
  ],
  /* page 10 */
  LINE: { ok: "It could be a wet umbrella from outside. I am not sure about the hall.", opts: ["It must be a storm monster.", "It can’t be an umbrella.", "It could be a wet umbrella from outside. I am not sure about the hall.", "It must be my exam."], why: "Мира не придумывает монстров и не спешит с must. Она говорит could и честно: «I am not sure»." },
  IDEAS: [{ t: "curious", ok: true }, { t: "honest", ok: true }, { t: "loud and wild", ok: false, why: "Мира тихая и спокойная, а не шумная." }, { t: "“I am not sure” is OK", ok: true }, { t: "angry at Coal for ever", ok: false, why: "Мира говорит с Коулом мягко (softly) и не злится." }],
  CAN: ["must", "might", "could", "can’t"],
  REFLECT: { q1: "Какая страница была самой интересной или трудной и почему?", q2: "Когда ты скажешь must, а когда might или could? Объясни своими словами." }
};
