/* Hao! Chinese Picture Quiz — V1
   How it works:
   - Big character + emoji picture story on top
   - 5 answer buttons (1 correct + 4 wrong words from the same pool)
   - A hint button underneath the answers
   - Tap the character (or Hear it) to speak Chinese with your device voice
   - Optional mic check with Chrome speech recognition (Chinese)
   - Wrong cards come back later in the round until you get them right
   - Progress saved in localStorage on this device. No server, no account. */

"use strict";

/* ------------------------------------------------------------------ */
/* Word pool: 30 beginner words.                                       */
/* "story" is a picture memory trick (emoji). "sound" is an English    */
/* sound-alike — deliberately NOT pinyin letters.                      */
/* ------------------------------------------------------------------ */
const CARDS = [
  // greetings
  { char: "好",     meaning: "Good / well",     emoji: "👍", story: "👩 Woman + 👦 Child<br>= feeling good 👍",                 sound: "HOW",            hint: "Sounds like HOW. Thumbs up 👍 = good!", category: "greetings" },
  { char: "你好",   meaning: "Hello",           emoji: "👋", story: "👉 You + 👍 Good<br>= Hello! 👋",                          sound: "NEE-HOW",        hint: "NEE = you, HOW = good. Wave 👋 as you say it!", category: "greetings" },
  { char: "谢谢",   meaning: "Thank you",       emoji: "🙏", story: "🙇‍♀️ Bow twice<br>= thank you, thank you!",                    sound: "SHEH-SHEH",      hint: "Say SHEH-SHEH twice — the same picture two times 🙏", category: "greetings" },
  { char: "再见",   meaning: "Goodbye",         emoji: "👋", story: "👋 Wave again<br>= see you again!",                        sound: "DZAI-JIEN",      hint: "Wave 👋 and say 'bye — see you AGAIN!'", category: "greetings" },
  { char: "对不起", meaning: "Sorry",           emoji: "😔", story: "🙇 Bowing low<br>= I am sorry",                            sound: "DWAY-BOO-CHEE",  hint: "Bend low 🙇 and say DWAY-BOO-CHEE — sorry!", category: "greetings" },
  { char: "不客气", meaning: "You're welcome",  emoji: "😊", story: "👋 Wave your hand<br>= don't mention it!",                 sound: "BOO-KEH-CHEE",   hint: "Wave it away 👋 — 'don't be polite, it's nothing!'", category: "greetings" },

  // people
  { char: "我",     meaning: "I / me",          emoji: "👉", story: "👉 A hand pointing<br>at ME",                               sound: "WOR",            hint: "Point at yourself 👉 + say WOR", category: "people" },
  { char: "你",     meaning: "You",             emoji: "👈", story: "🧍 A person pointing<br>at YOU 👈",                          sound: "NEE",            hint: "Like KNEE 🦵 — NEE points at you!", category: "people" },
  { char: "他",     meaning: "He / him",        emoji: "👨", story: "🧍 Person on the left<br>= him 👨",                          sound: "TAH",            hint: "TAH = him 👨. Left side is a standing person.", category: "people" },
  { char: "她",     meaning: "She / her",       emoji: "👩", story: "👩 Woman on the left<br>= her",                              sound: "TAH",            hint: "Same sound TAH, but 👩 woman on the left = her!", category: "people" },
  { char: "我们",   meaning: "We / us",         emoji: "👥", story: "👉👥 Me + everyone<br>= us",                                  sound: "WOR-MEN",        hint: "WOR (me) + MEN (everyone) = WE 👥", category: "people" },
  { char: "朋友",   meaning: "Friend",          emoji: "🧑‍🤝‍🧑", story: "👯 Two people together<br>= friends",                        sound: "PENG-YOH",       hint: "Like PENGUIN 🐧 friends hanging out together!", category: "people" },

  // places & learning
  { char: "中国",   meaning: "China",           emoji: "🇨🇳", story: "🏰 A box in the middle<br>= the middle country",             sound: "JONG-GWO",       hint: "JONG = middle 🎯, GWO = country. China!", category: "places" },
  { char: "美国",   meaning: "America",         emoji: "🇺🇸", story: "⭐ Beautiful country<br>= America",                          sound: "MAY-GWO",        hint: "MAY (beautiful ⭐) + GWO (country) = America", category: "places" },
  { char: "哪里",   meaning: "Where?",          emoji: "📍", story: "📍🗺️ Finger on a map<br>= where?",                            sound: "NAH-LEE",        hint: "Point at the map 📍 — NAH-LEE = where?", category: "places" },

  // actions & feelings
  { char: "喜欢",   meaning: "Like / love",     emoji: "❤️", story: "😍❤️ Heart happy<br>= I like it!",                            sound: "SHEE-HWAN",      hint: "Heart eyes 😍 — SHEE-HWAN = like ❤️", category: "actions" },
  { char: "学习",   meaning: "Learn / study",   emoji: "📚", story: "📚✏️ Book + pencil<br>= study",                              sound: "SHWEH-SHEE",     hint: "Book 📚 open, pencil ✏️ ready — time to study!", category: "actions" },
  { char: "吃",     meaning: "Eat",             emoji: "😋", story: "👄 Mouth on the side<br>= eat",                                 sound: "CHEE",           hint: "Like CHEESE 🧀 — CHEE = eat, use your mouth 👄", category: "actions" },
  { char: "喝",     meaning: "Drink",           emoji: "🥤", story: "👄💧 Mouth + water<br>= drink",                                sound: "HUH",            hint: "Short HUH 💧 — mouth drinks water", category: "actions" },
  { char: "买",     meaning: "Buy",             emoji: "🛍️", story: "🛍️ Shopping bags<br>= buy",                                   sound: "MY",             hint: "MY — buy MY stuff 🛍️ (voice dips down-up)", category: "actions" },
  { char: "卖",     meaning: "Sell",            emoji: "🏪", story: "🏪 Shop selling<br>things to you",                             sound: "MY",             hint: "Same MY sound but voice falls ↘ = sell 🏪. Buy dips, sell falls!", category: "actions" },

  // food & money
  { char: "水",     meaning: "Water",           emoji: "💧", story: "💧〰️ Drops flowing<br>= water",                               sound: "SHWAY",          hint: "SHWAY — splash! 💦 The middle looks like flowing water", category: "foodmoney" },
  { char: "饭",     meaning: "Rice / food",     emoji: "🍚", story: "🍚 A bowl<br>of rice / food",                                  sound: "FAHN",           hint: "Like a FAN of food 🍚 — FAHN = rice/food", category: "foodmoney" },
  { char: "钱",     meaning: "Money",           emoji: "💰", story: "🪙 Gold coins<br>on the left = money",                        sound: "CHYEN",          hint: "Gold coins 🪙 on the left — CHYEN = money 💰", category: "foodmoney" },
  { char: "多少钱", meaning: "How much money?", emoji: "🏷️", story: "🏷️💰 Finger on price tag<br>= how much?",                      sound: "DWOH-SHAO-CHYEN", hint: "Point at the price tag 🏷️ — DWOH-SHAO-CHYEN = how much money?", category: "foodmoney" },
  { char: "贵",     meaning: "Expensive",       emoji: "💎", story: "💎 Shiny jewel<br>= expensive!",                              sound: "GWAY",           hint: "GWAY — a shiny diamond 💎 costs a lot = expensive!", category: "foodmoney" },
  { char: "便宜",   meaning: "Cheap",           emoji: "🪙", story: "🪙 One small penny<br>= cheap!",                               sound: "PYEN-EE",        hint: "PYEN-EE sounds like PENNY 🪙 — cheap!", category: "foodmoney" },

  // time
  { char: "今天",   meaning: "Today",           emoji: "☀️", story: "☀️📅 Sun<br>= today",                                        sound: "JEEN-TYEN",      hint: "Sun ☀️ is up NOW — JEEN-TYEN = today", category: "time" },
  { char: "明天",   meaning: "Tomorrow",        emoji: "🌅", story: "☀️🌙 Sun + moon<br>= tomorrow",                               sound: "MING-TYEN",      hint: "☀️ Sun + 🌙 moon together = tomorrow!", category: "time" },
  { char: "昨天",   meaning: "Yesterday",       emoji: "🌙", story: "🌙📅 Moon that passed<br>= yesterday",                         sound: "DZWO-TYEN",      hint: "Yesterday's moon 🌙 has gone — DZWO-TYEN = yesterday", category: "time" }
];

