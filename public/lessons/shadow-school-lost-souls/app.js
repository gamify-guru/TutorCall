/* Shadow School — The Library of Lost Souls (Relative Clauses) */
const KEY = "tutorcall-shadow-school-lost-souls-v1";
const CODE = "SS-LS-FREESOULS";
const CANDLES = 9;

const WORDS = [
  {
    "en": "Library",
    "tr": "[ˈlaɪbrəri]",
    "ru": "библиотека",
    "example": "Our library floats above the fog.",
    "icon": "library"
  },
  {
    "en": "Librarian",
    "tr": "[laɪˈbreəriən]",
    "ru": "библиотекарь",
    "example": "The librarian is an invisible spirit.",
    "icon": "ghost"
  },
  {
    "en": "Floating",
    "tr": "[ˈflətɪŋ]",
    "ru": "парящий, летающий",
    "example": "Floating books follow me home.",
    "icon": "feather"
  },
  {
    "en": "Shelf",
    "tr": "[ʃelf]",
    "ru": "полка",
    "example": "The diary sleeps on the top shelf.",
    "icon": "archive"
  },
  {
    "en": "Manuscript",
    "tr": "[ˈmænjuskrɪpt]",
    "ru": "рукопись",
    "example": "The manuscript glows in the dark.",
    "icon": "scroll"
  },
  {
    "en": "Spell",
    "tr": "[spel]",
    "ru": "заклинание",
    "example": "This spell opens every cage.",
    "icon": "sparkles"
  },
  {
    "en": "Invisible",
    "tr": "[ɪnˈvɪzəbl]",
    "ru": "невидимый",
    "example": "The ghost is invisible but kind.",
    "icon": "eyeoff"
  },
  {
    "en": "Knowledge",
    "tr": "[ˈnɒlɪdʒ]",
    "ru": "знания",
    "example": "Books keep old knowledge safe.",
    "icon": "cap"
  },
  {
    "en": "Dust",
    "tr": "[dʌst]",
    "ru": "пыль",
    "example": "Dust dances in the moonlight.",
    "icon": "fog"
  },
  {
    "en": "Quiet",
    "tr": "[ˈkwaət]",
    "ru": "тишина",
    "example": "The library loves quiet nights.",
    "icon": "volumex"
  }
];
const RULES = [
  {
    "rel": "who",
    "use": "о ЛЮДЯХ и существах",
    "en": "The librarian who guards the books is a ghost.",
    "ru": "Библиотекарь, который охраняет книги, — призрак.",
    "icon": "user"
  },
  {
    "rel": "which",
    "use": "о ПРЕДМЕТАХ и книгах",
    "en": "The book which flies at night knows your name.",
    "ru": "Книга, которая летает ночью, знает твоё имя.",
    "icon": "book"
  },
  {
    "rel": "where",
    "use": "о МЕСТАХ и полках",
    "en": "This is the shelf where the diary sleeps.",
    "ru": "Это полка, где спит дневник.",
    "icon": "pin"
  },
  {
    "rel": "that",
    "use": "вместо who / which (но не where!)",
    "en": "The spell that frees the souls is here.",
    "ru": "Заклинание, которое освобождает души, здесь.",
    "icon": "sparkles"
  }
];
const TRAPS = [
  {
    "bad": "The girl which reads at night…",
    "good": "The girl who reads at night…",
    "note": "Люди → who, никогда which."
  },
  {
    "bad": "the house where I live in",
    "good": "the house where I live",
    "note": "После where предлог in не нужен."
  },
  {
    "bad": "The book, who is old, glows.",
    "good": "The book which is old glows.",
    "note": "Книга — предмет, значит which / that."
  }
];
const JHbits = [
  {
    "t": "The book",
    "role": "существительное (главное предложение)"
  },
  {
    "t": "which",
    "role": "относительное местоимение — крючок между частями"
  },
  {
    "t": "flies at night",
    "role": "придаточное: описывает книгу"
  },
  {
    "t": "knows your name.",
    "role": "продолжение главного предложения"
  }
];
const TASK1 = [
  {
    "a": "The librarian is an invisible spirit.",
    "b": "The spirit guards the manuscript.",
    "rel": "who",
    "pre": "The librarian is an invisible spirit",
    "post": "guards the manuscript.",
    "hint": "Дух — это существо. О существах мы говорим…"
  },
  {
    "a": "We found a cold shelf.",
    "b": "The director's diary hides on the shelf.",
    "rel": "where",
    "pre": "We found a cold shelf",
    "post": "the director's diary hides.",
    "hint": "Полка — это место. Где? → …"
  },
  {
    "a": "The manuscript holds an old spell.",
    "b": "The spell gives freedom.",
    "rel": "which",
    "pre": "The manuscript holds an old spell",
    "post": "gives freedom.",
    "hint": "Заклинание — предмет (не человек и не место)."
  },
  {
    "a": "The folio is the only book.",
    "b": "The book keeps the spell of freedom.",
    "rel": "that",
    "pre": "The folio is the only book",
    "post": "keeps the spell of freedom.",
    "hint": "После the only / the best любимое слово хранителя — …"
  },
  {
    "a": "We met a quiet student.",
    "b": "The student reads at midnight.",
    "rel": "who",
    "pre": "We met a quiet student",
    "post": "reads at midnight.",
    "hint": "Ученик — человек. О людях мы говорим…"
  },
  {
    "a": "There is a warm room.",
    "b": "The manuscripts wait in the room.",
    "rel": "where",
    "pre": "There is a warm room",
    "post": "the manuscripts wait.",
    "hint": "Комната — место. В ней? → …"
  }
];
const TASK2 = [
  {
    "tokens": [
      "The",
      "librarian",
      "who",
      "guards",
      "the",
      "books",
      "is",
      "invisible."
    ],
    "ru": "Библиотекарь, который охраняет книги, невидим."
  },
  {
    "tokens": [
      "He",
      "is",
      "a",
      "quiet",
      "spirit",
      "who",
      "loves",
      "dust",
      "and",
      "manuscripts."
    ],
    "ru": "Он — тихий дух, который любит пыль и рукописи."
  },
  {
    "tokens": [
      "She",
      "is",
      "the",
      "ghost",
      "who",
      "knows",
      "where",
      "the",
      "diary",
      "sleeps."
    ],
    "ru": "Она — призрак, который знает, где спит дневник."
  },
  {
    "tokens": [
      "He",
      "lives",
      "in",
      "a",
      "library",
      "where",
      "books",
      "fly",
      "at",
      "night."
    ],
    "ru": "Он живёт в библиотеке, где книги летают ночью."
  },
  {
    "tokens": [
      "He",
      "guards",
      "a",
      "folio",
      "which",
      "keeps",
      "the",
      "spell",
      "of",
      "freedom."
    ],
    "ru": "Он охраняет фолиант, который хранит заклинание свободы."
  },
  {
    "tokens": [
      "He",
      "is",
      "the",
      "keeper",
      "that",
      "protects",
      "our",
      "quiet",
      "knowledge."
    ],
    "ru": "Он — хранитель, который защищает нашу тихую мудрость."
  }
];
const SHELVES = [
  {
    "id": 1,
    "label": "Полка I",
    "desc": "spell-books which glow violet",
    "books": [
      {
        "h": 62,
        "c": "#6d5aa8"
      },
      {
        "h": 70,
        "c": "#57498c"
      },
      {
        "h": 58,
        "c": "#7c68b8"
      },
      {
        "h": 66,
        "c": "#4b3f7a"
      },
      {
        "h": 72,
        "c": "#655399"
      }
    ]
  },
  {
    "id": 2,
    "label": "Полка II",
    "desc": "atlases where the BLUE map sleeps",
    "books": [
      {
        "h": 66,
        "c": "#3e6f8e"
      },
      {
        "h": 74,
        "c": "#2f5d7a"
      },
      {
        "h": 60,
        "c": "#3571a8"
      },
      {
        "h": 68,
        "c": "#486f5a"
      },
      {
        "h": 64,
        "c": "#5b7d4f"
      }
    ]
  },
  {
    "id": 3,
    "label": "Полка III",
    "desc": "atlases where the RED map sleeps",
    "books": [
      {
        "h": 68,
        "c": "#8e4a3e"
      },
      {
        "h": 62,
        "c": "#a85635"
      },
      {
        "h": 72,
        "c": "#7a3f2f"
      },
      {
        "h": 60,
        "c": "#96604a"
      },
      {
        "h": 66,
        "c": "#6e4a3a"
      }
    ]
  },
  {
    "id": 4,
    "label": "Полка IV",
    "desc": "novels which whisper jokes",
    "books": [
      {
        "h": 58,
        "c": "#4f6b74"
      },
      {
        "h": 64,
        "c": "#5d7a84"
      },
      {
        "h": 60,
        "c": "#43606a"
      },
      {
        "h": 70,
        "c": "#6a8892"
      },
      {
        "h": 56,
        "c": "#52707a"
      }
    ]
  },
  {
    "id": 5,
    "label": "Полка V",
    "desc": "dictionaries which wear grey coats",
    "books": [
      {
        "h": 70,
        "c": "#5c666b"
      },
      {
        "h": 66,
        "c": "#6e787d"
      },
      {
        "h": 74,
        "c": "#4a5459"
      },
      {
        "h": 62,
        "c": "#7b858a"
      },
      {
        "h": 68,
        "c": "#545e63"
      }
    ]
  },
  {
    "id": 6,
    "label": "Полка VI",
    "desc": "a corner where the candles dream",
    "books": [
      {
        "h": 56,
        "c": "#b98a4a"
      },
      {
        "h": 62,
        "c": "#caa05c"
      },
      {
        "h": 58,
        "c": "#a8763a"
      },
      {
        "h": 66,
        "c": "#d8b06a"
      },
      {
        "h": 60,
        "c": "#96682e"
      }
    ]
  }
];
const TASK3 = [
  {
    "en": "The director's diary rests where the atlases stand next to the BLUE map.",
    "ru": "Дневник директора отдыхает там, где атласы стоят рядом с СИНЕЙ картой.",
    "answer": 2
  },
  {
    "en": "The screaming spell-book glows on the shelf which holds the violet spines.",
    "ru": "Кричащая книга заклинаний светится на полке, где стоят лиловые корешки.",
    "answer": 1
  },
  {
    "en": "The joking novels live on the shelf which whispers back.",
    "ru": "Романы-шутники живут на полке, которая шепчет в ответ.",
    "answer": 4
  },
  {
    "en": "The old dictionary, which knows every word, wears a grey coat.",
    "ru": "Старый словарь, который знает каждое слово, носит серое пальто.",
    "answer": 5
  },
  {
    "en": "The RED map sleeps where the atlases burn in autumn colours.",
    "ru": "КРАСНАЯ карта спит там, где атласы горят осенними красками.",
    "answer": 3
  },
  {
    "en": "The lantern oil waits in the corner where the candles dream.",
    "ru": "Масло для фонаря ждёт в углу, где свечи видят сны.",
    "answer": 6
  }
];
const TASK4 = [
  {
    "tokens": [
      "The",
      "librarian",
      "which",
      "guards",
      "the",
      "keys",
      "is",
      "a",
      "ghost."
    ],
    "wrong": 2,
    "fix": "who",
    "note": "Библиотекарь — существо → who."
  },
  {
    "tokens": [
      "This",
      "is",
      "the",
      "shelf",
      "who",
      "hides",
      "the",
      "diary."
    ],
    "wrong": 4,
    "fix": "where",
    "note": "Полка — место → where."
  },
  {
    "tokens": [
      "The",
      "library",
      "where",
      "floats",
      "above",
      "the",
      "fog",
      "is",
      "old."
    ],
    "wrong": 2,
    "fix": "which",
    "note": "Библиотека — предмет и подлежащее → which / that."
  },
  {
    "tokens": [
      "The",
      "spell",
      "who",
      "frees",
      "the",
      "souls",
      "sleeps",
      "in",
      "the",
      "folio."
    ],
    "wrong": 2,
    "fix": "that",
    "note": "Заклинание — предмет → which / that (who только для людей!)."
  },
  {
    "tokens": [
      "We",
      "found",
      "the",
      "room",
      "which",
      "the",
      "manuscripts",
      "wait."
    ],
    "wrong": 4,
    "fix": "where",
    "note": "Комната — место, а не предмет → where."
  },
  {
    "tokens": [
      "The",
      "students",
      "which",
      "read",
      "at",
      "midnight",
      "are",
      "brave."
    ],
    "wrong": 2,
    "fix": "who",
    "note": "Ученики — люди → who."
  },
  {
    "tokens": [
      "The",
      "folio",
      "where",
      "keeps",
      "the",
      "spell",
      "glows",
      "violet."
    ],
    "wrong": 2,
    "fix": "which",
    "note": "Фолиант — предмет-подлежащее → which / that."
  }
];
const TASK5 = [
  {
    "pre": "Shelf 1 — for readers",
    "post": "know the password.",
    "accept": [
      "who",
      "that"
    ],
    "ru": "для читателей, которые знают пароль"
  },
  {
    "pre": "Shelf 2 — for books",
    "post": "scream at midnight.",
    "accept": [
      "which",
      "that"
    ],
    "ru": "для книг, которые кричат в полночь"
  },
  {
    "pre": "Shelf 3 — the place",
    "post": "the banned maps sleep.",
    "accept": [
      "where"
    ],
    "ru": "место, где спят запрещённые карты"
  },
  {
    "pre": "Shelf 4 — for the spell",
    "post": "opens the cage.",
    "accept": [
      "that",
      "which"
    ],
    "ru": "для заклинания, которое открывает клетку"
  },
  {
    "pre": "Shelf 5 — the desk",
    "post": "the ghost writes letters.",
    "accept": [
      "where"
    ],
    "ru": "стол, где призрак пишет письма"
  },
  {
    "pre": "Shelf 6 — for students",
    "post": "are not afraid of the dark.",
    "accept": [
      "who",
      "that"
    ],
    "ru": "для учеников, которые не боятся темноты"
  }
];
const WB1 = [
  {
    "pre": "The ghost",
    "post": "guards the library is invisible.",
    "accept": [
      "who",
      "that"
    ],
    "ru": "Призрак, который охраняет библиотеку, невидим."
  },
  {
    "pre": "This is the desk",
    "post": "the librarian writes letters.",
    "accept": [
      "where"
    ],
    "ru": "Это стол, где библиотекарь пишет письма."
  },
  {
    "pre": "The manuscript",
    "post": "holds the spell is very old.",
    "accept": [
      "which",
      "that"
    ],
    "ru": "Рукопись, в которой живёт заклинание, очень старая."
  },
  {
    "pre": "Students",
    "post": "love reading come here at midnight.",
    "accept": [
      "who",
      "that"
    ],
    "ru": "Ученики, которые любят читать, приходят сюда в полночь."
  },
  {
    "pre": "The shelf",
    "post": "we keep the atlases is cold.",
    "accept": [
      "where"
    ],
    "ru": "Полка, где мы храним атласы, холодная."
  },
  {
    "pre": "The candle",
    "post": "burns near the door never sleeps.",
    "accept": [
      "which",
      "that"
    ],
    "ru": "Свеча, которая горит у двери, никогда не спит."
  },
  {
    "pre": "The room",
    "post": "the manuscripts wait is warm.",
    "accept": [
      "where"
    ],
    "ru": "Комната, где ждут рукописи, тёплая."
  },
  {
    "pre": "A reader",
    "post": "knows the password can open the cage.",
    "accept": [
      "who",
      "that"
    ],
    "ru": "Читатель, который знает пароль, может открыть клетку."
  }
];
const WB2 = [
  {
    "a": "The librarian is a ghost.",
    "b": "The ghost knows every shelf.",
    "accept": [
      "the librarian is a ghost who knows every shelf",
      "the librarian is a ghost that knows every shelf"
    ],
    "ru": "Библиотекарь — призрак, который знает каждую полку."
  },
  {
    "a": "We opened a folio.",
    "b": "The folio keeps the spell.",
    "accept": [
      "we opened a folio which keeps the spell",
      "we opened a folio that keeps the spell"
    ],
    "ru": "Мы открыли фолиант, который хранит заклинание."
  },
  {
    "a": "This is the hall.",
    "b": "The books float in the hall.",
    "accept": [
      "this is the hall where the books float"
    ],
    "ru": "Это зал, где книги парят в воздухе."
  },
  {
    "a": "The dust is everywhere.",
    "b": "The dust remembers old readers.",
    "accept": [
      "the dust which remembers old readers is everywhere",
      "the dust that remembers old readers is everywhere"
    ],
    "ru": "Пыль, которая помнит старых читателей, везде."
  },
  {
    "a": "She found a quiet room.",
    "b": "The students read in the room.",
    "accept": [
      "she found a quiet room where the students read"
    ],
    "ru": "Она нашла тихую комнату, где ученики читают."
  },
  {
    "a": "The crow is the only bird.",
    "b": "The bird visits the library.",
    "accept": [
      "the crow is the only bird that visits the library",
      "the crow is the only bird which visits the library"
    ],
    "ru": "Ворона — единственная птица, которая навещает библиотеку."
  },
  {
    "a": "The lantern is the light.",
    "b": "The light never sleeps.",
    "accept": [
      "the lantern is the light which never sleeps",
      "the lantern is the light that never sleeps"
    ],
    "ru": "Фонарь — свет, который никогда не спит."
  }
];
const WB3 = [
  {
    "l": "The librarian is a spirit",
    "r": "who guards the books.",
    "ru": "Библиотекарь — дух, который охраняет книги."
  },
  {
    "l": "This is the shelf",
    "r": "where the diary sleeps.",
    "ru": "Это полка, где спит дневник."
  },
  {
    "l": "The folio keeps a spell",
    "r": "which gives freedom.",
    "ru": "Фолиант хранит заклинание, которое даёт свободу."
  },
  {
    "l": "We found a room",
    "r": "where the manuscripts wait.",
    "ru": "Мы нашли комнату, где ждут рукописи."
  },
  {
    "l": "She is the student",
    "r": "who reads at midnight.",
    "ru": "Она — ученица, которая читает в полночь."
  },
  {
    "l": "The crow is the bird",
    "r": "that visits the library.",
    "ru": "Ворона — птица, которая навещает библиотеку."
  },
  {
    "l": "There is a desk",
    "r": "where the ghost writes letters.",
    "ru": "Есть стол, где призрак пишет письма."
  },
  {
    "l": "Dust covers the tables",
    "r": "which remember old readers.",
    "ru": "Пыль покрывает столы, которые помнят старых читателей."
  }
];
const SPEAK_Q = [
  {
    "q": "Who is the librarian?",
    "model": "He is a spirit who guards the books."
  },
  {
    "q": "Where does he live?",
    "model": "He lives in a library where books fly."
  },
  {
    "q": "What does he guard?",
    "model": "He guards a folio which keeps the spell."
  },
  {
    "q": "Which books does he love?",
    "model": "He loves books that smell of dust."
  },
  {
    "q": "Why is he quiet?",
    "model": "He is a keeper who protects the quiet."
  }
];
const SPEAK_STEPS = [
  "Представь хранителя: He is a spirit who…",
  "Опиши его дом: He lives in a library where…",
  "Скажи, что он охраняет: He guards a folio which…",
  "Объясни, почему его не видно: He is invisible because…",
  "Финал: I want to free the souls that…"
];
const SPEAK_CHECK = [
  "Я говорил(а) около 60 секунд",
  "Я использовал(а) who",
  "Я использовал(а) which или that",
  "Я использовал(а) where"
];
const LOCS = [
  {
    "id": "t1",
    "num": "I",
    "title": "Читальный зал",
    "en": "The Reading Hall",
    "img": "hall",
    "note": "книги снимаются с полок без спроса"
  },
  {
    "id": "t2",
    "num": "II",
    "title": "Кабинет хранителя",
    "en": "The Keeper's Desk",
    "img": "desk",
    "note": "чернила ещё мокрые"
  },
  {
    "id": "t3",
    "num": "III",
    "title": "Стеллажи до потолка",
    "en": "The Towering Stacks",
    "img": "stacks",
    "note": "шесть полок — шесть тайн"
  },
  {
    "id": "t4",
    "num": "IV",
    "title": "Комната рукописей",
    "en": "The Manuscript Room",
    "img": "manuscripts",
    "note": "пергамент шепчет на латыни"
  },
  {
    "id": "t5",
    "num": "V",
    "title": "Запретное крыло",
    "en": "The Forbidden Wing",
    "img": "forbidden",
    "note": "вход только с паролем"
  }
];
const LEADS = [
  "Формат: выбор местоимения. Объедини две улики в одно предложение — нажми who, which, where или that. Шесть улик читального зала, шесть собранных предложений.",
  "Формат: сборка из слов-обломков. Хранитель оставил шесть оборванных строк о себе — сложи из слов шесть предложений с придаточными и заверши портрет.",
  "Формат: карта полок. Шесть улик духа и шесть стеллажей: прочитай улику и нажми римский номер полки, где прячется предмет. Собери все шесть — найдёшь дневник директора.",
  "Формат: найди ошибку. Писец наследил в семи описаниях фолиантов: нажми на слово с неверным местоимением — и дух исправит его на глазах.",
  "Формат: таблички-указатели. Вставь who, which, where или that в шесть указателей запрещённого крыла, и порядок вернётся на полки."
];
const RELS = ["who","which","where","that"];

