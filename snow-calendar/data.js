/* The Snow Calendar — lesson data. Answers also live in teacher.html / ANSWER_KEY.md */
window.SC = window.SC || {};
SC.STORAGE = "tutorcall-snow-calendar-v1";
SC.ENDING_CODE = "SNOW-SEVEN-DAYS";
SC.DAYS = [
  { key: "Monday", ru: "понедельник", abbr: "MON" },
  { key: "Tuesday", ru: "вторник", abbr: "TUE" },
  { key: "Wednesday", ru: "среда", abbr: "WED" },
  { key: "Thursday", ru: "четверг", abbr: "THU" },
  { key: "Friday", ru: "пятница", abbr: "FRI" },
  { key: "Saturday", ru: "суббота", abbr: "SAT" },
  { key: "Sunday", ru: "воскресенье", abbr: "SUN" }
];
SC.HUNT = [
  { q: "Первый день недели в английском языке. Найди его под льдом!", answer: "Monday",
    hint: "Он начинается с буквы M и идёт сразу после выходных." },
  { q: "Какой день идёт <b>после</b> <span class=\"en\">Wednesday</span>?", answer: "Thursday",
    hint: "Четверг. В нём есть «th» в начале: Thursday." },
  { q: "Какой день стоит <b>перед</b> <span class=\"en\">Saturday</span>?", answer: "Friday",
    hint: "Пятница — последний школьный день." },
  { q: "В какой день у нас <span class=\"en\">have a music lesson</span>?", answer: "Monday",
    hint: "Урок музыки — в начале недели, в понедельник." },
  { q: "Последний день недели. Какой он?", answer: "Sunday",
    hint: "Воскресенье — день перед новым понедельником." },
  { q: "Какой день спрятался <b>между</b> <span class=\"en\">Tuesday</span> и <span class=\"en\">Thursday</span>?", answer: "Wednesday",
    hint: "Среда. Слово длинное и сложное: Wednesday, но читается [уэнздэй]." },
  { q: "Первый выходной день. Найди его!", answer: "Saturday",
    hint: "Суббота — день, когда не нужно идти в школу." }
];
SC.HUNT_DECOYS = ["Moonday", "Someday", "Yesterday", "Weekend", "Today", "Tomorrow", "Wensday", "Thurstday", "Fryday", "Sundei"];
SC.QUIZ = [
  { s: "On Monday I go to school and I ______ .", a: "have a music lesson", ru: "В понедельник я иду в школу и ..." },
  { s: "On Tuesday I ______ after school.", a: "do gymnastics", ru: "Во вторник после школы я ..." },
  { s: "On Wednesday we ______ .", a: "play basketball", ru: "В среду мы ..." },
  { s: "On Thursday I ______ again.", a: "do gymnastics", ru: "В четверг я снова ..." },
  { s: "On Friday I ______ in the morning.", a: "go to school", ru: "В пятницу утром я ..." },
  { s: "On Friday we ______ after lunch.", a: "play basketball", ru: "В пятницу после обеда мы ..." },
  { s: "Monday to Friday I ______ every day.", a: "go to school", ru: "С понедельника по пятницу я ... каждый день." }
];
SC.QUIZ_OPTIONS = ["go to school", "do gymnastics", "have a music lesson", "play basketball"];
SC.TILES = [
  { id: "t1", text: "have a music lesson", day: "Monday" },
  { id: "t2", text: "do gymnastics", day: "Tuesday" },
  { id: "t3", text: "play basketball", day: "Wednesday" },
  { id: "t4", text: "do gymnastics", day: "Thursday" },
  { id: "t5", text: "play basketball", day: "Friday" },
  { id: "t6", text: "visit my friends", day: "Saturday" },
  { id: "t7", text: "have a rest", day: "Sunday" }
];
SC.TF = [
  { t: "We go to school on Saturday.", a: false, why: "В субботу школы нет: <b>at the weekend we don’t go to school</b>." },
  { t: "We do gymnastics on Tuesday.", a: true, why: "Верно: <b>do gymnastics — Tuesday and Thursday</b>." },
  { t: "I have a music lesson on Monday.", a: true, why: "Точно: урок музыки только в понедельник." },
  { t: "We play basketball on Thursday.", a: false, why: "Баскетбол — <b>Wednesday and Friday</b>, а в четверг гимнастика." },
  { t: "Friday is the last day of the week.", a: false, why: "Последний день — <b>Sunday</b>. Friday — последний школьный." },
  { t: "Sunday is a school day.", a: false, why: "Воскресенье — выходной: <b>I have a rest</b>." },
  { t: "We do gymnastics on Thursday too.", a: true, why: "Да, гимнастика дважды: Tuesday и Thursday." },
  { t: "Wednesday comes after Tuesday.", a: true, why: "Порядок: Monday, Tuesday, <b>Wednesday</b>, Thursday..." }
];
SC.BUILD = [
  { ru: "Я хожу в школу в понедельник.", en: "I go to school on Monday.", extra: ["in", "Friday", "goes"] },
  { ru: "Мы делаем гимнастику во вторник.", en: "We do gymnastics on Tuesday.", extra: ["in", "Thursday", "make"] },
  { ru: "Они играют в баскетбол в пятницу.", en: "They play basketball on Friday.", extra: ["in", "Wednesday", "plays"] },
  { ru: "У меня урок музыки в понедельник.", en: "I have a music lesson on Monday.", extra: ["in", "Sunday", "has"] },
  { ru: "Ты играешь в баскетбол в среду?", en: "Do you play basketball on Wednesday?", extra: ["Are", "Friday", "plays"] },
  { ru: "Они не ходят в школу в воскресенье.", en: "They do not go to school on Sunday.", extra: ["doesn't", "Saturday", "goes"] }
];
SC.REPORT = [
  { d: "Monday", ph: "On Monday I go to school and I have a music lesson." },
  { d: "Tuesday", ph: "On Tuesday I go to school and I do gymnastics." },
  { d: "Wednesday", ph: "On Wednesday I go to school and I play basketball." },
  { d: "Thursday", ph: "On Thursday I go to school and I do gymnastics." },
  { d: "Friday", ph: "On Friday I go to school and I play basketball." },
  { d: "Saturday", ph: "On Saturday I visit my friends." },
  { d: "Sunday", ph: "On Sunday I have a rest." }
];
SC.HW_FINISH = [
  { s: "On Tuesday I ______ (do gymnastics).", a: ["do gymnastics"] },
  { s: "We go to school ______ Monday ______ Friday.", a: ["from, to", "from to"] },
  { s: "On Wednesday they ______ (play basketball).", a: ["play basketball"] },
  { s: "______ you play basketball? — Yes, I ______ .", a: ["Do, do", "Do do"] },
  { s: "I ______ have a music lesson on Friday.", a: ["do not", "don't", "do not"] },
  { s: "On Saturday I ______ my friends.", a: ["visit"] },
  { s: "On Sunday I ______ a rest.", a: ["have"] }
];
SC.HW_FIX = [
  { bad: "I go to school on Monday to Friday.", good: ["I go to school from Monday to Friday."] },
  { bad: "We do gymnastics in Tuesday.", good: ["We do gymnastics on Tuesday."] },
  { bad: "She play basketball on Friday.", good: ["They play basketball on Friday.", "She plays basketball on Friday."] },
  { bad: "I has a music lesson on Monday.", good: ["I have a music lesson on Monday."] },
  { bad: "Do they goes to school on Sunday?", good: ["Do they go to school on Sunday?"] },
  { bad: "On Saturday I am visit my friends.", good: ["On Saturday I visit my friends."] }
];
SC.REFLECTION = [
  { q: "Что было самым интересным в расследовании?", pills: ["Лупа и тающий лёд", "Сборка календаря", "Рассказ о неделе"], ph: "Напиши пару слов по-русски или по-английски..." },
  { q: "Какие дни недели ты теперь помнишь без подсказки?", pills: ["Все семь", "Пять будних", "Пока только пару"], ph: "Например: Monday, Tuesday, Wednesday..." },
  { q: "Где ты расскажешь о своей неделе дома?", pills: ["Родителям", "Другу", "Запишу в дневник"], ph: "Мой план на неделю..." }
];
