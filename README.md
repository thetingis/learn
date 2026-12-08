# Hao! — Chinese Picture Quiz (V1)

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

- 30 beginner words: greetings, people, China/America, food & money, time, actions
- Progress (total correct + best streak) is saved in your browser on this device
- No account, no server, no build step — plain HTML/CSS/JS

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

## Deploy it free (pick one, drag the `chinese-v1` folder)

- **Netlify Drop:** https://app.netlify.com/drop — drag the folder, done.
- **Cloudflare Pages:** dashboard → Workers & Pages → Create → Pages → Upload assets → upload the folder.
- **Vercel:** https://vercel.com/new → import/drag this folder as a static site.

All three give you a free `https://…` link that works on your phone too.

## Files

```
chinese-v1/
  index.html   page structure
  style.css    big friendly mobile-first design
  app.js       word pool (30 cards), quiz logic, TTS, mic check, saved progress
```

## Ideas for V2 (later, only if V1 feels good)

- Picture-only mode: choose the emoji picture instead of the English meaning
- Camera mode: point at a real sign/menu, turn it into a quiz card
- Longer sentences ("I want tea, please") built from words you already mastered
- Daily streaks and a "words mastered" collection page
