/* Santa's Parcel in Space — lesson data (Unit 9 · Lesson 4 · Reading for detail) */
window.SP = {
  STORAGE: "tutorcall-santas-parcel-in-space-v1",
  CODE: "PARCEL-IN-ORBIT",

  STORY: {
    title: "A Christmas Week in Space",
    parts: [
      { id: "intro", label: "Intro", text: "Last week Hope Parker was on the space station. It was Christmas week. It was cold outside, but the station was warm." },
      { id: "mon", label: "🍳 Monday — Kitchen", text: "On Monday the astronauts were in the kitchen. They were hungry. There was hot soup and Christmas cookies on the table. They weren't at home, but the food was delicious." },
      { id: "wed", label: "🎄 Wednesday — Living room", text: "On Wednesday they were in the living room. There was a small Christmas tree next to the sofa. The lights were beautiful. Everyone was happy." },
      { id: "fri", label: "⭐ Friday — Bedroom", text: "On Friday they were in the bedroom. The beds were on the wall. At night it was dark outside. The stars were very bright. The astronauts weren't asleep at 11 o'clock. They were looking at the stars." },
      { id: "bath", label: "🚿 Bathroom", text: "There wasn't a shower in the bathroom. They washed with wet towels. It was strange, but it was OK. Hope wasn't sad. She was very happy in space at Christmas." }
    ]
  },

  /* M0 — vocabulary match. Arena bug: bathroom and shower both used 🚿. */
  VOCAB: [
    { word: "kitchen", emoji: "🍳", ru: "кухня" },
    { word: "living room", emoji: "🛋️", ru: "гостиная" },
    { word: "bedroom", emoji: "🛏️", ru: "спальня" },
    { word: "bathroom", emoji: "🛁", ru: "ванная" },
    { word: "Christmas tree", emoji: "🎄", ru: "ёлка" },
    { word: "cookies", emoji: "🍪", ru: "печенье" },
    { word: "shower", emoji: "🚿", ru: "душ" },
    { word: "stars", emoji: "⭐", ru: "звёзды" },
    { word: "happy", emoji: "😊", ru: "счастливый" },
    { word: "soup", emoji: "🍲", ru: "суп" }
  ],
  VOCAB_DISTRACTORS: ["🍕", "🚲"],

  /* M1 — gist */
  GIST: {
    q: "What is the journal about?",
    answer: "Christmas in space",
    options: ["Christmas in space", "A summer holiday at the beach", "A school day on Earth"],
    why: "Посмотри на заголовок: «A Christmas Week in Space» — Рождество в космосе."
  },

  /* M2 — Monday kitchen: choose the right short answer (was/were) */
  KITCHEN: [
    { q: "Were the astronauts in the kitchen on Monday?", answer: "Yes, they were.", options: ["Yes, they were.", "No, they weren't.", "Yes, they was."], why: "В тексте: «On Monday the astronauts were in the kitchen.» They → were." },
    { q: "Were they hungry?", answer: "Yes, they were.", options: ["Yes, they were.", "No, they weren't.", "Yes, it was."], why: "В тексте: «They were hungry.» — они были голодны." },
    { q: "Was there hot soup on the table?", answer: "Yes, there was.", options: ["Yes, there was.", "No, there wasn't.", "Yes, there were."], why: "В тексте: «There was hot soup…». Soup — одно, поэтому there was." },
    { q: "Were there Christmas cookies?", answer: "Yes, there were.", options: ["Yes, there were.", "No, there weren't.", "Yes, there was."], why: "Cookies — много (‑s), поэтому there were. В тексте печенье было на столе." },
    { q: "Were the astronauts at home?", answer: "No, they weren't.", options: ["No, they weren't.", "Yes, they were.", "No, they wasn't."], why: "В тексте: «They weren't at home» — они были не дома, а на станции." },
    { q: "Was the food delicious?", answer: "Yes, it was.", options: ["Yes, it was.", "No, it wasn't.", "Yes, it were."], why: "В тексте: «…but the food was delicious.» Food → it was." },
    { q: "Was it cold inside the station?", answer: "No, it wasn't.", options: ["No, it wasn't.", "Yes, it was.", "No, it weren't."], why: "Холодно было снаружи (outside), а на станции тепло: «the station was warm»." }
  ],

  /* M3 — Wednesday & Friday: Yes / No */
  ROOMS: [
    { q: "Was there a Christmas tree on Wednesday?", answer: "Yes", why: "В тексте про среду: «There was a small Christmas tree…»." },
    { q: "Was the Christmas tree next to the sofa?", answer: "Yes", why: "Ёлка стояла «next to the sofa» — рядом с диваном." },
    { q: "Were the lights beautiful?", answer: "Yes", why: "В тексте: «The lights were beautiful.»" },
    { q: "Was everyone sad on Wednesday?", answer: "No", why: "Наоборот: «Everyone was happy.» — все были счастливы." },
    { q: "Were the beds on the wall on Friday?", answer: "Yes", why: "В космосе кровати на стене: «The beds were on the wall.»" },
    { q: "Were the stars very bright?", answer: "Yes", why: "В тексте: «The stars were very bright.»" },
    { q: "Were the astronauts asleep at 11 o'clock?", answer: "No", why: "Они не спали: «weren't asleep» — смотрели на звёзды." },
    { q: "Was it dark outside at night?", answer: "Yes", why: "В тексте: «At night it was dark outside.»" }
  ],

  /* M4 — True / False */
  TF: [
    { s: "There was a small Christmas tree next to the sofa.", answer: true, why: "Так и написано в части про среду." },
    { s: "The beds were on the floor.", answer: false, why: "Не на полу: кровати были на стене (on the wall)." },
    { s: "There wasn't a shower in the bathroom.", answer: true, why: "Душа не было, мылись влажными полотенцами." },
    { s: "Hope was sad at Christmas.", answer: false, why: "Хоуп не грустила: «She was very happy»." },
    { s: "The astronauts were in the kitchen on Wednesday.", answer: false, why: "На кухне были в понедельник, а в среду — в гостиной." },
    { s: "The stars were very bright.", answer: true, why: "В пятницу звёзды были очень яркими." },
    { s: "The astronauts were asleep at 11 o'clock.", answer: false, why: "В 11 часов они не спали, а смотрели на звёзды." },
    { s: "The food was delicious.", answer: true, why: "Про кухню: «the food was delicious»." }
  ],

  /* M5 — report order (correct order = array order) */
  REPORT: [
    "On Monday, Hope was in the kitchen.",
    "There was hot soup and Christmas cookies.",
    "On Wednesday, she was in the living room.",
    "There was a small Christmas tree next to the sofa.",
    "On Friday, the astronauts were in the bedroom.",
    "The beds were on the wall. The stars were bright.",
    "There wasn't a shower in the bathroom.",
    "Hope was very happy in space at Christmas!"
  ],
  REPORT_EMOJI: ["🍳", "🍲", "🎄", "🌟", "⭐", "🌙", "🚿", "😊"],

  /* M5b — compose the parcel tag (word tiles + trap words) */
  BUILD: [
    { ru: "Хоуп была на космической станции.", answer: "Hope was on the space station.", words: ["Hope", "was", "on", "the", "space", "station."], traps: ["were", "is"] },
    { ru: "В ванной не было душа.", answer: "There wasn't a shower in the bathroom.", words: ["There", "wasn't", "a", "shower", "in", "the", "bathroom."], traps: ["weren't", "was"] },
    { ru: "Астронавты были очень счастливы.", answer: "The astronauts were very happy.", words: ["The", "astronauts", "were", "very", "happy."], traps: ["was", "are"] }
  ],

  /* Reflection (from arena) */
  REFLECT: {
    surprise: { q: "What surprised you most about Hope's Christmas?", options: ["🛌 Beds on the wall!", "🚿 No shower — wet towels!", "⭐ Watching stars at 11 o'clock!", "🎄 A Christmas tree in space!"] },
    room: { q: "Which room was the most interesting?", options: ["🍳 Kitchen", "🎄 Living room", "⭐ Bedroom", "🚿 Bathroom"] },
    can: ["Я могу найти в тексте точный ответ на вопрос.", "Я понимаю, когда нужно was, а когда were.", "Я могу сказать there was / there wasn't."]
  },

  /* Homework */
  HW1_BANK: ["On Monday I was in the kitchen.", "There was hot soup.", "There were Christmas cookies.", "On Wednesday I was in the living room.", "There was a small Christmas tree.", "On Friday I was in the bedroom.", "My bed was on the wall.", "The stars were very bright.", "There wasn't a shower.", "I was very happy."],

  HW2: [
    { sentence: "On Monday the astronauts were in the living room.", wrong: "living room", answer: "kitchen", options: ["kitchen", "bedroom", "bathroom"] },
    { sentence: "The beds were on the floor.", wrong: "floor", answer: "wall", options: ["wall", "table", "sofa"] },
    { sentence: "There was a big Christmas tree.", wrong: "big", answer: "small", options: ["small", "tall", "red"] },
    { sentence: "Hope was sad at Christmas.", wrong: "sad", answer: "happy", options: ["happy", "hungry", "asleep"] },
    { sentence: "There was a shower in the bathroom.", wrong: "was", answer: "wasn't", options: ["wasn't", "were", "is"] },
    { sentence: "The stars were very dark.", wrong: "dark", answer: "bright", options: ["bright", "cold", "small"] },
    { sentence: "Everyone was hungry in the living room.", wrong: "hungry", answer: "happy", options: ["happy", "asleep", "cold"] },
    { sentence: "They washed with hot towels.", wrong: "hot", answer: "wet", options: ["wet", "big", "dry"] }
  ],

  /* HW3 — about you: two grammatical frames are OK (yes/no), others are grammar traps */
  HW3: [
    { q: "Where were you last Christmas?", ok: ["I was at home.", "I was at my grandma's house."], bad: ["I were at home.", "I am at home."] },
    { q: "Was there a Christmas tree in your home?", ok: ["Yes, there was.", "No, there wasn't."], bad: ["Yes, there were.", "No, there weren't."] },
    { q: "Were you happy on Christmas Day?", ok: ["Yes, I was.", "No, I wasn't."], bad: ["Yes, I were.", "No, I weren't."] },
    { q: "Was there delicious food?", ok: ["Yes, there was.", "No, there wasn't."], bad: ["Yes, it were.", "No, there aren't."] },
    { q: "Were you in the living room on Christmas morning?", ok: ["Yes, I was.", "No, I wasn't."], bad: ["Yes, I were.", "No, you weren't."] }
  ],

  /* HW4 — number the sentences (correct order = array order) */
  HW4: [
    "On Monday Hope was in the kitchen.",
    "There was soup and cookies on the table.",
    "On Wednesday the astronauts were in the living room.",
    "There was a small Christmas tree.",
    "On Friday they were in the bedroom.",
    "The stars were very bright."
  ]
};