const NAV = [
  {href:"#story", label:"История"},
  {href:"#grammar", label:"Правило"},
  {href:"#words", label:"Слова"},
  {href:"#tasks", label:"Задания"},
  {href:"#workbook", label:"Тетрадь"},
  {href:"#foliant", label:"Фолиант"}
];

const MISSIONS = [
  "Найди фолиант, который хранит заклинание свободы.",
  "Освободи души, которые заперты между страниц.",
  "Успей до рассвета: после него библиотека засыпает на год."
];


const ICONS = {
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  scroll: '<path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/>',
  spark: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  ghost: '<path d="M9 10h.01"/><path d="M15 10h.01"/><path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"/>',
  feather: '<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.913A2 2 0 0 0 5 11.33V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',
  archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
  eyeoff: '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
  cap: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  fog: '<path d="M4 14h6"/><path d="M4 18h2"/><path d="M14 18h6"/><path d="M14 14h2"/><path d="M16 6.5A5.5 5.5 0 0 0 6.8 9H6a3 3 0 0 0 0 6h14a2 2 0 0 0 0-4"/>',
  volumex: '<path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
  volume: '<path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
  alert: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  candle: '<path d="M9 21h6"/><path d="M12 3c1 2 1 4 0 5"/><path d="M10 8h4v9a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2Z"/>',
  library: '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/><path d="M2 20h20"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'
};

