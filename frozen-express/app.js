/* The Frozen Express — student app */
(function () {
  const STORAGE = FE.STORAGE;
  const CODE = FE.ENDING_CODE;
  const book = document.getElementById("book");
  let resetting = false;
  let draggedId = null;
  let state = load();

  function defaultState() {
    return {
      corridor: FE.corridor.map(() => ""),
      lady: FE.lady.map(() => ""),
      interview: FE.interview.map(() => ""),
      evidence: {},
      alibis: FE.alibis.map(() => ""),
      traps: FE.traps.map(() => ""),
      gaps: {},
      verdict: "",
      radioChecks: FE.radioChecklist.map(() => false),
      radioNotes: "",
      homework: "",
      stamps: FE.stamps.map(() => false),
      checked: {},
      reflection: ["", "", ""],
      bankSeed: Math.random().toString(36).slice(2),
      timer: 60,
      timerOn: false
    };
  }

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE) || "null");
      if (!raw || typeof raw !== "object") return defaultState();
      return Object.assign(defaultState(), raw);
    } catch (e) {
      return defaultState();
    }
  }

  function save() {
    if (resetting) return;
    try {
      const copy = Object.assign({}, state, { timerOn: false });
      localStorage.setItem(STORAGE, JSON.stringify(copy));
    } catch (e) {}
  }

  window.addEventListener("beforeunload", () => save());

  function shuffle(arr, seed) {
    const a = arr.slice();
    let h = 0;
    const s = String(seed || "s");
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    for (let i = a.length - 1; i > 0; i--) {
      h = (h * 1664525 + 1013904223) >>> 0;
      const j = h % (i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[“”«»]/g, '"')
      .replace(/\b(isn't|isn’t)\b/g, "is not")
      .replace(/\b(hasn't|hasn’t)\b/g, "has not")
      .replace(/\b(haven't|haven’t)\b/g, "have not")
      .replace(/\b(didn't|didn’t)\b/g, "did not")
      .replace(/\b(can't|can’t)\b/g, "cannot")
      .replace(/[()]/g, " ")
      .replace(/[.,!?;:]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function explodeModel(str) {
    const out = [];
    const walk = (s) => {
      if (s.includes("(that)")) {
        walk(s.replace("(that)", "that"));
        walk(s.replace("(that)", ""));
      } else out.push(s);
    };
    walk(str);
    return out;
  }

  function reportVariants(item) {
    let models = explodeModel(item.model).concat((item.accept || []).flatMap(explodeModel));
    if (item.acceptTold) {
      const extra = [];
      models.forEach((m) => {
        if (/^She said\b/i.test(m)) {
          extra.push(m.replace(/^She said/i, "She told us"));
          extra.push(m.replace(/^She said/i, "She told me"));
        }
        if (/^He said\b/i.test(m)) {
          extra.push(m.replace(/^He said/i, "He told us"));
          extra.push(m.replace(/^He said/i, "He told me"));
        }
      });
      models = models.concat(extra);
    }
    return models.map(norm).map((s) => s.replace(/\s+/g, " ").trim());
  }

  function dropOptionalThat(s) {
    return s.replace(/\b(said|told us|told me)\s+that\b/g, "$1").replace(/\s+/g, " ").trim();
  }

  function checkReport(item, value) {
    const v = dropOptionalThat(norm(value));
    if (!v) return false;
    return reportVariants(item).some((m) => dropOptionalThat(m) === v);
  }

  function checkGap(item, value) {
    const v = norm(value);
    if (!v) return false;
    const opts = [item.answer].concat(item.accept || []).map(norm);
    return opts.includes(v);
  }

  function checkVerdict(text) {
    const v = norm(text);
    const namesVale = /\b(vale|journalist|reporter)\b/.test(v);
    const reason = /notebook|written nothing|has written nothing|photograph|stopped to take|cigarette holder|unlocking|had been writing/.test(v);
    return namesVale && reason;
  }

  let voices = [];
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    voices = speechSynthesis.getVoices() || [];
  }
  if ("speechSynthesis" in window) {
    loadVoices();
    speechSynthesis.addEventListener("voiceschanged", loadVoices);
  }
  function pickVoice() {
    loadVoices();
    const prefer = voices.filter((v) => /^en(-|_)GB/i.test(v.lang) || /British|UK English/i.test(v.name));
    return prefer[0] || voices.find((v) => /^en/i.test(v.lang)) || null;
  }
  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB";
    const v = pickVoice();
    if (v) u.voice = v;
    u.rate = 0.95;
    speechSynthesis.speak(u);
  }
  function stopSpeak() {
    try { speechSynthesis.cancel(); } catch (e) {}
  }

  let timerId = null;
  function stopTimer() {
    state.timerOn = false;
    if (timerId) { clearInterval(timerId); timerId = null; }
    const el = document.getElementById("timer-display");
    if (el) el.textContent = fmtTime(state.timer);
    const start = document.getElementById("timer-start");
    if (start) start.textContent = "Start one minute";
  }
  function fmtTime(n) {
    const m = Math.floor(n / 60);
    const s = n % 60;
    return String(m).padStart(1, "0") + ":" + String(s).padStart(2, "0");
  }
  function startTimer() {
    if (state.timerOn) { stopTimer(); return; }
    if (state.timer <= 0) state.timer = 60;
    state.timerOn = true;
    const start = document.getElementById("timer-start");
    if (start) start.textContent = "Pause";
    timerId = setInterval(() => {
      state.timer = Math.max(0, state.timer - 1);
      const el = document.getElementById("timer-display");
      if (el) el.textContent = fmtTime(state.timer);
      if (state.timer === 0) stopTimer();
    }, 1000);
  }

  function setStamp(i, on) {
    if (!!state.stamps[i] === !!on) return;
    state.stamps[i] = !!on;
    save();
    paintStamps();
    paintEnding();
  }
  function paintStamps() {
    const n = state.stamps.filter(Boolean).length;
    document.querySelectorAll("[data-stamp-count]").forEach((el) => { el.textContent = n + " / 5 filed"; });
    document.querySelectorAll("[data-stamp]").forEach((btn) => {
      const i = Number(btn.getAttribute("data-stamp"));
      const on = !!state.stamps[i];
      btn.classList.toggle("is-checked", on);
      btn.setAttribute("aria-checked", on ? "true" : "false");
      const mark = btn.querySelector("[data-stamp-mark]");
      if (mark) mark.textContent = on ? "X" : "";
    });
  }
  function allStamps() { return state.stamps.every(Boolean); }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function corner(right) {
    return `<svg class="corner-mark${right ? " corner-mark-right" : ""}" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <path d="M2 54V2h52M8 45V8h37M2 2l21 21M9 9l23 23M2 22c12 0 20 8 20 20M22 2c0 12 8 20 20 20"/>
      <path d="M17 6v7h-7M6 17h7v-7M28 8h17M8 28v17"/>
    </svg>`;
  }
  function page(id, left, center, right, cls, inner) {
    return `<section id="${id}" class="paper-page ${cls || ""}" aria-labelledby="${id}-title">
      ${corner(false)}${corner(true)}
      <div class="page-inner">
        <header class="page-masthead">
          <span>${esc(left)}</span>
          <a href="#file">${esc(center)}</a>
          <span>${esc(right)}</span>
        </header>
        ${inner}
      </div>
    </section>`;
  }
  function ttsBtn(text, label) {
    return `<button type="button" class="btn-tts" data-speak="${esc(text)}">${label || "Listen (en-GB)"}</button>`;
  }
  function bankHtml(chips, key) {
    const items = shuffle(chips, state.bankSeed + key);
    return `<span class="bank-label">Word bank — tap a phrase to add it. There are traps.</span>
      <div class="bank" data-bank="${esc(key)}">
        ${items.map((c) => `<button type="button" class="chip" data-chip="${esc(c)}">${esc(c)}</button>`).join("")}
      </div>`;
  }
  function choicesHtml(options, name, value, checked) {
    const items = shuffle(options, state.bankSeed + name);
    return `<div class="choice-list" role="radiogroup" aria-label="${esc(name)}">
      ${items.map((o) => {
        const on = value === o.id;
        let cls = "choice";
        if (checked && on) cls += o.ok ? " is-right" : " is-wrong";
        return `<label class="${cls}">
          <input type="radio" name="${esc(name)}" value="${esc(o.id)}" ${on ? "checked" : ""}>
          <span>${esc(o.text)}</span>
        </label>`;
      }).join("")}
    </div>`;
  }

  function reportRow(item, index, group, value, checked) {
    const ok = checked ? checkReport(item, value) : null;
    const rowCls = "report-row" + (ok === true ? " is-correct" : ok === false ? " is-incorrect" : "");
    const speaker = item.speaker || "INSPECTOR HOLLOWAY";
    const who = /vale/i.test(speaker) ? "vale" : /crane/i.test(speaker) ? "crane" : /winter/i.test(speaker) ? "winterbourne" : "holloway";
    const person = FE.cast.find((c) => c.id === who);
    return `<li class="${rowCls}" data-report="${group}" data-index="${index}">
      <div class="report-quote">
        <span class="row-number">${String(index + 1).padStart(2, "0")}</span>
        <div>
          <div class="row-eyebrow">${esc(speaker)}${item.type ? " / " + esc(item.type) : ""}${item.essential ? `<span class="essential-mark">KEY CLUE</span>` : ""}</div>
          <div class="quote-tools">
            ${person ? `<img class="line-avatar" src="${person.avatar}" alt="">` : ""}
            ${ttsBtn(item.quote)}
          </div>
          <blockquote>"${esc(item.quote)}"</blockquote>
        </div>
      </div>
      ${bankHtml(item.bank, group + "-" + index)}
      <label class="report-response">
        <span>OFFICIAL RECORD</span>
        <textarea rows="2" data-field="${group}" data-index="${index}" placeholder="${esc(item.hint || "She said (that)...")}" aria-label="Report statement ${index + 1}: ${esc(item.quote)}">${esc(value)}</textarea>
      </label>
    </li>`;
  }

  function renderCover() {
    const cards = FE.cast.map((c) => `
      <figure class="cover-cast-card">
        <img src="${c.cast}" alt="${esc(c.name)} — ${esc(c.role)}" width="576" height="432">
        <figcaption>
          <h3>${esc(c.name)}</h3>
          <span class="character-role">${esc(c.role)}</span>
        </figcaption>
      </figure>`).join("");
    return page("file", "THE FROZEN EXPRESS", "The file", "CASE FILE / 10-11", "cover-page", `
      <div class="cover-cast">
        <h2>The passengers on board</h2>
        <p class="page-subtitle">Four faces of the case. Read the name and the role — you will hear these voices in every carriage.</p>
        <div class="cover-cast-grid">${cards}</div>
      </div>
      <div class="start-ru">
        <h2 id="file-title-ru">Дело на застрявшем экспрессе</h2>
        <p>Сегодня ты — напарник инспектора Холлоуэя. Поезд Frozen Express застрял во вьюге. Из сейфа леди Уинтерборн пропала бриллиантовая брошь. Твоя работа — точно пересказывать чужие слова, отличать процесс от результата и не попадаться на грамматические ловушки в алиби.</p>
        <p class="goal">Цель урока: пройти четыре вагона улик, заполнить статью в The Midnight Gazette и получить код дела. Все вагоны открыты сразу. Озвучка и таймер включаются только по кнопке.</p>
      </div>
      <div class="cover-heading">
        <span class="section-label">A 45-minute English investigation / Grades 10-11</span>
        <h1 id="file-title" class="display-title">The Frozen Express</h1>
        <p class="cover-deck">A diamond brooch. A locked compartment. Four carriages of testimony in a snowbound midnight mystery.</p>
      </div>
      
      <div class="case-opening">
        <p>The train stopped in a blizzard at ten o'clock. By midnight, Lady Winterbourne's diamond brooch had vanished from a first-class safe. Inspector Holloway needs a partner who will follow the evidence rather than the loudest voice.</p>
        <blockquote>"Tell me exactly what they said, not what you think they meant." <cite>Inspector Holloway</cite></blockquote>
      </div>
      <div class="timeline-block">
        <h2>What we know before we board</h2>
        <dl>${FE.timeline.map((t) => `<div><dt>${esc(t.time)}</dt><dd>${esc(t.detail)}</dd></div>`).join("")}</dl>
      </div>
      <a class="chapter-link" href="#characters">Meet the passengers <span aria-hidden="true">→</span></a>
      <a class="btn-next" href="#characters">Дальше</a>
    `);
  }

  function renderCharacters() {
    const grid = FE.cast.map((c) => `
      <figure class="character-card">
        <div class="character-image"><img src="${c.cast}" alt="${esc(c.name)} aboard the Frozen Express" loading="lazy"></div>
        <figcaption>
          <h3>${esc(c.name)}</h3>
          <span class="character-role">${esc(c.role)}</span>
          <p>${esc(c.description)}</p>
          <blockquote>"${esc(c.quote)}"</blockquote>
          ${ttsBtn(c.quote, "Listen to the quote")}
        </figcaption>
      </figure>`).join("");
    return page("characters", "THE FROZEN EXPRESS", "The file", "CHARACTERS", "characters-page", `
      <h2 id="characters-title" class="page-title">Meet the characters</h2>
      <p class="page-subtitle">Read the names, the roles and the quotes. You will hear these voices again in every carriage.</p>
      <div class="character-grid">${grid}</div>
      <a class="btn-next" href="#route">Дальше</a>
    `);
  }

  function renderRoute() {
    const cars = FE.cars.map((z) => `
      <a href="#${z.id}" class="train-car train-${z.tone}" aria-label="Carriage ${z.number}: ${esc(z.name)}">
        <span class="train-windows" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        <small>CARRIAGE ${z.number}</small>
        <strong>${esc(z.name)}</strong>
        <em>${esc(z.teaser)}</em>
      </a>`).join("");
    const links = FE.cars.map((z) => `
      <a href="#${z.id}" class="route-link">
        <span>${z.number} / ${esc(z.time)} / ${esc(z.topic.toUpperCase())}</span>
        <strong>${z.number}. ${esc(z.name)}</strong>
        <small>${esc(z.teaser)}. Follow the evidence to the next carriage.</small>
      </a>`).join("");
    const stamps = FE.stamps.map((z, i) => `
      <button type="button" class="tracker-stamp" data-stamp="${i}" role="checkbox" aria-checked="false" aria-label="${esc(z.toLowerCase())}">
        <span data-stamp-mark aria-hidden="true"></span>
        <small>${esc(z)}</small>
      </button>`).join("");
    return page("route", "THE FROZEN EXPRESS", "The route", "TRAIN MAP", "route-page", `
      <h2 id="route-title" class="page-title">Map of the Frozen Express</h2>
      <p class="page-subtitle">Four carriages, four stages of the investigation, from left to right. You can open any carriage now. After you check a stage, its stamp lights up.</p>
      <div class="train-scroll" aria-label="Scroll to explore the four train carriages">
        <div class="train-diagram">
          <span class="train-caption">THE FROZEN EXPRESS / NIGHT, BLIZZARD, ALL DOORS LOCKED FROM THE OUTSIDE</span>
          <div class="train-body">
            <div class="train-engine" aria-label="Engine"><span class="engine-light"></span><span>ENGINE</span></div>
            ${cars}
          </div>
        </div>
      </div>
      <p class="swipe-hint">On a small screen, swipe the train to see every carriage.</p>
      <div class="route-links">${links}</div>
      <p class="route-next">After the dining car: <a href="#newsroom">file the Gazette story</a>, then <a href="#wrap">go live on the air</a>.</p>
      <div class="tracker-board">
        <div class="tracker-heading">
          <span>CLUE TRACKER</span>
          <strong data-stamp-count>0 / 5 filed</strong>
        </div>
        <div class="tracker-grid">${stamps}</div>
      </div>
      <a class="btn-next" href="#grammar-one">Дальше</a>
    `);
  }

  function renderGrammar1() {
    return page("grammar-one", "THE FROZEN EXPRESS", "Reference", "GRAMMAR / 1 OF 2", "reference-page", `
      <h2 id="grammar-one-title" class="page-title">Grammar reference</h2>
      <p class="page-subtitle">Open the box you need for 30–60 seconds, then go back to the evidence.</p>
      <div class="grammar-stack">
        <section class="grammar-panel grammar-navy" aria-label="1 / REPORTED SPEECH AND SEQUENCE OF TENSES">
          <h3>1 / REPORTED SPEECH &amp; SEQUENCE OF TENSES</h3>
          <div class="grammar-body">
            <p class="grammar-formula">Direct words move one step back: <em>am &gt; was, have done &gt; had done, will &gt; would, can &gt; could.</em></p>
            <ul>
              <li><span class="grammar-tag">STATEMENT</span><span>"The brooch is missing." → He said the brooch <strong>was</strong> missing.</span></li>
              <li><span class="grammar-tag">PERFECT</span><span>"I have locked the door." → He said he <strong>had locked</strong> the door.</span></li>
              <li><span class="grammar-tag">QUESTION</span><span>"Did you see anyone?" → He asked <strong>if / whether I had seen</strong> anyone.</span></li>
              <li><span class="grammar-tag">WH-QUESTION</span><span>"Why are you looking at my keys?" → He asked why we <strong>were looking</strong> at his keys.</span></li>
              <li><span class="grammar-tag">REQUEST</span><span>"Please follow me." → He <strong>asked me to follow</strong> him.</span></li>
              <li><span class="grammar-tag">SAY / TELL</span><span><strong>say (that)</strong> / <strong>tell someone (that)</strong> / <strong>ask someone to</strong></span></li>
            </ul>
            <p class="grammar-footnote">Reported questions use statement word order. Do not keep did or the question mark.</p>
          </div>
        </section>
        <section class="grammar-panel grammar-wine" aria-label="2 / PRESENT PERFECT CONTINUOUS VS PERFECT">
          <h3>2 / PRESENT PERFECT CONTINUOUS VS PERFECT</h3>
          <div class="grammar-body">
            <p class="grammar-formula"><em>have / has been doing</em> = the process, often with a visible trace. <em>have / has done</em> = the result, the finished fact.</p>
            <ul>
              <li><span class="grammar-tag">PROCESS</span><span>Someone <strong>has been smoking</strong> here. The smell is still in the corridor.</span></li>
              <li><span class="grammar-tag">RESULT</span><span>Someone <strong>has opened</strong> the safe. The safe is open now.</span></li>
              <li><span class="grammar-tag">PROCESS</span><span>She <strong>has been writing</strong> all evening. That is her story: a long activity.</span></li>
              <li><span class="grammar-tag">RESULT</span><span>She <strong>has written nothing</strong>. The empty notebook is the result.</span></li>
            </ul>
          </div>
        </section>
      </div>
      <div class="grammar-warning">
        <h3>Watch out</h3>
        <p>Do not keep question form: <s>She asked did I see anyone.</s> <strong>She asked if I had seen anyone.</strong></p>
        <p>Do not drop the backshift after a past reporting verb: <s>She said I am upset.</s> <strong>She said she was upset.</strong></p>
        <p>Process leaves evidence of activity; result names the finished change. Both can be true at once.</p>
      </div>
      <div class="reference-table">
        <h3>Sequence of tenses at a glance</h3>
        <table>
          <thead><tr><th>DIRECT SPEECH</th><th>AFTER A PAST REPORTING VERB</th></tr></thead>
          <tbody>
            <tr><td>am / is / are</td><td>was / were</td></tr>
            <tr><td>present simple (lock, hear)</td><td>past simple (locked, heard)</td></tr>
            <tr><td>past simple / present perfect</td><td>past perfect (had locked, had put)</td></tr>
            <tr><td>present perfect continuous</td><td>past perfect continuous (had been writing)</td></tr>
            <tr><td>will / can / must</td><td>would / could / must (or had to)</td></tr>
            <tr><td>Please check... / Don't tell...</td><td>asked us to check... / asked us not to tell...</td></tr>
          </tbody>
        </table>
      </div>
      <a class="btn-next" href="#grammar-two">Дальше</a>
    `);
  }

  function renderGrammar2() {
    return page("grammar-two", "THE FROZEN EXPRESS", "Reference", "GRAMMAR / 2 OF 2", "reference-page", `
      <h2 id="grammar-two-title" class="page-title">Grammar reference, continued</h2>
      <p class="page-subtitle">On this train, a single word after the verb can move a suspect from one carriage to another, or break an alibi.</p>
      <div class="grammar-stack">
        <section class="grammar-panel grammar-green" aria-label="3 / GERUND VS INFINITIVE">
          <h3>3 / GERUND VS INFINITIVE: STOP, REMEMBER, TRY, FORGET</h3>
          <div class="grammar-body">
            <p class="grammar-formula">The form after the verb changes the meaning. That change can be the whole case.</p>
            <ul>
              <li><span class="grammar-tag">STOP + -ING</span><span>I <strong>stopped checking</strong> tickets at eleven. I finished that activity.</span></li>
              <li><span class="grammar-tag">STOP + TO</span><span>I <strong>stopped to check</strong> the door. I stopped what I was doing in order to check.</span></li>
              <li><span class="grammar-tag">REMEMBER + -ING</span><span>I <strong>remember unlocking</strong> the door. I have a memory of that action.</span></li>
              <li><span class="grammar-tag">REMEMBER + TO</span><span>Remember <strong>to lock</strong> the door. Do not fail to do it.</span></li>
              <li><span class="grammar-tag">FORGET + TO</span><span>I <strong>forgot to close</strong> the door. I failed to do it.</span></li>
              <li><span class="grammar-tag">FORGET + -ING</span><span>I will never <strong>forget opening</strong> the safe. I will always remember that moment.</span></li>
              <li><span class="grammar-tag">TRY + TO</span><span>I <strong>tried to interview</strong> her. I attempted it, and maybe failed.</span></li>
              <li><span class="grammar-tag">TRY + -ING</span><span>I <strong>tried knocking</strong> louder. I experimented with a method.</span></li>
            </ul>
          </div>
        </section>
        <section class="grammar-panel grammar-gold" aria-label="4 / THE PASSIVE AND IS SAID TO">
          <h3>4 / THE PASSIVE &amp; IS SAID TO...</h3>
          <div class="grammar-body">
            <p class="grammar-formula"><em>be + past participle</em> in the tense you need. For rumours, <em>is said / believed / reported to</em> + infinitive (or <em>to have + past participle</em>).</p>
            <ul>
              <li><span class="grammar-tag">PRESENT PERFECT</span><span>The safe <strong>has been opened</strong>. The brooch <strong>has been stolen</strong>.</span></li>
              <li><span class="grammar-tag">PRESENT CONTINUOUS</span><span>The case <strong>is being investigated</strong> now.</span></li>
              <li><span class="grammar-tag">RUMOUR NOW</span><span>Mr Crane <strong>is said to be</strong> nervous. He <strong>is believed to have unlocked</strong> the door.</span></li>
              <li><span class="grammar-tag">RUMOUR PAST</span><span>Ms Vale <strong>is reported to have been</strong> in first class at eleven.</span></li>
              <li><span class="grammar-tag">STRONGER</span><span>The brooch <strong>is believed to have been taken</strong> after eleven.</span></li>
            </ul>
          </div>
        </section>
      </div>
      <div class="grammar-warning">
        <h3>Watch out</h3>
        <p><s>She is said that she stole it.</s> <strong>She is said to have stolen it.</strong> / <strong>It is said that she stole it.</strong></p>
        <p><s>The case is being investigateded.</s> <strong>The case is being investigated.</strong></p>
        <p>Passive Perfect Continuous exists, but it sounds heavy. Use a clearer active or passive form when you can.</p>
      </div>
      <div class="reference-table meaning-table">
        <h3>The meaning changes with the form</h3>
        <table>
          <thead><tr><th>VERB + -ING</th><th>VERB + TO-INFINITIVE</th></tr></thead>
          <tbody>
            <tr><td><em>stopped checking</em> = finished the activity</td><td><em>stopped to check</em> = paused in order to check</td></tr>
            <tr><td><em>remember unlocking</em> = memory of a past action</td><td><em>remember to lock</em> = do not fail to lock</td></tr>
            <tr><td><em>forget opening</em> = a memory you will always have</td><td><em>forgot to close</em> = failed to do it</td></tr>
            <tr><td><em>tried knocking</em> = experimented with a method</td><td><em>tried to interview</em> = attempted, maybe failed</td></tr>
          </tbody>
        </table>
      </div>
      <a class="btn-next" href="#corridor">Дальше</a>
    `);
  }

  function renderCorridor() {
    const rows = FE.corridor.map((item, i) => reportRow(item, i, "corridor", state.corridor[i] || "", !!state.checked.corridor)).join("");
    return page("corridor", "THE FROZEN EXPRESS", "Carriage 1", "REPORTED SPEECH / 5 MIN", "activity-page", `
      <span class="section-label">Carriage 1 / The investigation begins</span>
      <h2 id="corridor-title" class="page-title">The Corridor</h2>
      <p class="scene-line">Warm lamps, wood panelling, frost on the windows. The blizzard roars outside. Holloway is already waiting.</p>
      <div class="scene-quote">
        <img src="images/holloway.webp" alt="Inspector Holloway in the train corridor" loading="lazy">
        <div>
          <span>BRIEFING AT MIDNIGHT / READ ALOUD</span>
          ${ttsBtn("The Frozen Express has been stuck here since ten. A diamond brooch is missing from first class. I need a partner who can listen, and who can tell me exactly what people said. Follow me.", "Listen to Holloway")}
          <p>Inspector Holloway closes his notebook and studies you over the gold rim of his magnifying glass. "The Frozen Express has been stuck here since ten," he says. "A diamond brooch is missing from first class. I need a partner who can listen, and who can tell me exactly what people said. Follow me."</p>
        </div>
      </div>
      <div class="task-heading">
        <h3>What did the inspector just say?</h3>
        <a href="#grammar-one">Grammar reference / 1</a>
      </div>
      <p class="task-instruction">Listen to each line in Holloway's voice. Report it, beginning with <strong>He said</strong> or <strong>He asked</strong>. Backshift the tense, use statement order after <em>if/whether</em>, and turn the request into <em>asked me to</em>. Build the sentence from the bank — some phrases are traps.</p>
      <p class="worked-example"><span>WORKED EXAMPLE</span> "The brooch is missing." → <strong>He said (that) the brooch was missing.</strong></p>
      <ol class="report-list">${rows}</ol>
      <div class="activity-actions">
        <button type="button" class="action-button" data-check="corridor">Check the briefing</button>
        <span role="status" id="status-corridor"></span>
      </div>
      <div id="fb-corridor"></div>
      <a class="btn-next" href="#first-class">Дальше</a>
    `);
  }

  function renderInterview() {
    const lady = FE.lady.map((item, i) => reportRow(item, i, "lady", state.lady[i] || "", !!state.checked.lady)).join("");
    const lines = FE.interview.map((item, i) => reportRow(item, i, "interview", state.interview[i] || "", !!state.checked.interview)).join("");
    return page("first-class", "THE FROZEN EXPRESS", "Carriage 2", "REPORTED SPEECH / 12 MIN", "activity-page", `
      <span class="section-label">Carriage 2 / First-class compartment</span>
      <h2 id="first-class-title" class="page-title">The Interview</h2>
      <p class="scene-line">Velvet seats, a frosted window, an empty safe. Lady Winterbourne's gloved hand is at her throat.</p>
      <div class="scene-quote">
        <img src="images/winterbourne.webp" alt="Lady Winterbourne in her first-class compartment" loading="lazy">
        <div>
          ${ttsBtn("You must help me. I'll ask the questions. You take the official record in reported speech. Every tense matters.")}
          <blockquote class="short-lead">"You must help me," Lady Winterbourne says. Holloway nods to you: "I'll ask the questions. You take the official record in reported speech. Every tense matters."</blockquote>
        </div>
      </div>
      <div class="task-heading">
        <h3>A / Lady Winterbourne's statement</h3>
        <span>4 statements</span>
      </div>
      <p class="task-instruction">Report each sentence, starting with <strong>She said (that)...</strong> or <strong>She told us (that)...</strong>. Change the pronouns and move the tense one step back. Use the bank; watch the traps.</p>
      <ol class="report-list two-column">${lady}</ol>
      <div class="activity-actions">
        <button type="button" class="action-button" data-check="lady">Check the statements</button>
        <span role="status" id="status-lady"></span>
      </div>
      <div id="fb-lady"></div>
      <div class="task-heading next-task-heading">
        <h3>B / Questions and requests</h3>
        <span>8 lines / three voices</span>
      </div>
      <p class="task-instruction">Report each line: <strong>asked if / whether</strong>, <strong>asked why</strong>, or <strong>asked us to / not to</strong>. Keep statement word order after the reporting verb.</p>
      <ol class="report-list two-column">${lines}</ol>
      <div class="activity-actions">
        <button type="button" class="action-button" data-check="interview">Check the questions</button>
        <span role="status" id="status-interview"></span>
      </div>
      <div id="fb-interview"></div>
      <a class="btn-next" href="#luggage">Дальше</a>
    `);
  }

  function evidenceCard(clue, placement) {
    const wrong = state.checked.evidence && placement && placement !== clue.type;
    return `<article class="evidence-card${wrong ? " is-wrong" : ""}" draggable="true" data-clue="${clue.id}" aria-label="Classify clue ${clue.id}">
      <div class="evidence-card-top"><strong>${String(clue.id).padStart(2, "0")}</strong>${clue.essential ? `<span class="essential-mark">KEY CLUE</span>` : ""}</div>
      <p>${esc(clue.text)}</p>
      <label>
        <span class="bank-label">File as</span>
        <select data-place="${clue.id}" aria-label="Classify clue ${clue.id}">
          <option value="">Unfiled</option>
          <option value="process"${placement === "process" ? " selected" : ""}>Process — has been doing</option>
          <option value="result"${placement === "result" ? " selected" : ""}>Result — has done</option>
        </select>
      </label>
    </article>`;
  }

  function renderEvidenceWorkspace() {
    const placed = state.evidence || {};
    const unfiled = FE.clues.filter((c) => !placed[c.id]);
    const remaining = unfiled.length;
    const unfiledHtml = shuffle(unfiled, state.bankSeed + "clues").map((c) => evidenceCard(c, "")).join("");
    const col = (type, label, hint) => {
      const cards = FE.clues.filter((c) => placed[c.id] === type).map((c) => evidenceCard(c, type)).join("");
      const empty = cards ? "" : `<p>Drop a clue here, or choose this column from the card menu.</p>`;
      return `<div class="evidence-column" data-drop="${type}">
        <div class="evidence-column-head"><h4>${label}</h4><span>${hint}</span></div>
        <div class="filed-clues">${cards}${empty}</div>
      </div>`;
    };
    return `
      <div class="evidence-workspace" id="evidence-workspace">
        <div class="unfiled-area">
          <div class="workspace-heading">
            <h4>Unfiled evidence</h4>
            <span>${remaining} remaining</span>
          </div>
          <div class="unfiled-grid" data-drop="">${unfiledHtml}</div>
          ${remaining === 0 ? `<p class="empty-evidence">Every clue has been filed. Check your reasoning below.</p>` : ""}
        </div>
        <div class="evidence-board">
          ${col("process", "PROCESS", "HAS BEEN DOING / ACTIVITY")}
          ${col("result", "RESULT", "HAS DONE / FINISHED FACT")}
        </div>
      </div>`;
  }

  function renderLuggage() {
    return page("luggage", "THE FROZEN EXPRESS", "Carriage 3", "PROCESS OR RESULT / 8 MIN", "activity-page luggage-page", `
      <span class="section-label">Carriage 3 / Evidence, not guesses</span>
      <h2 id="luggage-title" class="page-title">The Luggage Car</h2>
      <p class="scene-line">Stacked trunks, a lantern, cold blue light at a frosted window. Some clues show an activity; others show a finished fact.</p>
      <div class="scene-quote">
        <img src="images/crane.webp" alt="Mr Crane in the luggage car" loading="lazy">
        <div>
          ${ttsBtn("Don't jump to a name yet. First tell me what kind of evidence this is.")}
          <p>The luggage car smells of smoke and wet leather. A trunk is open and its contents are pulled out. Holloway holds up a gold button, then a slim cigarette holder. "Don't jump to a name yet. First tell me what kind of evidence this is."</p>
        </div>
      </div>
      <div class="task-heading">
        <h3>Process or result?</h3>
        <a href="#grammar-one">Grammar reference / 1</a>
      </div>
      <p class="task-instruction">A <strong>process</strong> leaves a trace of an activity (<em>has been doing</em>). A <strong>result</strong> names a finished change (<em>has done</em>). Drag cards to a column or use each card's menu.</p>
      ${renderEvidenceWorkspace()}
      <div class="activity-actions">
        <button type="button" class="action-button" data-check="evidence">Check the evidence</button>
        <span role="status" id="status-evidence"></span>
      </div>
      <div id="fb-evidence"></div>
      <p class="whiteboard-tip"><strong>Whiteboard tip:</strong> Vale said she had been writing all evening. She has written nothing. What does that do to her alibi?</p>
      <a class="btn-next" href="#dining">Дальше</a>
    `);
  }

  function renderDining() {
    const groups = ["Mr Crane", "Ms Vale"].map((person) => {
      const who = person === "Mr Crane" ? "crane" : "vale";
      const items = FE.alibis.map((item, i) => {
        if (item.person !== person) return "";
        return `<li>
          <div class="alibi-quote">
            <span class="row-number">${String(i + 1).padStart(2, "0")}</span>
            <img class="line-avatar" src="${FE.cast.find((c) => c.id === who).avatar}" alt="">
            <blockquote>"${esc(item.quote)}"</blockquote>
            ${item.essential ? `<span class="essential-mark">KEY CLUE</span>` : ""}
            ${ttsBtn(item.quote)}
          </div>
          <div>
            <span class="bank-label">WHAT IT MEANS / WHERE THEY WERE</span>
            ${choicesHtml(item.options, "alibi-" + i, state.alibis[i], !!state.checked.alibis)}
          </div>
        </li>`;
      }).join("");
      return `<div class="alibi-group">
        <h4>${esc(person)}<span>${person === "Mr Crane" ? "CONDUCTOR" : "JOURNALIST"}</span></h4>
        <ol>${items}</ol>
      </div>`;
    }).join("");
    const traps = FE.traps.map((t, i) => `
      <label>
        <span>${i + 1}. ${esc(t.q)}</span>
        ${choicesHtml(t.options, "trap-" + i, state.traps[i], !!state.checked.traps)}
      </label>`).join("");
    return page("dining", "THE FROZEN EXPRESS", "Carriage 4", "GERUND VS INFINITIVE / 9 MIN", "activity-page", `
      <span class="section-label">Carriage 4 / The grammar trap</span>
      <h2 id="dining-title" class="page-title">The Dining Car</h2>
      <p class="scene-line">White tablecloths, cold coffee, a blizzard at the window. Two stories. The grammar decides who was where.</p>
      <div class="scene-quote">
        <img src="images/vale.webp" alt="Ms Vale in the dining car" loading="lazy">
        <div>
          ${ttsBtn("Listen to the verb, not the confidence. Stopped checking is not the same as stopped to check.")}
          <p>Crane's lantern shakes in his hand. Vale smirks and taps her camera. Holloway murmurs, "Listen to the verb, not the confidence. Stopped checking is not the same as stopped to check."</p>
        </div>
      </div>
      <div class="task-heading">
        <h3>Decode the alibis</h3>
        <a href="#grammar-two">Grammar reference / 2</a>
      </div>
      <p class="task-instruction">Choose what each line <strong>means</strong> and <strong>where that person was</strong>. One option is right; the others twist the grammar.</p>
      <div class="alibi-columns">${groups}</div>
      <div class="activity-actions">
        <button type="button" class="action-button" data-check="alibis">Check the alibis</button>
        <span role="status" id="status-alibis"></span>
      </div>
      <div id="fb-alibis"></div>
      <div class="close-trap">
        <h3>Close the trap</h3>
        ${traps}
      </div>
      <div class="activity-actions">
        <button type="button" class="action-button" data-check="traps">Check the deductions</button>
        <span role="status" id="status-traps"></span>
      </div>
      <div id="fb-traps"></div>
      <a class="btn-next" href="#newsroom">Дальше</a>
    `);
  }

  function gapSpan(item) {
    const val = state.gaps[item.id] || "";
    let cls = "article-gap";
    if (state.checked.article) cls += checkGap(item, val) ? " is-correct" : " is-incorrect";
    const chips = shuffle(item.bank, state.bankSeed + item.id).map((c) => `<button type="button" class="chip" data-gap="${item.id}" data-chip="${esc(c)}">${esc(c)}</button>`).join("");
    return `<span class="${cls}" data-gap-wrap="${item.id}">
      <small>${esc(item.hint)}</small>
      <input value="${esc(val)}" data-gap="${item.id}" aria-label="Article gap: ${esc(item.hint)}" autocomplete="off">
      <span class="bank">${chips}</span>
    </span>`;
  }

  function renderNewsroom() {
    const g = {};
    FE.gaps.forEach((item) => { g[item.id] = gapSpan(item); });
    return page("newsroom", "THE FROZEN EXPRESS", "The newsroom", "PASSIVE / 7 MIN", "activity-page newsroom-page", `
      <span class="section-label">The Newsroom / File the story</span>
      <h2 id="newsroom-title" class="page-title">The Midnight Gazette</h2>
      <p class="page-subtitle">Complete the late edition with the correct passive form or <em>is said / believed / reported to</em>. Then file your verdict with one grammar-based reason. Tap a phrase from the bank under each gap — some forms are traps.</p>
      <div class="newspaper">
        <div class="newspaper-masthead">
          <span>SNOWBOUND SPECIAL</span>
          <strong>THE MIDNIGHT GAZETTE</strong>
          <span>LATE EDITION</span>
        </div>
        <h3>Diamond brooch stolen on the Frozen Express</h3>
        <p class="newspaper-byline">From our correspondent aboard the snowbound train</p>
        <div class="newspaper-copy">
          <p>The Frozen Express ${g.stuck} in a blizzard since ten o'clock. By midnight, a diamond brooch ${g.stolen} from Lady Winterbourne's compartment. The safe ${g.opened}, and the case ${g.investigated} by Inspector Holloway now.</p>
          <p>Mr Crane, the conductor, ${g.said} to have unlocked the door for a journalist. He ${g["not-believed"]} to be the thief; he ${g.seen} in the luggage car after eleven.</p>
          <p>Ms Vale ${g.reported} to have been in first class at the time of the theft. A cigarette holder ${g.left} under the seat, and her notebook ${g["not-touched"]}. She ${g.believed} to have taken the brooch.</p>
          <p>The passengers ${g.asked} to remain in their compartments until morning.</p>
        </div>
      </div>
      <div class="activity-actions">
        <button type="button" class="action-button" data-check="article">Check the article</button>
        <span role="status" id="status-article"></span>
      </div>
      <div id="fb-article"></div>
      <label class="verdict-field">
        <span>THE DETECTIVE'S VERDICT</span>
        ${bankHtml(FE.verdictBank, "verdict")}
        <textarea rows="3" data-verdict placeholder="In my opinion, the thief is ... because ..." aria-label="The detective's verdict">${esc(state.verdict)}</textarea>
      </label>
      <div class="activity-actions">
        <button type="button" class="action-button" data-check="verdict">Check the verdict</button>
        <span role="status" id="status-verdict"></span>
      </div>
      <div id="fb-verdict"></div>
      <a class="btn-next" href="#wrap">Дальше</a>
    `);
  }

  function renderWrap() {
    const checks = FE.radioChecklist.map((c, i) => `
      <label>
        <input type="checkbox" data-radio="${i}" ${state.radioChecks[i] ? "checked" : ""}>
        <span><strong>${esc(c.title)}</strong> — ${esc(c.detail)}</span>
      </label>`).join("");
    const words = state.homework.trim() ? state.homework.trim().split(/\s+/).length : 0;
    const ready = words >= 120 && words <= 150 ? " is-ready" : "";
    return page("wrap", "THE FROZEN EXPRESS", "The wrap", "ON THE AIR / HOMEWORK", "activity-page wrap-page", `
      <span class="section-label">Final dispatch / One minute on the air</span>
      <h2 id="wrap-title" class="page-title">The story leaves the station</h2>
      <p class="page-subtitle">The train is still stuck, but the news can travel. You are now the voice of The Midnight Gazette.</p>
      <p class="task-instruction">Speak for about one minute as if you were live on the radio. Use at least one example of each of the four structures and check it off before you go live. The timer starts only when you press the button.</p>
      <div class="broadcast-layout">
        <div class="broadcast-checklist">
          <h3>Your on-air checklist</h3>
          ${checks}
        </div>
        <div class="broadcast-console">
          <span class="console-kicker">LIVE FROM THE FROZEN EXPRESS</span>
          <div class="timer-display" id="timer-display">${fmtTime(state.timer)}</div>
          <div class="timer-actions">
            <button type="button" class="action-button" id="timer-start">Start one minute</button>
            <button type="button" class="quiet-button" id="timer-reset">Reset</button>
          </div>
          <p>Use the timer for a practice run. Record on your device if your teacher asks you to send a file.</p>
        </div>
      </div>
      <label class="report-notes-field">
        <span>QUICK NOTES FOR YOUR REPORT</span>
        <textarea rows="4" data-notes placeholder="Lady Winterbourne said that... / Vale has written nothing...">${esc(state.radioNotes)}</textarea>
      </label>
      <div class="homework-section">
        <div class="task-heading">
          <h3>Homework / File the finished edition</h3>
          <span>120-150 words</span>
        </div>
        <p class="task-instruction">Write the finished Gazette article without gaps. Use all four structures at least once: reported speech with backshift, one process and one result, a gerund/infinitive contrast, and a passive or rumour form. Build ideas from the bank — two phrases are traps and do not belong in a factual report.</p>
        ${bankHtml(FE.homeworkBank, "homework")}
        <label class="homework-field">
          <span>YOUR FINISHED ARTICLE</span>
          <textarea rows="9" data-homework placeholder="The Frozen Express has been stuck in a blizzard since ten o'clock...">${esc(state.homework)}</textarea>
        </label>
        <p class="word-count${ready}" id="word-count" role="status">${words} words / target 120-150. Your draft is saved on this device.</p>
      </div>
      <a class="btn-next" href="#ending">Дальше</a>
    `);
  }

  function endingInner() {
    const unlocked = allStamps();
    const refs = FE.reflection.map((q, i) => `
      <label for="refl-${i}">${esc(q)}</label>
      <textarea id="refl-${i}" data-refl="${i}" rows="3">${esc(state.reflection[i] || "")}</textarea>`).join("");
    if (unlocked) {
      return `
        <h2 id="ending-title" class="page-title">The case is closed</h2>
        <p class="page-subtitle">The train can move again. You filed every stamp in the clue tracker.</p>
        <div class="final-code">
          <span>YOUR CASE CODE</span>
          <strong id="ending-code">${esc(CODE)}</strong>
        </div>
        <div class="reflection">
          <h3>A short reflection</h3>
          ${refs}
        </div>`;
    }
    return `
      <h2 id="ending-title" class="page-title">The file is not complete yet</h2>
      <p class="ending-locked">Код дела откроется, когда зажгутся все пять штампов: брифинг, показания, улики, алиби и статья с вердиктом. Домашка и эфир для кода не обязательны. Все вагоны уже открыты — вернись и проверь ответы.</p>
      <p class="page-subtitle">${state.stamps.filter(Boolean).length} / 5 stamps filed.</p>
      <div class="reflection">
        <h3>A short reflection</h3>
        ${refs}
      </div>`;
  }

  function renderEnding() {
    return page("ending", "THE FROZEN EXPRESS", "The close", "CASE CODE", "ending-page", `<div id="ending-inner">${endingInner()}</div>
      <footer class="book-ending"><span></span>The case is closed. The train can move again.<span></span></footer>`);
  }

  function paintEnding() {
    const box = document.getElementById("ending-inner");
    if (box) box.innerHTML = endingInner();
  }

  function render() {
    book.innerHTML = [
      renderCover(), renderCharacters(), renderRoute(), renderGrammar1(), renderGrammar2(),
      renderCorridor(), renderInterview(), renderLuggage(), renderDining(),
      renderNewsroom(), renderWrap(), renderEnding()
    ].join("");
    paintStamps();
    refreshStatuses();
  }

  function refreshStatuses() {
    if (state.checked.corridor) paintReportCheck("corridor", FE.corridor, state.corridor, 0);
    if (state.checked.lady) paintReportCheck("lady", FE.lady, state.lady, null);
    if (state.checked.interview) paintReportCheck("interview", FE.interview, state.interview, 1);
    if (state.checked.evidence) paintEvidenceStatus();
    if (state.checked.alibis) paintChoiceCheck("alibis", FE.alibis, state.alibis);
    if (state.checked.traps) paintChoiceCheck("traps", FE.traps, state.traps);
    if (state.checked.article) paintArticleStatus();
    if (state.checked.verdict) paintVerdictStatus();
  }

  function whyForWrong(items, values) {
    const bits = [];
    items.forEach((item, i) => {
      if (!checkReport(item, values[i])) bits.push("№" + (i + 1) + ": " + item.why);
    });
    return bits;
  }

  function paintReportCheck(group, items, values, stampIndex) {
    let ok = 0;
    document.querySelectorAll('.report-row[data-report="' + group + '"]').forEach((row) => {
      const i = Number(row.getAttribute("data-index"));
      const good = checkReport(items[i], values[i]);
      row.classList.toggle("is-correct", good);
      row.classList.toggle("is-incorrect", !good);
      if (good) ok++;
    });
    const status = document.getElementById("status-" + group);
    if (status) status.textContent = ok + " of " + items.length + " official records correct.";
    const fb = document.getElementById("fb-" + group);
    if (fb) {
      if (ok === items.length) {
        fb.innerHTML = '<p class="feedback is-ok">Все ' + items.length + " записей верны. Можно идти дальше.</p>";
        if (stampIndex === 0) setStamp(0, true);
        if (group === "interview" && state.checked.lady && FE.lady.every((it, i) => checkReport(it, state.lady[i]))) setStamp(1, true);
      } else {
        const why = whyForWrong(items, values).map((w) => '<span class="why">' + esc(w) + "</span>").join("");
        fb.innerHTML = '<p class="feedback is-bad">Пока ' + ok + " из " + items.length + ". Посмотри банк и сдвиг времени." + why + "</p>";
      }
    }
    if (group === "lady" && ok === items.length && state.checked.interview && FE.interview.every((it, i) => checkReport(it, state.interview[i]))) setStamp(1, true);
  }

  function paintEvidenceStatus() {
    const filed = FE.clues.filter((c) => state.evidence[c.id]).length;
    const ok = FE.clues.filter((c) => state.evidence[c.id] === c.type).length;
    const status = document.getElementById("status-evidence");
    if (status) status.textContent = state.checked.evidence ? (ok + " of 6 clues filed correctly.") : (filed + " of 6 clues filed.");
    const fb = document.getElementById("fb-evidence");
    if (fb && state.checked.evidence) {
      if (ok === 6) {
        fb.innerHTML = '<p class="feedback is-ok">Все шесть улик на месте. Process: 1, 3, 4. Result: 2, 5, 6. Пустой блокнот ломает алиби Vale.</p>';
        setStamp(2, true);
      } else {
        const wrong = FE.clues.filter((c) => state.evidence[c.id] && state.evidence[c.id] !== c.type);
        const why = wrong.map((c) => '<span class="why">№' + c.id + ": это " + (c.type === "process" ? "процесс (есть след деятельности)" : "результат (изменение уже произошло)") + ". " + esc(c.meaning) + "</span>").join("");
        fb.innerHTML = '<p class="feedback is-bad">' + ok + " из 6. has been doing = процесс, has done = готовый факт." + why + "</p>";
      }
    }
  }

  function paintChoiceCheck(kind, items, values) {
    items.forEach((item, i) => {
      const name = (kind === "alibis" ? "alibi-" : "trap-") + i;
      document.querySelectorAll('input[name="' + name + '"]').forEach((inp) => {
        const lab = inp.closest(".choice");
        if (!lab) return;
        lab.classList.remove("is-right", "is-wrong");
        if (state.checked[kind] && inp.checked) {
          const opt = item.options.find((o) => o.id === inp.value);
          lab.classList.add(opt && opt.ok ? "is-right" : "is-wrong");
        }
      });
    });
    const ok = items.filter((item, i) => {
      const opt = item.options.find((o) => o.id === values[i]);
      return opt && opt.ok;
    }).length;
    const status = document.getElementById("status-" + kind);
    if (status) status.textContent = ok + " of " + items.length + " correct.";
    const fb = document.getElementById("fb-" + kind);
    if (fb) {
      if (ok === items.length) {
        fb.innerHTML = '<p class="feedback is-ok">Верно. ' + (kind === "alibis" ? "Vale была в первом классе; Crane — в багажном вагоне." : "Vale ставит себя в первый класс; Crane нервничает, потому что впустил её и промолчал.") + "</p>";
        if (kind === "traps" && state.checked.alibis && FE.alibis.every((it, i) => (it.options.find((o) => o.id === state.alibis[i]) || {}).ok)) setStamp(3, true);
        if (kind === "alibis" && state.checked.traps && FE.traps.every((it, i) => (it.options.find((o) => o.id === state.traps[i]) || {}).ok)) setStamp(3, true);
      } else {
        const why = items.map((item, i) => {
          const opt = item.options.find((o) => o.id === values[i]);
          if (opt && opt.ok) return "";
          return '<span class="why">№' + (i + 1) + ": " + esc(item.why) + "</span>";
        }).join("");
        fb.innerHTML = '<p class="feedback is-bad">' + ok + " из " + items.length + ". Слушай форму после глагола, не уверенный тон." + why + "</p>";
      }
    }
  }

  function paintArticleStatus() {
    const ok = FE.gaps.filter((g) => checkGap(g, state.gaps[g.id] || "")).length;
    const status = document.getElementById("status-article");
    if (status) status.textContent = ok + " of " + FE.gaps.length + " passive forms correct.";
    document.querySelectorAll("[data-gap-wrap]").forEach((wrap) => {
      const id = wrap.getAttribute("data-gap-wrap");
      const item = FE.gaps.find((g) => g.id === id);
      const good = checkGap(item, state.gaps[id] || "");
      wrap.classList.toggle("is-correct", good);
      wrap.classList.toggle("is-incorrect", !good);
    });
    const fb = document.getElementById("fb-article");
    if (fb) {
      if (ok === FE.gaps.length) {
        fb.innerHTML = '<p class="feedback is-ok">Все двенадцать форм на месте. Теперь запиши вердикт.</p>';
        maybeArticleStamp();
      } else {
        const why = FE.gaps.filter((g) => !checkGap(g, state.gaps[g.id] || "")).map((g) => '<span class="why">' + esc(g.hint) + " → " + esc(g.answer) + "</span>").join("");
        fb.innerHTML = '<p class="feedback is-bad">' + ok + " из 12. Проверь залог и время. Подсказка у пропуска — это не ответ, а форма глагола." + why + "</p>";
      }
    }
  }

  function paintVerdictStatus() {
    const ok = checkVerdict(state.verdict);
    const status = document.getElementById("status-verdict");
    const fb = document.getElementById("fb-verdict");
    if (status) status.textContent = ok ? "Verdict accepted." : "Name the thief and give a grammar-based reason.";
    if (fb) {
      fb.innerHTML = ok
        ? '<p class="feedback is-ok">Вердикт принят: Ms Vale, и причина держится на грамматике и уликах.</p>'
        : '<p class="feedback is-bad">Нужно назвать воровку и опереться на улику. ' + esc(FE.verdictWhy) + "</p>";
    }
    if (ok) maybeArticleStamp();
  }

  function maybeArticleStamp() {
    const articleOk = FE.gaps.every((g) => checkGap(g, state.gaps[g.id] || ""));
    if (articleOk && checkVerdict(state.verdict)) setStamp(4, true);
  }

  function placeClue(id, col) {
    const next = Object.assign({}, state.evidence);
    if (!col) delete next[id];
    else next[id] = col;
    state.evidence = next;
    state.checked.evidence = false;
    save();
    const host = document.getElementById("evidence-workspace");
    if (host) {
      host.outerHTML = renderEvidenceWorkspace();
      bindEvidence();
    }
    const status = document.getElementById("status-evidence");
    const filed = FE.clues.filter((c) => state.evidence[c.id]).length;
    if (status) status.textContent = filed + " of 6 clues filed.";
  }

  function bindEvidence() {
    book.querySelectorAll("[data-clue]").forEach((card) => {
      card.addEventListener("dragstart", (e) => {
        draggedId = Number(card.getAttribute("data-clue"));
        e.dataTransfer.setData("text/plain", String(draggedId));
        e.dataTransfer.effectAllowed = "move";
      });
      card.addEventListener("dragend", () => { draggedId = null; });
    });
    book.querySelectorAll("[data-drop]").forEach((zone) => {
      zone.addEventListener("dragover", (e) => { e.preventDefault(); zone.classList.add("can-drop"); });
      zone.addEventListener("dragleave", () => zone.classList.remove("can-drop"));
      zone.addEventListener("drop", (e) => {
        e.preventDefault();
        zone.classList.remove("can-drop");
        const id = Number(e.dataTransfer.getData("text/plain") || draggedId);
        if (!id) return;
        placeClue(id, zone.getAttribute("data-drop"));
      });
    });
    book.querySelectorAll("[data-place]").forEach((sel) => {
      sel.addEventListener("change", () => placeClue(Number(sel.getAttribute("data-place")), sel.value));
    });
  }

  function insertChip(target, text) {
    if (!target) return;
    const start = target.selectionStart ?? target.value.length;
    const end = target.selectionEnd ?? target.value.length;
    const v = target.value;
    const padL = start > 0 && !/\s$/.test(v.slice(0, start)) ? " " : "";
    const padR = end < v.length && !/^\s/.test(v.slice(end)) ? " " : "";
    const insert = (text === "(that)" ? "that" : text);
    target.value = v.slice(0, start) + padL + insert + padR + v.slice(end);
    const pos = start + padL.length + insert.length + padR.length;
    target.focus();
    try { target.setSelectionRange(pos, pos); } catch (e) {}
    target.dispatchEvent(new Event("input", { bubbles: true }));
  }

  book.addEventListener("click", (e) => {
    const speakBtn = e.target.closest("[data-speak]");
    if (speakBtn) { speak(speakBtn.getAttribute("data-speak")); return; }

    const chip = e.target.closest("[data-chip]");
    if (chip) {
      const gapId = chip.getAttribute("data-gap");
      if (gapId) {
        const input = book.querySelector('input[data-gap="' + gapId + '"]');
        if (input) {
          input.value = chip.getAttribute("data-chip");
          state.gaps[gapId] = input.value;
          state.checked.article = false;
          save();
        }
        return;
      }
      const bank = chip.closest("[data-bank]");
      const key = bank && bank.getAttribute("data-bank");
      let field = null;
      if (key === "verdict") field = book.querySelector("[data-verdict]");
      else if (key === "homework") field = book.querySelector("[data-homework]");
      else if (key) {
        const row = chip.closest(".report-row");
        if (row) field = row.querySelector("textarea");
      }
      insertChip(field, chip.getAttribute("data-chip"));
      return;
    }

    const checkBtn = e.target.closest("[data-check]");
    if (checkBtn) {
      const kind = checkBtn.getAttribute("data-check");
      state.checked[kind] = true;
      save();
      if (kind === "corridor") paintReportCheck("corridor", FE.corridor, state.corridor, 0);
      if (kind === "lady") paintReportCheck("lady", FE.lady, state.lady, null);
      if (kind === "interview") paintReportCheck("interview", FE.interview, state.interview, 1);
      if (kind === "evidence") paintEvidenceStatus();
      if (kind === "alibis") paintChoiceCheck("alibis", FE.alibis, state.alibis);
      if (kind === "traps") paintChoiceCheck("traps", FE.traps, state.traps);
      if (kind === "article") paintArticleStatus();
      if (kind === "verdict") paintVerdictStatus();
      return;
    }

    const stamp = e.target.closest("[data-stamp]");
    if (stamp) {
      const i = Number(stamp.getAttribute("data-stamp"));
      setStamp(i, !state.stamps[i]);
    }

    if (e.target.id === "timer-start") startTimer();
    if (e.target.id === "timer-reset") { state.timer = 60; stopTimer(); save(); }
  });

  book.addEventListener("input", (e) => {
    const t = e.target;
    if (t.matches("[data-field]")) {
      const group = t.getAttribute("data-field");
      const i = Number(t.getAttribute("data-index"));
      state[group][i] = t.value;
      state.checked[group] = false;
      const row = t.closest(".report-row");
      if (row) row.classList.remove("is-correct", "is-incorrect");
    } else if (t.matches("[data-gap]")) {
      state.gaps[t.getAttribute("data-gap")] = t.value;
      state.checked.article = false;
    } else if (t.matches("[data-verdict]")) {
      state.verdict = t.value;
      state.checked.verdict = false;
    } else if (t.matches("[data-notes]")) {
      state.radioNotes = t.value;
    } else if (t.matches("[data-homework]")) {
      state.homework = t.value;
      const words = t.value.trim() ? t.value.trim().split(/\s+/).length : 0;
      const el = document.getElementById("word-count");
      if (el) {
        el.textContent = words + " words / target 120-150. Your draft is saved on this device.";
        el.classList.toggle("is-ready", words >= 120 && words <= 150);
      }
    } else if (t.matches("[data-refl]")) {
      state.reflection[Number(t.getAttribute("data-refl"))] = t.value;
    }
    save();
  });

  book.addEventListener("change", (e) => {
    const t = e.target;
    if (t.matches("[data-radio]")) {
      state.radioChecks[Number(t.getAttribute("data-radio"))] = t.checked;
      save();
    }
    if (t.matches('input[type="radio"][name^="alibi-"]')) {
      const i = Number(t.name.split("-")[1]);
      state.alibis[i] = t.value;
      state.checked.alibis = false;
      save();
    }
    if (t.matches('input[type="radio"][name^="trap-"]')) {
      const i = Number(t.name.split("-")[1]);
      state.traps[i] = t.value;
      state.checked.traps = false;
      save();
    }
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    if (!confirm("Начать урок заново? Все ответы будут стёрты, варианты в банках перемешаются, озвучка и таймер остановятся.")) return;
    resetting = true;
    stopSpeak();
    stopTimer();
    try { localStorage.removeItem(STORAGE); } catch (e) {}
    state = defaultState();
    resetting = false;
    save();
    render();
    bindEvidence();
    window.scrollTo(0, 0);
  });

  render();
  bindEvidence();
})();
