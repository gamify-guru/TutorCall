/* Frost Dictation — fallback presets if sets.json cannot be loaded. Keep the three built-in sets in sync with sets.json. */
window.FD = window.FD || {};
FD.STORAGE = "tutorcall-frost-dictation-v1";
FD.VERSION = 1;
FD.MAX_WORDS = 60;
FD.MAX_LINK = 6000;

FD.reflection = [
  "Какое слово запомнить было труднее всего? Почему?",
  "Что помогло больше: озвучка, подсказка за инеем или деревянная клавиатура?",
  "Какое слово ты теперь напишешь без ошибки?"
];


FD.presets = [
  {
    id: "rooms",
    titleRu: "Комнаты и мебель",
    title: "Rooms and furniture",
    shuffle: true,
    n: 0,
    words: [
      { word: "bathroom", hint: "You wash here. There is a bath and a shower.", ru: "ванная", pic: "🛁" },
      { word: "dining room", hint: "The family eats dinner here at a big table.", ru: "столовая", pic: "🍽️" },
      { word: "hall", hint: "You walk in here. Coats hang on the hooks.", ru: "прихожая", pic: "🚪" },
      { word: "kitchen", hint: "Mum cooks here. There is a stove and a sink.", ru: "кухня", pic: "🍲" },
      { word: "living room", hint: "The family sits here. There is a sofa and a fire.", ru: "гостиная", pic: "🛋️" },
      { word: "bookcase", hint: "Books live here on many shelves.", ru: "книжный шкаф", pic: "📚" },
      { word: "shower", hint: "Water falls from above. You stand under it.", ru: "душ", pic: "🚿" },
      { word: "sofa", hint: "A soft seat with cushions for two or three.", ru: "диван", pic: "🛋️" },
      { word: "bedroom", hint: "You sleep here. There is a bed and a lamp.", ru: "спальня", pic: "🛏️" },
      { word: "table", hint: "It has four legs. You put a vase on it.", ru: "стол", pic: "🌿" },
      { word: "chair", hint: "One person sits on it. It has a back and four legs.", ru: "стул", pic: "🪑" }
    ]
  },
  {
    id: "christmas",
    titleRu: "Рождественские слова",
    title: "Christmas words",
    shuffle: true,
    n: 0,
    words: [
      { word: "Christmas", hint: "The holiday on the 25th of December.", ru: "Рождество", pic: "🎄" },
      { word: "Santa", hint: "The kind man in a red coat who brings presents.", ru: "Санта", pic: "🎅" },
      { word: "reindeer", hint: "The animals that pull Santa’s sleigh.", ru: "северный олень", pic: "🦌" },
      { word: "sleigh", hint: "Santa’s flying vehicle in the sky.", ru: "сани", pic: "🛷" },
      { word: "present", hint: "A gift you give or get at Christmas.", ru: "подарок", pic: "🎁" },
      { word: "stocking", hint: "A long sock that Santa fills with small gifts.", ru: "носок для подарков", pic: "🧦" },
      { word: "snowman", hint: "A figure made of snow, with a carrot nose.", ru: "снеговик", pic: "⛄" },
      { word: "holly", hint: "A plant with sharp green leaves and red berries.", ru: "остролист", pic: "🌿" },
      { word: "elf", hint: "A little helper in Santa’s workshop.", ru: "эльф", pic: "🧝" },
      { word: "chimney", hint: "Santa comes down this on Christmas Eve.", ru: "дымоход", pic: "🏠" },
      { word: "ornament", hint: "A shiny decoration you hang on a Christmas tree.", ru: "ёлочная игрушка", pic: "🔮" },
      { word: "wreath", hint: "A circle of leaves or holly on the door.", ru: "венок", pic: "⭕" }
    ]
  },
  {
    id: "irregular",
    titleRu: "Past Simple: неправильные глаголы",
    title: "Past Simple irregular verbs",
    shuffle: true,
    n: 0,
    words: [
      { word: "went", hint: "The past of go. Yesterday I ___ to school.", ru: "went — прошедшее от go", pic: "🚶" },
      { word: "saw", hint: "The past of see. We ___ a film last night.", ru: "saw — прошедшее от see", pic: "👀" },
      { word: "ate", hint: "The past of eat. She ___ an apple.", ru: "ate — прошедшее от eat", pic: "🍎" },
      { word: "came", hint: "The past of come. He ___ home late.", ru: "came — прошедшее от come", pic: "🚪" },
      { word: "wrote", hint: "The past of write. I ___ a letter.", ru: "wrote — прошедшее от write", pic: "✍️" },
      { word: "took", hint: "The past of take. They ___ the bus.", ru: "took — прошедшее от take", pic: "🚌" },
      { word: "gave", hint: "The past of give. Mum ___ me a book.", ru: "gave — прошедшее от give", pic: "🎁" },
      { word: "made", hint: "The past of make. We ___ a cake.", ru: "made — прошедшее от make", pic: "🍰" },
      { word: "did", hint: "The past of do. I ___ my homework.", ru: "did — прошедшее от do", pic: "✅" },
      { word: "had", hint: "The past of have. She ___ a little dog.", ru: "had — прошедшее от have", pic: "🐕" },
      { word: "ran", hint: "The past of run. The children ___ in the park.", ru: "ran — прошедшее от run", pic: "🏃" },
      { word: "bought", hint: "The past of buy. He ___ a new bag.", ru: "bought — прошедшее от buy", pic: "🛍️" }
    ]
  },
  {
    id: "days",
    titleRu: "Дни недели и занятия",
    title: "Days and the busy week",
    shuffle: true,
    n: 0,
    words: [
      { word: "Monday", hint: "The first day of the week. After the weekend.", ru: "понедельник", pic: "📅" },
      { word: "Tuesday", hint: "The day after Monday.", ru: "вторник", pic: "📅" },
      { word: "Wednesday", hint: "The long day in the middle of the week.", ru: "среда", pic: "📅" },
      { word: "Thursday", hint: "The day after Wednesday.", ru: "четверг", pic: "📅" },
      { word: "Friday", hint: "The last school day of the week.", ru: "пятница", pic: "📅" },
      { word: "Saturday", hint: "The first day of the weekend. No school.", ru: "суббота", pic: "🎈" },
      { word: "Sunday", hint: "The last day of the week. A day of rest.", ru: "воскресенье", pic: "😴" },
      { word: "go to school", hint: "You do this Monday to Friday in the morning.", ru: "ходить в школу", pic: "🏫" },
      { word: "do gymnastics", hint: "A sport with stretching and jumps. Tuesday and Thursday in the lesson.", ru: "делать гимнастику", pic: "🤸" },
      { word: "have a music lesson", hint: "You sing or play an instrument in class. Monday in the lesson.", ru: "урок музыки", pic: "🎵" },
      { word: "play basketball", hint: "A ball game with a hoop. Wednesday and Friday in the lesson.", ru: "играть в баскетбол", pic: "🏀" },
      { word: "visit my friends", hint: "You go to see your friends. Saturday in the lesson.", ru: "навещать друзей", pic: "👋" },
      { word: "have a rest", hint: "You relax and do not work. Sunday in the lesson.", ru: "отдыхать", pic: "☕" }
    ]
  }
];
