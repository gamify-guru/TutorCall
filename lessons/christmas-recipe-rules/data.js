/* The Christmas Recipe Rules — lesson data (Zero Conditional: If / When + Present Simple, Present Simple) */
window.LESSON = {
  key: "tutorcall-christmas-recipe-rules-v1",
  code: "PIE-RULES-24",
  missions: [
    { id:"m1", num:1, place:"The Attic Map", placeRu:"Чердак и старая карта", title:"Six little doors", door:"ATTIC",
      image:"images/m1-attic.webp", alt:"Alex и Nora на чердаке смотрят на старую карту с деревянными дверцами, Biscuit нюхает пустую шкатулку", caption:"The attic, 24 December · the map with six wooden doors",
      story:["It is the 24th of December, and the snow is falling again. Alex and Nora are back at Grandma Clara's house for the winter holidays. This year there is a special job: they are going to bake the family Christmas pie themselves.","Grandma smiles and says: “If you follow the rules, the pie is perfect. If you don't, it burns.” Upstairs, on the attic wall, there is an old map with six little wooden doors. Biscuit sniffs an empty wooden box under the map and finds a yellow card: “Open every door. Read every rule. The pie is waiting.”"],
      note:{ text:"Let's go! We don't have much time!", ru:"Погнали! У нас совсем нет времени!", who:"Alex" } },
    { id:"m2", num:2, place:"Grandma's Recipe Card", placeRu:"Карточка с правилами", title:"Alex makes seven mistakes", door:"RULES",
      image:"images/m2-recipe-card.webp", alt:"Старая жёлтая карточка с рецептами на деревянном столе, вокруг имбирное печенье, патока и корица", caption:"Grandpa's recipe card · yellow paper, brown ink, small hearts",
      story:["The first door opens onto Grandma's old recipe card. The paper is yellow, and the writing is small and brown. Alex reads it fast and shouts: “If you will heat the sugar, it will caramelise!”","Nora shakes her head. “Wait a minute! A rule is not a promise about tomorrow. A rule is always true, so we don't use will here.” Grandma Clara comes in with a cup of tea: “Think carefully — the answer is closer than you think.” On the card there are seven sentences with mistakes. Grandma never crosses them out; she only draws a small heart next to them."],
      note:{ text:"A rule is always true, so we say heat, not will heat.", ru:"Правило всегда верно, поэтому говорим heat, а не will heat.", who:"Nora" } },
    { id:"m3", num:3, place:"The Frozen Pond", placeRu:"Замёрзший пруд", title:"What happens if…?", door:"POND",
      image:"images/m3-pond.webp", alt:"Заснеженный замёрзший пруд, Alex и Nora разглядывают следы, Biscuit тащит записку из снега", caption:"The pond · tracks in the snow and a note under the ice",
      story:["Outside, the world is white and quiet. The children walk down to the frozen pond because the second door shows a blue snowflake and a small paper boat. Biscuit runs first and stops near the ice.","“Look!” says Nora. “There are tracks in the snow, and there is something under the ice.” Alex laughs: “If we stand here, we freeze!” Then the dog pulls a small folded note out of the snow with his teeth. The note is a question card: “What happens if you leave the pie in the oven for an hour?” The answer is on the other side, but it is hidden under the snow too."],
      note:{ text:"What happens if you ask a question about a rule?", ru:"Что будет, если задать вопрос о правиле?", who:"Nora" } },
    { id:"m4", num:4, place:"The Gingerbread Kitchen", placeRu:"Пекарня", title:"Two halves of one rule", door:"DOUGH",
      image:"images/m4-kitchen.webp", alt:"Тёплая кухня с имбирным печеньем: Alex тянется к пряникам, Nora читает карточку, Biscuit нюхает печенье", caption:"The kitchen · ginger, molasses and a tray of star cookies",
      story:["Warm air, sugar and ginger — the kitchen is ready. The third door takes them to the gingerbread table. Trays of cookies are everywhere, and Alex is already eating.","“Careful!” says Nora. “If you eat the decoration, the pie has no decoration.” She reads from the next card: “Match the two halves. If a rule has two halves, both halves are in the Present Simple.” Biscuit sits near the oven and waits. Outside the window the snow is falling, and the warm light makes the flour look like gold. Alex finally washes his hands and takes the big mixing bowl."],
      note:{ text:"If I wash my hands, the dough is clean. Right?", ru:"Если я мою руки, тесто чистое. Верно?", who:"Alex" } },
    { id:"m5", num:5, place:"The Old Library", placeRu:"Библиотека", title:"Facts, rules and tomorrow", door:"FACTS",
      image:"images/m5-library.webp", alt:"Nora читает старую открытую книгу в библиотеке, рядом Alex и сидящий Biscuit, тёплый свет и снежное окно", caption:"Grandma's library · “Facts and Rules of the Kitchen”, green cover",
      story:["The fifth door opens into the library, where Grandma keeps all her old books. On the big table there is a heavy green book: “Facts and Rules of the Kitchen”. Nora reads carefully.","“Some sentences are always true: if you heat ice, it melts. But some sentences are only about tomorrow: if Alex bakes the pie, everyone will be happy.” Alex is quiet for once. “So the Zero Conditional is for facts and rules,” he says, “and the First Conditional is for a real possibility.” Biscuit puts his head on Nora's shoe. “Correct,” says Grandma from the doorway."],
      note:{ text:"Zero is for the world. First is for tomorrow.", ru:"Zero — про мир вокруг. First — про завтра.", who:"Grandma Clara" } },
    { id:"m6", num:6, place:"Grandma Clara's Kitchen", placeRu:"Секрет бабушки", title:"Write the rules yourself", door:"PIE",
      image:"images/m6-grandma.webp", alt:"Grandma Clara показывает карточку с рецептами Alex и Nora на тёплой кухне, Biscuit рядом", caption:"Five o'clock · the last rules are still missing",
      story:["The last door is in the kitchen, and Grandma Clara is already standing there. “Some rules are missing,” she says. “A pie needs rules from the baker, not only from the book.”","Nora takes her notebook, and Alex takes the big wooden spoon. “Write them together,” says Grandma. “If it is a real rule, use the Present Simple twice.” The clock says five o'clock. The dough is ready, the oven is hot, and the whole house smells of ginger and orange. Somewhere upstairs, Biscuit is barking at the map: the last door is open."],
      note:{ text:"The best rules are short. One condition, one result.", ru:"Лучшие правила короткие. Одно условие — один результат.", who:"Grandma Clara" } }
  ],
  /* M1 — tap every word of the condition (If / When part). from..to = token indexes of the condition, inclusive */
  m1: [
    { tokens:["If","you","heat","the","butter,","it","melts."], from:0, to:4, ru:"Если нагреть масло, оно тает." },
    { tokens:["When","the","oven","is","hot,","the","pie","bakes","quickly."], from:0, to:4, ru:"Когда духовка горячая, пирог печётся быстро." },
    { tokens:["Ice","melts","when","the","temperature","is","above","zero."], from:2, to:7, ru:"Лёд тает, когда температура выше нуля." },
    { tokens:["If","Biscuit","smells","cookies,","he","runs","to","the","kitchen."], from:0, to:3, ru:"Если Biscuit чует печенье, он бежит на кухню." },
    { tokens:["The","dough","rises","when","the","kitchen","is","warm."], from:3, to:7, ru:"Тесто поднимается, когда на кухне тепло." },
    { tokens:["When","Grandma","bakes","a","pie,","the","house","smells","of","ginger."], from:0, to:4, ru:"Когда бабушка печёт пирог, в доме пахнет имбирём." },
    { tokens:["We","wear","warm","boots","if","it","snows."], from:4, to:6, ru:"Мы надеваем тёплые ботинки, если идёт снег." }
  ],
  /* M2 — Alex's mistakes: choose the correct form */
  m2: [
    { a:"If you ", b:" the sugar, it caramelises.", ok:"heat", opts:["heat","will heat","heated"], why:{ "will heat":"Zero Conditional не использует will: в условии с if — Present Simple.", "heated":"heated — прошедшее время. Правило верно всегда → Present Simple: heat." } },
    { a:"If the butter is cold, the dough ", b:" crumbly.", ok:"is", opts:["is","will be","are"], why:{ "will be":"Правило всегда верно → Present Simple без will: the dough is.", "are":"the dough — одно тесто (it), значит is, а не are." } },
    { a:"When you don't stir the molasses, it ", b:" at the bottom of the pan.", ok:"burns", opts:["burns","will burn","burn"], why:{ "will burn":"Факт о патоке → Present Simple, без will.", "burn":"it (патока) = he / she / it → глагол с -s: burns." } },
    { a:"If Nora ", b:" the recipe twice, she remembers it.", ok:"reads", opts:["reads","will read","read"], why:{ "will read":"В части с if will не ставим никогда — только Present Simple.", "read":"Nora = she → в Present Simple глагол с -s: reads." } },
    { a:"When we open the oven door, the kitchen ", b:" warm.", ok:"gets", opts:["gets","will get","get"], why:{ "will get":"Это происходит всегда → Present Simple, без will.", "get":"the kitchen = it → gets (с -s)." } },
    { a:"If Alex ", b:" his hands, the dough stays clean.", ok:"washes", opts:["washes","will wash","washs"], why:{ "will wash":"Zero Conditional: в условии Present Simple, will не нужен.", "washs":"После -sh добавляем -es: wash → washes." } },
    { a:"Biscuit ", b:" when he hears the oven timer.", ok:"barks", opts:["barks","will bark","bark"], why:{ "will bark":"Так бывает каждый раз → Present Simple: Biscuit barks.", "bark":"Biscuit = he → barks (с -s)." } }
  ],
  /* M3 — What happens if…? choose the answer */
  m3: [
    { q:"What happens if you leave the pie in the oven for an hour?", note:"Grandma's kitchen rule", ok:"It burns.", opts:["It burns.","It will burn last Saturday.","It is burns."], why:{ "It will burn last Saturday.":"will и last Saturday не сочетаются, а правило — это Present Simple: It burns.", "It is burns.":"is и burns вместе не ставим: в Present Simple просто It burns." } },
    { q:"What happens if you put water in the freezer?", note:"a fact about water", ok:"It turns into ice.", opts:["It turns into ice.","It turning into ice.","It will turn into ice yesterday."], why:{ "It turning into ice.":"Форма с -ing без is — не предложение. Факт: It turns into ice.", "It will turn into ice yesterday.":"will + yesterday — невозможная пара. Факт → Present Simple." } },
    { q:"What happens if the kitchen is very cold?", note:"a fact about dough", ok:"The dough rises slowly.", opts:["The dough rises slowly.","The dough will rose slowly.","The dough rises very fast."], why:{ "The dough will rose slowly.":"will + rose — невозможная пара. Нужно Present Simple: rises.", "The dough rises very fast.":"Форма верная, но смысл нет: в холоде тесто поднимается медленно." } },
    { q:"What happens if Biscuit eats too many cookies?", note:"a fact about dogs", ok:"He feels sick.", opts:["He feels sick.","He feel sick.","He is feels sick."], why:{ "He feel sick.":"He = he / she / it → feels (с -s).", "He is feels sick.":"is и feels вместе не ставим: He feels sick." } },
    { q:"What happens if you mix red and white icing?", note:"a fact about colours", ok:"You get pink icing.", opts:["You get pink icing.","You gets pink icing.","You will got pink icing."], why:{ "You gets pink icing.":"you → глагол без -s: you get.", "You will got pink icing.":"will + got — так нельзя. Факт → Present Simple: You get." } },
    { q:"What happens when it snows all night?", note:"a winter fact", ok:"The roads are white in the morning.", opts:["The roads are white in the morning.","The roads is white in the morning.","The roads was white in the morning."], why:{ "The roads is white in the morning.":"the roads — их много (they) → are.", "The roads was white in the morning.":"was — прошедшее время. Факт → Present Simple: are." } },
    { q:"What happens if Grandma forgets the sugar?", note:"Grandma's kitchen rule", ok:"The pie isn't sweet.", opts:["The pie isn't sweet.","The pie don't sweet.","The pie aren't sweet."], why:{ "The pie don't sweet.":"sweet — прилагательное, нужен глагол be: The pie isn't sweet.", "The pie aren't sweet.":"the pie — один пирог (it) → isn't." } }
  ],
  /* M4 — match halves (one extra right half is a distractor) */
  m4: {
    pairs: [
      { l:"If you mix flour and butter,", r:"the dough is ready." },
      { l:"When the dough is warm,", r:"it rises faster." },
      { l:"If you add too much salt,", r:"the pie is not sweet." },
      { l:"When Biscuit is near the table,", r:"the cookies disappear." },
      { l:"If you open the window in winter,", r:"the kitchen gets cold." },
      { l:"When Nora reads a recipe,", r:"she makes notes in her notebook." },
      { l:"If we forget the timer,", r:"the pie burns." }
    ],
    extra: "the dough will be ready tomorrow.",
    extraWhy: "Здесь will и tomorrow — это First Conditional (про завтра). Правило на кухне — Present Simple в обеих частях. Эта карточка лишняя."
  },
  /* M5 — Zero or First? */
  m5: [
    { q:"This is a general fact about ice. Choose the correct sentence.", note:"always true", ok:"If you heat ice, it melts.", opts:["If you heat ice, it melts.","If you heat ice, it will melt.","If you will heat ice, it melts."], kind:"Zero",
      why:{ "If you heat ice, it will melt.":"Факт о льде верен всегда → Zero Conditional, без will.", "If you will heat ice, it melts.":"В части с if will не бывает ни в Zero, ни в First." } },
    { q:"Tomorrow is Christmas Eve and Alex wants to bake the pie. Choose the correct sentence.", note:"a real possibility tomorrow", ok:"If Alex bakes the pie, everyone will be happy.", opts:["If Alex bakes the pie, everyone will be happy.","If Alex bakes the pie, everyone is happy.","If Alex will bake the pie, everyone will be happy."], kind:"First",
      why:{ "If Alex bakes the pie, everyone is happy.":"Это про завтра, реальная возможность → First Conditional: will be happy.", "If Alex will bake the pie, everyone will be happy.":"В части с if will не ставим: If Alex bakes…" } },
    { q:"Grandma's kitchen rule about the oven. Choose the correct sentence.", note:"a rule in the kitchen", ok:"If the oven is hot, the pie bakes in 40 minutes.", opts:["If the oven is hot, the pie bakes in 40 minutes.","If the oven is hot, the pie will bake in 40 minutes.","If the oven will be hot, the pie bakes in 40 minutes."], kind:"Zero",
      why:{ "If the oven is hot, the pie will bake in 40 minutes.":"Кухонное правило верно всегда → Zero Conditional: the pie bakes.", "If the oven will be hot, the pie bakes in 40 minutes.":"В части с if will не бывает: If the oven is hot." } },
    { q:"A fact about plants. Choose the correct sentence.", note:"always true", ok:"Plants die if they don't get water.", opts:["Plants die if they don't get water.","Plants will die if they don't get water yesterday.","Plants die if they won't get water."], kind:"Zero",
      why:{ "Plants will die if they don't get water yesterday.":"will + yesterday — невозможно. Факт о растениях → Present Simple: Plants die.", "Plants die if they won't get water.":"В части с if will (won't) не ставим: if they don't get water." } },
    { q:"Nora looks at the sky tonight. She makes a plan for tomorrow. Choose the correct sentence.", note:"a plan for tomorrow", ok:"If it snows tonight, we will build a snowman tomorrow.", opts:["If it snows tonight, we will build a snowman tomorrow.","If it snows tonight, we build a snowman tomorrow.","If it will snow tonight, we will build a snowman tomorrow."], kind:"First",
      why:{ "If it snows tonight, we build a snowman tomorrow.":"Речь про один конкретный завтрашний день → First Conditional: we will build.", "If it will snow tonight, we will build a snowman tomorrow.":"В части с if will не ставим: If it snows tonight." } },
    { q:"Biscuit does this every time. Choose the correct sentence.", note:"always true", ok:"When Biscuit hears the doorbell, he barks.", opts:["When Biscuit hears the doorbell, he barks.","When Biscuit hears the doorbell, he barked.","When Biscuit hear the doorbell, he barks."], kind:"Zero",
      why:{ "When Biscuit hears the doorbell, he barked.":"barked — прошедшее время. То, что бывает всегда, → Present Simple: he barks.", "When Biscuit hear the doorbell, he barks.":"Biscuit = he → hears (с -s)." } },
    { q:"A science fact about water. Choose the correct sentence.", note:"always true", ok:"Water boils if you heat it to 100 degrees.", opts:["Water boils if you heat it to 100 degrees.","Water boil if you heat it to 100 degrees.","Water boils if you will heat it to 100 degrees."], kind:"Zero",
      why:{ "Water boil if you heat it to 100 degrees.":"water = it → boils (с -s).", "Water boils if you will heat it to 100 degrees.":"В части с if will не бывает: if you heat it." } }
  ],
  /* M6 — build the rule from word tiles (one extra tile in each) */
  m6: [
    { ru:"Если нагреть масло, оно тает.", words:["If","you","heat","the","butter,","it","melts."], extra:"will" },
    { ru:"Когда снег глубокий, дороги белые.", words:["When","the","snow","is","thick,","the","roads","are","white."], extra:"will" },
    { ru:"Если добавить свежий имбирь, запах чудесный.", words:["If","you","add","fresh","ginger,","the","smell","is","wonderful."], extra:"are" },
    { ru:"Когда пирог готов, мы зовём всех к столу.", words:["When","the","pie","is","ready,","we","call","everyone","to","the","table."], extra:"calls" },
    { ru:"Если Biscuit голоден, он садится у духовки.", words:["If","Biscuit","is","hungry,","he","sits","near","the","oven."], extra:"sit" },
    { ru:"Когда Nora печёт, она надевает фартук.", words:["When","Nora","bakes,","she","wears","an","apron."], extra:"wear" },
    { ru:"Тесто липкое, если положить мало муки.", words:["The","dough","is","sticky","if","you","add","too","little","flour."], extra:"will" }
  ],
  /* HOMEWORK */
  hw1: [
    { words:["If","you","heat","chocolate,","it","melt."], bad:5, ok:"melts.", opts:["melts.","melting.","will melts."], why:"It (chocolate) → the verb needs -s: melts. С it глагол получает -s." },
    { words:["When","my","dog","sees","snow,","he","jump","in","it."], bad:6, ok:"jumps", opts:["jumps","jumping","jumpes"], why:"He → jumps. С he глагол получает -s." },
    { words:["If","we","doesn't","close","the","fridge,","the","milk","gets","warm."], bad:2, ok:"don't", opts:["don't","not","isn't"], why:"We → don't. Doesn't — только для he / she / it." },
    { words:["Ice","cream","melts","if","it","are","in","the","sun."], bad:5, ok:"is", opts:["is","be","am"], why:"It → is. С it — is, а не are." },
    { words:["When","Grandma","bake","bread,","the","house","smells","great."], bad:2, ok:"bakes", opts:["bakes","baking","bakies"], why:"Grandma = she → bakes. С she глагол получает -s." },
    { words:["If","you","mixes","blue","and","yellow,","you","get","green."], bad:2, ok:"mix", opts:["mix","mixing","will mixes"], why:"You → mix, no -es. С you глагол без -s." },
    { words:["Cookies","burns","if","the","oven","is","too","hot."], bad:1, ok:"burn", opts:["burn","burning","is burn"], why:"Cookies = they → burn, no -s. С they глагол без -s." }
  ],
  hw2: [
    { t:"If you heat ice, it melts.", b:"zero" },
    { t:"If it rains tomorrow, we will stay at home.", b:"first" },
    { t:"When it rains, the grass gets wet.", b:"zero" },
    { t:"If Nora finds the key, she will open the box.", b:"first" },
    { t:"If Tom eats too many sweets, he gets a toothache.", b:"zero" },
    { t:"If you help me tonight, I will bake cookies.", b:"first" },
    { t:"Snow melts when the sun is hot.", b:"zero" },
    { t:"If the shop is open, we will buy sugar.", b:"first" }
  ],
  hw2Why: {
    zero: "This is always true — Present Simple in both parts. Это правило или факт → Zero Conditional.",
    first: "This is about one real situation in the future — there is will. Это про будущее → First Conditional."
  },
  hw3: {
    text: ["Dear Alex and Nora! Here are my kitchen rules. If you ",0," the oven too early, the cake ",1,". When the butter ",2," soft, it mixes easily. If Biscuit ",3," near the table, he ",4," a cookie. If you ",5," wash the tray, it ",6," bad. And we always ",7," when we bake! Love, Grandma Clara"],
    ok: ["open","falls","is","sits","gets","don't","smells","sing"],
    bank: ["open","opens","falls","will fall","is","are","sits","sit","gets","get","don't","doesn't","smells","smell","sing","sings"],
    why: [
      "You → open, without -s. (you → глагол без -s.)",
      "This is a rule → Present Simple, no will: the cake falls. (Правило → без will.)",
      "The butter = it → is. (it → is.)",
      "Biscuit = he → sits. (he → глагол с -s.)",
      "He → gets. (he → глагол с -s.)",
      "You → don't. Doesn't is for he / she / it. (you → don't.)",
      "It (the tray) → smells. (it → глагол с -s.)",
      "We → sing, without -s. (we → глагол без -s.)"
    ],
    full: "Dear Alex and Nora! Here are my kitchen rules. If you open the oven too early, the cake falls. When the butter is soft, it mixes easily. If Biscuit sits near the table, he gets a cookie. If you don't wash the tray, it smells bad. And we always sing when we bake! Love, Grandma Clara"
  },
  dict: [["recipe","рецепт"],["rule","правило"],["dough","тесто"],["flour","мука"],["molasses","патока"],["oven","духовка"],["to stir","помешивать"],["to bake","печь (о еде)"],["to burn","гореть, пригорать"],["pinch","щепотка"],["to rise","подниматься (о тесте)"],["tray","противень, поднос"]],
  reflectChips: ["Zero Conditional — понятно, могу объяснить другу","Понятно, но нужна практика","Запутался в will и Present Simple","Хочу ещё квестов с пирогами"]
};