const ROUND_SIZE = 10;
const PRAISE = ["🎉 Yes! That's right!", "⭐ Correct! Great memory!", "🏆 Perfect!", "🎊 You got it!", "💪 Nice one!"];

/* ---------------- helpers ---------------- */
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function $(id) { return document.getElementById(id); }

/* ---------------- persistent totals ---------------- */
const SAVE_KEY = "haoPictureQuizV1";
let lifetime = { correct: 0, bestStreak: 0 };
try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || "null"); if (s) lifetime = s; } catch (e) { /* private mode etc. */ }
function saveLifetime() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(lifetime)); } catch (e) { /* ignore */ }
  $("lifetimeScore").textContent = lifetime.correct;
  $("lifetimeBest").textContent = lifetime.bestStreak;
}

/* ---------------- speech: hear it (TTS) ---------------- */
let chineseVoice = null;
function pickChineseVoice() {
  try {
    const voices = window.speechSynthesis ? speechSynthesis.getVoices() : [];
    chineseVoice = voices.find(v => /^zh[-_]/i.test(v.lang)) || null;
  } catch (e) { chineseVoice = null; }
}
if ("speechSynthesis" in window) {
  pickChineseVoice();
  if (speechSynthesis.onvoiceschanged !== undefined) speechSynthesis.onvoiceschanged = pickChineseVoice;
}
function speak(text) {
  if (!("speechSynthesis" in window)) {
    sayResult("🔇 Sorry — this browser has no voice. Try Chrome or Edge.");
    return;
  }
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN";
    if (chineseVoice) u.voice = chineseVoice;
    u.rate = 0.8;
    speechSynthesis.speak(u);
  } catch (e) { /* voice unavailable — tap still works as a button */ }
}
function sayResult(msg) { $("sayResult").textContent = msg; }

