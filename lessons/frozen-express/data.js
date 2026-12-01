/* The Frozen Express — lesson data. Keys live here; ANSWER_KEY.md is generated from this file. */
window.FE = window.FE || {};
FE.STORAGE = "tutorcall-frozen-express-v1";
FE.ENDING_CODE = "FE-MIDNIGHT-BROOCH";
FE.TITLE = "The Frozen Express";

FE.cast = [
  {
    id: "holloway",
    name: "Inspector Holloway",
    role: "DETECTIVE / YOUR PARTNER",
    cast: "images/cast-holloway.webp",
    avatar: "images/avatar-holloway.webp",
    scene: "images/holloway.webp",
    description: "A sharp, charismatic inspector who listens more carefully than he speaks. He leads the briefing and expects an exact account.",
    quote: "Tell me exactly what she said, not what you think she meant."
  },
  {
    id: "winterbourne",
    name: "Lady Winterbourne",
    role: "THE VICTIM / FIRST CLASS",
    cast: "images/cast-winterbourne.webp",
    avatar: "images/avatar-winterbourne.webp",
    scene: "images/winterbourne.webp",
    description: "An aristocratic passenger, dramatic and genuinely shaken. Her diamond brooch vanished from the safe after she asked the conductor to lock her door.",
    quote: "I put it in the safe myself. I asked him to lock the door!"
  },
  {
    id: "crane",
    name: "Mr Crane",
    role: "CONDUCTOR / SUSPECT?",
    cast: "images/cast-crane.webp",
    avatar: "images/avatar-crane.webp",
    scene: "images/crane.webp",
    description: "A young, nervous conductor with a ring of keys and a lantern. He sweats, glances sideways, and seems to be hiding something. Is it guilt, or only a rule he broke?",
    quote: "I stopped checking tickets at eleven. I can explain everything."
  },
  {
    id: "vale",
    name: "Ms Vale",
    role: "JOURNALIST / SUSPECT?",
    cast: "images/cast-vale.webp",
    avatar: "images/avatar-vale.webp",
    scene: "images/vale.webp",
    description: "A confident young reporter for The Midnight Gazette. She wants the scoop, carries a camera, and claims she has been writing in the dining car all evening.",
    quote: "I have been writing all night. This story is going to be huge."
  }
];

FE.timeline = [
  { time: "10:00", detail: "The train has been stuck in the blizzard. Lady Winterbourne puts the brooch in the safe and asks Crane to lock her door." },
  { time: "10:15", detail: "Crane later says he locked the door at a quarter past ten." },
  { time: "AFTER 11:00", detail: "Lady Winterbourne hears someone walking in the first-class corridor." },
  { time: "MIDNIGHT", detail: "The safe is open. The brooch is gone. Holloway takes on a partner: you." }
];

FE.cars = [
  { id: "corridor", number: "1", name: "The Corridor", topic: "Reported speech", time: "5 MINUTES", teaser: "Briefing and warm-up", tone: "wine" },
  { id: "first-class", number: "2", name: "First-Class Compartment", topic: "Backshift, questions, requests", time: "12 MINUTES", teaser: "Interview and official record", tone: "blue" },
  { id: "luggage", number: "3", name: "The Luggage Car", topic: "Perfect: process or result", time: "8 MINUTES", teaser: "Evidence classification", tone: "wine" },
  { id: "dining", number: "4", name: "The Dining Car", topic: "Gerund vs infinitive", time: "9 MINUTES", teaser: "Alibis and grammar traps", tone: "blue" }
];

FE.stamps = ["BRIEFING DONE", "STATEMENTS REPORTED", "CLUES CLASSIFIED", "ALIBIS DECODED", "ARTICLE FILED"];