function icon(name, size=16, cls="") {
  const p = ICONS[name] || ICONS.spark;
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&amp;quot;","'":"&#39;"}[c]));
}
// fix typo above - &quot;
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
}
function norm(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[.,!?;:]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function pic(name, alt, cls, eager) {
  return `<picture><source srcset="images/${name}.webp" type="image/webp"><img src="images/${name}.jpg" alt="${esc(alt)}" class="${cls || ""}"${eager ? "" : ' loading="lazy"'}></picture>`;
}

let ttsOn = true;
let speakTimer = null;
function speak(text) {
  if (!ttsOn || typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-GB";
  u.rate = 0.85;
  u.pitch = 1;
  window.speechSynthesis.speak(u);
}
function stopAudio() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  if (speakTimer) { clearInterval(speakTimer); speakTimer = null; }
}

function wb2BankFor(i) {
  const item = WB2[i];
  const rels = ["who", "which", "where", "that"];
  const pieces = new Set();
  item.accept.forEach((s) => {
    rels.forEach((r) => {
      const re = new RegExp(`\\b${r}\\b`);
      if (re.test(s)) {
        const [a, b] = s.split(re);
        if (a && a.trim()) pieces.add(a.trim());
        pieces.add(r);
        if (b && b.trim()) pieces.add(b.trim());
      }
    });
  });
  // distractors from other items
  const others = [];
  WB2.forEach((w, n) => {
    if (n === i) return;
    w.accept.forEach((s) => {
      rels.forEach((r) => {
        const re = new RegExp(`\\b${r}\\b`);
        if (re.test(s)) {
          const parts = s.split(re);
          if (parts[1] && parts[1].trim()) others.push(parts[1].trim());
        }
      });
    });
  });
  shuffle(others).slice(0, 3).forEach((d) => pieces.add(d));
  // always include unused rels as distractors
  rels.forEach((r) => pieces.add(r));
  return Array.from(pieces);
}

function defaultState() {
  return {
    t1: TASK1.map(() => ""),
    t2i: 0,
    t2picked: [],
    t2ok: TASK2.map(() => false),
    t2order: TASK2.map((row) => shuffle(row.tokens.map((_, i) => i))),
    t3: TASK3.map(() => 0),
    t3flash: null,
    t4: TASK4.map(() => "idle"),
    t5: TASK5.map(() => ""),
    t5st: TASK5.map(() => "idle"),
    w1: WB1.map(() => ""),
    w1st: WB1.map(() => "idle"),
    w2: WB2.map(() => []),
    w2st: WB2.map(() => "idle"),
    w2bank: WB2.map((_, i) => shuffle(wb2BankFor(i))),
    w3left: shuffle(WB3.map((_, i) => i)),
    w3right: shuffle(WB3.map((_, i) => i)),
    w3pick: null,
    w3ok: WB3.map(() => false),
    w4: SPEAK_CHECK.map(() => false),
    w4left: 60,
    w4run: false,
    flipped: {},
    sound: true,
    why: {}
  };
}

let state = defaultState();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    const s = JSON.parse(raw);
    const fresh = defaultState();
    state = { ...fresh, ...s };
    if (!Array.isArray(state.t1) || state.t1.length !== TASK1.length) state.t1 = fresh.t1;
    if (!Array.isArray(state.t2order) || state.t2order.length !== TASK2.length) state.t2order = fresh.t2order;
    if (!Array.isArray(state.t2ok) || state.t2ok.length !== TASK2.length) state.t2ok = fresh.t2ok;
    if (!Array.isArray(state.t3) || state.t3.length !== TASK3.length) state.t3 = fresh.t3;
    if (!Array.isArray(state.t4) || state.t4.length !== TASK4.length) state.t4 = fresh.t4;
    if (!Array.isArray(state.t5) || state.t5.length !== TASK5.length) state.t5 = fresh.t5;
    if (!Array.isArray(state.w1) || state.w1.length !== WB1.length) state.w1 = fresh.w1;
    if (!Array.isArray(state.w2) || state.w2.length !== WB2.length) state.w2 = fresh.w2;
    if (!Array.isArray(state.w2bank) || state.w2bank.length !== WB2.length) state.w2bank = fresh.w2bank;
    if (!Array.isArray(state.w3left) || state.w3left.length !== WB3.length) state.w3left = fresh.w3left;
    if (!Array.isArray(state.w3right) || state.w3right.length !== WB3.length) state.w3right = fresh.w3right;
    if (!Array.isArray(state.w3ok) || state.w3ok.length !== WB3.length) state.w3ok = fresh.w3ok;
    if (!Array.isArray(state.w4) || state.w4.length !== SPEAK_CHECK.length) state.w4 = fresh.w4;
    state.w4run = false;
    if (typeof state.w4left !== "number") state.w4left = 60;
    if (!state.flipped || typeof state.flipped !== "object") state.flipped = {};
    if (!state.why) state.why = {};
    ttsOn = state.sound !== false;
  } catch (e) { state = defaultState(); }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
}

function t1ok() { return TASK1.every((t, i) => state.t1[i] === t.rel); }
function t2ok() { return state.t2ok.every(Boolean); }
function t3ok() { return TASK3.every((t, i) => state.t3[i] === t.answer); }
function t4ok() { return state.t4.every((s) => s === "ok"); }
function t5ok() { return TASK5.every((t, i) => t.accept.includes(state.t5[i])); }
function w1ok() { return WB1.every((t, i) => t.accept.includes(state.w1[i])); }
function w2itemOk(i) {
  const built = norm((state.w2[i] || []).join(" "));
  return WB2[i].accept.some((a) => norm(a) === built);
}
function w2ok() { return WB2.every((_, i) => w2itemOk(i)); }
function w3ok() { return state.w3ok.every(Boolean); }
function w4ok() { return state.w4.every(Boolean); }
const CHECKS = [
  ["t1", t1ok], ["t2", t2ok], ["t3", t3ok], ["t4", t4ok], ["t5", t5ok],
  ["w1", w1ok], ["w2", w2ok], ["w3", w3ok], ["w4", w4ok]
];
function doneId(id) { const f = CHECKS.find((c) => c[0] === id); return f ? f[1]() : false; }
function progress() { return CHECKS.filter((c) => c[1]()).length; }
function allDone() { return progress() === CANDLES; }

function whyBox(id) {
  const w = state.why[id];
  if (!w) return "";
  return `<p class="why ${w.ok ? "ok" : "bad"}">${esc(w.text)}</p>`;
}
function setWhy(id, ok, text) { state.why[id] = { ok, text }; }

function relButtons(sel, name, i, accepted) {
  const okNow = accepted ? accepted.includes(sel) : false;
  return RELS.map((r) => {
    const on = sel === r;
    const cls = ["rel-btn", r, on && okNow ? "is-ok" : "", on && sel && !okNow && accepted ? "is-bad" : ""].filter(Boolean).join(" ");
    return `<button type="button" class="${cls}" data-act="${name}" data-i="${i}" data-rel="${r}" ${okNow && accepted && accepted.includes(sel) && sel !== r ? "disabled" : ""}>${r}</button>`;
  }).join("");
}

function nextBtn(href, label="Дальше") {
  return `<p class="next-row print-hide"><a class="btn-next" href="${href}">${esc(label)} ${icon("arrow", 16)}</a></p>`;
}

function renderHeader() {
  const p = progress();
  const nav = NAV.map((n) => `<a href="${n.href}" class="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-mist-300 transition hover:bg-night-600 hover:text-candle-300">${esc(n.label)}</a>`).join("");
  const navm = NAV.map((n) => `<a href="${n.href}" class="flex shrink-0 items-center gap-1.5 rounded-full border border-night-500 bg-night-700/70 px-3 py-1 text-xs font-semibold text-mist-300 transition hover:text-candle-300">${esc(n.label)}</a>`).join("");
  return `
  <header class="print-hide fixed inset-x-0 top-0 z-50 border-b border-night-500/60 bg-night-900/85 backdrop-blur-md">
    <div class="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
      <a href="#top" class="group flex shrink-0 items-center gap-2.5">
        <span class="grid h-9 w-9 place-items-center rounded-full border border-candle-400/40 bg-night-700 text-candle-300">${icon("moon", 18)}</span>
        <span class="leading-tight">
          <span class="block font-display text-lg font-semibold tracking-wide text-moon-100">Shadow School</span>
          <span class="block text-[10px] uppercase tracking-[0.28em] text-mist-400">midnight library</span>
        </span>
      </a>
      <nav class="header-nav-desktop ml-auto hidden items-center gap-1 md:flex" aria-label="Разделы урока">${nav}</nav>
      <div class="header-actions ml-auto md:ml-3">
        <div class="flex items-center gap-2 rounded-full border border-night-500 bg-night-700/80 px-3 py-1.5" title="Выполнено заданий: ${p} из ${CANDLES}">
          ${icon("candle", 16, p > 0 ? "flicker text-candle-400" : "text-mist-500")}
          <span class="text-sm font-bold tabular-nums text-moon-100" id="prog">${p}<span class="text-mist-400"> / ${CANDLES}</span></span>
          <span class="hidden text-[11px] font-semibold uppercase tracking-wider text-mist-400 sm:inline">свечей</span>
          <span class="hidden h-1.5 w-16 overflow-hidden rounded-full bg-night-500 sm:block"><span class="block h-full rounded-full bg-candle-400 transition-all duration-700" style="width:${(p/CANDLES)*100}%"></span></span>
        </div>
        <button type="button" class="btn-sound" id="btnSound" aria-label="Озвучка" title="Озвучка">${state.sound === false ? "🔇" : "🔊"}</button>
        <button type="button" class="btn-reset" id="btnReset">↺ Начать заново</button>
      </div>
    </div>
    <nav class="flex gap-1 overflow-x-auto px-4 pb-2 md:hidden [scrollbar-width:none]" aria-label="Разделы урока (мобильные)">${navm}</nav>
  </header>`;
}

