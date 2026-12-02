#!/usr/bin/env node
/**
 * Add or replace a Frost Dictation named set in public/lessons/frost-dictation/sets.json
 * and print the short student URL. Does not publish by itself — commit and
 * overlay gh-pages after a successful add.
 *
 * Usage:
 *   node scripts/add-frost-set.mjs --snippet '{"id":"unit-5","t":"Unit 5","sh":1,"n":0,"w":[["kitchen","Mum cooks here.","кухня","🍲"]]}'
 *   node scripts/add-frost-set.mjs --file snippet.json
 *   node scripts/add-frost-set.mjs --id unit-5 --title "Unit 5" --words words.txt
 *   node scripts/add-frost-set.mjs --snippet '...' --dry-run
 *   node scripts/add-frost-set.mjs --snippet '...' --replace
 *   node scripts/add-frost-set.mjs --id rooms --snippet '...' --force   # overwrite a built-in preset
 *
 * Word-list file format (one word per line), same as the teacher panel:
 *   word ; English hint ; translation ; emoji or image URL
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SETS_PATH = path.join(ROOT, "public/lessons/frost-dictation/sets.json");
const LIVE = "https://gamify-guru.github.io/TutorCall/frost-dictation/";
const BUILTIN = new Set(["rooms", "christmas", "irregular"]);
const RESERVED = new Set([
  "start", "howto", "play", "ending", "builder",
  "teacher", "teacher-open", "share", "sets", "set", "index",
  "app", "data", "art", "styles", "fonts", "images",
  "fd", "fd1", "fd1t", "fd1r", "fd2", "frost"
]);
const CYR = {а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"e",ж:"zh",з:"z",и:"i",й:"j",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"h",ц:"c",ч:"ch",ш:"sh",щ:"sch",ъ:"",ы:"y",ь:"",э:"e",ю:"yu",я:"ya"};

function usage(code = 0) {
  const text = `Add a named Frost Dictation set to sets.json.

  node scripts/add-frost-set.mjs --snippet '{...json...}'
  node scripts/add-frost-set.mjs --file snippet.json
  node scripts/add-frost-set.mjs --id unit-5 --title "Unit 5" --words words.txt

Options:
  --snippet JSON   Compact snippet from the teacher panel (or pretty JSON)
  --file PATH      Snippet JSON, or a word list if used with --id
  --id SLUG        Short id for the link (#slug)
  --title TEXT     Title shown on the banner
  --title-ru TEXT  Optional Russian title for the teacher grid
  --words PATH     Word list (word ; hint ; ru ; pic)
  --no-shuffle     Do not shuffle
  --n N            Use only the first N words in a round (0 = all)
  --sec N          Seconds to show the word (2-20, default 5)
  --replace        Overwrite an existing custom set with the same id
  --force          Allow replacing a built-in preset (rooms, christmas, irregular)
  --dry-run        Validate and print the URL, do not write sets.json
`;
  process.stdout.write(text);
  process.exit(code);
}

function die(msg) {
  process.stderr.write("Error: " + msg + "\n");
  process.exit(1);
}

function slugify(text) {
  let s = String(text || "").toLowerCase().replace(/[а-яё]/g, (ch) => CYR[ch] || "");
  s = s.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").replace(/-+/g, "-");
  if (!s) s = "set";
  if (/^[0-9]/.test(s)) s = "s-" + s;
  if (s.length > 32) s = s.slice(0, 32).replace(/-+$/g, "");
  if (!s || !/^[a-z][a-z0-9-]{0,31}$/.test(s)) s = "set";
  return s;
}
function isReserved(id) {
  const s = String(id || "").toLowerCase();
  return !s || RESERVED.has(s) || (/^fd[0-9][a-z0-9-]*$/.test(s) && s.length <= 8);
}
function proposeId(title, taken) {
  const base = slugify(title);
  let id = base;
  let n = 2;
  while (isReserved(id) || taken.has(id)) {
    const suffix = "-" + n;
    id = base.slice(0, Math.max(1, 32 - suffix.length)) + suffix;
    n += 1;
    if (n > 99) die("could not find a free id");
  }
  return id;
}

function parseArgs(argv) {
  const args = {
    snippet: null,
    file: null,
    id: null,
    title: null,
    titleRu: null,
    words: null,
    shuffle: true,
    n: 0,
    sec: 5,
    replace: false,
    force: false,
    dryRun: false,
    help: false
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const next = () => {
      const v = argv[++i];
      if (v === undefined) die("missing value for " + a);
      return v;
    };
    if (a === "--help" || a === "-h") args.help = true;
    else if (a === "--snippet") args.snippet = next();
    else if (a === "--file") args.file = next();
    else if (a === "--id") args.id = next();
    else if (a === "--title") args.title = next();
    else if (a === "--title-ru") args.titleRu = next();
    else if (a === "--words") args.words = next();
    else if (a === "--no-shuffle") args.shuffle = false;
    else if (a === "--n") args.n = parseInt(next(), 10) || 0;
    else if (a === "--sec") args.sec = parseInt(next(), 10) || 5;
    else if (a === "--replace") args.replace = true;
    else if (a === "--force") args.force = true;
    else if (a === "--dry-run") args.dryRun = true;
    else die("unknown argument: " + a + "\nUse --help.");
  }
  return args;
}

function parseLines(text) {
  const words = [];
  const seen = new Set();
  String(text || "").split(/\r?\n/).forEach((line, i) => {
    const raw = line.trim();
    if (!raw) return;
    let parts;
    if (raw.includes("\t")) parts = raw.split("\t");
    else if (raw.includes(";")) parts = raw.split(";");
    else if (/\s\|\s/.test(raw)) parts = raw.split(/\s\|\s/);
    else parts = [raw];
    parts = parts.map((p) => p.trim());
    const word = parts[0] || "";
    const key = word.toLowerCase().replace(/[^a-z]/g, "");
    if (!key) die("line " + (i + 1) + ": no English word");
    if (seen.has(key)) return;
    seen.add(key);
    const row = [word, parts[1] || "", parts[2] || "", parts[3] || ""];
    while (row.length && !row[row.length - 1]) row.pop();
    words.push(row);
  });
  if (!words.length) die("no words found");
  if (words.length > 60) die("more than 60 words");
  return words;
}

function asRows(list) {
  return (list || []).map((row) => {
    if (typeof row === "string") return [row];
    if (Array.isArray(row)) {
      const r = [String(row[0] || ""), row[1] || "", row[2] || "", row[3] || ""];
      while (r.length && !r[r.length - 1]) r.pop();
      return r;
    }
    const r = [row.word || "", row.hint || "", row.ru || "", row.pic || ""];
    while (r.length && !r[r.length - 1]) r.pop();
    return r;
  }).filter((r) => r[0]);
}

function readSnippet(raw) {
  let data;
  try { data = JSON.parse(raw); }
  catch (e) { die("snippet is not valid JSON"); }
  if (data.sets && typeof data.sets === "object" && !data.id && !data.w && !data.words) {
    die("this looks like a full catalog; pass a single-set snippet");
  }
  const id = data.id || null;
  const title = data.t || data.title || "";
  const titleRu = data.tr || data.titleRu || "";
  const shuffle = data.sh !== undefined ? !!data.sh : (data.shuffle === undefined ? true : !!data.shuffle);
  const n = data.n || 0;
  const sec = data.sec || data.s || 5;
  const words = asRows(data.w || data.words);
  if (!words.length) die("snippet has no words");
  if (words.length > 60) die("more than 60 words");
  return { id, title, titleRu, shuffle, n, sec, words };
}

function looksLikeJson(text) {
  const s = text.trim();
  return s.startsWith("{") || s.startsWith("[");
}

function loadSets() {
  const raw = fs.readFileSync(SETS_PATH, "utf8");
  const data = JSON.parse(raw);
  if (data.sets && typeof data.sets === "object" && !Array.isArray(data.sets)) return data.sets;
  return data;
}

function saveSets(map) {
  const order = ["rooms", "christmas", "irregular"];
  const out = {};
  for (const id of order) if (map[id]) out[id] = map[id];
  Object.keys(map).sort().forEach((id) => { if (!out[id]) out[id] = map[id]; });
  fs.writeFileSync(SETS_PATH, JSON.stringify(out, null, 2) + "\n");
}

function toRecord(entry) {
  const rec = {
    title: entry.title || "Frost Dictation",
    shuffle: !!entry.shuffle,
    n: entry.n || 0,
    words: entry.words
  };
  if (entry.titleRu) rec.titleRu = entry.titleRu;
  const sec = Math.min(20, Math.max(2, parseInt(entry.sec, 10) || 5));
  if (sec !== 5) rec.sec = sec;
  return rec;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || process.argv.length <= 2) usage(process.argv.length <= 2 ? 1 : 0);

  let snippet = args.snippet;
  let wordText = null;
  if (args.file) {
    const text = fs.readFileSync(args.file, "utf8");
    if (!snippet && looksLikeJson(text) && !args.words) snippet = text;
    else wordText = text;
  }
  if (args.words) wordText = fs.readFileSync(args.words, "utf8");

  let entry = { id: args.id, title: args.title || "", titleRu: args.titleRu || "", shuffle: args.shuffle, n: args.n, sec: args.sec, words: null };
  if (snippet) {
    const parsed = readSnippet(snippet);
    entry = {
      id: args.id || parsed.id,
      title: args.title || parsed.title,
      titleRu: args.titleRu || parsed.titleRu,
      shuffle: args.snippet ? parsed.shuffle : args.shuffle,
      n: args.n || parsed.n,
      sec: args.sec !== 5 ? args.sec : (parsed.sec || 5),
      words: parsed.words
    };
  }
  if (wordText) entry.words = parseLines(wordText);
  if (!entry.words || !entry.words.length) die("provide --snippet, --file, or --words");
  if (!entry.title) entry.title = entry.id ? entry.id : "My dictation";

  const map = loadSets();
  const taken = new Set(Object.keys(map));
  let id = entry.id ? String(entry.id).toLowerCase().trim() : proposeId(entry.title, taken);
  if (!/^[a-z][a-z0-9-]{0,31}$/.test(id)) die("invalid id «" + id + "»: use latin letters, digits, hyphen, start with a letter, max 32");
  if (isReserved(id)) die("id «" + id + "» is reserved by the page");

  if (taken.has(id)) {
    if (BUILTIN.has(id) && !args.force) die("«" + id + "» is a built-in preset. Pass --force to overwrite.");
    if (!BUILTIN.has(id) && !args.replace && !args.force) die("«" + id + "» already exists. Pass --replace to overwrite, or choose another id.");
  }

  const rec = toRecord(entry);
  const url = LIVE + "#" + id;
  process.stdout.write("id:    " + id + "\n");
  process.stdout.write("title: " + rec.title + "\n");
  process.stdout.write("words: " + rec.words.length + "\n");
  process.stdout.write("url:   " + url + "\n");

  if (args.dryRun) {
    process.stdout.write("dry-run: sets.json not written\n");
    return;
  }
  map[id] = rec;
  saveSets(map);
  process.stdout.write("wrote " + SETS_PATH + "\n");
  process.stdout.write("Next: commit public/lessons/frost-dictation/sets.json and publish the gh-pages overlay.\n");
}

main();