FE.corridor = [
  {
    quote: "The brooch is missing.",
    model: "He said (that) the brooch was missing.",
    hint: "He said (that)...",
    bank: ["He said", "(that)", "the brooch", "was missing", "is missing", "has been missing", "He told me", "I said"],
    why: "После прошедшего reporting verb время сдвигается назад: is → was. Не оставляй настоящее время."
  },
  {
    quote: "The train has been stuck since ten o'clock.",
    model: "He said (that) the train had been stuck since ten o'clock.",
    hint: "He said (that)...",
    bank: ["He said", "(that)", "the train", "had been stuck", "has been stuck", "was stuck", "since ten o'clock", "is stuck"],
    why: "Present Perfect Continuous/Perfect после said становится Past Perfect: has been stuck → had been stuck."
  },
  {
    quote: "Did you see anyone in the corridor?",
    model: "He asked if I had seen anyone in the corridor.",
    accept: ["He asked whether I had seen anyone in the corridor."],
    hint: "He asked if / whether...",
    bank: ["He asked", "if", "whether", "I had seen", "did I see", "I saw", "anyone", "in the corridor", "you had seen"],
    why: "Это yes/no вопрос: asked if/whether + прямой порядок слов (не did I). Past Simple see → had seen."
  },
  {
    quote: "Please follow me.",
    model: "He asked me to follow him.",
    hint: "He asked me to...",
    bank: ["He asked me", "to follow", "him", "me", "that I follow", "to followed", "He said me to", "He told that"],
    why: "Просьба: asked me to + infinitive. Местоимение me в прямой речи становится him."
  }
];

FE.lady = [
  {
    quote: "I put the brooch in the safe at ten o'clock.",
    model: "She said (that) she had put the brooch in the safe at ten o'clock.",
    acceptTold: true,
    hint: "She said (that)...",
    bank: ["She said", "She told us", "(that)", "she had put", "she put", "she has put", "the brooch", "in the safe", "at ten o'clock", "I had put"],
    why: "Past Simple put после said становится Past Perfect: had put. I → she."
  },
  {
    quote: "I am extremely upset.",
    model: "She said (that) she was extremely upset.",
    acceptTold: true,
    hint: "She said (that)...",
    bank: ["She said", "She told us", "(that)", "she was", "she is", "I was", "extremely upset", "she has been"],
    why: "am/is после said становится was. Не оставляй I am."
  },
  {
    quote: "I asked the conductor to lock my door.",
    model: "She said (that) she had asked the conductor to lock her door.",
    acceptTold: true,
    essential: true,
    hint: "She said (that)...",
    bank: ["She said", "She told us", "(that)", "she had asked", "she asked", "the conductor", "to lock", "her door", "my door", "his door"],
    why: "asked → had asked, my door → her door."
  },
  {
    quote: "I heard someone walking in the corridor after eleven.",
    model: "She said (that) she had heard someone walking in the corridor after eleven.",
    acceptTold: true,
    essential: true,
    hint: "She said (that)...",
    bank: ["She said", "She told us", "(that)", "she had heard", "she heard", "she has heard", "someone walking", "in the corridor", "after eleven", "I had heard"],
    why: "heard → had heard. Сохрани walking (это не reporting verb)."
  }
];

