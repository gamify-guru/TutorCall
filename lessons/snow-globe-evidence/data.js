/* Snow Globe Evidence — lesson data. Keys live here; teacher.html and ANSWER_KEY.md are generated from this file. */
window.SGE = {
  SLUG: 'snow-globe-evidence',
  STORAGE: 'tutorcall-snow-globe-evidence-v1',
  SCHEMA: 1,
  CODE: 'SGE-SIX-STARS',
  TITLE: "The Detective’s Secret Report: Water Facts",
  SUBTITLE: 'The Snow Globe Evidence',

  warmupItems: [
    {id:'plastic', item:'a light plastic Christmas bauble', place:'in water',
      results:['it floats','it sinks','it freezes'], correctResult:'it floats',
      reasons:['it is less dense than water','it is made of heavy glass','the water is colder than ice'],
      correctReason:'it is less dense than water',
      whyWrongResult:'Подумай, что делает лёгкий пластик в воде: он не тонет и не превращается в лёд.',
      whyWrongReason:'Причина — плотность. Пластик легче воды, поэтому игрушка плавает.'},
    {id:'glass', item:'a heavy glass bauble', place:'in water',
      results:['it sinks','it floats','it melts'], correctResult:'it sinks',
      reasons:['it is denser than water','it contains a lot of air','the water turns into cocoa'],
      correctReason:'it is denser than water',
      whyWrongResult:'Тяжёлая стеклянная игрушка в воде не плавает и не тает — она тонет.',
      whyWrongReason:'Стекло плотнее воды, поэтому шар идёт ко дну.'},
    {id:'ice', item:'a piece of ice from the tree', place:'on a warm table',
      results:['it melts','it floats','it becomes glass'], correctResult:'it melts',
      reasons:['the warm table gives it heat','it is less dense than water','the table absorbs all the cold'],
      correctReason:'the warm table gives it heat',
      whyWrongResult:'На тёплом столе лёд не плавает и не становится стеклом — он тает.',
      whyWrongReason:'Тепло со стола переходит в лёд, и лёд тает.'},
    {id:'marshmallow', item:'a marshmallow', place:'in hot cocoa',
      results:['it floats at first and then gets soft','it sinks immediately and stays hard','it turns into ice'],
      correctResult:'it floats at first and then gets soft',
      reasons:['it is full of air and absorbs the cocoa','it is denser than metal','the cocoa freezes it'],
      correctReason:'it is full of air and absorbs the cocoa',
      whyWrongResult:'Маршмеллоу сначала держится на поверхности, а потом размягчается — он не тонет сразу и не становится льдом.',
      whyWrongReason:'Внутри много воздуха, поэтому он сначала плавает, а какао его размягчает.'},
    {id:'boat', item:"Santa’s empty paper boat", place:'in water',
      results:['it floats','it sinks immediately','it melts'], correctResult:'it floats',
      reasons:['it is light and its shape traps air','it is made of heavy glass','the water becomes sugar'],
      correctReason:'it is light and its shape traps air',
      whyWrongResult:'Пустая бумажная лодка лёгкая: она плавает, а не тонет и не тает.',
      whyWrongReason:'Лодка лёгкая, а её форма удерживает воздух.'},
    {id:'fullboat', item:'a paper boat with cocoa poured into it', place:'in water',
      results:['it sinks','it floats higher','it turns into ice'], correctResult:'it sinks',
      reasons:['it becomes heavy and fills with liquid','it traps more air than before','paper never gets wet'],
      correctReason:'it becomes heavy and fills with liquid',
      whyWrongResult:'Когда в лодку налили какао, она стала тяжёлой и тонет.',
      whyWrongReason:'Жидкость заполняет лодку, она тяжелеет и идёт ко дну.'},
    {id:'snowflake', item:'a snowflake', place:'in a warm room',
      results:['it melts','it floats forever','it becomes a bauble'], correctResult:'it melts',
      reasons:['the air temperature is above freezing','the room has no gravity','snow is made of glass'],
      correctReason:'the air temperature is above freezing',
      whyWrongResult:'В тёплой комнате снежинка тает — она не плавает вечно и не становится игрушкой.',
      whyWrongReason:'Если в комнате теплее 0 °C, снег всегда тает.'},
    {id:'gingerbread', item:'a piece of gingerbread', place:'in milk',
      results:['it gets soft and sinks','it stays hard and dry','it freezes the milk'],
      correctResult:'it gets soft and sinks',
      reasons:['it absorbs the milk and becomes heavy','it is made of light plastic','milk removes all its weight'],
      correctReason:'it absorbs the milk and becomes heavy',
      whyWrongResult:'Пряник в молоке размокает и тонет, а не остаётся сухим и не морозит молоко.',
      whyWrongReason:'Пряник впитывает молоко, становится тяжёлым и опускается.'}
  ],

  customBank: {
    starters:['If you put','If you leave','If you heat'],
    objects:['a candy cane','a chocolate bell','a paper snowflake','a wax candle','a sugar decoration','a metal bell'],
    places:['in hot cocoa','near the fireplace','in warm water','on a warm table'],
    results:['it melts','it dissolves','it gets soft','it sinks','it floats','it will melt','it melted'],
    resultDistractors:['it will melt','it melted'],
    reasons:['because it is made of sugar','because the heat is above freezing','because it absorbs the liquid and becomes heavy','because wax melts in heat','because it is denser than the liquid','because it will be hot']
  },

  reflectionBanks: {
    r1:['A heavy glass bauble','A metal bell','A stone decoration','A light plastic bauble','A paper snowflake',
        'always sinks in water','always floats in water','always melts in water',
        'because it is denser than water','because it is full of air','because the water is magic'],
    r2:['If you put a marshmallow in hot cocoa','If you put a sponge cake in tea','If you put a cracker in soup',
        'it floats at first, but then it sinks','it sinks immediately and stays hard','it turns into ice',
        'because it is full of air and then absorbs the liquid','because it is made of metal','because the drink freezes it']
  },

  settleItems: [
    {id:'bath', chart:'water', source:'Bath · 80 l', before:'A bath uses', after:'litres of water.',
      answers:['80'], fact:'A bath uses 80 litres of water.', hint:'Посмотри на самый высокий синий столбик: восемь десятков.',
      options:['80','12','30–34','60–80','100'], why:'На диаграмме у ванны подписано 80 litres — это самый высокий столбик.'},
    {id:'shower', chart:'water', source:'Shower · 30–34 l', before:'A shower uses', after:'litres of water.',
      answers:['30–34','30-34','30 34','30 to 34'], fact:'A shower uses 30–34 litres of water.', hint:'Диапазон начинается с 30 и заканчивается 34.',
      options:['30–34','80','12','60–80','34–30'], why:'У душа на диаграмме диапазон 30–34 litres, меньше, чем у ванны.'},
    {id:'dishwasher', chart:'water', source:'Dishwasher · about 12 l', before:'A dishwasher uses about', after:'litres of water.',
      answers:['12'], fact:'A dishwasher uses about 12 litres of water.', hint:'Это самый короткий столбик: двенадцать.',
      options:['12','80','20','30–34','60–80'], why:'Посудомойка — самый короткий столбик, около 12 litres.'},
    {id:'washing', chart:'water', source:'Washing machine · 60–80 l', before:'A washing machine uses', after:'litres of water.',
      answers:['60–80','60-80','60 80','60 to 80'], fact:'A washing machine uses 60–80 litres of water.', hint:'Диапазон от шестидесяти до восьмидесяти.',
      options:['60–80','80','12','50–60','30–34'], why:'У стиральной машины диапазон 60–80 litres, не одно число.'},
    {id:'china', chart:'river', source:'Location · China', before:'The Yangtze is in', after:'.',
      answers:['china'], fact:'The Yangtze is in China.', hint:'На карте есть подпись CHINA.',
      options:['China','India','Japan','Asia','Tibet'], why:'Река нарисована на карте Китая — подпись CHINA.'},
    {id:'length', chart:'river', source:'Length · about 6,300 km', before:'The Yangtze is about', after:'kilometres long.',
      answers:['6300','6,300','6 300'], fact:'The Yangtze is about 6,300 kilometres long.', hint:'Шесть тысяч триста.',
      options:['6,300','3,600','6,000','630','1,300'], why:'На карте длина подписана ≈6,300 km.'},
    {id:'asia', chart:'river', source:'Rank · longest in Asia', before:'The Yangtze is the longest river in', after:'.',
      answers:['asia'], fact:'The Yangtze is the longest river in Asia.', hint:'Китай находится на этом континенте.',
      options:['Asia','Africa','Europe','China','America'], why:'Янцзы — самая длинная река в Азии, а не «в Китае» как континенте.'},
    {id:'mouth', chart:'river', source:'Mouth · East China Sea', before:'The Yangtze flows into the', after:'.',
      answers:['east china sea'], fact:'The Yangtze flows into the East China Sea.', hint:'Проследи реку на восток, к устью: East … Sea.',
      options:['East China Sea','Indian Ocean','South China Sea','Pacific Ocean','Yellow River'], why:'Река течёт на восток и впадает в East China Sea, не в Indian Ocean.'}
  ],

  evidenceItems: [
    {id:'e1', topic:'Water', statement:'A bath uses 80 litres of water.', answer:true,
      explain:'True. The bath column is labelled 80 litres.', why:'На столбике ванны стоит 80 litres.'},
    {id:'e2', topic:'Water', statement:'A shower uses more water than a bath.', answer:false,
      explain:'False. A shower uses 30–34 litres, but a bath uses 80 litres.', why:'Душ расходует 30–34 литра, ванна — 80. Душ использует меньше, а не больше.'},
    {id:'e3', topic:'Water', statement:'A dishwasher uses about 12 litres of water.', answer:true,
      explain:'True. “About” is appropriate because the diagram uses ≈12 litres.', why:'На диаграмме ≈12 litres, слово about здесь как раз подходит.'},
    {id:'e4', topic:'Water', statement:'A washing machine always uses exactly 60 litres.', answer:false,
      explain:'False. The diagram gives a range: 60–80 litres, not exactly 60.', why:'Стиральная машина использует 60–80 литров, не ровно 60.'},
    {id:'e5', topic:'Yangtze', statement:'The Yangtze is in China.', answer:true,
      explain:'True. The river is shown on the map of China.', why:'Река показана на карте Китая.'},
    {id:'e6', topic:'Yangtze', statement:'The Yangtze is about 6,300 kilometres long.', answer:true,
      explain:'True. The length marker on the map says about 6,300 km.', why:'На карте длина подписана about 6,300 km.'},
    {id:'e7', topic:'Yangtze', statement:'The Yangtze flows into the Indian Ocean.', answer:false,
      explain:'False. Follow the course east: it flows into the East China Sea.', why:'Янцзы впадает в East China Sea, а не в Indian Ocean.'},
    {id:'e8', topic:'Yangtze', statement:'There are no cities along the Yangtze.', answer:false,
      explain:'False. The gold city markers show many cities along the river.', why:'Золотые точки на карте — города вдоль реки.'}
  ],

  reportSentences: {
    water:[
      'This factual report shows how much water four household activities use.',
      'A bath uses 80 litres of water.',
      'A shower uses 30–34 litres of water.',
      'A dishwasher uses about 12 litres of water.',
      'A washing machine uses 60–80 litres of water.',
      'A bath uses more water than a shower.',
      'A dishwasher uses less water than a washing machine.',
      'In conclusion, the diagram shows large differences in household water use.'
    ],
    river:[
      'This factual report presents information about the Yangtze River.',
      'The Yangtze is in China.',
      'It starts on the Tibetan Plateau.',
      'It is about 6,300 kilometres long.',
      'It is the longest river in Asia.',
      'There are many large cities along the river.',
      'It flows into the East China Sea.',
      'In conclusion, the Yangtze is a major river with a long course across China.'
    ]
  },
  reportDistractors: {
    water:[
      'I think baths are terrible.',
      'A shower uses more water than a bath.',
      'My favourite machine is beautiful.'
    ],
    river:[
      'The Yangtze flows into the Indian Ocean.',
      'I believe this is the most beautiful river.',
      'There are no cities along the Yangtze.'
    ]
  },

  writeBank: [
    'This factual report shows how much water four household activities use.',
    'This factual report presents information about the Yangtze River.',
    'A bath uses 80 litres of water.',
    'A shower uses 30–34 litres of water.',
    'A dishwasher uses about 12 litres of water.',
    'A washing machine uses 60–80 litres of water.',
    'A bath uses more water than a shower.',
    'A dishwasher uses less water than a washing machine.',
    'The Yangtze is in China.',
    'It starts on the Tibetan Plateau.',
    'It is about 6,300 kilometres long.',
    'It is the longest river in Asia.',
    'There are many large cities along the river.',
    'It flows into the East China Sea.',
    'In conclusion, the diagram shows large differences in household water use.',
    'In conclusion, the Yangtze is a major river with a long course across China.',
    'I think baths are terrible.',
    'My favourite river is beautiful.',
    'A shower uses more water than a bath.',
    'The Yangtze flows into the Indian Ocean.'
  ],
  writeOpinion: ['I think baths are terrible.','My favourite river is beautiful.','I love dishwashers.','This river is terrible.'],
  writeFalse: ['A shower uses more water than a bath.','The Yangtze flows into the Indian Ocean.','A washing machine always uses exactly 60 litres.','There are no cities along the Yangtze.'],

  verifyItems: [
    {id:'bath', chart:'water', source:'bath', fact:'A bath uses 80 litres of water.', label:'Bath column'},
    {id:'shower', chart:'water', source:'shower', fact:'A shower uses 30–34 litres of water.', label:'Shower column'},
    {id:'dishwasher', chart:'water', source:'dishwasher', fact:'A dishwasher uses about 12 litres of water.', label:'Dishwasher column'},
    {id:'washing', chart:'water', source:'washing', fact:'A washing machine uses 60–80 litres of water.', label:'Washing machine column'},
    {id:'china', chart:'river', source:'location', fact:'The Yangtze is in China.', label:'Country label'},
    {id:'length', chart:'river', source:'length', fact:'The Yangtze is about 6,300 kilometres long.', label:'Length marker'},
    {id:'start', chart:'river', source:'start', fact:'The Yangtze starts on the Tibetan Plateau.', label:'Source marker', bonus:true},
    {id:'sea', chart:'river', source:'sea', fact:'The Yangtze flows into the East China Sea.', label:'Mouth marker', bonus:true}
  ],

  hw1: [
    {id:'h1', statement:'A bath uses 80 litres of water.', answer:'fact', why:'Это можно проверить по диаграмме: у ванны 80 litres.'},
    {id:'h2', statement:'I think showers are nicer than baths.', answer:'opinion', why:'Nicer — это мнение, на диаграмме такого нет.'},
    {id:'h3', statement:'The Yangtze is about 6,300 kilometres long.', answer:'fact', why:'Длина подписана на карте: about 6,300 km.'},
    {id:'h4', statement:'The East China Sea is my favourite place.', answer:'opinion', why:'Favourite — личное мнение, не факт из отчёта.'},
    {id:'h5', statement:'A dishwasher uses about 12 litres of water.', answer:'fact', why:'Это данные диаграммы: ≈12 litres.'},
    {id:'h6', statement:'A washing machine uses 60–80 litres of water.', answer:'fact', why:'На диаграмме дан диапазон 60–80 litres.'},
    {id:'h7', statement:'Beautiful rivers are always in China.', answer:'opinion', why:'Beautiful и always в таком смысле — оценка, не улика с карты.'},
    {id:'h8', statement:'The Yangtze flows into the East China Sea.', answer:'fact', why:'Устье реки на карте — East China Sea.'}
  ],

  hw2: [
    {id:'z1', prompt:'If you heat a chocolate coin, it _____ because the temperature rises.',
      options:['melts','will melt','melted','is melting'], answer:'melts',
      why:'В Zero Conditional после if нужен Present Simple: it melts, не will melt.'},
    {id:'z2', prompt:'If you put a metal bell in water, it _____ because it is denser than water.',
      options:['sinks','will sink','sank','is going to sink'], answer:'sinks',
      why:'Это всегда так: Present Simple sinks, без will.'},
    {id:'z3', prompt:'If you leave a wax candle near a fire, it _____ because the heat melts the wax.',
      options:['gets soft','will get soft','got soft','is getting soft'], answer:'gets soft',
      why:'Результат, который происходит всегда, — gets soft.'},
    {id:'z4', prompt:'If you put ice in a warm room, it _____ because the air is above freezing.',
      options:['melts','will melts','melt','will melted'], answer:'melts',
      why:'После it глагол с -s: it melts. Will здесь не нужен.'},
    {id:'z5', prompt:'If you pour cocoa into a paper boat, it _____ because it becomes heavy.',
      options:['sinks','will sink','sink','is sink'], answer:'sinks',
      why:'Present Simple: it sinks. Will в Zero Conditional не ставим.'},
    {id:'z6', prompt:'If you put a sugar decoration in tea, it _____ because sugar dissolves in liquid.',
      options:['dissolves','will dissolve','dissolved','is dissolve'], answer:'dissolves',
      why:'Закон природы описываем так: it dissolves.'},
    {id:'z7', prompt:'If you drop a plastic bauble in water, it _____ because it is less dense than water.',
      options:['floats','will float','floated','floating'], answer:'floats',
      why:'Всегда правда: it floats, без will.'},
    {id:'z8', prompt:'If you put gingerbread in milk, it _____ because it absorbs the milk.',
      options:['gets soft and sinks','will get soft and sink','got soft and sank','is get soft'], answer:'gets soft and sinks',
      why:'Оба глагола в Present Simple: gets soft and sinks.'}
  ],

  hw3: {
    correctOrder:[
      'I investigated the snow globes in the museum window.',
      'I found facts about water use at home and about the Yangtze River.',
      'I confirmed the numbers and the map labels with the diagrams.',
      'In conclusion, the evidence is clear and ready for the report.'
    ],
    distractors:[
      'I think the globes are beautiful and magical.',
      'I will confirm the facts tomorrow if I have time.'
    ]
  }
};