/* ---------------- speech: say it (recognition, optional) ---------------- */
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRecognition) $("sayBtn").hidden = true; // needs Chrome/Edge + mic permission on HTTPS/localhost

function sayIt(onMatch) {
  if (!SpeechRecognition) return;
  const btn = $("sayBtn");
  let rec;
  try {
    rec = new SpeechRecognition();
  } catch (e) { sayResult("🎤 Mic speech is not available in this browser."); return; }
  rec.lang = "zh-CN";
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  btn.classList.add("listening");
  btn.textContent = "🎤 Listening…";
  sayResult("🎤 Now say: " + current.char);
  rec.onresult = (event) => {
    const heard = String(event.results[0][0].transcript || "").replace(/[，。！？、\s]/g, "");
    if (heard === current.char || heard.includes(current.char)) {
      sayResult("🎤🎉 Perfect! I heard: " + heard);
      if (typeof onMatch === "function") onMatch(); // Saying test: mic confirms the answer
    } else {
      sayResult("🎤 I heard “" + heard + "” — try again and copy the voice!");
    }
  };
  rec.onerror = (event) => {
    if (event.error === "not-allowed") sayResult("🎤 Mic blocked — allow the microphone, or just tap 🔊 Hear it and copy out loud.");
    else if (event.error === "no-speech") sayResult("🎤 I didn't hear anything — tap 🔊 Hear it, then copy it!");
    else sayResult("🎤 Couldn't hear that — tap 🔊 Hear it and copy out loud.");
  };
  rec.onend = () => { btn.classList.remove("listening"); btn.textContent = "🎤 Say it"; };
  try { rec.start(); } catch (e) { /* already started */ }
}

/* ---------------- session state ---------------- */
let queue = [];            // cards left this round; queue[0] is the current card
let current = null;
let answered = false;
let sessionGoal = ROUND_SIZE;
let mastered = new Set();  // chars mastered this round
let missed = [];           // cards missed this round (for the review round)
let sessionStreak = 0;
let sessionBestStreak = 0;
let roundCorrect = 0;
let roundQuestions = 0;
const LETTERS = ["A", "B", "C", "D", "E"];

/* test types: writing = see character → pick meaning
   sound = hear word → pick character
   saying = see character → say it out loud
   random = a random one of the three on every card */