FE.interview = [
  {
    speaker: "Lady Winterbourne",
    type: "YES / NO QUESTION",
    quote: "Have you found my brooch?",
    model: "She asked if we had found her brooch.",
    accept: ["She asked whether we had found her brooch.", "She asked if I had found her brooch.", "She asked whether I had found her brooch."],
    hint: "She asked if / whether...",
    bank: ["She asked", "if", "whether", "we had found", "I had found", "had we found", "have you found", "her brooch", "my brooch"],
    why: "Yes/no вопрос: asked if/whether + statement order. have found → had found, my → her."
  },
  {
    speaker: "Lady Winterbourne",
    type: "REQUEST",
    quote: "Please check the safe again.",
    model: "She asked us to check the safe again.",
    accept: ["She asked me to check the safe again."],
    hint: "She asked us to...",
    bank: ["She asked us", "She asked me", "to check", "the safe", "again", "that we check", "if we check", "She said to check"],
    why: "Просьба: asked us/me to + infinitive, без please и без that."
  },
  {
    speaker: "Mr Crane",
    type: "STATEMENT",
    quote: "I locked her door at a quarter past ten.",
    model: "He said (that) he had locked her door at a quarter past ten.",
    acceptTold: true,
    hint: "He said (that)...",
    bank: ["He said", "He told us", "(that)", "he had locked", "he locked", "he has locked", "her door", "at a quarter past ten", "I had locked"],
    why: "locked → had locked. I → he."
  },
  {
    speaker: "Mr Crane",
    type: "NEGATIVE REQUEST",
    quote: "Don't tell the other passengers yet.",
    model: "He asked us not to tell the other passengers yet.",
    accept: ["He asked me not to tell the other passengers yet.", "He asked us not to tell the other passengers yet."],
    hint: "He asked us not to...",
    bank: ["He asked us", "He asked me", "not to tell", "to not tell", "don't tell", "the other passengers", "yet", "that we don't tell"],
    why: "Отрицательная просьба: asked us not to + infinitive (не don't)."
  },
  {
    speaker: "Mr Crane",
    type: "WH-QUESTION",
    quote: "Why are you looking at my keys?",
    model: "He asked why we were looking at his keys.",
    accept: ["He asked why I was looking at his keys.", "He asked why we were looking at his keys."],
    hint: "He asked why...",
    bank: ["He asked", "why", "we were looking", "I was looking", "are you looking", "why were we looking", "at his keys", "at my keys"],
    why: "Wh-вопрос: asked why + прямой порядок слов. are looking → were looking, my → his."
  },
  {
    speaker: "Ms Vale",
    type: "PRESENT PERFECT CONTINUOUS",
    quote: "I have been writing in the dining car all evening.",
    model: "She said (that) she had been writing in the dining car all evening.",
    acceptTold: true,
    essential: true,
    hint: "She said (that)...",
    bank: ["She said", "She told us", "(that)", "she had been writing", "she has been writing", "she was writing", "in the dining car", "all evening", "I had been writing"],
    why: "have been writing → had been writing. Это ключевая фраза: позже пустой блокнот её опровергнет."
  },
  {
    speaker: "Ms Vale",
    type: "YES / NO QUESTION",
    quote: "Can I publish the story tonight?",
    model: "She asked if she could publish the story that night.",
    accept: ["She asked whether she could publish the story that night.", "She asked if she could publish the story tonight."],
    hint: "She asked if / whether...",
    bank: ["She asked", "if", "whether", "she could publish", "can she publish", "if she can publish", "the story", "that night", "tonight"],
    why: "can → could, tonight обычно → that night. Порядок слов прямой: she could, не can she."
  },
  {
    speaker: "Ms Vale",
    type: "REQUEST",
    quote: "Remember to spell my name correctly.",
    model: "She asked us to remember to spell her name correctly.",
    accept: ["She asked me to remember to spell her name correctly."],
    hint: "She asked us to...",
    bank: ["She asked us", "She asked me", "to remember", "to spell", "her name", "my name", "correctly", "remembering to spell"],
    why: "Просьба: asked us/me to remember to spell. my name → her name."
  }
];

FE.clues = [
  { id: 1, text: "Someone has been smoking in the first-class corridor.", type: "process", meaning: "Smoke is a trace of an activity in first class." },
  { id: 2, text: "Someone has opened the safe.", type: "result", essential: true, meaning: "The safe is open now; a completed action changed it." },
  { id: 3, text: "Someone has been searching through the trunks.", type: "process", meaning: "The untidy trunks show an activity was taking place." },
  { id: 4, text: "Mr Crane has been carrying heavy trunks; his hands are dirty.", type: "process", meaning: "His dirty hands fit his luggage-car work." },
  { id: 5, text: "Ms Vale has written nothing in her notebook.", type: "result", essential: true, meaning: "The empty notebook contradicts her claim that she was writing all evening." },
  { id: 6, text: "A cigarette holder has been left under the first-class seat.", type: "result", essential: true, meaning: "The holder is a finished physical clue in first class." }
];

