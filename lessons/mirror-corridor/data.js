/* Зеркальный коридор — данные урока (Reflexive pronouns + comparatives & superlatives) */
window.LESSON = {
  key: "tutorcall-mirror-corridor-v1",
  code: "MIRROR-MYSELF",
  pronouns: [["I","myself"],["you","yourself"],["he","himself"],["she","herself"],["it","itself"],["we","ourselves"],["you (несколько человек)","yourselves"],["they","themselves"]],
  glossary: [
    { w:"mirror", t:"зеркало", ex:"I saw myself in the old mirror." },
    { w:"reflection", t:"отражение", ex:"My reflection was taller than me." },
    { w:"alternate", t:"альтернативный, другой", ex:"The alternate corridor was darker." },
    { w:"spooky", t:"жутковатый", ex:"This is the spookiest room in the school." },
    { w:"stranger", t:"незнакомец", ex:"The stranger looked at himself in the glass." },
    { w:"gaze", t:"пристальный взгляд; смотреть", ex:"The double held my gaze." },
    { w:"glass", t:"стекло", ex:"She looked at herself in the fractured glass." },
    { w:"fracture", t:"трещина; раскалывать", ex:"A fracture split the mirror in two." },
    { w:"double", t:"двойник", ex:"The double opened the door by itself." },
    { w:"truth", t:"правда", ex:"I told myself the truth about the double." }
  ],
  /* 1A Дневник в трещине: отметь строки, где герой делает что-то сам / с собой */
  m1: [
    { s:"I entered the school by myself.", r:true, why:"by myself = сам(а), без помощи. Это возвратное местоимение." },
    { s:"The corridor was darker than my classroom.", r:false, why:"darker than — это сравнение двух мест, а не действие «с собой»." },
    { s:"She looked at herself in the fractured glass.", r:true, why:"She → herself: она смотрит на саму себя." },
    { s:"The reflection was taller than she was.", r:false, why:"taller than — сравнение роста. Возвратного местоимения здесь нет." },
    { s:"The double opened the door by itself.", r:true, why:"The double = it → by itself: двойник открыл дверь сам." },
    { s:"We watched the strange mirror together.", r:false, why:"together = вместе. Действие направлено на зеркало, а не на себя." },
    { s:"He told himself not to be afraid.", r:true, why:"He → himself: он сказал это самому себе." }
  ],
  /* 1B По ту сторону стекла: сортировка */
  m2: [
    { w:"hurt himself", g:"reflexive" }, { w:"darker than", g:"comparison" }, { w:"the spookiest double", g:"comparison" },
    { w:"looked at itself", g:"reflexive" }, { w:"more dangerous", g:"comparison" }, { w:"by herself", g:"reflexive" },
    { w:"the longest corridor", g:"comparison" }, { w:"yourselves", g:"reflexive" }
  ],
  /* 2B Ошибки двойника: замени выделенное слово */
  m3: [
    { a:"She looked at ", bad:"himself", b:".", ok:"herself", opts:["herself","her","itself"], why:"She → herself. Герой и местоимение должны совпадать." },
    { a:"This room is ", bad:"more spooky", b:" than the hall.", ok:"spookier", opts:["spookier","spookiest","more spookier"], why:"spooky — короткое прилагательное: y → i + -er = spookier. «More» не нужно." },
    { a:"The double hurt ", bad:"herself", b:" on the glass.", ok:"itself", opts:["itself","himself","it"], why:"The double = it, значит itself (как в «by itself»)." },
    { a:"This is ", bad:"the most long", b:" corridor in the school.", ok:"the longest", opts:["the longest","longer","the most longest"], why:"long — короткое: the + long + -est = the longest. «Most» и «-est» вместе не ставят." },
    { a:"They looked at ", bad:"yourself", b:" in the mirrors.", ok:"themselves", opts:["themselves","theirselves","them"], why:"They → themselves. Слова «theirselves» не существует." },
    { a:"I walked into the dark hall by ", bad:"me", b:".", ok:"myself", opts:["myself","mine","meself"], why:"by myself = сам(а), без помощи. I → myself." },
    { a:"My reflection is ", bad:"tall", b:" than me.", ok:"taller", opts:["taller","tallest","more tall"], why:"После прилагательного стоит than — значит нужна сравнительная форма: tall → taller." }
  ],
  /* 2A Два коридора: собери предложение или вопрос из плиток (одна лишняя) */
  m4: [
    { ru:"Альтернативный коридор темнее настоящего.", words:["The","alternate","corridor","is","darker","than","the","real","one."], extra:"darkest", why:"Сравниваем два коридора: darker than. «Darkest» — это «самый тёмный»." },
    { ru:"Настоящий коридор короче альтернативного.", words:["The","real","corridor","is","shorter","than","the","alternate","one."], extra:"more", why:"short — короткое прилагательное: shorter, без «more»." },
    { ru:"Это самый жуткий коридор в школе.", words:["This","is","the","spookiest","corridor","in","the","school."], extra:"spookier", why:"«Самый» = the + -est: the spookiest. «Spookier» — просто «жутче»." },
    { ru:"Двойник опаснее меня.", words:["The","double","is","more","dangerous","than","me."], extra:"most", why:"dangerous — длинное слово: more dangerous than. «Most» — для «самый»." },
    { ru:"Какой коридор длиннее?", words:["Which","corridor","is","longer?"], extra:"longest", why:"Сравниваем два коридора — нужна форма longer. Вопрос начинается с Which." },
    { ru:"Твоё отражение выше тебя?", words:["Is","your","reflection","taller","than","you?"], extra:"tallest", why:"Вопрос с is: Is + кто + taller than…? «Tallest» — «самый высокий»." },
    { ru:"Где самое старое зеркало?", words:["Where","is","the","oldest","mirror?"], extra:"older", why:"«Самое старое» = the oldest. После Where сразу идёт is." }
  ],
  /* 3B Правда или отражение: выбери верную строку */
  m5: [
    { ru:"Мая смотрит в стекло и видит своё лицо.", opts:["She looked at herself in the glass.","She looked at her in the glass.","She looked at himself in the glass."], why:"Она смотрит на себя: she → herself. «Her» значило бы другую девочку." },
    { ru:"Мальчик порезался о треснувшее стекло.", opts:["He hurt himself on the fractured glass.","He hurt him on the fractured glass.","He hurt herself on the fractured glass."], why:"Он поранил себя: he → himself." },
    { ru:"Этот коридор страннее всех остальных.", opts:["This is the strangest corridor in the school.","This is the stranger than corridor in the school.","This is the most strange corridor in the school."], why:"Самый странный из всех: strange → the strangest." },
    { ru:"Сравниваем два коридора по длине.", opts:["The alternate corridor is longer than the real one.","The alternate corridor is the longest than the real one.","The alternate corridor is more long than the real one."], why:"Два предмета + than → сравнительная форма longer." },
    { ru:"Никто не трогал дверь — двойник открыл её сам.", opts:["The double opened the door by itself.","The double opened the door by it.","The double opened the door by themselves."], why:"Двойник = it, «сам» = by itself." },
    { ru:"Друзья увидели себя в зеркалах.", opts:["They saw themselves in the mirrors.","They saw them in the mirrors.","They saw theirselves in the mirrors."], why:"They → themselves. «Them» — это другие люди, а «theirselves» не существует." },
    { ru:"Двойник опаснее, чем я.", opts:["My double is more dangerous than me.","My double is dangerouser than me.","My double is the most dangerous than me."], why:"dangerous — длинное слово: more dangerous than." }
  ],
  /* 3A За холодным стеклом */
  text: "Maya entered the school by herself. The real corridor was dark, but the alternate corridor behind the glass was even darker. She looked at herself in a tall mirror. Her reflection smiled, although Maya did not. Suddenly, the double opened a little door by itself. It pointed at the longest corridor in the school. Maya took a deep breath. She trusted herself and stepped much closer to the strange glass.",
  m6: [
    { q:"Who entered the school by herself?", opts:["Maya entered the school by herself.","The double entered the school by herself.","Maya's teacher entered the school by herself."], why:"Первое предложение: «Maya entered the school by herself.»" },
    { q:"Which corridor was darker?", opts:["The alternate corridor was darker.","The real corridor was darker.","The two corridors were light."], why:"«…the alternate corridor behind the glass was even darker.»" },
    { q:"What did Maya look at?", opts:["She looked at herself in a tall mirror.","She looked at a little door.","She looked at her friend in the hall."], why:"«She looked at herself in a tall mirror.»" },
    { q:"What did the double do by itself?", opts:["It opened a little door by itself.","It closed the window by itself.","It broke the mirror by itself."], why:"«Suddenly, the double opened a little door by itself.»" },
    { q:"Which corridor did the double point at?", opts:["It pointed at the longest corridor in the school.","It pointed at the shortest corridor in the school.","It pointed at Maya's classroom."], why:"«It pointed at the longest corridor in the school.»" },
    { q:"Why did Maya step closer to the glass?", opts:["Because she trusted herself.","Because the double pushed her.","Because the corridor was lighter."], why:"«She trusted herself and stepped much closer…»" }
  ],
  /* Финал: Паспорт двойника — вставь слова из банка */
  fin: [
    { a:"My double is a girl. She often talks to", ok:"herself", b:"in the dark." },
    { a:"She is two centimetres", ok:"taller", b:"than me." },
    { a:"Her eyes are the", ok:"darkest", b:"in the whole school." },
    { a:"She is", ok:"more", b:"dangerous than a stranger." },
    { a:"Together we see", ok:"ourselves", b:"in every mirror." },
    { a:"But the truth is: I am the", ok:"bravest", b:"person in this story." }
  ],
  finExtra: ["tallest","themselves","most"],
  finWhy: {
    herself:"She → herself: она говорит сама с собой.",
    taller:"Есть than → нужна сравнительная форма: taller.",
    darkest:"Перед пропуском стоит the и «in the whole school» — значит «самые»: the darkest.",
    more:"dangerous — длинное слово, поэтому more dangerous than.",
    ourselves:"We → ourselves.",
    bravest:"the + -est = «самый смелый»: the bravest.",
    tallest:"«Tallest» = самый высокий. Подумай, есть ли рядом than или the.",
    themselves:"Themselves — для they. Посмотри, кто подлежащее в этой строке.",
    most:"«Most» — для «самый». Если в строке есть than, нужно more."
  },
  ref: [
    { q:"Что было легче?", opts:["возвратные местоимения","степени сравнения","одинаково"] },
    { q:"Как ты прошёл(прошла) коридор?", opts:["сам(а)","с подсказками","с помощью учителя"] },
    { q:"Какую фразу ты возьмёшь с собой?", opts:["I trust myself.","by myself","the spookiest corridor"] }
  ],
  /* Домашняя миссия (инструкции на английском) */
  hw1: [
    { s:"I", a:"I made this mask", b:".", ok:"myself", opts:["myself","yourself","itself"] },
    { s:"Tom = he", a:"Tom looked at", b:"in the shop window.", ok:"himself", opts:["himself","herself","themselves"] },
    { s:"you (одна Анна)", a:"Anna, did you draw this", b:"?", ok:"yourself", opts:["yourself","yourselves","herself"] },
    { s:"the cat = it", a:"The cat washed", b:"after dinner.", ok:"itself", opts:["itself","himself","myself"] },
    { s:"we", a:"We cooked the pizza by", b:".", ok:"ourselves", opts:["ourselves","themselves","us"] },
    { s:"the girls = they", a:"The girls saw", b:"in the old mirror.", ok:"themselves", opts:["themselves","herself","theirselves"] },
    { s:"Kate = she", a:"Kate fell and hurt", b:".", ok:"herself", opts:["herself","her","himself"] }
  ],
  hw2: [
    { a:"My room is", b:"than my brother's room.", ok:"bigger", opts:["bigger","biggest","more big"] },
    { a:"This is the", b:"film of the year.", ok:"funniest", opts:["funniest","funnier","most funny"] },
    { a:"A mirror is", b:"than a window.", ok:"smaller", opts:["smaller","smallest","more small"] },
    { a:"Maths is", b:"than art for me.", ok:"more difficult", opts:["more difficult","difficulter","most difficult"] },
    { a:"Who is the", b:"student in your class?", ok:"tallest", opts:["tallest","taller","most tall"] },
    { a:"Today is", b:"than yesterday.", ok:"better", opts:["better","gooder","best"] }
  ],
  hw3: [
    "First I will open the last door by myself.",
    "Then I will walk down the darker corridor.",
    "Next I will look at myself in the mirror.",
    "After that I will tell my double the truth.",
    "Later I will find the shortest way back.",
    "Finally I will say: “I trust myself.”"
  ]
};