let mode = "writing";
let effectiveMode = "writing";
const MODE_LABELS = {
  writing: "✍️ Writing test — read the character",
  sound: "👂 Sound test — listen, then find the character",
  saying: "🎤 Saying test — read it out loud"
};
function pickEffectiveMode() {
  if (mode !== "random") return mode;
  const three = ["writing", "sound", "saying"];
  return three[Math.floor(Math.random() * three.length)];
}

function makeOptions(card) {
  const sameGroup = shuffle(CARDS.filter(c => c !== card && c.category === card.category));
  const others = shuffle(CARDS.filter(c => c !== card && c.category !== card.category));
  const wrongs = [];
  sameGroup.slice(0, 2).forEach(c => wrongs.push(c));
  for (const c of others) { if (wrongs.length >= 4) break; wrongs.push(c); }
  return shuffle([card, ...wrongs]); // always exactly 5 options
}

function updateProgress() {
  const done = mastered.size;
  $("progressFill").style.width = Math.round((done / sessionGoal) * 100) + "%";
  $("progressText").textContent = "Mastered " + done + " / " + sessionGoal;
  $("progressBar").setAttribute("aria-valuemax", sessionGoal);
  $("progressBar").setAttribute("aria-valuenow", done);
  $("sessionStreak").textContent = "🔥 " + sessionStreak;
}

/* ---------------- render one card ---------------- */
function renderCard() {
  current = queue[0];
  answered = false;
  effectiveMode = pickEffectiveMode();
  const isSound = effectiveMode === "sound";
  const isSaying = effectiveMode === "saying";

  $("endScreen").hidden = true;
  $("quizCard").hidden = false;

  $("modeChip").textContent = mode === "random"
    ? "🎲 Random test · " + MODE_LABELS[effectiveMode]
    : MODE_LABELS[effectiveMode];

  // Prompt area per test type.
  // Writing: character only — NO emoji story, so you truly have to read it.
  // Sound:   speaker only — the character is hidden until you answer.
  // Saying:  character shown, your job is to say it out loud.
  const bubble = $("storyBubble");
  if (isSound) {
    bubble.hidden = false;
    bubble.innerHTML = "👂 Listen carefully…<br><small>Tap 🔊, then pick the character you heard</small>";
  } else if (isSaying) {
    bubble.hidden = false;
    bubble.innerHTML = "🎤 Say this character out loud!";
  } else {
    bubble.hidden = true;
  }

  const big = $("bigChar");
  big.textContent = isSound ? "🔊" : current.char;
  big.classList.toggle("listen-big", isSound);
  big.setAttribute("aria-label", isSound ? "Hear the word" : "Hear this Chinese word: " + current.char);
  $("tapHear").textContent = isSound
    ? "👆 Tap 🔊 to hear the word"
    : isSaying
      ? "Read it, then tap 🎤 Say it — or just say it out loud"
      : "👆 Tap the big character to hear it";
  $("questionTitle").textContent = isSound
    ? "Which character did you hear?"
    : isSaying
      ? "Say it out loud! 🎤"
      : "What does it mean?";
  sayResult("");

  // Saying test uses the self-check panel instead of the 5 buttons.
  $("sayingPanel").hidden = !isSaying;
  $("sayRightBtn").disabled = false;
  $("sayWrongBtn").disabled = false;

  const wrap = $("options");
  wrap.innerHTML = "";
  if (!isSaying) {
    makeOptions(current).forEach((opt, i) => {
      const row = document.createElement("div");
      row.className = "option-row";

      const b = document.createElement("button");
      b.type = "button";
      b.className = "option-btn" + (isSound ? " char-option" : "");
      b.dataset.char = opt.char;
      b.innerHTML = isSound
        ? '<span class="opt-letter">' + LETTERS[i] + '</span><span class="opt-char">' + opt.char + '</span>'
        : '<span class="opt-letter">' + LETTERS[i] + '</span>' +
          '<span class="opt-emoji">' + opt.emoji + '</span>' +
          '<span>' + opt.meaning + '</span>';
      b.addEventListener("click", () => choose(b, opt));
      row.appendChild(b);

      if (isSound) {
        // little speaker on every option, so you can compare candidate sounds
        const hb = document.createElement("button");
        hb.type = "button";
        hb.className = "option-hear";
        hb.textContent = "🔊";
        hb.setAttribute("aria-label", "Hear option " + LETTERS[i]);
        hb.addEventListener("click", () => speak(opt.char));
        row.appendChild(hb);
      }
      wrap.appendChild(row);
    });
  }

  // hint starts closed, underneath the options
  $("hintBox").hidden = true;
  $("hintBox").textContent = "💡 Hint: " + current.hint + " · Sounds like: " + current.sound;
  $("hintBtn").textContent = "💡 Show hint";
  $("hintBtn").setAttribute("aria-expanded", "false");

  $("feedbackBox").hidden = true;
  $("nextBtn").hidden = true;
  updateProgress();

  // Sound test: play the word once automatically.
  if (isSound) {
    const heardChar = current.char;
    setTimeout(() => { if (current && current.char === heardChar && !answered) speak(heardChar); }, 350);
  }
}