FE.alibis = [
  {
    person: "Mr Crane",
    quote: "I stopped checking tickets at eleven.",
    model: "He finished checking tickets; he was free to do something else after eleven.",
    why: "stop + -ing = закончил действие. Он больше не проверял билеты и был свободен.",
    options: [
      { id: "a", text: "He finished checking tickets; he was free to do something else after eleven.", ok: true },
      { id: "b", text: "He paused another job in order to check tickets at eleven.", ok: false },
      { id: "c", text: "He is still checking tickets now.", ok: false }
    ]
  },
  {
    person: "Mr Crane",
    quote: "I stopped to help a passenger with a trunk in the luggage car.",
    essential: true,
    model: "He paused another task in order to help; he was in the luggage car.",
    why: "stop + to-infinitive = остановился, чтобы сделать это. Значит, он был в багажном вагоне.",
    options: [
      { id: "a", text: "He finished helping, so he left the luggage car before eleven.", ok: false },
      { id: "b", text: "He paused another task in order to help; he was in the luggage car.", ok: true },
      { id: "c", text: "He never went to the luggage car.", ok: false }
    ]
  },
  {
    person: "Mr Crane",
    quote: "I remember unlocking her door for the journalist.",
    essential: true,
    model: "He remembers a completed action: he let Vale into first class.",
    why: "remember + -ing = помнит уже совершённое действие: он впустил Vale в первый класс.",
    options: [
      { id: "a", text: "He must not forget to unlock the door later.", ok: false },
      { id: "b", text: "He remembers a completed action: he let Vale into first class.", ok: true },
      { id: "c", text: "He only thought about unlocking the door, but did not do it.", ok: false }
    ]
  },
  {
    person: "Mr Crane",
    quote: "I forgot to mention it earlier because I was frightened.",
    model: "He failed to report that action; his silence does not prove he stole the brooch.",
    why: "forget + to-infinitive = не сделал это. Он не рассказал сразу, но это ещё не кража.",
    options: [
      { id: "a", text: "He will always remember mentioning it at ten o'clock.", ok: false },
      { id: "b", text: "He mentioned everything at once, so he cannot be nervous.", ok: false },
      { id: "c", text: "He failed to report that action; his silence does not prove he stole the brooch.", ok: true }
    ]
  },
  {
    person: "Ms Vale",
    quote: "I stopped to take a photograph of her compartment at about eleven.",
    essential: true,
    model: "She paused in order to take a photo; she was in first class around eleven.",
    why: "stopped to take = остановилась, чтобы сфотографировать. Она была в первом классе около одиннадцати.",
    options: [
      { id: "a", text: "She finished taking photos and was already back in the dining car at eleven.", ok: false },
      { id: "b", text: "She paused in order to take a photo; she was in first class around eleven.", ok: true },
      { id: "c", text: "She stopped photography as a hobby years ago.", ok: false }
    ]
  },
  {
    person: "Ms Vale",
    quote: "I remember seeing the safe, but I forgot to close the door.",
    essential: true,
    model: "She recalls seeing the safe and failed to close the door; she had access.",
    why: "remember + -ing = помнит, что видела сейф. forgot to close = не закрыла дверь. У неё был доступ.",
    options: [
      { id: "a", text: "She recalls seeing the safe and failed to close the door; she had access.", ok: true },
      { id: "b", text: "She never went near the safe and closed every door carefully.", ok: false },
      { id: "c", text: "She will never forget to look at the safe tomorrow.", ok: false }
    ]
  },
  {
    person: "Ms Vale",
    quote: "I tried to interview Lady Winterbourne, but she had gone to bed.",
    model: "She attempted an interview, but it did not work.",
    why: "try + to-infinitive = пыталась (и не получилось).",
    options: [
      { id: "a", text: "She successfully interviewed Lady Winterbourne at midnight.", ok: false },
      { id: "b", text: "She experimented with a new interview method in the luggage car.", ok: false },
      { id: "c", text: "She attempted an interview, but it did not work.", ok: true }
    ]
  },
  {
    person: "Ms Vale",
    quote: "I tried knocking once more, then I left.",
    model: "She experimented by knocking again; her claim about leaving is not independently proved.",
    why: "try + -ing = пробовала способ (постучать ещё раз). Уход она только утверждает.",
    options: [
      { id: "a", text: "She tried hard to knock the door down and stayed in the compartment.", ok: false },
      { id: "b", text: "She experimented by knocking again; her claim about leaving is not independently proved.", ok: true },
      { id: "c", text: "Knocking means she never went to first class.", ok: false }
    ]
  }
];

FE.traps = [
  {
    q: "Who was in first class around eleven?",
    why: "Vale сама себя туда ставит: she stopped to take a photograph. Crane помнит, что unlocking the door — для неё.",
    options: [
      { id: "a", text: "Ms Vale: she stopped to take a photograph of the compartment.", ok: true },
      { id: "b", text: "Mr Crane: he stopped checking tickets, so he must have been in first class.", ok: false },
      { id: "c", text: "Nobody: the corridor was empty after ten.", ok: false }
    ]
  },
  {
    q: "Why is Crane so nervous if he was in the luggage car?",
    why: "Он нервничает, потому что впустил журналистку и скрыл это, а не потому что украл брошь.",
    options: [
      { id: "a", text: "He stole the brooch and is trying to blame Vale.", ok: false },
      { id: "b", text: "He is nervous because he was checking tickets all night.", ok: false },
      { id: "c", text: "He let the journalist into the compartment and hid it; that does not prove he stole the brooch.", ok: true }
    ]
  }
];

