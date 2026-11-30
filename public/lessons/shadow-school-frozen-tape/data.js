/* Listening: The Frozen Tape — task data (keys live here; teacher.html and ANSWER_KEY are generated from this file) */
window.FT = {
  STORAGE_KEY: 'tutorcall-shadow-school-frozen-tape-v1',
  CODE: 'SS-FT-EYE-NOTE',
  SCHEMA: 3,
  AUDIO: 'audio/frozen-tape.mp3',
  DURATION: 67.13,
  SEGMENTS: {
    all:    { start: 0,     end: 67.13, label: 'Play all' },
    cold:   { start: 0,     end: 21.44, label: '1 · The cold east wing' },
    sounds: { start: 22.24, end: 51.28, label: '2 · Footsteps and the bell' },
    note:   { start: 51.92, end: 67.13, label: '3 · The note and tonight' },
    voice1: { start: 0.00,  end:  7.36, label: 'Voice 1 · lower male' },
    voice2: { start: 7.36,  end: 12.08, label: 'Voice 2 · mid-pitch' },
    voice3: { start: 12.88, end: 21.44, label: 'Voice 3 · higher voice' }
  },

  C1: [
    {
      id: 'c1_1', seg: 'cold',
      before: 'Voice 1 says they cannot stay another night because the east wing is ',
      after: '.',
      options: ['freezing', 'burning', 'crowded'],
      answer: 'freezing',
      whyOk: 'Да: «The east wing is freezing».',
      whyBad: 'В начале записи сказано: «The east wing is freezing» — крыло ледяное, не жаркое и не людно.'
    },
    {
      id: 'c1_2', seg: 'cold',
      before: 'Voice 1 wants to close the east wing ',
      after: '.',
      options: ['completely', 'complete', 'carefully'],
      answer: 'completely',
      whyOk: 'Да: на ленте звучит «Close it completely». Это наречие с записи.',
      whyBad: 'На ленте: «Close it completely». Completely — наречие (how?). Complete — прилагательное, carefully относится к записке позже.'
    },
    {
      id: 'c1_3', seg: 'cold',
      before: 'The heating in the east wing stopped working ',
      after: '.',
      options: ['three days ago', 'three weeks ago', 'this morning'],
      answer: 'three days ago',
      whyOk: 'Да: «stopped working three days ago».',
      whyBad: 'Voice 3 говорит: отопление не работает already three days ago, не три недели и не с утра.'
    },
    {
      id: 'c1_4', seg: 'cold',
      before: 'Voice 3 checked the heating. The pipes were cold, but the doors were ',
      after: '.',
      options: ['locked', 'open', 'broken'],
      answer: 'locked',
      whyOk: 'Да: Voice 3 говорит «But the doors were locked. Nobody should be in there».',
      whyBad: 'В записи Voice 3: двери были locked — поэтому «никто не должен быть внутри».'
    },
    {
      id: 'c1_5', seg: 'sounds',
      before: 'Voice 1 says: “I heard it yesterday, ',
      after: '.”',
      options: ['clearly', 'cheerfully', 'silently'],
      answer: 'clearly',
      whyOk: 'Да: «I heard it yesterday, clearly». Это наречие прямо с ленты.',
      whyBad: 'На ленте: «I heard it yesterday, clearly» — шаги были слышны отчётливо.'
    },
    {
      id: 'c1_6', seg: 'sounds',
      before: 'The old bell used to ring at 9, but last night it rang at ',
      after: '.',
      options: ['8.45', '9', 'midnight'],
      answer: '8.45',
      whyOk: 'Да: колокол прозвенел один раз в 8.45, раньше обычных 9.',
      whyBad: '«It used to ring at 9. But last night it rang earlier» — в 8.45, не в девять и не в полночь.'
    },
    {
      id: 'c1_7', seg: 'note',
      before: 'Voice 3 says: “We should look at it ',
      after: ' tomorrow.”',
      options: ['carefully', 'careless', 'angrily'],
      answer: 'carefully',
      whyOk: 'Да: «We should look at it carefully tomorrow». Это наречие с ленты.',
      whyBad: 'На ленте: «look at it carefully tomorrow». Carefully — наречие; careless — прилагательное.'
    },
    {
      id: 'c1_8', seg: 'note', tone: true,
      before: 'How does Voice 1 sound when they say “I want that wing closed tonight”? They speak ',
      after: '.',
      options: ['firmly', 'cheerfully', 'sleepily'],
      answer: 'firmly',
      whyOk: 'Это не слово с ленты, а образ действия: голос звучит твёрдо и решительно, не весело и не сонно.',
      whyBad: 'Слова firmly нет на ленте — так мы описываем, КАК звучит голос. Реплика резкая и решительная: «I want that wing closed tonight».'
    },
    {
      id: 'c1_9', seg: 'note', tone: true,
      before: 'How does Voice 2 sound when they say “Maybe it’s just the wind”? They speak ',
      after: '.',
      options: ['calmly', 'angrily', 'proudly'],
      answer: 'calmly',
      whyOk: 'Это не слово с ленты, а образ действия: Voice 2 предлагает спокойное объяснение — ветер и буря.',
      whyBad: 'Слова calmly нет на ленте. Здесь голос ищет простое объяснение («maybe it’s just the wind»), без злости и гордости.'
    }
  ],


  C2: [
    { id: 'c2_1', quote: '“We can’t stay here another night. The east wing is freezing.”', answer: 'v1', whyOk: 'Это Voice 1, низкий мужской голос — он начинает запись.', whyBad: 'Это начало записи. Так говорит Voice 1, низкий мужской голос, не средний и не более высокий.' },
    { id: 'c2_2', quote: '“I used to like staying late. Now I just want to go home. My head hurts all the time.”', answer: 'v2', whyOk: 'Это Voice 2, средний голос: голова болит, хочется домой.', whyBad: 'Про головную боль и «I used to like staying late» говорит Voice 2, средний голос — не низкий Voice 1.' },
    { id: 'c2_3', quote: '“The heating in the east wing stopped working three days ago. I checked it myself.”', answer: 'v3', whyOk: 'Это Voice 3, более высокий голос: сам проверил отопление.', whyBad: '«I checked it myself» говорит Voice 3, более высокий голос, не Voice 1 и не Voice 2.' },
    { id: 'c2_4', quote: '“Then why do I hear footsteps? Someone is walking up there at night.”', answer: 'v1', whyOk: 'Шаги слышал Voice 1, низкий мужской голос.', whyBad: 'Вопрос про шаги задаёт Voice 1 — это поворот от холода к странным звукам.' },
    { id: 'c2_5', quote: '“I heard something too. It sounded like… like a bell. But the old bell hasn’t worked for years.”', answer: 'v2', whyOk: 'Это Voice 2: он тоже слышал колокол и помнит, что тот давно не работает.', whyBad: '«I heard something too» и «hasn’t worked for years» — реплика Voice 2, среднего голоса.' },
    { id: 'c2_6', quote: '“I also heard the bell. Just once. At 8.45.”', answer: 'v3', whyOk: 'Про 8.45 говорит Voice 3, более высокий голос.', whyBad: '«I also heard the bell. Just once. At 8.45» — это Voice 3, не Voice 1. Раньше эта реплика была ошибочно отдана первому голосу.' },
    { id: 'c2_7', quote: '“Maybe it’s just the wind. The storm is strong tonight.”', answer: 'v2', whyOk: 'Идею про ветер предлагает Voice 2, средний голос.', whyBad: '«Maybe it’s just the wind» говорит Voice 2, не тот голос, что нашёл записку (это Voice 3).' },
    { id: 'c2_8', quote: '“Perhaps. But I found a note near the door this morning. It had a strange eye symbol on it.”', answer: 'v3', whyOk: 'Записку с глазом нашёл Voice 3, более высокий голос, и положил её в стол.', whyBad: 'Записку нашёл Voice 3 (более высокий голос), а не Voice 2, который только что говорил про ветер.' },
    { id: 'c2_9', quote: '“Tomorrow? I want that wing closed tonight.”', answer: 'v1', whyOk: 'Voice 1, низкий мужской голос, не хочет ждать до завтра.', whyBad: '«Tomorrow? I want that wing closed tonight» — это снова Voice 1, тот же низкий мужской голос, что хотел закрыть крыло с самого начала.' }
  ],
  C2_VOICES: [
    { id: 'v1', label: 'Voice 1 — lower male' },
    { id: 'v2', label: 'Voice 2 — mid-pitch' },
    { id: 'v3', label: 'Voice 3 — higher voice' }
  ],
  C2_TURN: {
    id: 'c2t',
    prompt: 'When does the talk change from the heating and the cold to strange sounds?',
    options: [
      { id: 'pipes', text: 'When they talk about the pipes being cold.' },
      { id: 'footsteps', text: 'When Voice 1 asks why they hear footsteps at night.' },
      { id: 'home', text: 'When Voice 2 says their head hurts and they want to go home.' },
      { id: 'spring', text: 'When they first say the wing should close until spring.' }
    ],
    answer: 'footsteps',
    whyOk: 'После разговора про отопление и запертые двери Voice 1 спрашивает: «Then why do I hear footsteps?» — и речь переходит к шагам, колоколу и записке.',
    whyBad: 'Поворот — не холод сам по себе, а вопрос Voice 1 про шаги: «Then why do I hear footsteps?»'
  },

  C3: [
    { id: 'c3_1', text: 'The east wing is freezing.', answer: true, whyOk: 'Да: так и сказано в первой реплике.', whyBad: 'В записи прямо: «The east wing is freezing».' },
    { id: 'c3_2', text: 'The heating stopped working three weeks ago.', answer: false, whyOk: 'Верно, это неправда: отопление сломалось three days ago.', whyBad: 'Нет: «stopped working three days ago», не three weeks ago.' },
    { id: 'c3_3', text: 'Voice 3 checked the heating, and the pipes were cold.', answer: true, whyOk: 'Да: «I checked it myself. The pipes are cold».', whyBad: 'Voice 3 сам проверил отопление и говорит, что трубы холодные.' },
    { id: 'c3_4', text: 'The doors of the east wing were open all night.', answer: false, whyOk: 'Верно, это неправда: «the doors were locked».', whyBad: 'Наоборот: двери были locked, поэтому «nobody should be in there».' },
    { id: 'c3_5', text: 'Voice 1 heard footsteps in the east wing yesterday.', answer: true, whyOk: 'Да: «I heard it yesterday, clearly».', whyBad: 'Voice 1 слышал шаги yesterday, clearly.' },
    { id: 'c3_6', text: 'The old bell usually rings at 8.45.', answer: false, whyOk: 'Верно, это неправда: раньше он звонил в 9, а вчера — раньше, в 8.45.', whyBad: '«It used to ring at 9. But last night it rang earlier» — в 8.45. Обычное время было 9.' },
    { id: 'c3_7', text: 'Someone found a note with a strange eye symbol near the door.', answer: true, whyOk: 'Да: записка у двери, на ней strange eye symbol.', whyBad: 'На ленте: «I found a note near the door this morning. It had a strange eye symbol on it».' },
    { id: 'c3_8', text: 'The note was put in a school bag.', answer: false, whyOk: 'Верно, это неправда: «I put it in my desk».', whyBad: 'Записку положили in my desk, не в школьную сумку.' }
  ],
  C3_DED: {
    id: 'c3d',
    prompt: 'What is the best conclusion from the tape?',
    options: [
      { id: 'A', text: 'Nothing strange is happening. It is only a strong storm and a broken heater.' },
      { id: 'B', text: 'Something strange may be happening: they heard footsteps and a bell, and someone found a note with an eye symbol.' },
      { id: 'C', text: 'Professor Voss dropped a brass key at 03:07 and stopped the recorder.' },
      { id: 'D', text: 'The old bell rang at 9 last night, as it always does.' }
    ],
    answer: 'B',
    whyOk: 'Лучший вывод по записи: шаги, колокол в 8.45 и записка с глазом. Буря и сломанное отопление это объясняют не полностью.',
    whyBad: 'Вариант A слишком слаб (есть шаги, колокол и записка). C на записи нет — ни Professor Voss, ни brass key, ни 03:07. D неверно: колокол прозвенел в 8.45, не в 9.'
  },

  C4: [
    { id: 'c4_1', text: 'Footsteps were heard in the east wing at night, although the doors were locked.', category: 'clue' },
    { id: 'c4_2', text: 'The old bell rang at 8.45, even though it has not worked for years.', category: 'clue' },
    { id: 'c4_3', text: 'A note with a strange eye symbol was found near the door.', category: 'clue' },
    { id: 'c4_4', text: 'The note was put in a desk, and they want to look at it carefully.', category: 'clue' },
    { id: 'c4_5', text: 'One voice wants the whole east wing locked tonight, not tomorrow.', category: 'clue' },
    { id: 'c4_6', text: 'One speaker’s head hurts all the time.', category: 'everyday' },
    { id: 'c4_7', text: 'The storm is strong tonight.', category: 'everyday' },
    { id: 'c4_8', text: 'The pipes are cold because the heating stopped three days ago.', category: 'everyday' },
    { id: 'c4_9', text: 'One speaker used to like staying late.', category: 'everyday' }
  ],

  NOTE_BANK: [
    'Voice 1', 'Voice 2', 'the east wing', 'is freezing',
    'the heating stopped', 'three days ago', 'the doors were locked',
    'footsteps', 'a bell at 8.45', 'hasn’t worked for years',
    'a note', 'an eye symbol', 'in a desk', 'closed tonight',
    'must be a brass key', 'at 03:07', 'Professor Voss', 'the recorder stopped'
  ],

  HW1_BANK: ['completely', 'clearly', 'carefully', 'firmly', 'calmly', 'anxiously', 'weekly', 'careful', 'angry', 'loud'],
  HW1: [
    { id: 'hw1_1', before: '“Close it ', after: ',” says Voice 1.', answer: 'completely', whyOk: 'На ленте: «Close it completely».', whyBad: 'Нужно наречие completely — так сказано на записи.' },
    { id: 'hw1_2', before: '“I heard it yesterday, ', after: '.”', answer: 'clearly', whyOk: 'На ленте: «I heard it yesterday, clearly».', whyBad: 'Нужно clearly — это слово с ленты, не weekly и не прилагательное.' },
    { id: 'hw1_3', before: '“We should look at it ', after: ' tomorrow.”', answer: 'carefully', whyOk: 'На ленте: «look at it carefully tomorrow».', whyBad: 'Нужно наречие carefully, не прилагательное careful.' },
    { id: 'hw1_4', before: 'Voice 1 asks about the footsteps ', after: '.', answer: 'anxiously', whyOk: 'Так мы описываем, как звучит вопрос про шаги — встревоженно. Этого слова на ленте нет.', whyBad: 'Anxiously описывает КАК задан вопрос про шаги. Это не слово с ленты.' },
    { id: 'hw1_5', before: '“Maybe it’s just the wind,” Voice 2 says ', after: '.', answer: 'calmly', whyOk: 'Голос предлагает спокойное объяснение. Слова calmly на ленте нет.', whyBad: 'Calmly — как звучит фраза про ветер, не слово с записи.' },
    { id: 'hw1_6', before: '“Nobody should be in there,” Voice 3 says ', after: '.', answer: 'firmly', whyOk: 'Утверждение звучит твёрдо. Слова firmly на ленте нет.', whyBad: 'Firmly описывает тон фразы про запертые двери.' },
    { id: 'hw1_7', before: '“Tomorrow?” Voice 1 answers ', after: '.', answer: 'firmly', whyOk: 'Короткое «Tomorrow?» и «I want that wing closed tonight» звучат твёрдо и резко.', whyBad: 'Здесь снова firmly: Voice 1 не хочет ждать до завтра.' },
    { id: 'hw1_8', before: 'Voice 1 told them to close the east wing until spring, and to close it ', after: '.', answer: 'completely', whyOk: 'Снова слово с ленты: «Close it completely».', whyBad: 'Нужно completely — так Voice 1 говорит о закрытии крыла.' }
  ],

  HW2: [
    { id: 'hw2_1', prompt: 'Why is the east wing so cold?', options: [
      { id: 'a', text: 'The heating stopped working three days ago.' },
      { id: 'b', text: 'Someone opened all the windows for a test.' },
      { id: 'c', text: 'The school closed the wing in October.' }
    ], answer: 'a', whyOk: 'Voice 3: отопление не работает three days ago, трубы холодные.', whyBad: 'Холод из-за отопления, которое сломалось three days ago. Про окна и «sealed since October» на ленте ничего нет.' },
    { id: 'hw2_2', prompt: 'Why does Voice 3 think nobody should be in the east wing?', options: [
      { id: 'a', text: 'The doors were locked.' },
      { id: 'b', text: 'A guard stands at the stairs every night.' },
      { id: 'c', text: 'The wing is full of students.' }
    ], answer: 'a', whyOk: '«The doors were locked. Nobody should be in there».', whyBad: 'Причина — запертые двери, не охрана и не полный класс.' },
    { id: 'hw2_3', prompt: 'Why is the bell strange?', options: [
      { id: 'a', text: 'It hasn’t worked for years, but they heard it.' },
      { id: 'b', text: 'It rings every hour, day and night.' },
      { id: 'c', text: 'A brass key hit the bell at 03:07.' }
    ], answer: 'a', whyOk: 'Старый колокол «hasn’t worked for years», но его слышали.', whyBad: 'Странность в том, что колокол давно не работал. Brass key и 03:07 на этой записи нет.' },
    { id: 'hw2_4', prompt: 'Why is 8.45 important?', options: [
      { id: 'a', text: 'The bell used to ring at 9, but last night it rang earlier, at 8.45.' },
      { id: 'b', text: 'Lessons always start at 8.45.' },
      { id: 'c', text: 'The heating stopped at 8.45 this morning.' }
    ], answer: 'a', whyOk: 'Раньше колокол звонил в 9, вчера — раньше, в 8.45.', whyBad: 'Важно не расписание уроков, а то, что колокол прозвенел раньше обычных 9.' },
    { id: 'hw2_5', prompt: 'Why might it not be only the wind?', options: [
      { id: 'a', text: 'Someone found a note with a strange eye symbol near the door.' },
      { id: 'b', text: 'The storm is strong tonight, so the wind is enough.' },
      { id: 'c', text: 'Voice 2’s head hurts all the time.' }
    ], answer: 'a', whyOk: 'После идеи про ветер появляется записка с символом глаза — это уже не просто буря.', whyBad: 'Буря и головная боль не объясняют записку с глазом у двери.' },
    { id: 'hw2_6', prompt: 'Why does Voice 1 not want to wait until tomorrow?', options: [
      { id: 'a', text: 'They want the east wing closed tonight.' },
      { id: 'b', text: 'They have a train to catch at 9.' },
      { id: 'c', text: 'They forgot the note in the library.' }
    ], answer: 'a', whyOk: '«Tomorrow? I want that wing closed tonight».', whyBad: 'Причина на ленте одна: крыло нужно закрыть tonight.' },
    { id: 'hw2_7', prompt: 'Where is the note now?', options: [
      { id: 'a', text: 'In a desk.' },
      { id: 'b', text: 'On the frosted window.' },
      { id: 'c', text: 'Inside the frozen cassette.' }
    ], answer: 'a', whyOk: '«I put it in my desk».', whyBad: 'Записку положили in my desk, не на стекло и не в кассету.' },
    { id: 'hw2_8', prompt: 'What do they want to do with the note?', options: [
      { id: 'a', text: 'Look at it carefully tomorrow — but Voice 1 also wants the wing closed tonight.' },
      { id: 'b', text: 'Burn it before midnight.' },
      { id: 'c', text: 'Send it to Professor Voss.' }
    ], answer: 'a', whyOk: '«We should look at it carefully tomorrow». А Voice 1 отвечает: закрыть крыло tonight.', whyBad: 'На ленте нет ни «сжечь», ни Professor Voss — только посмотреть carefully tomorrow и спор про tonight.' }
  ],

  HW3: [
    { id: 'hw3_1', text: 'Someone walked in the east wing at night, but the doors were locked.', category: 'important' },
    { id: 'hw3_2', text: 'A bell that has not worked for years rang once at 8.45.', category: 'important' },
    { id: 'hw3_3', text: 'A note with a strange eye symbol was found near the door this morning.', category: 'important' },
    { id: 'hw3_4', text: 'The note is in a desk now.', category: 'important' },
    { id: 'hw3_5', text: 'One speaker wants the east wing locked tonight and not opened until spring.', category: 'important' },
    { id: 'hw3_6', text: 'One speaker has a headache all the time.', category: 'notImportant' },
    { id: 'hw3_7', text: 'The storm outside is strong tonight.', category: 'notImportant' },
    { id: 'hw3_8', text: 'One speaker used to enjoy staying at school late.', category: 'notImportant' },
    { id: 'hw3_9', text: 'The pipes in the east wing feel cold.', category: 'notImportant' },
    { id: 'hw3_10', text: 'One speaker just wants to go home.', category: 'notImportant' }
  ],

  HW4: [
    {
      id: 's1',
      title: 'Sentence 1 — the cold wing',
      correctOrder: ['Three people talked about', 'the freezing east wing,', 'where the heating had stopped', 'three days ago.'],
      distractors: ['Two people talked about', 'a brass key at 03:07', 'Professor Voss’s office']
    },
    {
      id: 's2',
      title: 'Sentence 2 — the strange signs',
      correctOrder: ['They heard footsteps and a bell at 8.45,', 'and someone found a note', 'with a strange eye symbol', 'near the door.'],
      distractors: ['and the recorder was stopped', 'on the frosted glass at 03:07']
    }
  ]
};
