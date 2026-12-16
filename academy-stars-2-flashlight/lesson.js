
    (() => {
      "use strict";

      const wordStages = {
        1: [
          { id: "play", root: "play", form: "plays", ending: "s", sound: "z", hintEnding: "Большинство глаголов получают -s. Здесь play становится plays.", hintSound: "После гласного звука в plays окончание произносится как /z/." },
          { id: "like", root: "like", form: "likes", ending: "s", sound: "s", hintEnding: "К глаголу like добавляем обычное -s: likes.", hintSound: "В likes перед окончанием глухой звук /k/, поэтому слышим /s/." },
          { id: "read", root: "read", form: "reads", ending: "s", sound: "z", hintEnding: "Для read подходит обычное окончание -s: reads.", hintSound: "После звонкого звука /d/ окончание reads звучит как /z/." },
          { id: "help", root: "help", form: "helps", ending: "s", sound: "s", hintEnding: "К help добавляем -s: helps.", hintSound: "После глухого звука /p/ в helps слышим /s/." },
          { id: "swim", root: "swim", form: "swims", ending: "s", sound: "z", hintEnding: "Большинство глаголов получают -s: swim становится swims.", hintSound: "После звонкого /m/ в swims окончание произносится /z/." },
          { id: "eat", root: "eat", form: "eats", ending: "s", sound: "s", hintEnding: "К eat добавляем обычное -s: eats.", hintSound: "После глухого /t/ в eats слышим /s/." },
          { id: "drink", root: "drink", form: "drinks", ending: "s", sound: "s", hintEnding: "Для drink подходит обычное окончание -s: drinks.", hintSound: "Последний звук основы /k/ глухой, поэтому в drinks слышим /s/." },
          { id: "live", root: "live", form: "lives", ending: "s", sound: "z", hintEnding: "Добавь обычное -s: live становится lives.", hintSound: "После звонкого /v/ в lives окончание звучит как /z/." }
        ],
        2: [
          { id: "watch", root: "watch", form: "watches", ending: "es", sound: "iz", hintEnding: "После -ch добавляем -es: watch становится watches.", hintSound: "После шипящего -ch в watches появляется отдельный слог /ɪz/." },
          { id: "finish", root: "finish", form: "finishes", ending: "es", sound: "iz", hintEnding: "После -sh добавляем -es: finish становится finishes.", hintSound: "После -sh в finishes окончание звучит как отдельный слог /ɪz/." },
          { id: "go", root: "go", form: "goes", ending: "es", sound: "z", hintEnding: "Go оканчивается на -o, поэтому пишем goes с -es.", hintSound: "В goes окончание звучит как /z/, не как отдельный слог /ɪz/." },
          { id: "do", root: "do", form: "does", ending: "es", sound: "z", hintEnding: "Do - особая форма: с he / she / it пишем does.", hintSound: "Does произносится /dʌz/: финальный звук здесь /z/." },
          { id: "study", root: "study", form: "studies", ending: "ies", sound: "z", hintEnding: "Перед y стоит согласная d: убираем y и добавляем -ies.", hintSound: "Studies произносится примерно /ˈstʌdiz/: финальный звук окончания - /z/." },
          { id: "fly", root: "fly", form: "flies", ending: "ies", sound: "z", hintEnding: "Перед y стоит согласная l: меняем y на -ies, получаем flies.", hintSound: "В flies финальный звук окончания - /z/." },
          { id: "carry", root: "carry", form: "carries", ending: "ies", sound: "z", hintEnding: "Перед y стоит согласная r: carry становится carries.", hintSound: "В carries финальный звук окончания - /z/." },
          { id: "cry", root: "cry", form: "cries", ending: "ies", sound: "z", hintEnding: "Перед y стоит согласная r: убираем y и пишем -ies.", hintSound: "В cries финальный звук окончания - /z/." }
        ]
      };

      const builderItems = [
        { before: "He", after: "basketball.", answer: "plays", hint: "После he к play добавляем -s." },
        { before: "She", after: "to school.", answer: "goes", hint: "Go оканчивается на -o: с she пишем goes." },
        { before: "My cat", after: "water.", answer: "drinks", hint: "Cat = it. К drink добавь -s." },
        { before: "Ava", after: "comic books.", answer: "reads", hint: "Ava = she. Для read добавь -s." },
        { before: "Ben", after: "his friend.", answer: "helps", hint: "Ben = he. К help добавь -s." },
        { before: "Mia", after: "TV after dinner.", answer: "watches", hint: "После -ch в watch добавляем -es." },
        { before: "My brother", after: "a kite.", answer: "flies", hint: "Перед y в fly стоит согласная l: y меняется на -ies." },
        { before: "Ella", after: "English every day.", answer: "studies", hint: "Перед y в study стоит согласная d: пишем studies." }
      ];

      const reportItems = [
        { prompt: "He plays basketball.", truth: true, correct: "He plays basketball.", hint: "Это верно: после he у play стоит -s." },
        { prompt: "She go to school every day.", truth: false, correct: "She goes to school every day.", hint: "Go оканчивается на -o: с she пишем goes." },
        { prompt: "My dog drinks water.", truth: true, correct: "My dog drinks water.", hint: "Это верно: my dog = it, поэтому drinks." },
        { prompt: "Ben watch TV after dinner.", truth: false, correct: "Ben watches TV after dinner.", hint: "Ben = he. После -ch добавляем -es: watches." },
        { prompt: "Ella studies English.", truth: true, correct: "Ella studies English.", hint: "Это верно: согласная + y меняется на -ies." },
        { prompt: "Tom flys a kite in spring.", truth: false, correct: "Tom flies a kite in spring.", hint: "Перед y стоит согласная l: fly превращается в flies." },
        { prompt: "Sam finishes his homework at five.", truth: true, correct: "Sam finishes his homework at five.", hint: "Это верно: после -sh добавляем -es." },
        { prompt: "Mia like drawing.", truth: false, correct: "Mia likes drawing.", hint: "Mia = she. К like добавляем обычное -s." }
      ];

      const homeworkCorrections = [
        { id: "fix1", prompt: "She play tennis.", answer: "plays" },
        { id: "fix2", prompt: "He go to the library.", answer: "goes" },
        { id: "fix3", prompt: "The dog watch TV.", answer: "watches" },
        { id: "fix4", prompt: "Mia studys English.", answer: "studies" },
        { id: "fix5", prompt: "Ben do his homework.", answer: "does" },
        { id: "fix6", prompt: "Lily flys a kite.", answer: "flies" }
      ];
      const homeworkSounds = [
        { word: "likes", sound: "s" }, { word: "plays", sound: "z" }, { word: "watches", sound: "iz" },
        { word: "goes", sound: "z" }, { word: "finishes", sound: "iz" }, { word: "studies", sound: "z" }
      ];
      const state = {
        stage: 1,
        unlocked: 1,
        completed: { 1: false, 2: false, 3: false, 4: false },
        solved: { 1: new Set(), 2: new Set() },
        endingPassed: new Set(),
        lastIgnited: null,
        activeTarget: null,
        builder: Array(8).fill(""),
        builderSolved: new Set(),
        builderChecked: false,
        selectedWord: "",
        reportAnswers: Array(8).fill(null),
        reportSpoken: new Set(),
        remaining: 45 * 60,
        timerStarted: false,
        timerPaused: false,
        reflectionComplete: false,
        soundEnabled: true
      };

      const el = {
        board: document.getElementById("board"), wordGrid: document.getElementById("wordGrid"), mouseTorch: document.getElementById("mouseTorch"),
        boardStage: document.getElementById("boardStageLabel"), boardCounter: document.getElementById("boardCounter"), boardCounterLabel: document.getElementById("boardCounterLabel"), boardFootnote: document.getElementById("boardFootnote"),
        phaseNav: document.getElementById("phaseNav"), progressLabel: document.getElementById("progressLabel"), progressFill: document.getElementById("progressFill"), progressTrack: document.querySelector(".progress-track"),
        stageIndex: document.getElementById("stageIndex"), stageMinutes: document.getElementById("stageMinutes"), stageTitle: document.getElementById("stageTitle"), stageDescription: document.getElementById("stageDescription"),
        feedback: document.getElementById("feedback"), interaction: document.getElementById("interactionArea"), missionState: document.getElementById("missionState"), next: document.getElementById("nextStageButton"),
        clock: document.getElementById("clockValue"), timerToggle: document.getElementById("timerToggle"), rulesDialog: document.getElementById("rulesDialog"), reflection: document.getElementById("reflectionPanel")
      };

      const stageCopy = {
        1: { title: "Ищи окончание под лучом", description: "Найди глагол фонариком. Добавь окончание, произнеси слово и выбери звук.", minutes: 10, board: "Фаза 01 · Окончание -s", foot: "Наведи луч, чтобы проявить слово" },
        2: { title: "Поймай -es и -ies", description: "Снова сканируй доску. Следи за -ch, -sh, -o и согласной перед y.", minutes: 12, board: "Фаза 02 · -es и -ies", foot: "Наведи луч, чтобы проявить слово" },
        3: { title: "Собери фразы из слов", description: "Все эти глаголы уже зажглись. Выбери слово на доске и поставь его в правильное место.", minutes: 12, board: "Фаза 03 · Сборка фраз", foot: "Слова-подсказки из первых двух этапов" },
        4: { title: "Проверь и произнеси", description: "Для каждой фразы реши: true или false. Затем произнеси правильный вариант вслух.", minutes: 8, board: "Фаза 04 · Отчёт исследователя", foot: "Отметь верность фразы и произнеси её" }
      };

      function currentWordList() { return wordStages[state.stage] || []; }
      function getActiveWord() { return currentWordList().find((word) => word.id === state.activeTarget) || null; }
      function solvedCount(stage) { return state.solved[stage] ? state.solved[stage].size : 0; }
      function totalComplete() { return solvedCount(1) + solvedCount(2) + state.builderSolved.size + state.reportSpoken.size; }

      function showFeedback(message, type = "info", addRules = false) {
        el.feedback.className = `feedback${type === "good" ? " is-good" : type === "hint" ? " is-hint" : ""}`;
        el.feedback.replaceChildren();
        const mark = document.createElement("span");
        mark.className = "feedback-mark";
        mark.textContent = type === "good" ? "✓" : type === "hint" ? "!" : "i";
        const text = document.createElement("span");
        text.textContent = message;
        el.feedback.append(mark, text);
        if (addRules) {
          const link = document.createElement("button");
          link.type = "button";
          link.className = "inline-rule-link";
          link.textContent = "Открыть правило";
          link.addEventListener("click", openRules);
          el.feedback.append(link);
        }
      }

      function openRules() {
        if (!el.rulesDialog.open) el.rulesDialog.showModal();
      }

      function updateClock() {
        const minutes = Math.floor(state.remaining / 60).toString().padStart(2, "0");
        const seconds = (state.remaining % 60).toString().padStart(2, "0");
        el.clock.textContent = `${minutes}:${seconds}`;
        el.clock.classList.toggle("is-urgent", state.remaining < 5 * 60);
        if (!state.timerStarted) {
          el.timerToggle.textContent = "Старт";
          el.timerToggle.setAttribute("aria-label", "Запустить таймер урока");
        } else if (state.timerPaused) {
          el.timerToggle.textContent = "Дальше";
          el.timerToggle.setAttribute("aria-label", "Продолжить таймер урока");
        } else {
          el.timerToggle.textContent = "Пауза";
          el.timerToggle.setAttribute("aria-label", "Поставить таймер на паузу");
        }
      }

      function startTimer() {
        if (!state.timerStarted) {
          state.timerStarted = true;
          state.timerPaused = false;
        }
        updateClock();
      }

      function playIgnition() {
        if (!state.soundEnabled) return;
        try {
          const AudioContextClass = window.AudioContext || window.webkitAudioContext;
          if (!AudioContextClass) return;
          const context = new AudioContextClass();
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          oscillator.type = "sine";
          oscillator.frequency.setValueAtTime(620, context.currentTime);
          oscillator.frequency.exponentialRampToValueAtTime(1120, context.currentTime + .08);
          oscillator.frequency.exponentialRampToValueAtTime(760, context.currentTime + .23);
          gain.gain.setValueAtTime(.0001, context.currentTime);
          gain.gain.exponentialRampToValueAtTime(.08, context.currentTime + .025);
          gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime + .27);
          oscillator.connect(gain);
          gain.connect(context.destination);
          oscillator.start();
          oscillator.stop(context.currentTime + .28);
          oscillator.addEventListener("ended", () => context.close(), { once: true });
        } catch (error) {
          // The lesson remains playable if Web Audio is unavailable.
        }
      }

      function speak(text) {
        if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
          showFeedback(`Прочитай вслух: ${text}. На этом устройстве нет встроенного голоса.`, "info");
          return;
        }
        try {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = "en-US";
          utterance.rate = .82;
          const voices = window.speechSynthesis.getVoices();
          const englishVoice = voices.find((voice) => /^en(-|_)/i.test(voice.lang));
          if (englishVoice) utterance.voice = englishVoice;
          window.speechSynthesis.speak(utterance);
        } catch (error) {
          showFeedback(`Произнеси вслух: ${text}.`, "info");
        }
      }

      function updateProgress() {
        const count = totalComplete();
        el.progressLabel.textContent = `${count} / 32 действий`;
        el.progressFill.style.width = `${Math.min(100, (count / 32) * 100)}%`;
        el.progressTrack.setAttribute("aria-valuenow", String(count));
        if (count === 32) el.missionState.textContent = "Все 32 задания выполнены";
        else if (state.timerStarted) el.missionState.textContent = state.timerPaused ? "Таймер на паузе" : "Миссия в процессе";
        else el.missionState.textContent = "Миссия готова к старту";
        updatePhaseNav();
      }

      function updatePhaseNav() {
        el.phaseNav.querySelectorAll("[data-stage]").forEach((button) => {
          const stage = Number(button.dataset.stage);
          button.disabled = stage > state.unlocked;
          button.classList.toggle("is-active", stage === state.stage);
          button.classList.toggle("is-complete", Boolean(state.completed[stage]));
          if (stage === state.stage) button.setAttribute("aria-current", "step");
          else button.removeAttribute("aria-current");
        });
      }

      function updateBoardCounter() {
        if (state.stage === 1 || state.stage === 2) {
          el.boardCounter.textContent = `${solvedCount(state.stage)} / 8`;
          el.boardCounterLabel.textContent = "зажжено";
        } else {
          el.boardCounter.textContent = "16 / 16";
          el.boardCounterLabel.textContent = "слов горит";
        }
      }

      function renderBoard() {
        const copy = stageCopy[state.stage];
        el.boardStage.textContent = copy.board;
        el.boardFootnote.textContent = copy.foot;
        updateBoardCounter();
        if (state.stage <= 2) {
          const stage = state.stage;
          el.wordGrid.innerHTML = wordStages[stage].map((word) => {
            const isSolved = state.solved[stage].has(word.id);
            const revealed = isSolved || state.activeTarget === word.id;
            return `<button class="word-target${revealed ? " is-revealed" : ""}${state.activeTarget === word.id ? " is-active" : ""}${isSolved ? " is-solved" : ""}${state.lastIgnited === word.id ? " is-just-lit" : ""}" type="button" data-target="${word.id}" aria-label="Исследовать слово ${word.root}${isSolved ? `, правильная форма ${word.form}` : ""}"><span class="word-root">${word.root}</span><span class="word-form">${isSolved ? `→ ${word.form}` : ""}</span></button>`;
          }).join("");
        } else {
          const forms = state.stage === 3 ? builderItems.map((item) => item.answer) : ["plays", "goes", "drinks", "watches", "studies", "flies", "finishes", "likes"];
          el.wordGrid.innerHTML = forms.map((form) => `<div class="word-target is-static is-solved"><span class="word-root">${form}</span><span class="word-form">за словом</span></div>`).join("");
        }
      }

      function renderTorchExercise() {
        const word = getActiveWord();
        if (!word) {
          el.interaction.innerHTML = `<div class="interaction-empty"><span class="empty-orbit"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 12h5l2-6 4 12 2-6h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span><p>Подведи фонарик к одному из тусклых слов. Когда оно проявится, здесь появятся варианты ответа.</p></div>`;
          return;
        }
        const isSolved = state.solved[state.stage].has(word.id);
        if (isSolved) {
          el.interaction.innerHTML = `<div class="complete-word"><span>Это слово уже горит:</span><strong>${word.form}</strong><span>Выбери следующее тусклое слово на доске.</span></div>`;
          return;
        }
        const endingPassed = state.endingPassed.has(word.id);
        if (!endingPassed) {
          el.interaction.innerHTML = `<div class="answer-flow"><div class="answer-heading"><small>Шаг 1 · добавь окончание</small><strong>${word.root}<em> ___</em></strong></div><p class="answer-instruction">Какую часть добавим к ${word.root} с he / she / it?</p><div class="choice-row"><button class="choice-button" type="button" data-ending-choice="s">-s</button><button class="choice-button" type="button" data-ending-choice="es">-es</button><button class="choice-button" type="button" data-ending-choice="ies">-ies</button></div></div>`;
          return;
        }
        el.interaction.innerHTML = `<div class="answer-flow"><div class="answer-heading"><small>Шаг 2 · произнеси и выбери звук</small><strong>${word.form}</strong></div><p class="answer-instruction">Скажи слово вслух, затем выбери, как звучит окончание.</p><button class="listen-button" type="button" data-speak="${word.form}"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M16 9a4 4 0 0 1 0 6m2.5-8.5a7.5 7.5 0 0 1 0 11" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>Послушать ${word.form}</button><div class="choice-row"><button class="choice-button sound-choice" type="button" data-sound-choice="s"><strong>/s/</strong><span>как в likes</span></button><button class="choice-button sound-choice" type="button" data-sound-choice="z"><strong>/z/</strong><span>как в plays</span></button><button class="choice-button sound-choice" type="button" data-sound-choice="iz"><strong>/ɪz/</strong><span>как в watches</span></button></div></div>`;
      }

      function renderBuilder() {
        const rows = builderItems.map((item, index) => {
          const value = state.builder[index];
          const solved = state.builderSolved.has(index);
          const checkedWrong = state.builderChecked && value && !solved;
          const slotClass = solved ? "is-correct" : checkedWrong ? "is-wrong" : value ? "" : "is-empty";
          return `<div class="sentence-row"><span>${item.before}</span><button class="sentence-slot ${slotClass}" type="button" data-slot="${index}" aria-label="${solved ? "Готовое слово" : value ? `Слово ${value}, нажми чтобы очистить` : "Выбери слово для пропуска"}" ${solved ? "disabled" : ""}>${value || "________"}</button><span>${item.after}</span><span class="sentence-result">${solved ? "✓" : checkedWrong ? "·" : ""}</span></div>`;
        }).join("");
        const chips = builderItems.map((item) => `<button class="bank-chip${state.selectedWord === item.answer ? " is-selected" : ""}" type="button" data-bank-word="${item.answer}" aria-pressed="${state.selectedWord === item.answer}">${item.answer}</button>`).join("");
        el.interaction.innerHTML = `<div class="builder-block"><div class="task-heading"><div><h3>Вставь зажжённый глагол</h3><p>Выбери слово, затем нажми на пропуск. Нажатие на заполненный пропуск очищает его.</p></div><span class="task-count">${state.builderSolved.size} / 8</span></div><div class="word-bank" aria-label="Зажжённые слова">${chips}</div><div class="sentence-list">${rows}</div><div class="builder-actions"><button class="primary-button" id="checkBuilder" type="button">Проверить фразы</button><span class="builder-feedback" id="builderFeedback" role="status" aria-live="polite">${state.selectedWord ? `Выбрано: ${state.selectedWord}. Теперь выбери пропуск.` : ""}</span></div></div>`;
      }

      function renderReport() {
        const rows = reportItems.map((item, index) => {
          const answer = state.reportAnswers[index];
          const isCorrect = answer !== null && answer === item.truth;
          const isWrong = answer !== null && !isCorrect;
          const spoken = state.reportSpoken.has(index);
          const shownSentence = isCorrect ? item.correct : "";
          return `<article class="report-item${spoken ? " is-complete" : ""}" data-report-item="${index}"><div class="report-top"><span class="report-number">${String(index + 1).padStart(2, "0")}</span><span class="report-prompt">${item.prompt}</span></div><div class="report-controls"><button class="truth-button" type="button" data-truth="true" data-report="${index}" aria-pressed="${answer === true}">True</button><button class="truth-button" type="button" data-truth="false" data-report="${index}" aria-pressed="${answer === false}">False</button></div><div class="report-feedback${isWrong ? " is-error" : ""}" aria-live="polite">${isCorrect ? `Верно. Произнеси: <strong>${shownSentence}</strong><button class="report-listen" type="button" data-speak="${shownSentence}"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M16 9a4 4 0 0 1 0 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>слушать</button>${spoken ? " · произнесено" : `<button class="spoken-button" type="button" data-spoken="${index}">Я произнёс(ла)</button>`}` : isWrong ? `Почти. ${item.hint}` : ""}</div></article>`;
        }).join("");
        el.interaction.innerHTML = `<div class="report-block"><div class="task-heading"><div><h3>Верно или нужна правка?</h3><p>Отметь true / false. После ответа произнеси правильную фразу вслух.</p></div><span class="task-count">${state.reportSpoken.size} / 8</span></div><div class="report-list">${rows}</div></div>`;
      }

      function renderStage() {
        const copy = stageCopy[state.stage];
        el.stageIndex.textContent = `Этап ${String(state.stage).padStart(2, "0")} / 04`;
        el.stageMinutes.textContent = `${copy.minutes} минут`;
        el.stageTitle.textContent = copy.title;
        el.stageDescription.textContent = copy.description;
        el.board.style.setProperty("--spot-x", "-240px");
        el.board.style.setProperty("--spot-y", "-240px");
        el.mouseTorch.classList.remove("is-visible");
        renderBoard();
        if (state.stage <= 2) renderTorchExercise();
        else if (state.stage === 3) renderBuilder();
        else renderReport();
        if (!state.completed[state.stage]) {
          const message = state.stage <= 2 ? "Проведи курсором по доске, чтобы открыть первое слово." : state.stage === 3 ? "Выбери зажжённый глагол, затем поставь его в пропуск." : "Для каждой фразы выбери True или False.";
          showFeedback(message, "info");
        } else {
          showFeedback(state.stage === 4 ? "Отчёт завершён. Осталось ответить на вопросы для рефлексии." : "Этап уже пройден. Можно потренироваться ещё раз или перейти дальше.", "good");
        }
        el.next.hidden = !state.completed[state.stage] || state.stage >= 4;
        el.next.dataset.nextStage = String(state.stage + 1);
        updateBoardCounter();
        updateProgress();
      }

      function setStage(stage) {
        if (stage > state.unlocked || stage < 1 || stage > 4) return;
        state.stage = stage;
        state.activeTarget = null;
        state.selectedWord = "";
        renderStage();
        document.getElementById("lesson").scrollIntoView({ behavior: "smooth", block: "start" });
      }

      function completeStage(stage) {
        if (state.completed[stage]) return;
        state.completed[stage] = true;
        state.unlocked = Math.max(state.unlocked, Math.min(4, stage + 1));
        if (stage < 4) {
          el.next.hidden = false;
          el.next.dataset.nextStage = String(stage + 1);
        }
        if (stage === 4) {
          el.reflection.hidden = false;
          el.reflection.scrollIntoView({ behavior: "smooth", block: "nearest" });
          showFeedback("Все восемь фраз проверены и произнесены. Заверши урок короткой рефлексией.", "good");
        }
        updateProgress();
      }

      function selectTarget(id) {
        if (state.stage > 2 || state.activeTarget === id) return;
        const word = currentWordList().find((item) => item.id === id);
        if (!word) return;
        state.activeTarget = id;
        startTimer();
        renderBoard();
        renderTorchExercise();
        if (state.solved[state.stage].has(id)) showFeedback(`${word.form} уже зажглось. Найди следующее тусклое слово.`, "good");
        else if (state.endingPassed.has(id)) showFeedback(`Верно, окончание у ${word.root} выбрано. Теперь произнеси ${word.form} и выбери звук.`, "good");
        else showFeedback(`Слово проявилось: ${word.root}. Какое окончание нужно?`, "info");
      }

      function dimWord(id) {
        const target = el.wordGrid.querySelector(`[data-target="${id}"]`);
        if (!target) return;
        target.classList.add("wrong-dim");
        window.setTimeout(() => target.classList.remove("wrong-dim"), 750);
      }

      function answerEnding(choice) {
        const word = getActiveWord();
        if (!word || state.solved[state.stage].has(word.id)) return;
        if (choice !== word.ending) {
          dimWord(word.id);
          showFeedback(word.hintEnding, "hint", true);
          return;
        }
        state.endingPassed.add(word.id);
        renderTorchExercise();
        showFeedback(`Точно. ${word.root} становится ${word.form}. Теперь скажи слово и выбери его звук.`, "good");
      }

      function answerSound(choice) {
        const word = getActiveWord();
        if (!word || state.solved[state.stage].has(word.id)) return;
        if (choice !== word.sound) {
          dimWord(word.id);
          showFeedback(word.hintSound, "hint", true);
          return;
        }
        state.solved[state.stage].add(word.id);
        state.lastIgnited = word.id;
        playIgnition();
        renderBoard();
        state.lastIgnited = null;
        renderTorchExercise();
        showFeedback(`${word.form} зажглось. Отличная работа, исследователь!`, "good");
        updateBoardCounter();
        updateProgress();
        if (state.solved[state.stage].size === 8) completeStage(state.stage);
      }

      function checkBuilder() {
        state.builderChecked = true;
        let newlySolved = 0;
        builderItems.forEach((item, index) => {
          if (!state.builderSolved.has(index) && state.builder[index] === item.answer) {
            state.builderSolved.add(index);
            newlySolved += 1;
          }
        });
        renderBuilder();
        if (newlySolved > 0) playIgnition();
        const misses = builderItems.map((item, index) => ({ item, index })).filter(({ item, index }) => !state.builderSolved.has(index) && state.builder[index] !== item.answer);
        const feedback = document.getElementById("builderFeedback");
        if (misses.length) {
          const first = misses[0];
          feedback.textContent = `Попробуй ещё раз. ${first.item.hint}`;
          feedback.style.color = "#e4bb94";
        } else {
          feedback.textContent = "Все восемь предложений собраны правильно.";
          feedback.style.color = "#c2d6b9";
        }
        updateProgress();
        if (state.builderSolved.size === 8) completeStage(3);
      }

      function answerTruth(index, value) {
        const item = reportItems[index];
        if (!item || state.reportSpoken.has(index)) return;
        state.reportAnswers[index] = value;
        const correctNow = value === item.truth;
        renderReport();
        if (correctNow) showFeedback("Верно определено. Теперь произнеси полное предложение.", "good");
        else showFeedback(item.hint, "hint", true);
      }

      function markSpoken(index) {
        const item = reportItems[index];
        if (!item || state.reportAnswers[index] !== item.truth || state.reportSpoken.has(index)) return;
        state.reportSpoken.add(index);
        playIgnition();
        renderReport();
        updateProgress();
        showFeedback(`Фраза произнесена: ${item.correct}`, "good");
        if (state.reportSpoken.size === 8) completeStage(4);
      }

      function moveSpotlight(event) {
        const rect = el.board.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        el.board.style.setProperty("--spot-x", `${x}px`);
        el.board.style.setProperty("--spot-y", `${y}px`);
        if (event.pointerType !== "touch") {
          el.mouseTorch.style.left = `${x}px`;
          el.mouseTorch.style.top = `${y}px`;
          el.mouseTorch.classList.add("is-visible");
        }
      }

      el.board.addEventListener("pointermove", moveSpotlight);
      el.board.addEventListener("pointerdown", (event) => {
        moveSpotlight(event);
        if (event.pointerType === "touch") {
          el.mouseTorch.style.left = `${event.clientX - el.board.getBoundingClientRect().left}px`;
          el.mouseTorch.style.top = `${event.clientY - el.board.getBoundingClientRect().top}px`;
          el.mouseTorch.classList.add("is-visible");
          window.setTimeout(() => el.mouseTorch.classList.remove("is-visible"), 700);
        }
      });
      el.board.addEventListener("pointerleave", () => el.mouseTorch.classList.remove("is-visible"));
      el.wordGrid.addEventListener("pointerover", (event) => {
        const target = event.target.closest("[data-target]");
        if (target) selectTarget(target.dataset.target);
      });
      el.wordGrid.addEventListener("click", (event) => {
        const target = event.target.closest("[data-target]");
        if (target) selectTarget(target.dataset.target);
      });
      el.wordGrid.addEventListener("focusin", (event) => {
        const target = event.target.closest("[data-target]");
        if (target) selectTarget(target.dataset.target);
      });

      el.interaction.addEventListener("click", (event) => {
        const endingButton = event.target.closest("[data-ending-choice]");
        const soundButton = event.target.closest("[data-sound-choice]");
        const speechButton = event.target.closest("[data-speak]");
        const bankButton = event.target.closest("[data-bank-word]");
        const slotButton = event.target.closest("[data-slot]");
        const checkButton = event.target.closest("#checkBuilder");
        const truthButton = event.target.closest("[data-truth]");
        const spokenButton = event.target.closest("[data-spoken]");
        if (endingButton) answerEnding(endingButton.dataset.endingChoice);
        else if (soundButton) answerSound(soundButton.dataset.soundChoice);
        else if (speechButton) speak(speechButton.dataset.speak);
        else if (bankButton) {
          state.selectedWord = bankButton.dataset.bankWord;
          state.builderChecked = false;
          startTimer();
          renderBuilder();
        } else if (slotButton) {
          const index = Number(slotButton.dataset.slot);
          if (state.builderSolved.has(index)) return;
          if (state.selectedWord) {
            state.builder[index] = state.selectedWord;
            state.selectedWord = "";
          } else {
            state.builder[index] = "";
          }
          state.builderChecked = false;
          startTimer();
          renderBuilder();
        } else if (checkButton) checkBuilder();
        else if (truthButton) answerTruth(Number(truthButton.dataset.report), truthButton.dataset.truth === "true");
        else if (spokenButton) markSpoken(Number(spokenButton.dataset.spoken));
      });

      el.phaseNav.addEventListener("click", (event) => {
        const button = event.target.closest("[data-stage]");
        if (button && !button.disabled) setStage(Number(button.dataset.stage));
      });
      el.next.addEventListener("click", () => setStage(Number(el.next.dataset.nextStage)));
      el.timerToggle.addEventListener("click", () => {
        if (!state.timerStarted) startTimer();
        else state.timerPaused = !state.timerPaused;
        updateClock();
        updateProgress();
      });
      window.setInterval(() => {
        if (!state.timerStarted || state.timerPaused || state.remaining <= 0) return;
        state.remaining -= 1;
        updateClock();
        if (state.remaining === 0) showFeedback("45 минут прошли. Можно сделать паузу или спокойно завершить начатый этап.", "info");
      }, 1000);

      document.getElementById("rulesOpen").addEventListener("click", openRules);
      document.getElementById("rulesClose").addEventListener("click", () => el.rulesDialog.close());
      el.rulesDialog.addEventListener("click", (event) => {
        if (event.target === el.rulesDialog) el.rulesDialog.close();
      });

      document.getElementById("reflectionForm").addEventListener("submit", (event) => {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        const correct = values.get("reflectY") === "studies" && values.get("reflectEs") === "special" && values.get("reflectSound") === "iz";
        const result = document.getElementById("reflectionResult");
        if (correct) {
          state.reflectionComplete = true;
          result.textContent = "Все три ответа верны.";
          result.style.color = "#c2d6b9";
          document.getElementById("finalNote").hidden = false;
        } else {
          result.textContent = "Проверь карточки правил: consonant + y, -ch / -sh и звук в watches.";
          result.style.color = "#e2b590";
        }
      });

      const homeworkStorageKey = "tutorcall-academy-stars-2-flashlight-v1";
      let homeworkData = {};
      try {
        const storedAll = JSON.parse(window.localStorage.getItem(homeworkStorageKey) || "{}"); const storedHomework = (storedAll && storedAll.hw) || {};
        homeworkData = storedHomework && typeof storedHomework === "object" ? storedHomework : {};
      } catch (error) {
        homeworkData = {};
      }

      function renderHomeworkInputs() {
        document.getElementById("correctionList").innerHTML = homeworkCorrections.map((item) => `<label class="correction-row"><span>${item.prompt}</span><input type="text" inputmode="text" autocomplete="off" data-correction-id="${item.id}" aria-label="Правильная форма для: ${item.prompt}" placeholder="форма"><span class="correction-status" id="status-${item.id}" aria-hidden="true"></span></label>`).join("");
        document.getElementById("homeworkPronunciation").innerHTML = homeworkSounds.map((item, index) => `<label class="pron-row"><strong>${item.word}</strong><select data-sound-id="sound${index}" aria-label="Звук окончания в слове ${item.word}"><option value="">звук</option><option value="s">/s/</option><option value="z">/z/</option><option value="iz">/ɪz/</option></select></label>`).join("");
        document.querySelectorAll("[data-correction-id]").forEach((input) => { input.value = homeworkData.corrections?.[input.dataset.correctionId] || ""; });
        document.querySelectorAll("[data-sound-id]").forEach((select) => { select.value = homeworkData.sounds?.[select.dataset.soundId] || ""; });
        document.querySelectorAll("[data-homework-text]").forEach((field) => { field.value = homeworkData[field.dataset.homeworkText] || ""; });
        updateSentenceCount("friendSentences", "friendSentenceCount");
        updateSentenceCount("ownSentences", "ownSentenceCount");
      }

      function saveHomework() {
        homeworkData.friend = document.getElementById("friendSentences").value;
        homeworkData.own = document.getElementById("ownSentences").value;
        homeworkData.corrections = {};
        homeworkData.sounds = {};
        document.querySelectorAll("[data-correction-id]").forEach((input) => { homeworkData.corrections[input.dataset.correctionId] = input.value; });
        document.querySelectorAll("[data-sound-id]").forEach((select) => { homeworkData.sounds[select.dataset.soundId] = select.value; });
        try {
          let allData = {}; try { allData = JSON.parse(window.localStorage.getItem(homeworkStorageKey) || "{}") || {}; } catch (e2) { allData = {}; } allData.hw = homeworkData; window.localStorage.setItem(homeworkStorageKey, JSON.stringify(allData)); if (window.TC) { window.TC.S.hw = homeworkData; }
          document.getElementById("homeworkSaveStatus").textContent = "Сохранено локально в этом браузере.";
        } catch (error) {
          document.getElementById("homeworkSaveStatus").textContent = "Можно продолжать заполнять в этой вкладке; сохранение браузером недоступно.";
        }
      }

      function updateSentenceCount(textId, countId) {
        const text = document.getElementById(textId).value.trim();
        const count = text ? text.split(/[.!?]+/).filter((sentence) => sentence.trim()).length : 0;
        document.getElementById(countId).textContent = `${count} предложений · цель 6–8`;
      }

      document.querySelectorAll("[data-homework-text]").forEach((field) => {
        field.addEventListener("input", () => {
          updateSentenceCount(field.id, field.id === "friendSentences" ? "friendSentenceCount" : "ownSentenceCount");
          saveHomework();
        });
      });
      document.getElementById("correctionList").addEventListener("input", saveHomework);
      document.getElementById("homeworkPronunciation").addEventListener("change", saveHomework);

      document.getElementById("checkCorrections").addEventListener("click", () => {
        let correct = 0;
        homeworkCorrections.forEach((item) => {
          const input = document.querySelector(`[data-correction-id="${item.id}"]`);
          const ok = input.value.trim().toLowerCase() === item.answer;
          const status = document.getElementById(`status-${item.id}`);
          status.textContent = ok ? "✓" : "";
          status.style.color = ok ? "#a8ca9a" : "#e2b590";
          input.setAttribute("aria-invalid", String(!ok));
          correct += Number(ok);
        });
        const feedback = document.getElementById("correctionFeedback");
        feedback.className = `hw-feedback${correct < homeworkCorrections.length ? " is-error" : ""}`;
        feedback.textContent = correct === homeworkCorrections.length ? "Все окончания исправлены." : `${correct} из 6 верно. Вспомни -es после -ch / -o и -ies после согласной + y.`;
      });

      document.getElementById("checkPronunciation").addEventListener("click", () => {
        let correct = 0;
        homeworkSounds.forEach((item, index) => {
          const select = document.querySelector(`[data-sound-id="sound${index}"]`);
          const ok = select.value === item.sound;
          select.setAttribute("aria-invalid", String(!ok));
          correct += Number(ok);
        });
        const feedback = document.getElementById("pronunciationFeedback");
        feedback.className = `hw-feedback${correct < homeworkSounds.length ? " is-error" : ""}`;
        feedback.textContent = correct === homeworkSounds.length ? "Все звуки выбраны верно. Отлично произнесено!" : `${correct} из 6 верно. Помни: likes /s/, plays и studies /z/, watches и finishes /ɪz/.`;
      });

      renderHomeworkInputs();
      renderStage();
      updateClock();
    window.__arenaState = state;
    window.__arenaRender = () => renderStage();
    window.__arenaWord = () => getActiveWord();
    window.__arenaReport = (i) => reportItems[i] ? reportItems[i].truth : null;
})();
  