function renderHero() {
  const pills = ["10 новых слов","5 заданий ночи","рабочая тетрадь · 4 задания","задание на говорение"]
    .map((t) => `<li class="flex items-center gap-1.5 rounded-full border border-night-400/70 bg-night-900/60 px-3.5 py-2 backdrop-blur-sm transition hover:border-candle-400/60 hover:text-candle-300">${icon("book",14,"text-candle-400")}${esc(t)}</li>`).join("");
  const stars = [
    ["12%","18%",3,"0s"],["28%","8%",2,".6s"],["46%","14%",2,"1.2s"],["63%","10%",3,".3s"],
    ["78%","20%",2,"1.8s"],["88%","12%",2,".9s"],["18%","28%",1,"2s"],["70%","26%",2,"1.4s"]
  ].map((s,i) => `<span class="twinkle absolute rounded-full bg-moon-100" style="left:${s[0]};top:${s[1]};width:${s[2]}px;height:${s[2]}px;--delay:${s[3]}"></span>`).join("");
  return `
  <section id="top" class="print-hide relative flex min-h-svh flex-col overflow-hidden pt-32 md:pt-28">
    <div class="absolute inset-0" aria-hidden="true">
      ${pic("hero-school", "", "h-full w-full object-cover object-center", true)}
      <div class="absolute inset-0 bg-gradient-to-b from-night-900/70 via-night-900/25 to-night-800"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-night-900/75 via-transparent to-night-900/40"></div>
    </div>
    <div class="pointer-events-none absolute inset-x-0 top-0 h-2/3" aria-hidden="true">${stars}</div>
    <div class="mist pointer-events-none absolute -bottom-10 left-0 h-48 w-[130%] bg-[radial-gradient(60%_100%_at_50%_100%,rgba(214,236,234,0.16),transparent_70%)] blur-2xl" style="--dur:22s" aria-hidden="true"></div>
    <div class="relative mx-auto grid w-full max-w-7xl flex-1 items-end gap-10 px-4 pb-16 pt-6 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
      <div>
        <p class="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[0.32em] text-candle-300">${icon("moon",14,"flicker")}Shadow School · урок английского · 7 класс · A2</p>
        <h1 class="font-display text-5xl font-semibold leading-[0.95] text-moon-100 drop-shadow-[0_4px_24px_rgba(6,13,20,0.9)] sm:text-7xl xl:text-[6.2rem]">Библиотека<br><em class="italic text-specter-300">потерянных душ</em></h1>
        <p class="mt-5 max-w-xl text-base leading-relaxed text-mist-200 sm:text-lg">The Library of Lost Souls · относительные придаточные с <b class="font-bold text-specter-300">who</b>, <b class="font-bold text-candle-300">which</b>, <b class="font-bold text-moss-300">where</b> и <b class="font-bold text-silver-300">that</b>. Книги уже летают под потолком — осталось найти фолиант, который хранит заклинание свободы.</p>
        <ul class="mt-7 flex flex-wrap gap-2.5 text-xs font-bold text-mist-200">${pills}</ul>
        <div class="goal-box max-w-xl">Цель урока: научиться собирать относительные придаточные с <b>who</b>, <b>which</b>, <b>where</b> и <b>that</b> — и зажечь девять свечей, чтобы открыть фолиант свободы.</div>
      </div>
      <aside class="relative lg:justify-self-end">
        <div class="group relative w-full max-w-sm rotate-1 border border-candle-400/30 bg-night-900/85 p-6 shadow-[0_24px_60px_rgba(3,8,12,0.6)] backdrop-blur-md transition duration-500 hover:rotate-0 hover:border-candle-400/60">
          <div class="flex items-start justify-between gap-3 border-b border-dashed border-mist-500/40 pb-3">
            <div>
              <p class="text-[10px] font-bold uppercase tracking-[0.3em] text-mist-400">Shadow School Library</p>
              <p class="font-display text-xl font-semibold text-moon-100">Читательский формуляр</p>
            </div>
            <span class="rotate-6 border-2 border-ember-400/70 px-2 py-1 text-[10px] font-extrabold uppercase tracking-widest text-ember-300">Card № 13</span>
          </div>
          <p class="mt-4 text-sm leading-relaxed text-mist-200"><b class="text-moon-100">Задание на ночь:</b> найти фолиант, <em class="font-display text-base italic text-candle-300">который</em> хранит заклинание свободы, и вернуть тишину в читальный зал.</p>
          <ul class="mt-4 space-y-2 text-sm text-mist-300">
            <li class="flex gap-2"><span class="text-candle-400">1.</span> Прочитай историю полуночной библиотеки.</li>
            <li class="flex gap-2"><span class="text-candle-400">2.</span> Выучи правило who / which / where / that.</li>
            <li class="flex gap-2"><span class="text-candle-400">3.</span> Пройди 5 заданий и зажги свечи.</li>
            <li class="flex gap-2"><span class="text-candle-400">4.</span> Заполни рабочую тетрадь и расскажи о библиотекаре.</li>
          </ul>
          <p class="mt-4 font-hand text-lg leading-snug text-specter-300">«тсс… книги слышат тебя. возврат до рассвета!»</p>
          <a href="#story" class="mt-5 inline-flex w-full items-center justify-center gap-2 bg-candle-400 px-5 py-3 text-sm font-extrabold uppercase tracking-wider text-night-900 transition hover:bg-candle-300">Открыть первую страницу ${icon("arrow",16)}</a>
        </div>
      </aside>
    </div>
    <a href="#story" class="cue-drop relative mx-auto mb-5 flex flex-col items-center gap-1 text-[11px] font-bold uppercase tracking-[0.3em] text-mist-400 transition hover:text-candle-300">листай, если осмелишься ${icon("arrow",16)}</a>
  </section>`;
}

function renderStory() {
  const missions = MISSIONS.map((t) => `<li class="group flex items-center gap-4 border border-night-500/70 bg-night-700/50 px-5 py-4 transition hover:border-candle-400/50 hover:bg-night-600/60">
    <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-candle-400/40 text-candle-300">${icon("spark",18)}</span>
    <span class="text-base font-semibold text-mist-200 transition group-hover:text-moon-100">${esc(t)}</span>
  </li>`).join("");
  return `
  <section id="story" class="print-hide relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
    <p class="text-[11px] font-bold uppercase tracking-[0.32em] text-candle-300">Глава I · Полночь</p>
    <h2 class="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight text-moon-100 sm:text-5xl">Школа спит. Библиотека — <em class="italic text-specter-300">нет</em>.</h2>
    <div class="mt-10 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
      <div>
        <div class="space-y-5 text-lg leading-relaxed text-mist-200">
          <p class="first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-candle-300">Полночь. Shadow School спит, но не её библиотека: книги здесь снимаются с полок и кружат под потолком, как птицы, которых забыли выпустить из клетки.</p>
          <p>Библиотекарь давно не человек. Он — невидимый дух, который помнит каждого читателя, каждую полку и каждую пыльцу на каждом корешке. Он не говорит вслух: он оставляет записки на полях, и чернила ещё мокрые.</p>
          <p>Сегодня ночью тебе нужно найти фолиант, <b class="text-candle-300">который</b> хранит заклинание свободы. Души книг устали летать без сна. Путь к фолианту один — через относительные придаточные: <b class="text-specter-300">who</b>, <b class="text-candle-300">which</b>, <b class="text-moss-300">where</b>, <b class="text-silver-300">that</b>.</p>
        </div>
        <blockquote class="relative mt-10 -rotate-1 border-l-2 border-candle-400/60 pl-6">
          <p class="font-hand text-2xl leading-snug text-specter-300 sm:text-3xl">«Тсс… книги слышат тебя. Читатель, который шумит, будит запрещённые карты.»</p>
          <cite class="mt-2 block text-sm not-italic text-mist-400">— записка на полях, подпись невидимой рукой</cite>
        </blockquote>
        <ul class="mt-10 space-y-3">${missions}</ul>
        ${nextBtn("#grammar")}
      </div>
      <figure class="relative">
        <div class="absolute -inset-3 border border-candle-400/20" aria-hidden="true"></div>
        <div class="relative overflow-hidden border border-night-400/60 shadow-[0_30px_80px_rgba(3,8,12,0.65)]">
          ${pic("library-night", "Полуночная библиотека: книги летают под потолком, невидимый библиотекарь с фонарём", "h-full w-full object-cover transition duration-[1.6s] hover:scale-[1.04]")}
          <div class="absolute inset-0 bg-gradient-to-t from-night-900/70 via-transparent to-transparent" aria-hidden="true"></div>
          <figcaption class="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5">
            <span class="text-sm font-semibold text-mist-200">Читальный зал, 00:00. Книги уже в воздухе.</span>
            <span class="font-hand text-lg text-candle-300">не шуметь!</span>
          </figcaption>
        </div>
        <span class="flicker absolute -top-5 right-8 h-3 w-3 rounded-full bg-candle-300" aria-hidden="true"></span>
      </figure>
    </div>
  </section>`;
}

function renderGrammar() {
  const relTone = { who:"text-specter-300 bg-specter-400/10 border-specter-400/50", which:"text-candle-300 bg-candle-400/10 border-candle-400/50", where:"text-moss-300 bg-moss-400/10 border-moss-400/50", that:"text-silver-300 bg-silver-300/10 border-silver-300/50" };
  const relBord = { who:"border-l-specter-400", which:"border-l-candle-400", where:"border-l-moss-400", that:"border-l-silver-300" };
  const cards = RULES.map((x) => `
    <article class="group grid gap-4 border-l-4 bg-night-800/70 p-5 transition hover:bg-night-600/60 sm:grid-cols-[150px_1fr] sm:p-6 ${relBord[x.rel]}">
      <div class="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-1">
        <span class="rounded border px-3 py-1 font-display text-3xl font-semibold italic ${relTone[x.rel]}">${x.rel}</span>
        <span class="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-mist-400">${esc(x.use)}</span>
      </div>
      <div>
        <p class="font-display text-xl italic text-moon-100 sm:text-2xl">“${esc(x.en)}”</p>
        <p class="mt-2 text-sm text-mist-300">${esc(x.ru)}</p>
        <button type="button" class="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-candle-300 hover:text-candle-400" data-act="tts" data-text="${esc(x.en)}">${icon("volume",14)} Слушать</button>
      </div>
    </article>`).join("");
  const bits = JHbits.map((b) => `
    <span class="group relative">
      <span class="inline-block rounded border border-mist-500/40 bg-night-700 px-3 py-2 text-moon-100">${esc(b.t)}</span>
      <span class="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 w-44 -translate-x-1/2 border border-candle-400/40 bg-night-900 p-2 text-center text-xs font-medium leading-snug text-mist-200 opacity-0 shadow-xl transition group-hover:opacity-100">${esc(b.role)}</span>
    </span>`).join(`<span class="text-mist-500">+</span>`);
  const traps = TRAPS.map((x) => `
    <li class="text-sm leading-relaxed">
      <span class="flex items-start gap-2 text-ember-300/90 line-through decoration-ember-400/70">${icon("alert",16)} ${esc(x.bad)}</span>
      <span class="mt-1 flex items-start gap-2 text-moss-300">${icon("check",16)} ${esc(x.good)}</span>
      <span class="mt-1 block pl-6 text-mist-300">${esc(x.note)}</span>
    </li>`).join("");
  return `
  <section id="grammar" class="print-hide relative border-y border-night-500/50 bg-night-700/40 py-20 sm:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6">
      <p class="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.32em] text-candle-300">${icon("scroll",14)} Свиток правила</p>
      <h2 class="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight text-moon-100 sm:text-5xl">Придаточное-призрак: предложение, которое описывает другое слово</h2>
      <p class="mt-5 max-w-3xl text-lg leading-relaxed text-mist-200">Relative clause (относительное придаточное) — это маленькое предложение внутри большого. Оно цепляется к существительному и рассказывает о нём подробнее: о человеке, предмете или месте. Крючок — слова <b class="text-specter-300">who</b>, <b class="text-candle-300">which</b>, <b class="text-moss-300">where</b>, <b class="text-silver-300">that</b>.</p>
      <div class="mt-10 flex flex-wrap items-center gap-x-3 gap-y-3 border border-dashed border-mist-500/40 bg-night-800/60 p-5 text-sm font-bold sm:text-base">
        <span class="rounded border border-mist-400/50 bg-night-600 px-3 py-1.5 text-mist-200">NOUN</span>
        <span class="text-mist-400">+</span>
        <span class="rounded border border-specter-400/50 bg-specter-400/10 px-3 py-1.5 text-specter-300">who</span>
        <span class="rounded border border-candle-400/50 bg-candle-400/10 px-3 py-1.5 text-candle-300">which</span>
        <span class="rounded border border-moss-400/50 bg-moss-400/10 px-3 py-1.5 text-moss-300">where</span>
        <span class="rounded border border-silver-300/50 bg-silver-300/10 px-3 py-1.5 text-silver-300">that</span>
        <span class="text-mist-400">+</span>
        <span class="rounded border border-dashed border-mist-400/50 px-3 py-1.5 text-mist-300">extra info</span>
        <span class="text-mist-400">=</span>
        <span class="font-hand text-xl text-candle-300">предложение-призрак ✧</span>
      </div>
      <div class="mt-10 space-y-4">${cards}</div>
      <div class="mt-12 grid gap-8 lg:grid-cols-2">
        <div class="border border-night-400/60 bg-night-800/60 p-6">
          <p class="text-[11px] font-bold uppercase tracking-[0.25em] text-mist-400">Разбор фонаря</p>
          <div class="mt-4 flex flex-wrap items-center gap-2">${bits}</div>
          <p class="mt-5 text-sm leading-relaxed text-mist-400">Видишь? Без хвостика <i class="text-candle-300">which flies at night</i> мы бы не поняли, о какой книге речь. Придаточное работает как фонарь: освещает только одно существительное.</p>
          <p class="mt-4 text-sm font-semibold text-silver-300">that может заменить who и which, но никогда — where!</p>
        </div>
        <div class="border border-ember-400/30 bg-ember-400/5 p-6">
          <h3 class="flex items-center gap-2 font-display text-2xl font-semibold text-ember-300">${icon("alert",18)} Ловушки ночи</h3>
          <ul class="mt-4 space-y-4">${traps}</ul>
        </div>
      </div>
      ${nextBtn("#words")}
    </div>
  </section>`;
}

