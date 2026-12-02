/* Santa's Workshop Window — lesson data. Keys come from this file. */
window.SWW = window.SWW || {};
SWW.STORAGE = "tutorcall-santas-workshop-window-v1";
SWW.ENDING_CODE = "SWW-TEN-PRESENTS";
SWW.TOTAL = 10;
SWW.TITLE = "Santa's Workshop Window";

SWW.vocab = [
  { key: "bathroom", emoji: "🛁", hint: "You wash here. There is a bath and a shower.",
    why: "Это ванная: здесь есть ванна и душ. По-английски bathroom." },
  { key: "dining room", emoji: "🍽️", hint: "The family eats dinner here at a big table.",
    why: "Это столовая: семья ужинает за большим столом. Пишется в два слова: dining room." },
  { key: "hall", emoji: "🚪", hint: "You walk in here. Coats hang on the hooks.",
    why: "Это прихожая: здесь вешают пальто. Короткое слово hall." },
  { key: "kitchen", emoji: "🍲", hint: "Mum cooks here. There is a stove and a sink.",
    why: "Это кухня: здесь готовят. По-английски kitchen." },
  { key: "living room", emoji: "🛋️", hint: "The family sits here. There is a sofa and a fire.",
    why: "Это гостиная: здесь диван и камин. Пишется в два слова: living room." },
  { key: "bookcase", emoji: "📚", hint: "Books live here on many shelves.",
    why: "Это книжный шкаф, не комната. По-английски bookcase (одно слово)." },
  { key: "shower", emoji: "🚿", hint: "Water falls from above. You stand under it.",
    why: "Это душ, не вся ванная. По-английски shower." },
  { key: "sofa", emoji: "🛋️", hint: "A soft seat with cushions for two or three.",
    why: "Это диван. По-английски sofa (не couch в этом уроке)." },
  { key: "bedroom", emoji: "🛏️", hint: "You sleep here. There is a bed and a lamp.",
    why: "Это спальня: здесь кровать. По-английски bedroom (одно слово)." },
  { key: "table", emoji: "🌿", hint: "It has four legs. You put a vase on it.", extra: true,
    why: "Это стол. По-английски table." },
  { key: "chair", emoji: "🪑", hint: "One person sits on it. It has a back and four legs.", extra: true,
    why: "Это стул на одного человека. По-английски chair." }
];

/* Invented distractors — never the right answer */
SWW.fakeWords = ["bath", "dinner room", "hallway", "cooker", "sitting room", "bookshelf", "couch", "bed", "desk", "stool", "garden", "garage"];

SWW.reflection = [
  "Какое слово запомнить было труднее всего? Почему?",
  "Что помогло угадать картинку: подсказка, первая буква или банк слов?",
  "Какую комнату в своём доме ты теперь назовёшь по-английски сразу?"
];