FE.gaps = [
  { id: "stuck", hint: "stick / present perfect passive", answer: "has been stuck", bank: ["has been stuck", "was stuck", "is stuck", "has stuck"] },
  { id: "stolen", hint: "steal / present perfect passive", answer: "has been stolen", bank: ["has been stolen", "was stolen", "has stolen", "is stolen"] },
  { id: "opened", hint: "open / present perfect passive", answer: "has been opened", bank: ["has been opened", "was opened", "has opened", "is being opened"] },
  { id: "investigated", hint: "investigate / present continuous passive", answer: "is being investigated", bank: ["is being investigated", "has been investigated", "is investigated", "is being investigateded"] },
  { id: "said", hint: "say / rumour", answer: "is said", bank: ["is said", "is said that", "was said", "has been said"] },
  { id: "not-believed", hint: "not / believe", answer: "is not believed", accept: ["isn't believed", "isnt believed"], bank: ["is not believed", "is not believed to", "was not believed", "has not believed"] },
  { id: "seen", hint: "see / past simple passive", answer: "was seen", bank: ["was seen", "has been seen", "is seen", "saw"] },
  { id: "reported", hint: "report / rumour", answer: "is reported", bank: ["is reported", "was reported", "has been reported", "is reported that"] },
  { id: "left", hint: "leave / present perfect passive", answer: "has been left", bank: ["has been left", "was left", "has left", "is left"] },
  { id: "not-touched", hint: "not / touch", answer: "has not been touched", accept: ["hasn't been touched", "hasnt been touched"], bank: ["has not been touched", "was not touched", "has not touched", "is not touched"] },
  { id: "believed", hint: "believe / rumour", answer: "is believed", bank: ["is believed", "was believed", "has been believed", "is believed that"] },
  { id: "asked", hint: "ask / present perfect passive", answer: "have been asked", bank: ["have been asked", "has been asked", "were asked", "are asked"] }
];

FE.verdictBank = [
  "In my opinion,", "the thief is", "Ms Vale", "Mr Crane", "Lady Winterbourne",
  "because", "she said she had been writing all evening", "but she has written nothing",
  "she stopped to take a photograph", "in first class around eleven",
  "Crane remembers unlocking the door for her", "a cigarette holder was left under the seat",
  "he stopped to help with a trunk", "so Crane must have stolen it"
];

FE.verdictWhy = "Воровка — Ms Vale. Её алиби (had been writing) ломает пустой блокнот; she stopped to take a photograph в первом классе, Crane remembers unlocking the door, у сиденья нашли портсигар.";

FE.radioChecklist = [
  { title: "Reported speech", detail: "Retell one thing a passenger said, using backshift." },
  { title: "Process and result", detail: "Include one continuous process clue and one finished result." },
  { title: "Gerund or infinitive", detail: "Use a stop, remember, forget, or try contrast to place a suspect." },
  { title: "Passive or rumour", detail: "End with is being investigated or is believed to have..." }
];

FE.homeworkBank = [
  "The Frozen Express has been stuck", "in a blizzard since ten o'clock.",
  "A diamond brooch has been stolen", "from Lady Winterbourne's compartment.",
  "The safe has been opened.", "The case is being investigated",
  "Lady Winterbourne said that she had put the brooch in the safe.",
  "She said she had heard someone walking after eleven.",
  "Someone has been smoking in the corridor.",
  "Ms Vale has written nothing in her notebook.",
  "Mr Crane stopped to help a passenger in the luggage car.",
  "He remembers unlocking the door for the journalist.",
  "Ms Vale stopped to take a photograph at about eleven.",
  "She is believed to have taken the brooch.",
  "She is said to have been in first class.",
  "I think the snow is beautiful.", /* distractor */
  "I will investigate it tomorrow if I have time.", /* distractor */
  "The passengers have been asked to remain in their compartments."
];

FE.reflection = [
  "Что в этом деле было самым трудным: reported speech, process/result или gerund/infinitive? Почему?",
  "Какая улика сильнее всего сломала алиби Ms Vale?",
  "Что бы ты ещё спросил(а) у проводника или у журналистки?"
];