const WORD_ICON = {library:"library",ghost:"ghost",feather:"feather",archive:"archive",scroll:"scroll",sparkles:"spark",eyeoff:"eyeoff",cap:"cap",fog:"fog",volumex:"volumex"};

function renderWords() {
  const cards = WORDS.map((w, i) => {
    const flipped = !!state.flipped[i];
    return `
    <div class="flip-scene h-52 cursor-pointer select-none" role="button" tabindex="0" aria-pressed="${flipped}" aria-label="Карточка слова ${esc(w.en)}" data-act="flip" data-i="${i}">
      <div class="flip-inner ${flipped ? "flipped" : ""}" style="transform:${flipped ? "rotateY(180deg)" : "none"};transform-style:preserve-3d;transition:transform .5s;height:100%;position:relative">
        <div class="flip-face absolute inset-0 border border-night-400/70 bg-night-800 p-4" style="backface-visibility:hidden">
          <div class="flex items-start justify-between">
            <span class="text-candle-300">${icon(WORD_ICON[w.icon]||"book",18)}</span>
            <button type="button" class="text-candle-300" data-act="tts" data-text="${esc(w.en)}" aria-label="Произнести ${esc(w.en)}">${icon("volume",14)}</button>
          </div>
          <p class="mt-6 font-display text-2xl font-semibold text-moon-100">${esc(w.en)}</p>
          <p class="mt-1 text-sm text-mist-400">${esc(w.tr)}</p>
        </div>
        <div class="flip-face flip-back absolute inset-0 border border-candle-400/40 bg-night-700 p-4" style="backface-visibility:hidden;transform:rotateY(180deg)">
          <p class="font-display text-xl font-semibold text-candle-300">${esc(w.ru)}</p>
          <p class="mt-3 text-sm leading-relaxed text-mist-200">${esc(w.example)}</p>
          <button type="button" class="mt-3 text-candle-300" data-act="tts" data-text="${esc(w.example)}" aria-label="Произнести пример">${icon("volume",14)}</button>
        </div>
      </div>
    </div>`;
  }).join("");
  return `
  <section id="words" class="print-hide mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <div>
        <p class="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.32em] text-candle-300">${icon("archive",14)} Сундук со словами</p>
        <h2 class="mt-3 font-display text-4xl font-semibold leading-tight text-moon-100 sm:text-5xl">10 слов полуночной библиотеки</h2>
      </div>
      <p class="max-w-sm text-sm leading-relaxed text-mist-400">Нажми на карточку — она перевернётся и покажет перевод с примером. Значок ${icon("volume",13,"inline text-candle-300")} озвучит слово или предложение голосом библиотеки.</p>
    </div>
    <div class="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">${cards}</div>
    ${nextBtn("#tasks")}
  </section>`;
}

const LOC_IMG = { hall:"hall", desk:"desk", stacks:"stacks", manuscripts:"manuscripts", forbidden:"forbidden" };

function renderTask1() {
  const items = TASK1.map((t, i) => {
    const sel = state.t1[i];
    const ok = sel === t.rel;
    return `
    <div class="border p-4 transition sm:p-5 ${ok ? "border-moss-400/50 bg-moss-400/10" : "border-night-400/60 bg-night-800/60"}">
      <p class="text-sm font-semibold text-mist-300"><span class="text-candle-300">${i+1}.</span> ${esc(t.a)} + ${esc(t.b)}</p>
      <p class="mt-3 font-display text-lg italic text-moon-100">${esc(t.pre)} <span class="inline-block min-w-[4.5rem] border-b border-dashed border-candle-400 px-1 text-center font-bold text-candle-300">${ok ? esc(sel) : "…"}</span> ${esc(t.post)}</p>
      <div class="mt-3 flex flex-wrap gap-2">${relButtons(sel, "t1", i, ok ? [t.rel] : null)}</div>
      ${ok ? "" : (state.why["t1-"+i] ? whyBox("t1-"+i) : "")}
    </div>`;
  }).join("");
  return items;
}

function renderTask2() {
  const doneN = state.t2ok.filter(Boolean).length;
  if (doneN === TASK2.length) {
    return `<div class="pop-in mt-6 border border-candle-400/50 bg-candle-400/10 p-6 text-center">
      <p class="font-display text-2xl font-semibold text-moon-100">Портрет готов! Дух узнал себя и растаял от радости.</p>
      <p class="mt-2 text-sm text-mist-300">Три придаточных с who и where — души запомнят хранителя навсегда.</p>
    </div>`;
  }
  const i = state.t2i;
  const row = TASK2[i];
  const order = state.t2order[i];
  const used = new Set(state.t2picked);
  const built = state.t2picked.map((id) => `<button type="button" class="built-chip" data-act="t2-unpick" data-id="${id}">${esc(row.tokens[id])}</button>`).join("");
  const bank = order.filter((id) => !used.has(id)).map((id) => `<button type="button" class="tile" data-act="t2-pick" data-id="${id}">${esc(row.tokens[id])}</button>`).join("");
  const dots = TASK2.map((_, n) => `<span class="h-2 w-8 rounded-full transition ${n < doneN ? "bg-candle-400" : "bg-night-500"}"></span>`).join("");
  if (state.t2ok[i]) {
    return `
    <div class="flex items-center justify-between gap-3">
      <p class="text-sm font-bold uppercase tracking-wider text-mist-400">предложение ${doneN} из ${TASK2.length}</p>
      <div class="flex gap-1.5" aria-hidden="true">${dots}</div>
    </div>
    <div class="pop-in mt-6 border border-moss-400/50 bg-moss-400/10 p-6">
      <p class="flex items-center gap-2 text-lg font-semibold text-moss-300">${icon("check",20)} Верно! Призрак кивает из тумана.</p>
      <p class="mt-2 font-display text-xl italic text-moon-100">“${esc(row.tokens.join(" "))}”</p>
      <p class="mt-2 text-sm text-mist-300">${esc(row.ru)}</p>
      <button type="button" class="mt-4 bg-candle-400 px-5 py-2.5 text-sm font-extrabold uppercase tracking-wider text-night-900" data-act="t2-next">Следующая черта портрета →</button>
    </div>`;
  }
  return `
    <div class="flex items-center justify-between gap-3">
      <p class="text-sm font-bold uppercase tracking-wider text-mist-400">предложение ${Math.min(doneN+1, TASK2.length)} из ${TASK2.length}</p>
      <div class="flex gap-1.5" aria-hidden="true">${dots}</div>
    </div>
    <div class="mt-4 min-h-[76px] border-2 border-dashed p-3 transition ${state.why["t2"] && !state.why["t2"].ok ? "shake border-ember-400/70" : "border-mist-500/40"}">
      ${state.t2picked.length ? `<div class="flex flex-wrap gap-1.5">${built}</div>` : `<p class="built-placeholder px-1 py-3">Сюда складывай слова по порядку — начни с заглавного…</p>`}
    </div>
    <div class="tile-bank mt-4">${bank}</div>
    <div class="flex flex-wrap gap-2">
      <button type="button" class="bg-candle-400 px-5 py-2.5 text-sm font-extrabold uppercase tracking-wider text-night-900" data-act="t2-check">Проверить</button>
      <button type="button" class="border border-mist-500 px-4 py-2 text-sm font-semibold text-mist-300" data-act="t2-clear">Сбросить</button>
    </div>
    ${whyBox("t2")}`;
}

function renderTask3() {
  const shelves = SHELVES.map((sh) => {
    const spines = sh.books.map((b) => `<span class="spine" style="height:${b.h}px;background:${b.c}"></span>`).join("");
    const used = state.t3.includes(sh.id);
    return `
    <div class="shelf-card border border-night-400/60 bg-night-800/70 p-3">
      <div class="mb-2 flex items-end h-[76px]">${spines}</div>
      <p class="font-display text-lg italic text-moon-100">${esc(sh.label)}</p>
      <p class="text-xs text-mist-400">${esc(sh.desc)}</p>
    </div>`;
  }).join("");
  const clues = TASK3.map((t, i) => {
    const sel = state.t3[i];
    const ok = sel === t.answer;
    const btns = SHELVES.map((sh) => {
      const chosen = sel === sh.id;
      const cls = chosen && ok ? "is-ok" : (state.t3flash === i && !ok && !sel ? "is-bad" : "");
      return `<button type="button" class="shelf-btn ${cls}" data-act="t3" data-i="${i}" data-shelf="${sh.id}" ${ok ? "disabled" : ""}>${esc(sh.label)}</button>`;
    }).join("");
    return `
    <div class="border p-4 ${ok ? "border-moss-400/50 bg-moss-400/10" : "border-night-400/60 bg-night-800/60"}">
      <p class="font-display text-lg italic text-moon-100">${i+1}. ${esc(t.en)}</p>
      <p class="mt-1 text-sm text-mist-400">${esc(t.ru)}</p>
      <div class="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">${btns}</div>
      ${whyBox("t3-"+i)}
    </div>`;
  }).join("");
  return `<div class="mb-6 grid gap-3 sm:grid-cols-3">${shelves}</div>
    <p class="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-mist-500">нажми римский номер полки для каждой улики</p>
    <div class="space-y-4">${clues}</div>`;
}