/* ---------------- answering ----------------
   One scoring path for every test type:
   - Writing/Sound: choose() passes the picked card (or null in Saying)
   - Saying: the mic match, or the honest ✅/↩ buttons, call finishAnswer */
function finishAnswer(isCorrect, chosenOpt) {
  if (answered || !current) return;
  answered = true;
  roundQuestions++;

  // freeze every button on the card, and highlight the right option if there is one
  Array.from($("options").querySelectorAll("button")).forEach(b => { b.disabled = true; });
  Array.from($("options").querySelectorAll(".option-btn")).forEach(b => {
    if (b.dataset.char === current.char) b.classList.add("correct");
    else if (!(chosenOpt && b.dataset.char === chosenOpt.char)) b.classList.add("dim");
  });
  if (!isCorrect && chosenOpt) {
    const wrongBtn = $("options").querySelector('.option-btn[data-char="' + chosenOpt.char + '"]');
    if (wrongBtn) wrongBtn.classList.add("wrong");
  }
  $("sayRightBtn").disabled = true;
  $("sayWrongBtn").disabled = true;

  const fb = $("feedbackBox");
  fb.hidden = false;

  if (isCorrect) {
    sessionStreak++;
    sessionBestStreak = Math.max(sessionBestStreak, sessionStreak);
    roundCorrect++;
    lifetime.correct++;
    lifetime.bestStreak = Math.max(lifetime.bestStreak, sessionBestStreak);
    saveLifetime();
    mastered.add(current.char);
    queue.shift(); // mastered — leaves the round
    fb.className = "feedback good";
    $("feedbackTitle").textContent = PRAISE[Math.floor(Math.random() * PRAISE.length)];
    $("feedbackDetail").innerHTML =
      '<span class="fb-char">' + current.char + '</span> = <b>' + current.meaning + '</b> ' + current.emoji +
      "<br>" + current.story.replace(/<br>/g, " ") +
      '<br>🔊 Sounds like "<b>' + current.sound + '</b>" — say it out loud!';
    speak(current.char); // hear it right after a correct answer
  } else {
    sessionStreak = 0;
    if (!missed.some(c => c.char === current.char)) missed.push(current);
    // come back again soon in this round
    const again = queue.shift();
    queue.splice(Math.min(3, queue.length), 0, again);
    fb.className = "feedback bad";
    $("feedbackTitle").textContent = "Not quite — look at the green one 👀";
    const firstLine = chosenOpt
      ? 'You picked <b>' + chosenOpt.meaning + '</b> ' + chosenOpt.emoji + ", but "
      : "That one goes back in the pile 🔁 — ";
    $("feedbackDetail").innerHTML =
      firstLine +
      '<span class="fb-char">' + current.char + '</span> = <b>' + current.meaning + '</b> ' + current.emoji +
      "<br>💡 " + current.hint +
      "<br>It will come back in a few cards — you've got this! 💪";
    $("hintBox").hidden = false; // show the hint after a miss
    $("hintBtn").textContent = "💡 Hint";
    $("hintBtn").setAttribute("aria-expanded", "true");
  }

  updateProgress();
  const next = $("nextBtn");
  next.hidden = false;
  next.textContent = queue.length === 0 ? "🏆 Finish round" : "Next card →";
  next.focus();
}

function choose(btn, opt) {
  finishAnswer(opt.char === current.char, opt);
}

