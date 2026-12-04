/* Frost Dictation — European languages: alphabets, school keyboard layouts, TTS tags, detection. */
(function () {
  "use strict";
  const QWERTY = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
  const QWERTZ = ["qwertzuiop", "asdfghjkl", "yxcvbnm"];
  const AZERTY = ["azertyuiop", "qsdfghjklm", "wxcvbn"];
  /* id, native name, Russian name, BCP-47 for speech, script, extra letters (lowercase, beyond a–z for Latin;
     the full alphabet for Cyrillic/Greek), keyboard rows, word punctuation besides space ' - */
  const L = [
    ["en", "English", "английский", "en-GB", "Latn", "", QWERTY],
    ["de", "Deutsch", "немецкий", "de-DE", "Latn", "äöüß", ["qwertzuiopü", "asdfghjklöä", "yxcvbnm"]],
    ["fr", "Français", "французский", "fr-FR", "Latn", "àâæçéèêëîïôœùûüÿ", AZERTY],
    ["es", "Español", "испанский", "es-ES", "Latn", "áéíñóúü", ["qwertyuiop", "asdfghjklñ", "zxcvbnm"]],
    ["it", "Italiano", "итальянский", "it-IT", "Latn", "àèéìíîòóùú", QWERTY],
    ["pt", "Português", "португальский", "pt-PT", "Latn", "áâãàçéêíóôõú", ["qwertyuiop", "asdfghjklç", "zxcvbnm"]],
    ["nl", "Nederlands", "нидерландский", "nl-NL", "Latn", "áéíóúàèëïöü", QWERTY],
    ["pl", "Polski", "польский", "pl-PL", "Latn", "ąćęłńóśźż", QWERTY],
    ["cs", "Čeština", "чешский", "cs-CZ", "Latn", "áčďéěíňóřšťúůýž", QWERTZ],
    ["sk", "Slovenčina", "словацкий", "sk-SK", "Latn", "áäčďéíĺľňóôŕšťúýž", QWERTZ],
    ["hu", "Magyar", "венгерский", "hu-HU", "Latn", "áéíóöőúüű", QWERTZ],
    ["ro", "Română", "румынский", "ro-RO", "Latn", "ăâîșț", QWERTY],
    ["hr", "Hrvatski", "хорватский", "hr-HR", "Latn", "čćđšž", QWERTZ],
    ["sr-Latn", "Srpski (latinica)", "сербский (латиница)", "sr-RS", "Latn", "čćđšž", QWERTZ],
    ["bs", "Bosanski", "боснийский", "bs-BA", "Latn", "čćđšž", QWERTZ],
    ["sl", "Slovenščina", "словенский", "sl-SI", "Latn", "čšž", QWERTZ],
    ["sq", "Shqip", "албанский", "sq-AL", "Latn", "çë", QWERTZ],
    ["et", "Eesti", "эстонский", "et-EE", "Latn", "äõöüšž", ["qwertyuiopü", "asdfghjklöä", "zxcvbnm"]],
    ["lv", "Latviešu", "латышский", "lv-LV", "Latn", "āčēģīķļņšūž", QWERTY],
    ["lt", "Lietuvių", "литовский", "lt-LT", "Latn", "ąčęėįšųūž", QWERTY],
    ["sv", "Svenska", "шведский", "sv-SE", "Latn", "åäöé", ["qwertyuiopå", "asdfghjklöä", "zxcvbnm"]],
    ["fi", "Suomi", "финский", "fi-FI", "Latn", "äåöšž", ["qwertyuiopå", "asdfghjklöä", "zxcvbnm"]],
    ["no", "Norsk", "норвежский", "nb-NO", "Latn", "æøåé", ["qwertyuiopå", "asdfghjkløæ", "zxcvbnm"]],
    ["da", "Dansk", "датский", "da-DK", "Latn", "æøåé", ["qwertyuiopå", "asdfghjklæø", "zxcvbnm"]],
    ["is", "Íslenska", "исландский", "is-IS", "Latn", "áðéíóúýþæö", ["qwertyuiopð", "asdfghjklæ", "zxcvbnmþ"]],
    ["ga", "Gaeilge", "ирландский", "ga-IE", "Latn", "áéíóú", QWERTY],
    ["cy", "Cymraeg", "валлийский", "cy-GB", "Latn", "âêîôûŵŷáéíóúàèìòùäëïöüÿ", QWERTY],
    ["mt", "Malti", "мальтийский", "mt-MT", "Latn", "ċġħżàèìòù", QWERTY],
    ["eu", "Euskara", "баскский", "eu-ES", "Latn", "ñü", ["qwertyuiop", "asdfghjklñ", "zxcvbnm"]],
    ["ca", "Català", "каталанский", "ca-ES", "Latn", "àçèéíïòóúü", QWERTY, "·"],
    ["gl", "Galego", "галисийский", "gl-ES", "Latn", "áéíñóúü", ["qwertyuiop", "asdfghjklñ", "zxcvbnm"]],
    ["lb", "Lëtzebuergesch", "люксембургский", "lb-LU", "Latn", "äâéèêëöü", QWERTZ],
    ["ru", "Русский", "русский", "ru-RU", "Cyrl", "абвгдеёжзийклмнопрстуфхцчшщъыьэюя", ["йцукенгшщзхъ", "фывапролджэ", "ячсмитьбю"]],
    ["uk", "Українська", "украинский", "uk-UA", "Cyrl", "абвгґдеєжзиіїйклмнопрстуфхцчшщьюя", ["йцукенгшщзхї", "фівапролджє", "ячсмитьбю"]],
    ["be", "Беларуская", "белорусский", "be-BY", "Cyrl", "абвгдеёжзійклмнопрстуўфхцчшыьэюя", ["йцукенгшўзх", "фывапролджэ", "ячсмітьбю"]],
    ["bg", "Български", "болгарский", "bg-BG", "Cyrl", "абвгдежзийклмнопрстуфхцчшщъьюя", ["явертъуиопшщ", "асдфгхйклчю", "зьцжбнм"]],
    ["mk", "Македонски", "македонский", "mk-MK", "Cyrl", "абвгдѓежзѕијклљмнњопрстќуфхцчџш", ["љњертѕуиопшѓ", "асдфгхјклчќ", "зџцвбнмж"]],
    ["sr-Cyrl", "Српски (ћирилица)", "сербский (кириллица)", "sr-RS", "Cyrl", "абвгдђежзијклљмнњопрстћуфхцчџш", ["љњертзуиопшђ", "асдфгхјклчћ", "џцвбнмж"]],
    ["el", "Ελληνικά", "греческий", "el-GR", "Grek", "αβγδεζηθικλμνξοπρσςτυφχψωάέήίόύώϊϋΐΰ", ["ςερτυθιοπ", "ασδφγηξκλ", "ζχψωβνμ"]]
  ];
  const LANGS = L.map((r) => ({ id: r[0], name: r[1], ru: r[2], tts: r[3], script: r[4], letters: r[5], rows: r[6], punct: r[7] || "" }));
  const BY = {};
  LANGS.forEach((l) => { BY[l.id] = l; });

  function get(id) { return BY[id] || BY.en; }

  /* letters on the main rows, then every letter of the alphabet that is not there goes to extra rows */
  function layout(id) {
    const l = get(id);
    const onRows = new Set(l.rows.join("").split(""));
    const extras = Array.from(l.letters).filter((ch) => !onRows.has(ch));
    return { rows: l.rows.slice(), extras: extras, punct: l.punct, upper: l.id === "en" };
  }

  const RX = {
    Latn: /^[\p{Script=Latin}\p{M}]$/u,
    Cyrl: /^[\p{Script=Cyrillic}\p{M}]$/u,
    Grek: /^[\p{Script=Greek}\p{M}]$/u
  };
  function scriptOf(ch) {
    if (/\p{Script=Cyrillic}/u.test(ch)) return "Cyrl";
    if (/\p{Script=Greek}/u.test(ch)) return "Grek";
    if (/\p{Script=Latin}/u.test(ch)) return "Latn";
    return "";
  }
  /* one character the student may type in this language (letters of its script + space ' - + own punctuation) */
  function isTypeCharFor(id, k) {
    if (typeof k !== "string" || !k) return false;
    if (k === " " || k === "'" || k === "-" || k === "’") return true;
    const l = get(id);
    if (l.punct && l.punct.indexOf(k) !== -1) return true;
    if (Array.from(k).length !== 1) return false;
    return RX[l.script].test(k);
  }
  function filterInput(id, v) {
    return Array.from(String(v || "").normalize("NFC")).filter((ch) => isTypeCharFor(id, ch)).join("");
  }
  /* comparison key for non-English sets */
  function normFor(id, s) {
    const l = get(id);
    let t = String(s || "").normalize("NFC").replace(/[’‘ʼ`´]/g, "'").toLocaleLowerCase(l.tts);
    if (l.id === "ru") t = t.replace(/ё/g, "е");
    if (l.id === "ro") t = t.replace(/ş/g, "ș").replace(/ţ/g, "ț");
    return Array.from(t).filter((ch) => /[\p{L}\p{M}]/u.test(ch)).join("").normalize("NFC");
  }

  /* guess the language from the word column */
  function detect(words) {
    const scripts = new Set();
    const chars = new Set();
    (words || []).forEach((w) => {
      Array.from(String(w || "").normalize("NFC").toLowerCase()).forEach((ch) => {
        const s = scriptOf(ch);
        if (s) { scripts.add(s); chars.add(ch); }
      });
    });
    if (!scripts.size) return { kind: "none" };
    if (scripts.size > 1) return { kind: "mixed", scripts: Array.from(scripts) };
    const script = Array.from(scripts)[0];
    if (script === "Grek") return { kind: "ok", id: "el", sure: true, alts: [] };
    if (script === "Cyrl") {
      const has = (s) => Array.from(s).some((c) => chars.has(c));
      let id = "ru";
      if (has("ѓќѕ")) id = "mk";
      else if (has("ђћ")) id = "sr-Cyrl";
      else if (has("љњџј")) id = "sr-Cyrl";
      else if (has("ў")) id = "be";
      else if (has("ґєї")) id = "uk";
      else if (has("і")) id = has("ыэё") ? "be" : "uk";
      else if (has("ыэё")) id = "ru";
      else if (has("ъ") || has("щ")) id = has("ъ") ? "bg" : "ru";
      const fits = LANGS.filter((l) => l.script === "Cyrl" && Array.from(chars).every((c) => l.letters.indexOf(c) !== -1)).map((l) => l.id);
      return { kind: "ok", id: id, sure: fits.length === 1, alts: fits.filter((x) => x !== id) };
    }
    const special = Array.from(chars).filter((c) => !/[a-z]/.test(c));
    if (!special.length) return { kind: "ok", id: "en", plain: true, sure: false, alts: [] };
    const fits = LANGS.filter((l) => l.script === "Latn" && l.id !== "en" && special.every((c) => l.letters.indexOf(c) !== -1));
    if (!fits.length) return { kind: "unknown", special: special };
    /* table order = how common the language is in Russian schools; it breaks ties (é → French, ñ → Spanish) */
    const id = fits[0].id;
    return { kind: "ok", id: id, sure: fits.length === 1, alts: fits.map((l) => l.id).filter((x) => x !== id).slice(0, 4) };
  }

  window.FDLang = { LANGS, get, layout, isTypeCharFor, filterInput, normFor, detect, scriptOf };
})();