function renderTask4() {
  return TASK4.map((t, i) => {
    const st = state.t4[i];
    const toks = t.tokens.map((w, n) => {
      const isWrong = n === t.wrong;
      let cls = "tok";
      let label = w;
      if (st === "ok" && isWrong) { cls += " is-fix"; label = t.fix; }
      if (st === "bad" && isWrong) cls += " is-wrong";
      const dis = st === "ok" ? "disabled" : "";
      return `<button type="button" class="${cls}" data-act="t4" data-i="${i}" data-n="${n}" ${dis}>${esc(label)}</button>`;
    }).join("");
    return `
    <div class="border p-4 ${st==="ok"?"border-moss-400/50 bg-moss-400/10":"border-night-400/60 bg-night-800/60"}">
      <div class="flex flex-wrap items-center">${toks}</div>
      ${st==="ok" ? `<p class="why ok">${esc(t.note)}</p>` : whyBox("t4-"+i)}
    </div>`;
  }).join("");
}

function renderTask5() {
  return `<div class="grid gap-4 md:grid-cols-2">${TASK5.map((t, i) => {
    const st = state.t5st[i];
    const sel = state.t5[i];
    const ok = t.accept.includes(sel);
    return `
    <div class="relative border-2 p-5 transition ${ok && st==="ok"?"border-moss-400/50 bg-moss-400/10":"border-night-400/60 bg-night-800/60"}">
      <p class="font-display text-lg italic text-moon-100">${esc(t.pre)} <span class="inline-block min-w-[4.5rem] border-b border-dashed border-candle-400 px-1 text-center font-bold text-candle-300">${sel ? esc(sel) : "…"}</span> ${esc(t.post)}</p>
      <p class="mt-2 text-xs text-mist-400">${esc(t.ru)}</p>
      <div class="mt-3 flex flex-wrap gap-2">${relButtons(sel, "t5", i, st==="ok" ? t.accept : null)}</div>
      ${whyBox("t5-"+i)}
    </div>`;
  }).join("")}
  <div class="mt-4 flex gap-2">
    <button type="button" class="bg-candle-400 px-5 py-2.5 text-sm font-extrabold uppercase tracking-wider text-night-900" data-act="t5-check">Проверить указатели</button>
  </div>`;
}

function renderLoc(idx, inner) {
  const loc = LOCS[idx];
  const id = loc.id;
  const done = doneId(id);
  return `
  <article id="task-${idx+1}" class="border border-night-400/60 bg-night-800/40">
    <div class="relative overflow-hidden">
      ${pic(LOC_IMG[loc.img], loc.en, "h-56 w-full object-cover sm:h-72")}
      <div class="absolute inset-0 bg-gradient-to-t from-night-900 via-night-900/20 to-transparent"></div>
      <div class="absolute bottom-0 p-5 sm:p-6">
        <p class="text-[11px] font-bold uppercase tracking-[0.28em] text-candle-300">Локация ${loc.num} · ${esc(loc.en)}</p>
        <h3 class="mt-1 font-display text-3xl font-semibold text-moon-100">${esc(loc.title)}</h3>
        <p class="mt-1 text-sm text-mist-300">${esc(loc.note)}</p>
      </div>
      <span class="absolute right-4 top-4 grid h-10 w-10 place-items-center border ${done?"border-candle-400/60 bg-candle-400/15 text-candle-300":"border-night-400 text-mist-400"}">${done?icon("candle",18,"flicker"):loc.num}</span>
    </div>
    <div class="p-5 sm:p-6">
      <p class="mb-5 text-sm leading-relaxed text-mist-300">${esc(LEADS[idx])}</p>
      ${inner}
      ${whyBox(id)}
    </div>
  </article>`;
}

function renderTasks() {
  const side = LOCS.map((o, i) => {
    const done = doneId(o.id);
    return `<a href="#task-${i+1}" class="group flex items-center gap-3 border px-3 py-2.5 text-sm font-semibold transition ${done?"border-candle-400/50 bg-candle-400/10 text-candle-300":"border-transparent text-mist-400 hover:border-night-400/70 hover:bg-night-600/60 hover:text-moon-100"}">
      ${icon("candle",14, done?"flicker":"text-mist-500")}
      <span class="font-display text-base italic">${o.num}</span>${esc(o.title)}
    </a>`;
  }).join("");
  return `
  <section id="tasks" class="border-y border-night-500/50 bg-night-700/40 py-20 sm:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6">
      <p class="text-[11px] font-bold uppercase tracking-[0.32em] text-candle-300">Пять локаций полуночи</p>
      <h2 class="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight text-moon-100 sm:text-5xl">Пройди библиотеку из комнаты в комнату — и зажги пять свечей</h2>
      <p class="mt-4 max-w-2xl text-lg text-mist-300">В каждой локации своя иллюстрация, свой формат задания и 6–8 предложений с придаточными. Указатель слева следит за свечами. Все комнаты открыты сразу.</p>
      <div class="mt-12 grid gap-10 lg:grid-cols-[230px_1fr]">
        <aside class="print-hide hidden lg:block">
          <nav class="sticky top-28 space-y-1.5" aria-label="Указатель локаций">
            <p class="mb-3 text-[10px] font-bold uppercase tracking-[0.28em] text-mist-500">локации ночи</p>
            ${side}
            <a href="#workbook" class="mt-4 block border border-dashed border-specter-400/40 px-3 py-2.5 text-sm font-semibold text-specter-300 transition hover:border-specter-400 hover:bg-specter-400/10">↓ рабочая тетрадь (ещё 4 задания)</a>
          </nav>
        </aside>
        <div class="space-y-10">
          ${renderLoc(0, renderTask1())}
          <article id="task-2" class="border border-night-400/60 bg-night-800/40">
            <div class="relative overflow-hidden">
              ${pic("desk", "The Keeper's Desk", "h-56 w-full object-cover sm:h-72")}
              <div class="absolute inset-0 bg-gradient-to-t from-night-900 via-night-900/20 to-transparent"></div>
              <div class="absolute bottom-0 p-5 sm:p-6">
                <p class="text-[11px] font-bold uppercase tracking-[0.28em] text-candle-300">Локация II · ${esc(LOCS[1].en)}</p>
                <h3 class="mt-1 font-display text-3xl font-semibold text-moon-100">${esc(LOCS[1].title)}</h3>
                <p class="mt-1 text-sm text-mist-300">${esc(LOCS[1].note)}</p>
              </div>
              <span class="absolute right-4 top-4 grid h-10 w-10 place-items-center border ${t2ok()?"border-candle-400/60 bg-candle-400/15 text-candle-300":"border-night-400 text-mist-400"}">${t2ok()?icon("candle",18,"flicker"):"II"}</span>
            </div>
            <div class="p-5 sm:p-6">
              <p class="mb-5 text-sm leading-relaxed text-mist-300">${esc(LEADS[1])}</p>
              <div class="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
                <figure class="relative self-start overflow-hidden border border-specter-400/30">
                  ${pic("librarian", "Невидимый библиотекарь — полупрозрачный дух с книгой и фонарём", "h-64 w-full object-cover object-top transition duration-[1.4s] hover:scale-105 sm:h-80")}
                  <div class="absolute inset-0 bg-gradient-to-t from-night-900/85 via-transparent to-transparent" aria-hidden="true"></div>
                  <figcaption class="absolute bottom-0 p-4"><p class="font-hand text-2xl leading-snug text-specter-300">«Опиши меня так, чтобы души узнали хранителя…»</p></figcaption>
                </figure>
                <div>${renderTask2()}</div>
              </div>
            </div>
          </article>
          ${renderLoc(2, renderTask3())}
          ${renderLoc(3, renderTask4())}
          ${renderLoc(4, renderTask5())}
          ${nextBtn("#workbook")}
        </div>
      </div>
    </div>
  </section>`;
}

function renderWb1() {
  return `<div class="space-y-4">${WB1.map((t, i) => {
    const sel = state.w1[i];
    const st = state.w1st[i];
    const ok = st === "ok" && t.accept.includes(sel);
    return `
    <div>
      <p class="font-semibold text-[#17262d]">${i+1}. ${esc(t.pre)}
        <span class="wb-input ${st}" style="display:inline-flex;min-width:5rem;justify-content:center">${sel ? esc(sel) : "…"}</span>
        ${esc(t.post)}</p>
      <p class="text-sm text-[#5c7076]">${esc(t.ru)}</p>
      <div class="mt-2 flex flex-wrap gap-2">${relButtons(sel, "w1", i, st==="ok" ? t.accept : null)}</div>
      ${whyBox("w1-"+i)}
    </div>`;
  }).join("")}
  <button type="button" class="mt-4 bg-[#24404e] px-5 py-2.5 text-sm font-extrabold uppercase tracking-wider text-[#e8eeea]" data-act="w1-check">Проверить задание 1</button>`;
}