/* ---------------- end of round ---------------- */
function showEnd() {
  $("quizCard").hidden = true;
  const end = $("endScreen");
  end.hidden = false;
  $("endTitle").textContent = mastered.size >= sessionGoal ? "🏆 Round complete!" : "Round finished!";
  $("endStats").textContent =
    "You mastered " + mastered.size + " words · " + roundCorrect + " correct out of " +
    roundQuestions + " tries · Best streak 🔥 " + sessionBestStreak;

  const grid = $("masteredGrid");
  grid.innerHTML = "";
  CARDS.filter(c => mastered.has(c.char)).forEach(c => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mastered-item";
    b.innerHTML = '<span class="m-char">' + c.char + '</span><span class="m-emoji">' + c.emoji + '</span><span class="m-meaning">' + c.meaning + '</span>';
    b.addEventListener("click", () => speak(c.char));
    grid.appendChild(b);
  });

  const review = $("reviewBtn");
  if (missed.length > 0 && missed.length < sessionGoal) {
    review.hidden = false;
    review.textContent = "↩ Practice the ones I missed (" + missed.length + ")";
  } else {
    review.hidden = true;
  }
}

/* ---------------- starting rounds ---------------- */
function startRound(cards) {
  queue = shuffle(cards.slice());
  sessionGoal = queue.length;
  mastered = new Set();
  missed = [];
  sessionStreak = 0;
  sessionBestStreak = 0;
  roundCorrect = 0;
  roundQuestions = 0;
  renderCard();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------------- wiring ---------------- */
$("bigChar").addEventListener("click", () => { if (current) speak(current.char); });
$("hearBtn").addEventListener("click", () => { if (current) speak(current.char); });
$("sayBtn").addEventListener("click", () => {
  // In the Saying test, a mic match counts as a correct answer.
  const onMatch = (effectiveMode === "saying" && !answered) ? () => finishAnswer(true, null) : null;
  sayIt(onMatch);
});

// Saying test self-check (works even where the mic doesn't):
// say it out loud for real, then be honest about how it went.
$("sayRightBtn").addEventListener("click", () => finishAnswer(true, null));
$("sayWrongBtn").addEventListener("click", () => finishAnswer(false, null));

$("hintBtn").addEventListener("click", () => {
  const box = $("hintBox");
  const opening = box.hidden;
  box.hidden = !opening;
  $("hintBtn").textContent = opening ? "💡 Hide hint" : "💡 Show hint";
  $("hintBtn").setAttribute("aria-expanded", String(opening));
});

$("nextBtn").addEventListener("click", () => {
  if (queue.length === 0) showEnd();
  else renderCard();
});

function setMode(m) {
  mode = m;
  document.querySelectorAll(".mode-tab").forEach(tab => {
    const on = tab.dataset.mode === m;
    tab.classList.toggle("active", on);
    tab.setAttribute("aria-pressed", String(on));
  });
}
document.querySelectorAll(".mode-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    setMode(tab.dataset.mode);
    startRound(shuffle(CARDS).slice(0, ROUND_SIZE));
  });
});

$("againBtn").addEventListener("click", () => startRound(shuffle(CARDS).slice(0, ROUND_SIZE)));
$("reviewBtn").addEventListener("click", () => { if (missed.length) startRound(missed); });

$("resetBtn").addEventListener("click", () => {
  lifetime = { correct: 0, bestStreak: 0 };
  saveLifetime();
  sayResult("Progress reset. Fresh start! 🌱");
});

// keyboard: 1-5 or A-E to answer, Enter for Next
document.addEventListener("keydown", (e) => {
  if ($("quizCard").hidden || !current) return;
  if (!answered) {
    const keys = ["1", "2", "3", "4", "5"];
    const letters = ["a", "b", "c", "d", "e"];
    const k = e.key.toLowerCase();
    let idx = keys.indexOf(k);
    if (idx === -1) idx = letters.indexOf(k);
    if (idx >= 0) {
      const btn = $("options").querySelectorAll(".option-btn")[idx];
      if (btn) btn.click();
    }
  } else if (e.key === "Enter" && !$("nextBtn").hidden) {
    e.preventDefault();
    $("nextBtn").click();
  }
});

/* ---------------- go ---------------- */
saveLifetime();
setMode("writing"); // default: prove you can actually read the characters
startRound(shuffle(CARDS).slice(0, ROUND_SIZE));
