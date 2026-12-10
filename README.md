# Learn Chinese With Pictures

A tiny, personal web app for learning beginner Chinese **by pictures** — no pinyin
tables, no typing. Built for one person (you), ready to host free.

## How it works

1. You see **1 big Chinese character** with an emoji picture story
   (e.g. 好 = 👩 Woman + 👦 Child = 👍 good, sounds like "HOW").
2. You pick **1 of 5** big answer buttons.
3. Stuck? Tap **💡 Show hint** underneath the answers.
4. Tap the big character (or 🔊 Hear it) to hear it spoken in Chinese.
5. Optional: 🎤 Say it — Chrome listens and tells you if it understood you.
6. Get it wrong and the card **comes back a few cards later** until you master it.
   Finish a round of 10, then play again or practice only the ones you missed.

### Four test types (tabs at the top)

- ✍️ **Writing** — character only, no picture help: read it, pick its meaning from 5.
- 👂 **Sound** — hear the word (auto-plays, tap 🔊 to replay), pick the correct character from 5. Each option has its own 🔊 so you can compare sounds.
- 🎤 **Saying** — character shown: say it out loud. The mic (Chrome/Edge) checks you, or be honest with the ✅ / ↩ self-check buttons.
- 🎲 **Random** — every card is secretly one of the three above.

The picture story is now a *hint you open*, not a giveaway on screen — so you find out if you can really read the characters.

### Levels — at your pace, one level at a time

- 🌱 **Level 1 — Must-Know 30:** greetings, people, food & money, time basics
- 🏠 **Level 2 — Daily Life 30:** family, numbers 1–10, time of day, daily routine
- 🧭 **Level 3 — Out & About 30:** directions, shopping & food, transport, help & health
- 💬 **Level 4 — Sentences 30:** full everyday sentences built from Levels 1–3 words

Rounds serve your not-yet-mastered words first, so a level finishes in a few rounds.
A level unlocks when all 30 words of the level before it are mastered (saved per level in your browser).

- 120 beginner words & sentences total
- Progress (total correct + best streak) is saved in your browser on this device
- No account, no server, no build step — plain HTML/CSS/JS

### V2 polish

- Sound effects (correct / wrong / level-up) with a mute toggle, and confetti on wins
- Celebratory end screen: words mastered, accuracy and best-streak tiles, plus a
  **Start Level N+1** button the moment a level is complete
- Installable app: works offline via a service worker, add it to your phone's home screen
- Fully keyboard playable (A–E or 1–5 to answer, Enter for next)

## Run it now

Just open `index.html` in your browser (double-click it), or serve the folder:

```bat
cd chinese-v1
python -m http.server 8000
:: then open http://localhost:8000
```

Notes:
- 🔊 Voice uses your device's Chinese voice (`zh-CN`). Windows/Edge/Chrome usually have one.
- 🎤 Mic check needs Chrome or Edge and a secure page (https or localhost) with mic permission.

## Deploy

Live on GitHub Pages: **https://thetingis.github.io/learn/**

The repo is `thetingis/learn`. Pushing to `main` redeploys automatically in 1–2 minutes.
(The same folder also works on Netlify Drop, Cloudflare Pages or Vercel unchanged.)

## Files

```
chinese-v1/
  index.html           page structure
  style.css            paper & seal-ink design system
  app.js               4 levels x 30 words, quiz logic, TTS, mic check, sounds, confetti, saved progress
  icon.svg             app icon
  manifest.webmanifest makes it installable on a phone home screen
  sw.js                offline support (network-first, cache fallback)
  robots.txt           for search engines
```

## Ideas for V3

- Picture-only mode: choose the emoji picture instead of the English meaning
- Camera mode: point at a real sign/menu, turn it into a quiz card
- Daily streaks and a "words mastered" collection page
- Hard mode: no hints at all, timed rounds