function renderWb2() {
  return `<div class="space-y-6">${WB2.map((t, i) => {
    const st = state.w2st[i];
    const built = state.w2[i] || [];
    const used = new Set(built);
    const bank = (state.w2bank[i] || []).filter((c) => !used.has(c));
    const ok = st === "ok" && w2itemOk(i);
    return `
    <div class="border ${ok?"border-[#4c8f3f] bg-[#eaf5e4]":"border-[#17262d33]"} p-4">
      <p class="font-semibold text-[#17262d]">${i+1}. ${esc(t.a)} + ${esc(t.b)}</p>
      <p class="text-sm text-[#5c7076]">${esc(t.ru)}</p>
      <div class="built mt-2 ${ok?"is-ok":""}" data-act="w2-focus" data-i="${i}">
        ${built.length ? built.map((c, n) => `<button type="button" class="built-chip" data-act="w2-unpick" data-i="${i}" data-n="${n}">${esc(c)}</button>`).join("") : `<span class="built-placeholder">Собери предложение из банка…</span>`}
      </div>
      <div class="tile-bank">${bank.map((c) => `<button type="button" class="tile" data-act="w2-pick" data-i="${i}" data-c="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      ${whyBox("w2-"+i)}
    </div>`;
  }).join("")}
  <button type="button" class="mt-2 bg-[#24404e] px-5 py-2.5 text-sm font-extrabold uppercase tracking-wider text-[#e8eeea]" data-act="w2-check">Проверить задание 2</button>`;
}

function renderWb3() {
  const left = state.w3left.map((i) => {
    const ok = state.w3ok[i];
    const on = state.w3pick === i;
    return `<button type="button" class="half ${ok?"is-ok":""} ${on?"is-on":""}" data-act="w3-left" data-i="${i}" ${ok?"disabled":""}>${esc(WB3[i].l)}</button>`;
  }).join("");
  const right = state.w3right.map((i) => {
    const ok = state.w3ok[i];
    if (ok) return `<button type="button" class="half is-ok" disabled>${esc(WB3[i].r)} <span class="block text-sm font-normal">${esc(WB3[i].ru)}</span></button>`;
    return `<button type="button" class="half" data-act="w3-right" data-i="${i}">${esc(WB3[i].r)}</button>`;
  }).join("");
  return `<div class="grid gap-6 md:grid-cols-2">
    <div><p class="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#5c7076]">Начала</p>${left}</div>
    <div><p class="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#5c7076]">Хвостики</p>${right}</div>
  </div>${whyBox("w3")}`;
}

function renderWb4() {
  const mm = String(Math.floor(state.w4left / 60));
  const ss = String(state.w4left % 60).padStart(2, "0");
  const steps = SPEAK_STEPS.map((s) => `<li class="text-[#17262d]">${esc(s)}</li>`).join("");
  const models = SPEAK_Q.map((q) => `<p class="text-sm text-[#41565d]"><b>${esc(q.q)}</b> ${esc(q.model)}</p>`).join("");
  const checks = SPEAK_CHECK.map((c, i) => `
    <label class="flex items-center gap-2 text-[#17262d] font-semibold">
      <input type="checkbox" data-act="w4-check" data-i="${i}" ${state.w4[i]?"checked":""}>
      ${esc(c)}
    </label>`).join("");
  return `
  <div class="grid gap-6 lg:grid-cols-2">
    <div>
      <p class="font-semibold text-[#17262d] mb-2">План из пяти шагов</p>
      <ol class="list-decimal space-y-1 pl-5">${steps}</ol>
      <div class="mt-4 flex items-center gap-3">
        <button type="button" class="bg-[#24404e] px-5 py-2.5 text-sm font-extrabold uppercase tracking-wider text-[#e8eeea]" data-act="w4-timer">${state.w4run ? "Стоп" : "Включить таймер"}</button>
        <span class="font-display text-3xl font-semibold text-[#17262d] tabular-nums" id="w4clock">${mm}:${ss}</span>
      </div>
      <p class="mt-2 text-sm text-[#5c7076]">Таймер запускается только по кнопке и длится 60 секунд. Расскажи вслух, затем отметь галочки.</p>
    </div>
    <div>
      <p class="font-semibold text-[#17262d] mb-2">Образцы, если нужно подсмотреть</p>
      ${models}
      <div class="mt-4 space-y-2">${checks}</div>
    </div>
  </div>`;
}

function renderWorkbook() {
  function block(id, num, title, lead, inner) {
    const done = doneId(id);
    return `
    <section id="${id === "w1"?"wb-1":id === "w2"?"wb-2":id === "w3"?"wb-3":"wb-4"}" class="border-t border-[#17262d33] pt-8">
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#5c7076]">Задание ${num} ${done ? "· свеча горит" : ""}</p>
          <h3 class="font-display text-2xl font-semibold text-[#17262d]">${esc(title)}</h3>
          <p class="mt-1 text-sm text-[#41565d]">${esc(lead)}</p>
        </div>
        <span class="${done?"text-[#8a5310]":"text-[#8ba09b]"}">${icon("candle",20, done?"flicker":"")}</span>
      </div>
      <div class="mt-4">${inner}</div>
    </section>`;
  }
  return `
  <section id="workbook" class="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
    <p class="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.32em] text-candle-300">${icon("scroll",14)} Рабочая тетрадь · Worksheet</p>
    <h2 class="mt-3 max-w-2xl font-display text-4xl font-semibold leading-tight text-moon-100 sm:text-5xl">Четыре задания на бумаге полуночного оттенка</h2>
    <p class="mt-4 max-w-2xl text-lg text-mist-300">Три письменных и одно на говорение. Форматы другие, чем в пяти локациях ночи: окна, сборка из банка, половинки и устный портрет. Лист для печати лежит на странице учителя.</p>
    <div class="paper print-flat relative mt-10 p-6 shadow-[0_44px_100px_rgba(3,8,12,0.65)] sm:p-10">
      <span class="absolute left-3 top-16 h-4 w-4 rounded-full bg-night-800/80 shadow-inner" aria-hidden="true"></span>
      <span class="absolute left-3 top-1/2 h-4 w-4 rounded-full bg-night-800/80 shadow-inner" aria-hidden="true"></span>
      <span class="absolute bottom-16 left-3 h-4 w-4 rounded-full bg-night-800/80 shadow-inner" aria-hidden="true"></span>
      <header class="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#17262d] pb-5">
        <div>
          <p class="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#5c7076]">Shadow School · Midnight Library</p>
          <p class="font-display text-3xl font-semibold text-[#17262d]">Worksheet: Relative Clauses</p>
          <p class="text-sm font-semibold text-[#41565d]">who · which · where · that — библиотека потерянных душ</p>
        </div>
        <div class="text-right">
          <span class="inline-block rotate-2 border-2 border-[#b96f16] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[#8a5310]">7 класс · A2</span>
          <div class="mt-3 space-y-1 text-sm font-semibold text-[#41565d]">
            <p>Name: <span class="inline-block w-36 border-b border-[#17262d]/50 align-bottom"></span></p>
            <p>Date: <span class="font-hand text-base text-[#8a5310]">полночь</span>, class 7<span class="inline-block w-8 border-b border-[#17262d]/50 align-bottom"></span></p>
          </div>
        </div>
      </header>
      <div class="mt-8 space-y-10">
        ${block("w1","1","Окна в предложениях","Вставь в пропуск who, which, where или that. Самопроверка: кнопка ниже подсветит верные окна зелёным.", renderWb1())}
        ${block("w2","2","Собери предложение","Объедини два предложения в одно с относительным придаточным. Собери его из банка слов и фраз (есть лишние кусочки). Пиши целиком, с заглавной буквы и точкой — банк поможет, готового ответа целиком в нём нет.", renderWb2())}
        ${block("w3","3","Половинки предложений","Соедини восемь начал предложений с их придаточными хвостиками: клик по началу слева, клик по концу справа. Верные пары зеленеют и показывают перевод.", renderWb3())}
        ${block("w4","4","Говорение: портрет хранителя вслух","Задание на говорение (соло, без пары). Включи таймер и 60 секунд вслух рассказывай о библиотекаре по плану из пяти шагов, используя who, which, where и that. Отметь галочки самопроверки — и свеча зажжётся.", renderWb4())}
      </div>
      <footer class="mt-10 border-t border-dashed border-[#8ba09b] pt-4 text-center font-hand text-xl text-[#5c7076]">«верни тетрадь хранителю до рассвета — он проверит при свече»</footer>
    </div>
    ${nextBtn("#foliant", "К фолианту")}
  </section>`;
}

function renderFoliant() {
  const p = progress();
  const open = allDone();
  const inner = open ? `
    <div class="pop-in relative border border-candle-400/60 bg-night-700/80 p-10 text-center shadow-[0_0_80px_rgba(242,165,65,0.22)] sm:p-14">
      ${icon("spark",34,"flicker mx-auto text-candle-300")}
      <p class="mt-4 text-[11px] font-bold uppercase tracking-[0.32em] text-candle-300">все свечи зажжены</p>
      <h2 class="mt-3 font-display text-4xl font-semibold text-moon-100 sm:text-5xl">Фолиант свободы открыт</h2>
      <p class="mt-6 font-display text-2xl italic leading-snug text-candle-300 sm:text-3xl">“The soul who reads is free.<br>The book which was lost is home.”</p>
      <p class="mt-4 text-base text-mist-300">Душа, которая читает, свободна. Книга, которая была потеряна, вернулась домой.</p>
      <p class="mt-6 -rotate-1 font-hand text-2xl text-specter-300">— Хранитель библиотеки, с благодарностью шумным читателям</p>
      <div class="code-box" id="ending">
        <p>Код для учителя</p>
        <strong id="finalCode">${CODE}</strong>
      </div>
      <div class="mt-8 text-left max-w-md mx-auto">
        <p class="text-[11px] font-bold uppercase tracking-[0.28em] text-candle-300">Рефлексия</p>
        <ul class="mt-3 space-y-2 text-mist-200 text-base">
          <li>Какое местоимение — <i>who</i>, <i>which</i>, <i>where</i> или <i>that</i> — далось тебе легче всего?</li>
          <li>Где ты ещё можешь спутать <i>where</i> и <i>which</i>?</li>
          <li>Какую фразу о хранителе ты запомнишь?</li>
        </ul>
      </div>
    </div>` : `
    <div class="border border-dashed border-night-400/80 bg-night-800/60 p-10 text-center sm:p-14">
      ${icon("lock",34,"mx-auto text-mist-500")}
      <h2 class="mt-4 font-display text-4xl font-semibold text-moon-100 sm:text-5xl">Фолиант ещё спит</h2>
      <p class="mx-auto mt-4 max-w-md text-base leading-relaxed text-mist-300">Зажги все свечи: выполни пять заданий ночи и четыре задания тетради. Тогда книга, <em class="text-candle-300">которая</em> хранит заклинание свободы, откроется.</p>
      <div class="mx-auto mt-6 h-2 max-w-xs overflow-hidden rounded-full bg-night-500"><div class="h-full rounded-full bg-candle-400 transition-all duration-700" style="width:${(p/CANDLES)*100}%"></div></div>
      <p class="mt-3 text-sm font-bold tabular-nums text-mist-400">${p} / ${CANDLES} свечей</p>
      <a href="#tasks" class="mt-6 inline-block bg-candle-400 px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-night-900">Вернуться к заданиям</a>
    </div>`;
  return `
  <section id="foliant" class="print-hide relative overflow-hidden border-t border-night-500/50 py-24">
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <span class="twinkle absolute left-[12%] top-[30%] h-1.5 w-1.5 rounded-full bg-candle-300"></span>
      <span class="twinkle absolute left-[80%] top-[22%] h-2 w-2 rounded-full bg-specter-300" style="--delay:1.2s"></span>
    </div>
    <div class="mx-auto max-w-3xl px-4 sm:px-6">${inner}</div>
  </section>`;
}

function renderFooter() {
  const candles = CHECKS.map((c, i) => {
    const done = c[1]();
    const labels = ["I","II","III","IV","V","Т1","Т2","Т3","Т4"];
    return `<span title="${labels[i]}" class="grid h-9 w-9 place-items-center border text-[10px] font-extrabold transition ${done?"border-candle-400/60 bg-candle-400/10 text-candle-300":"border-night-500 text-mist-500"}">${done?icon("candle",15,"flicker"):labels[i]}</span>`;
  }).join("");
  const links = NAV.map((n) => `<li><a href="${n.href}" class="text-sm font-semibold text-mist-300 transition hover:pl-1.5 hover:text-candle-300">${esc({story:"Глава I · Полночь",grammar:"Свиток правила",words:"Сундук со словами",tasks:"Пять заданий полуночи",workbook:"Рабочая тетрадь",foliant:"Фолиант свободы"}[n.href.slice(1)]||n.label)}</a></li>`).join("");
  const p = progress();
  return `
  <footer class="print-hide border-t border-night-500/60 bg-night-900">
    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
      <div>
        <p class="flex items-center gap-2.5">
          <span class="grid h-9 w-9 place-items-center rounded-full border border-candle-400/40 bg-night-700 text-candle-300">${icon("moon",18)}</span>
          <span class="font-display text-xl font-semibold text-moon-100">Shadow School · Midnight Library</span>
        </p>
        <p class="mt-4 max-w-xs text-sm leading-relaxed text-mist-400">Урок-история для 7 класса (уровень A2): относительные придаточные с who, which, where, that. Библиотека потерянных душ ждёт новых читателей — и новых свечей.</p>
      </div>
      <nav aria-label="Карта урока">
        <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-mist-500">Карта урока</p>
        <ul class="mt-4 space-y-2">${links}</ul>
      </nav>
      <div>
        <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-mist-500">Свечи ночи</p>
        <div class="mt-4 flex flex-wrap gap-2">${candles}</div>
        <p class="mt-4 text-sm font-semibold text-mist-300">Зажжено ${p} из ${CANDLES}.${allDone()?" Фолиант открыт — души свободны!":" Фолиант ещё спит…"}</p>
      </div>
    </div>
    <div class="border-t border-night-500/60">
      <div class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
        <p class="text-xs text-mist-500">© Shadow School, полночь · 1897–2026 · для читателей, которые не боятся придаточных</p>
        <p class="font-hand text-lg text-specter-300">не забудь вернуть фолиант до рассвета!</p>
      </div>
    </div>
  </footer>`;
}

function renderAll() {
  const app = document.getElementById("app");
  const y = window.scrollY;
  app.innerHTML = renderHeader() + `<main id="main" tabindex="-1">${renderHero()+renderStory()+renderGrammar()+renderWords()+renderTasks()+renderWorkbook()+renderFoliant()}</main>` + renderFooter();
  bind();
  window.scrollTo(0, y);
}

function bind() {
  document.getElementById("btnReset")?.addEventListener("click", onReset);
  document.getElementById("btnSound")?.addEventListener("click", () => {
    state.sound = state.sound === false;
    ttsOn = state.sound !== false;
    if (!ttsOn) stopAudio();
    save(); renderAll();
  });
  document.querySelectorAll("[data-act]").forEach((el) => {
    el.addEventListener("click", (ev) => { ev.stopPropagation(); onAct(el); });
  });
  document.querySelectorAll(".flip-scene").forEach((el) => {
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onAct(el); }
    });
  });
}

function onReset() {
  if (!confirm("Начать урок заново? Прогресс сбросится, банки перемешаются, озвучка остановится.")) return;
  stopAudio();
  state = defaultState();
  ttsOn = true;
  save();
  renderAll();
  window.scrollTo(0, 0);
}

function t2sentence() {
  const row = TASK2[state.t2i];
  return (state.t2picked || []).map((id) => row.tokens[id]).join(" ");
}

function onAct(el) {
  const act = el.getAttribute("data-act");
  const i = Number(el.getAttribute("data-i"));
  if (act === "tts") { speak(el.getAttribute("data-text") || ""); return; }
  if (act === "flip") {
    state.flipped[i] = !state.flipped[i];
    save(); renderAll();
    return;
  }
  if (act === "t1") {
    if (t1ok() && state.t1[i] === TASK1[i].rel) return;
    const rel = el.getAttribute("data-rel");
    state.t1[i] = rel;
    if (rel === TASK1[i].rel) setWhy("t1-"+i, true, "Верно. " + TASK1[i].hint.replace("…", rel));
    else setWhy("t1-"+i, false, "Не тот крючок. " + TASK1[i].hint);
    save(); renderAll();
    return;
  }
  if (act === "t2-pick") {
    const id = Number(el.getAttribute("data-id"));
    if (!state.t2picked.includes(id)) state.t2picked.push(id);
    save(); renderAll();
    return;
  }
  if (act === "t2-unpick") {
    const id = Number(el.getAttribute("data-id"));
    state.t2picked = state.t2picked.filter((x) => x !== id);
    save(); renderAll();
    return;
  }
  if (act === "t2-clear") {
    state.t2picked = [];
    setWhy("t2", false, "");
    state.why.t2 = null;
    save(); renderAll();
    return;
  }
  if (act === "t2-check") {
    const row = TASK2[state.t2i];
    const got = t2sentence();
    const want = row.tokens.join(" ");
    if (got === want) {
      state.t2ok[state.t2i] = true;
      setWhy("t2", true, "Верно! " + row.ru);
    } else {
      setWhy("t2", false, "Порядок слов ещё не тот. Начни с заглавного слова и собери придаточное рядом с существительным.");
    }
    save(); renderAll();
    return;
  }
  if (act === "t2-next") {
    const next = state.t2ok.findIndex((v) => !v);
    state.t2i = next === -1 ? TASK2.length - 1 : next;
    state.t2picked = [];
    state.why.t2 = null;
    save(); renderAll();
    return;
  }
  if (act === "t3") {
    if (state.t3[i]) return;
    const shelf = Number(el.getAttribute("data-shelf"));
    if (shelf === TASK3[i].answer) {
      state.t3[i] = shelf;
      setWhy("t3-"+i, true, "Да, это " + SHELVES.find((s) => s.id === shelf).label + ".");
    } else {
      state.t3flash = i;
      setWhy("t3-"+i, false, "Эта полка не подходит. Перечитай улику: цвет, шёпот или угол со свечами подскажут номер.");
      setTimeout(() => { if (state.t3flash === i) { state.t3flash = null; save(); renderAll(); } }, 500);
    }
    save(); renderAll();
    return;
  }
  if (act === "t4") {
    if (state.t4[i] === "ok") return;
    const n = Number(el.getAttribute("data-n"));
    if (n === TASK4[i].wrong) {
      state.t4[i] = "ok";
      setWhy("t4-"+i, true, TASK4[i].note);
    } else {
      state.t4[i] = "bad";
      setWhy("t4-"+i, false, "Это слово верное. Нажми на неверное местоимение. " + TASK4[i].note);
      setTimeout(() => { if (state.t4[i] === "bad") { state.t4[i] = "idle"; save(); renderAll(); } }, 500);
    }
    save(); renderAll();
    return;
  }
  if (act === "t5") {
    state.t5[i] = el.getAttribute("data-rel");
    state.t5st[i] = "idle";
    save(); renderAll();
    return;
  }
  if (act === "t5-check") {
    TASK5.forEach((t, n) => {
      const ok = t.accept.includes(state.t5[n]);
      state.t5st[n] = ok ? "ok" : "bad";
      setWhy("t5-"+n, ok, ok ? "Верно: " + t.ru : whyRel(t.accept, "указатель"));
    });
    save(); renderAll();
    return;
  }
  if (act === "w1") {
    state.w1[i] = el.getAttribute("data-rel");
    state.w1st[i] = "idle";
    save(); renderAll();
    return;
  }
  if (act === "w1-check") {
    WB1.forEach((t, n) => {
      const ok = t.accept.includes(state.w1[n]);
      state.w1st[n] = ok ? "ok" : "bad";
      setWhy("w1-"+n, ok, ok ? "Верно: " + t.ru : whyRel(t.accept, "окно"));
    });
    save(); renderAll();
    return;
  }
  if (act === "w2-pick") {
    const c = el.getAttribute("data-c");
    state.w2[i] = (state.w2[i] || []).concat([c]);
    state.w2st[i] = "idle";
    save(); renderAll();
    return;
  }
  if (act === "w2-unpick") {
    const n = Number(el.getAttribute("data-n"));
    state.w2[i] = (state.w2[i] || []).filter((_, k) => k !== n);
    state.w2st[i] = "idle";
    save(); renderAll();
    return;
  }
  if (act === "w2-check") {
    WB2.forEach((_, n) => {
      const ok = w2itemOk(n);
      state.w2st[n] = ok ? "ok" : "bad";
      setWhy("w2-"+n, ok, ok ? "Верно: " + WB2[n].ru : "Собери одно предложение: возьми общее существительное, затем who / which / where / that и вторую часть. В банке есть лишние кусочки.");
    });
    save(); renderAll();
    return;
  }
  if (act === "w3-left") {
    if (state.w3ok[i]) return;
    state.w3pick = state.w3pick === i ? null : i;
    save(); renderAll();
    return;
  }
  if (act === "w3-right") {
    const left = state.w3pick;
    if (left == null) {
      setWhy("w3", false, "Сначала нажми начало слева, потом хвостик справа.");
      save(); renderAll();
      return;
    }
    if (left === i) {
      state.w3ok[i] = true;
      state.w3pick = null;
      setWhy("w3", true, WB3[i].ru);
    } else {
      setWhy("w3", false, "Эти половинки не из одной фразы. Прочитай, о ком или о чём речь: человек, место или предмет.");
      state.w3pick = null;
    }
    save(); renderAll();
    return;
  }
  if (act === "w4-check") {
    state.w4[i] = !state.w4[i];
    save(); renderAll();
    return;
  }
  if (act === "w4-timer") {
    if (state.w4run) {
      state.w4run = false;
      if (speakTimer) { clearInterval(speakTimer); speakTimer = null; }
    } else {
      state.w4run = true;
      if (state.w4left <= 0) state.w4left = 60;
      if (speakTimer) clearInterval(speakTimer);
      speakTimer = setInterval(() => {
        state.w4left = Math.max(0, state.w4left - 1);
        if (state.w4left === 0) {
          state.w4run = false;
          clearInterval(speakTimer);
          speakTimer = null;
        }
        save();
        const clock = document.getElementById("w4clock");
        if (clock) {
          const mm = String(Math.floor(state.w4left / 60));
          const ss = String(state.w4left % 60).padStart(2, "0");
          clock.textContent = mm + ":" + ss;
        }
        const btn = document.querySelector("[data-act='w4-timer']");
        if (btn && !state.w4run) btn.textContent = "Включить таймер";
      }, 1000);
    }
    save(); renderAll();
    // restart timer after render if running
    if (state.w4run && !speakTimer) {
      speakTimer = setInterval(() => {
        state.w4left = Math.max(0, state.w4left - 1);
        if (state.w4left === 0) {
          state.w4run = false;
          clearInterval(speakTimer);
          speakTimer = null;
          save(); renderAll();
          return;
        }
        save();
        const clock = document.getElementById("w4clock");
        if (clock) {
          const mm = String(Math.floor(state.w4left / 60));
          const ss = String(state.w4left % 60).padStart(2, "0");
          clock.textContent = mm + ":" + ss;
        }
      }, 1000);
    }
    return;
  }
}

function whyRel(accept, kind) {
  const a = accept.join(" или ");
  if (accept.includes("where") && accept.length === 1) return "Здесь место — нужен where. После where не ставь in.";
  if (accept.includes("who")) return "Здесь человек или существо — normally who (иногда that). Для " + kind + " подойдёт: " + a + ".";
  if (accept.includes("which")) return "Здесь предмет — which или that, но не who и не where. Подойдёт: " + a + ".";
  return "Нужно: " + a + ".";
}

function fillCorrect() {
  stopAudio();
  TASK1.forEach((t, i) => { state.t1[i] = t.rel; });
  TASK2.forEach((t, i) => { state.t2ok[i] = true; state.t2picked = t.tokens.map((_, n) => n); });
  state.t2i = TASK2.length - 1;
  TASK3.forEach((t, i) => { state.t3[i] = t.answer; });
  TASK4.forEach((_, i) => { state.t4[i] = "ok"; });
  TASK5.forEach((t, i) => { state.t5[i] = t.accept[0]; state.t5st[i] = "ok"; });
  WB1.forEach((t, i) => { state.w1[i] = t.accept[0]; state.w1st[i] = "ok"; });
  WB2.forEach((t, i) => {
    // split official accept[0] into bank pieces in order
    state.w2[i] = [t.accept[0]];
    state.w2st[i] = "ok";
  });
  WB3.forEach((_, i) => { state.w3ok[i] = true; });
  state.w4 = SPEAK_CHECK.map(() => true);
  state.w4run = false;
  save();
  renderAll();
}

window.__lssqa = {
  KEY, CODE, fillCorrect, progress, allDone, t1ok, t2ok, t3ok, t4ok, t5ok, w1ok, w2ok, w3ok, w4ok,
  get state() { return state; },
  reset: onReset
};

function boot() {
  load();
  ttsOn = state.sound !== false;
  renderAll();
}
boot();
