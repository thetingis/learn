/* Learn Chinese With Pictures — V2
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
const LEVELS = [
  {
    id: 1, emoji: "🌱", short: "Must-Know", name: "Level 1 — Must-Know 30",
    words: [
  // greetings
  { char: "好",     meaning: "Good / well",     emoji: "👍", story: "👩 Woman + 👦 Child<br>= feeling good 👍",                 sound: "HOW",            hint: "Sounds like HOW. Thumbs up 👍 = good!", category: "greetings" },
  { char: "你好",   meaning: "Hello",           emoji: "👋", story: "👉 You + 👍 Good<br>= Hello! 👋",                          sound: "NEE-HOW",        hint: "NEE = you, HOW = good. Wave 👋 as you say it!", category: "greetings" },
  { char: "谢谢",   meaning: "Thank you",       emoji: "🙏", story: "🙇‍♀️ Bow twice<br>= thank you, thank you!",                    sound: "SHEH-SHEH",      hint: "Say SHEH-SHEH twice — the same picture two times 🙏", category: "greetings" },
  { char: "再见",   meaning: "Goodbye",         emoji: "👋", story: "👋 Wave again<br>= see you again!",                        sound: "DZAI-JIEN",      hint: "Wave 👋 and say 'bye — see you AGAIN!'", category: "greetings" },
  { char: "对不起", meaning: "Sorry",           emoji: "😔", story: "🙇 Bowing low<br>= I am sorry",                            sound: "DWAY-BOO-CHEE",  hint: "Bend low 🙇 and say DWAY-BOO-CHEE — sorry!", category: "greetings" },
  { char: "不客气", meaning: "You’re welcome",  emoji: "😊", story: "👋 Wave your hand<br>= don’t mention it!",                 sound: "BOO-KEH-CHEE",   hint: "Wave it away 👋 — 'don’t be polite, it’s nothing!'", category: "greetings" },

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
    ]
  },
  {
    id: 2, emoji: "🏠", short: "Daily Life", name: "Level 2 — Daily Life 30",
    words: [
      { char: "爸爸", meaning: "Dad", emoji: "👨", story: "👨 爸爸<br>= dad + dad — said twice!", sound: "BA-BA", hint: "Say BA-BA twice: 爸爸 = dad 👨", category: "family" },
      { char: "妈妈", meaning: "Mum", emoji: "👩", story: "👩 妈妈<br>= mum + mum — said twice!", sound: "MA-MA", hint: "Say MA-MA twice: 妈妈 = mum 👩", category: "family" },
      { char: "哥哥", meaning: "Older brother", emoji: "🧍", story: "🧍⬆️👦 Big brother", sound: "GEH-GEH", hint: "GEH-GEH — the big brother 🧍", category: "family" },
      { char: "姐姐", meaning: "Older sister", emoji: "👩", story: "👩⬆️👧 Big sister", sound: "JIEH-JIEH", hint: "JIEH-JIEH — the big sister 👩", category: "family" },
      { char: "弟弟", meaning: "Younger brother", emoji: "👦", story: "👦 Small brother", sound: "DEE-DEE", hint: "DEE-DEE — the little brother 👦", category: "family" },
      { char: "妹妹", meaning: "Younger sister", emoji: "👧", story: "👧 Small sister", sound: "MAY-MAY", hint: "MAY-MAY — the little sister 👧", category: "family" },
      { char: "老师", meaning: "Teacher", emoji: "🧑‍🏫", story: "🧑‍🏫📚 Experienced + master<br>= teacher", sound: "LAO-SHER", hint: "LAO-SHER — experienced (老) + master (师) = teacher 🧑‍🏫", category: "family" },
      { char: "学生", meaning: "Student", emoji: "🧑", story: "🧑📚 Study + person<br>= student", sound: "SHWEH-SHENG", hint: "SHWEH (study 📚) + SHENG (person) = student", category: "family" },
      { char: "一", meaning: "One", emoji: "1️⃣", story: "☝️ One straight line", sound: "EE", hint: "One line ☝️ = one. Say EE!", category: "numbers" },
      { char: "二", meaning: "Two", emoji: "2️⃣", story: "✌️ Two lines", sound: "ERR", hint: "Two lines ✌️ = two", category: "numbers" },
      { char: "三", meaning: "Three", emoji: "3️⃣", story: "〰️ Three lines", sound: "SAN", hint: "Three lines = three. Say SAN!", category: "numbers" },
      { char: "四", meaning: "Four", emoji: "4️⃣", story: "🎁 Four — a box with lines inside", sound: "SEH", hint: "Box shape 🎁 = four. Say SEH!", category: "numbers" },
      { char: "五", meaning: "Five", emoji: "5️⃣", story: "🖐️ Five fingers", sound: "WOO", hint: "WOO — five fingers 🖐️ up!", category: "numbers" },
      { char: "六", meaning: "Six", emoji: "6️⃣", story: "6️⃣ Six — curls over the top", sound: "LYO", hint: "Pointy top curl = six", category: "numbers" },
      { char: "七", meaning: "Seven", emoji: "7️⃣", story: "7️⃣ Seven — a bent hook arm", sound: "CHEE", hint: "Bent hook = seven. Say CHEE!", category: "numbers" },
      { char: "八", meaning: "Eight", emoji: "8️⃣", story: "🎱 Eight — two strokes parting", sound: "BA", hint: "Two strokes splitting apart 🎱 = eight", category: "numbers" },
      { char: "九", meaning: "Nine", emoji: "9️⃣", story: "9️⃣ Nine — a curling hook, like a 9", sound: "JYO", hint: "Curling hook 9️⃣ = nine", category: "numbers" },
      { char: "十", meaning: "Ten", emoji: "🔟", story: "➕🔟 Ten — a plus cross", sound: "SHUH", hint: "Plus sign ➕ = ten!", category: "numbers" },
      { char: "现在", meaning: "Now", emoji: "⏰", story: "⏰👇 Now — this moment", sound: "SYEN-DZAI", hint: "Clock now ⏰ — SYEN-DZAI = now", category: "time" },
      { char: "上午", meaning: "Morning (AM)", emoji: "🌅", story: "🌅☀️ Sun up — before noon", sound: "SHANG-WOO", hint: "Up (上) + noon (午): morning before noon 🌅", category: "time" },
      { char: "下午", meaning: "Afternoon", emoji: "🌤️", story: "🌤️⬇️ Sun going down past noon", sound: "SHYA-WOO", hint: "Down (下) + noon (午): afternoon 🌤️", category: "time" },
      { char: "晚上", meaning: "Evening / night", emoji: "🌙", story: "🌙🌃 Evening — night time", sound: "WAN-SHANG", hint: "Late (晚) + up (上): evening 🌙", category: "time" },
      { char: "每天", meaning: "Every day", emoji: "📅", story: "📅🔁 Every + day<br>= every day", sound: "MAY-TYEN", hint: "MAY (every 🔁) + TYEN (day 📅) = every day", category: "time" },
      { char: "星期", meaning: "Week", emoji: "🗓️", story: "📅7️⃣ Star + period<br>= a week (7 days)", sound: "SING-CHEE", hint: "SING-CHEE = week 📅 — 7 days in a row!", category: "time" },
      { char: "起床", meaning: "Get up", emoji: "🛏️", story: "🛏️⬆️ Rise from bed", sound: "CHEE-CHWANG", hint: "Rise (起) + bed (床): get up! 🛏️", category: "daily" },
      { char: "上班", meaning: "Go to work", emoji: "💼", story: "💼⬆️ Up to work", sound: "SHANG-BAN", hint: "Up (上) + work (班): go to work 💼", category: "daily" },
      { char: "回家", meaning: "Go home", emoji: "🏠", story: "↩️🏠 Return home", sound: "HWAY-JYA", hint: "Return (回) + home (家): go home 🏠", category: "daily" },
      { char: "睡觉", meaning: "Sleep", emoji: "😴", story: "😴💤 Sleep — eyes closed", sound: "SHWAY-JYAO", hint: "SHWAY-JYAO — time to sleep 😴💤", category: "daily" },
      { char: "忙", meaning: "Busy", emoji: "🐝", story: "🐝💨 Busy busy bee!", sound: "MANG", hint: "Busy bee 🐝 rushing: MANG = busy", category: "daily" },
      { char: "累", meaning: "Tired", emoji: "😩", story: "😩💦 Tired — wiped out", sound: "LAY", hint: "LAY — like laying flat, you're tired 😩", category: "daily" }
    ]
  },
  {
    id: 3, emoji: "🧭", short: "Out & About", name: "Level 3 — Out & About 30",
    words: [
      { char: "这里", meaning: "Here", emoji: "📍", story: "📍👇 This place<br>= here", sound: "JER-LEE", hint: "JER (this 👇) + LEE (place) = here 📍", category: "places" },
      { char: "那里", meaning: "There", emoji: "📍", story: "📍👉 That place<br>= there", sound: "NAH-LEE", hint: "NAH (that 👉) + LEE (place) = there", category: "places" },
      { char: "左边", meaning: "Left side", emoji: "◀️", story: "◀️👈 Left — this side", sound: "DWOH-BYEN", hint: "DWOH-BYEN — left side ◀️", category: "places" },
      { char: "右边", meaning: "Right side", emoji: "▶️", story: "▶️👉 Right — this side", sound: "YOH-BYEN", hint: "YOH-BYEN — right side ▶️", category: "places" },
      { char: "前面", meaning: "Front / ahead", emoji: "⬆️", story: "⬆️👀 Front — ahead of you", sound: "CHYEN-MYEN", hint: "Front (前) + face (面): ahead ⬆️", category: "places" },
      { char: "后面", meaning: "Behind / back", emoji: "⬇️", story: "👀⬇️ Behind your back", sound: "HOH-MYEN", hint: "Back (后) + face (面): behind ⬇️", category: "places" },
      { char: "附近", meaning: "Nearby", emoji: "🏪", story: "📍🏪 Close by — nearby", sound: "FOO-JIN", hint: "FOO-JIN — near 📍 the shop nearby", category: "places" },
      { char: "店", meaning: "Shop / store", emoji: "🏪", story: "🏪 A little house<br>= shop", sound: "DYEN", hint: "DYEN — little shop 🏪 under a roof", category: "shopping" },
      { char: "超市", meaning: "Supermarket", emoji: "🛒", story: "🛒🛍️ Big market<br>= supermarket", sound: "CHOW-SHR", hint: "Super (超) + market (市): supermarket 🛒", category: "shopping" },
      { char: "菜单", meaning: "Menu", emoji: "📋", story: "📋🍽️ Dish list<br>= menu", sound: "TSAI-DAN", hint: "Dish (菜) + list (单): menu 📋", category: "shopping" },
      { char: "好吃", meaning: "Delicious", emoji: "😋", story: "👍😋 Good + eat<br>= delicious!", sound: "HAO-CHEE", hint: "好 (good 👍) + 吃 (eat 😋) = delicious!", category: "shopping" },
      { char: "茶", meaning: "Tea", emoji: "🍵", story: "🍵🌿 Grass on top<br>= tea", sound: "CHA", hint: "CHA — tea 🍵 (grass radical on top!)", category: "shopping" },
      { char: "咖啡", meaning: "Coffee", emoji: "☕", story: "☕ Sounds like<br>'coffee'!", sound: "KA-FEE", hint: "KA-FEE sounds just like coffee ☕", category: "shopping" },
      { char: "面条", meaning: "Noodles", emoji: "🍜", story: "🍜 Noodle strips<br>in a bowl", sound: "MYEN-TYAO", hint: "MYEN-TYAO — noodle strips 🍜", category: "shopping" },
      { char: "鱼", meaning: "Fish", emoji: "🐟", story: "🐟 Fish — looks like<br>a fish swimming!", sound: "YU", hint: "YU — the fish picture 🐟 is in the character!", category: "shopping" },
      { char: "水果", meaning: "Fruit", emoji: "🍎", story: "🍎🍊 Juicy water-fruit<br>= fruit", sound: "SHWAY-GWO", hint: "Water (水) + fruit (果): fruit 🍎", category: "shopping" },
      { char: "啤酒", meaning: "Beer", emoji: "🍺", story: "🍺🍻 Cold beer<br>on ice", sound: "PEE-JYOH", hint: "PEE-JYOH — beer 🍺 time!", category: "shopping" },
      { char: "车", meaning: "Car", emoji: "🚗", story: "🚗 A vehicle<br>with wheels", sound: "CHER", hint: "CHER — car 🚗 (looks like a vehicle!)", category: "transport" },
      { char: "出租车", meaning: "Taxi", emoji: "🚕", story: "🚕 Rent-a-car<br>= taxi", sound: "CHOO-DZU-CHE", hint: "CHOO-DZU (rent) + CHE (car): taxi 🚕", category: "transport" },
      { char: "公交车", meaning: "Bus", emoji: "🚌", story: "🚌 Public car<br>= bus", sound: "GONG-JYAO-CHE", hint: "Public (公交) + car (车): bus 🚌", category: "transport" },
      { char: "地铁", meaning: "Subway", emoji: "🚇", story: "🚇 Underground iron<br>= subway", sound: "DEE-TYEH", hint: "Ground (地) + iron (铁): subway 🚇", category: "transport" },
      { char: "飞机", meaning: "Airplane", emoji: "✈️", story: "✈️ Fly machine<br>= airplane", sound: "FAY-JEE", hint: "Fly (飞) + machine (机): airplane ✈️", category: "transport" },
      { char: "机场", meaning: "Airport", emoji: "🛫", story: "🛫 Machine field<br>= airport", sound: "JEE-CHANG", hint: "Machine (机) + field (场): airport 🛫", category: "transport" },
      { char: "医生", meaning: "Doctor", emoji: "🩺", story: "🩺👨‍⚕️ Medical person<br>= doctor", sound: "EE-SHENG", hint: "EE (medical) + SHENG (person): doctor 🩺", category: "help" },
      { char: "医院", meaning: "Hospital", emoji: "🏥", story: "🏥 Medical house<br>= hospital", sound: "EE-YWEHN", hint: "Medical (医) + house (院): hospital 🏥", category: "help" },
      { char: "药", meaning: "Medicine", emoji: "💊", story: "💊🌿 Grass herbs<br>= medicine", sound: "YAO", hint: "YAO — medicine 💊, grass radical on top 🌿", category: "help" },
      { char: "疼", meaning: "Hurt / painful", emoji: "😣", story: "😣💢 Ouch! It hurts", sound: "TENG", hint: "TENG — ouch 😣, it hurts there!", category: "help" },
      { char: "需要", meaning: "Need", emoji: "🙋", story: "🙋 I need it!", sound: "SHWEE-YAO", hint: "SHWEE-YAO — you need 🙋 it", category: "help" },
      { char: "帮助", meaning: "Help (someone)", emoji: "🤝", story: "🤝✋ Helping hand", sound: "BANG-JOO", hint: "BANG-JOO — help 🤝 each other", category: "help" },
      { char: "可以", meaning: "Can / may", emoji: "✅", story: "✅ You can<br>= okay, allowed", sound: "KEH-EE", hint: "KEH-EE — can ✅, it’s allowed!", category: "help" }
    ]
  },
  {
    id: 4, emoji: "💬", short: "Sentences", name: "Level 4 — Everyday Sentences 30",
    words: [
      { char: "你好吗？", meaning: "How are you?", emoji: "👋", story: "👋❓ You + good + ?<br>= How are you?", sound: "NEE-HOW-MA", hint: "你 (you) + 好 (good) + 吗 (?) — How are you? 👋", category: "greet" },
      { char: "我很好，谢谢。", meaning: "I’m very well, thank you.", emoji: "🙂", story: "🙂🙏 Me + very good + thanks", sound: "WOR HEN HOW, SHEH-SHEH", hint: "我很 (I very) + 好 (good) + 谢谢 (thanks) 🙂", category: "greet" },
      { char: "你叫什么名字？", meaning: "What's your name?", emoji: "🏷️", story: "🏷️❓ You called + what name?", sound: "NEE JYAO SHEN-MUH MING-DZ", hint: "你叫 (you called) + 什么 (what) + 名字 (name) 🏷️", category: "greet" },
      { char: "你是哪里人？", meaning: "Where are you from?", emoji: "📍", story: "📍👉 You are + which-place person?", sound: "NEE SHI NAH-LEE REN", hint: "你是 (you are) + 哪里 (where) + 人 (person) 📍", category: "greet" },
      { char: "很高兴认识你。", meaning: "Nice to meet you.", emoji: "🤝", story: "😄🤝 Very happy + know you", sound: "HEN GAO-SHING REN-SHI NEE", hint: "很 (very) + 高兴 (happy 😄) + 认识 (know) + 你 (you)", category: "greet" },
      { char: "我想学中文。", meaning: "I want to learn Chinese.", emoji: "📚", story: "🙋📚🇨🇳 I + want + learn Chinese", sound: "WOR SHYANG SHWEH JONG-WEN", hint: "我 (I) + 想 (want) + 学 (learn) + 中文 (Chinese) 📚", category: "greet" },
      { char: "我想喝水。", meaning: "I want to drink water.", emoji: "🥤", story: "🥤💧 I + want + drink water", sound: "WOR SHYANG HUH SHWAY", hint: "想 (want) + 喝 (drink 🥤) + 水 (water 💧)", category: "shop" },
      { char: "我想吃饭。", meaning: "I want to eat.", emoji: "🍚", story: "🍚😋 I + want + eat food", sound: "WOR SHYANG CHEE FAN", hint: "想 (want) + 吃 (eat) + 饭 (food 🍚)", category: "shop" },
      { char: "请给我菜单。", meaning: "Please give me the menu.", emoji: "📋", story: "🙋📋 Please + give me + menu", sound: "CHING GAY-WOH TSAI-DAN", hint: "请 (please) + 给我 (give me) + 菜单 (menu 📋)", category: "shop" },
      { char: "这个多少钱？", meaning: "How much is this?", emoji: "🏷️", story: "👆🏷️ This + how much money?", sound: "JER-GUH DWOH-SHAO-CHYEN", hint: "这个 (this 👆) + 多少钱 (how much money 🏷️)", category: "shop" },
      { char: "太贵了！", meaning: "Too expensive!", emoji: "💎", story: "💎😱 Too + expensive!", sound: "TAI-GWAY-LUH", hint: "太 (too 😱) + 贵 (expensive 💎) + 了 (!)", category: "shop" },
      { char: "可以便宜吗？", meaning: "Can it be cheaper?", emoji: "🪙", story: "✅🪙 Can + cheaper?", sound: "KEH-EE PYEN-EE MA", hint: "可以 (can ✅) + 便宜 (cheap 🪙) + 吗 (?)", category: "shop" },
      { char: "我想要这个。", meaning: "I want this one.", emoji: "👉", story: "🙋👉 I + want + this one", sound: "WOR SHYANG-YAO JER-GUH", hint: "我 (I) + 想要 (want) + 这个 (this one 👉)", category: "shop" },
      { char: "这个真好吃！", meaning: "This is really delicious!", emoji: "😋", story: "😋👍 This + really + delicious!", sound: "JER-GUH JEN HAO-CHEE", hint: "这个 (this) + 真 (really) + 好吃 (delicious 😋)", category: "shop" },
      { char: "请给我茶。", meaning: "Please give me tea.", emoji: "🍵", story: "🍵🙋 Please + give me + tea", sound: "CHING GAY-WOH CHA", hint: "请 (please) + 给我 (give me) + 茶 (tea 🍵)", category: "shop" },
      { char: "洗手间在哪里？", meaning: "Where is the toilet?", emoji: "🚻", story: "🚻❓ Washroom + where?", sound: "SHEE-SHOH-JYEN DZAI NAH-LEE", hint: "洗手间 (washroom 🚻) + 在哪里 (is where?)", category: "travel" },
      { char: "火车站在哪里？", meaning: "Where is the train station?", emoji: "🚉", story: "🚉❓ Train station + where?", sound: "HWOH-CHE JAN DZAI NAH-LEE", hint: "火车站 (train station 🚉) + 在哪里 (where?)", category: "travel" },
      { char: "机场在哪里？", meaning: "Where is the airport?", emoji: "✈️", story: "✈️❓ Airport + where?", sound: "JEE-CHANG DZAI NAH-LEE", hint: "机场 (airport ✈️) + 在哪里 (where?)", category: "travel" },
      { char: "我迷路了。", meaning: "I’m lost.", emoji: "🧭", story: "🧭😖 Lost my way!", sound: "WOR MEE-LOO LUH", hint: "我 (I) + 迷路 (lost way 🧭) + 了", category: "travel" },
      { char: "请慢一点说。", meaning: "Please speak a bit slower.", emoji: "🐢", story: "🐢🗣️ Please + speak + slower", sound: "CHING MAN EE-DYEN SHWOH", hint: "请 (please) + 慢 (slow 🐢) + 一点 (a bit) + 说 (speak)", category: "travel" },
      { char: "我听不懂。", meaning: "I don’t understand (spoken).", emoji: "👂", story: "👂❌ Listen + not understand", sound: "WOR TING-BOO-DONG", hint: "我 (I) + 听 (listen 👂) + 不懂 (not understand)", category: "travel" },
      { char: "请再说一遍。", meaning: "Please say that again.", emoji: "🔁", story: "🔁🗣️ Please say + again + one time", sound: "CHING DZAI SHWOH EE-BYEN", hint: "请 (please) + 再 (again 🔁) + 说一遍 (say one time)", category: "travel" },
      { char: "我不知道。", meaning: "I don’t know.", emoji: "🤷", story: "🤷 I + not + know", sound: "WOR BOO-JER-DAO", hint: "我 (I) + 不 (not) + 知道 (know 🤷)", category: "travel" },
      { char: "今天是星期几？", meaning: "What day is today?", emoji: "📅", story: "📅❓ Today + is + which weekday?", sound: "JEEN-TYEN SHI SING-CHEE JEE", hint: "今天 (today) + 是 (is) + 星期几 (which weekday? 📅)", category: "daily" },
      { char: "现在几点？", meaning: "What time is it now?", emoji: "⏰", story: "⏰❓ Now + how many o'clock?", sound: "SYEN-DZAI JEE-DYEN", hint: "现在 (now ⏰) + 几点 (how many o'clock?)", category: "daily" },
      { char: "我们明天见。", meaning: "See you tomorrow.", emoji: "👋", story: "👋👥 We + tomorrow + meet", sound: "WOR-MEN MING-TYEN JYEN", hint: "我们 (we 👥) + 明天 (tomorrow) + 见 (meet 👋)", category: "daily" },
      { char: "我会说一点中文。", meaning: "I can speak a little Chinese.", emoji: "🗣️", story: "🗣️🇨🇳 I + can speak + a little Chinese", sound: "WOR HWAY SHWOH EE-DYEN JONG-WEN", hint: "我会 (I can) + 说 (speak) + 一点 (a little) + 中文 🗣️", category: "daily" },
      { char: "真的吗？", meaning: "Really?", emoji: "😲", story: "😲❓ Really — true?", sound: "JEN-DEH MA", hint: "真的 (really 😲) + 吗 (?)", category: "daily" },
      { char: "我累了。", meaning: "I’m tired.", emoji: "😩", story: "😩🙋 I + tired", sound: "WOR LAY LUH", hint: "我 (I) + 累 (tired 😩) + 了", category: "daily" },
      { char: "祝你好运！", meaning: "Good luck!", emoji: "🍀", story: "🍀🙌 Wish + you + good luck!", sound: "JOO-NEE HOW-YUN", hint: "祝 (wish 🙌) + 你 (you) + 好运 (good luck 🍀)", category: "daily" }
    ]
  }
];

const ROUND_SIZE = 10;
const PRAISE = ["🎉 Yes! That’s right!", "⭐ Correct! Great memory!", "🏆 Perfect!", "🎊 You got it!", "💪 Nice one!"];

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

/* ---------------- sound effects (no audio files needed) ---------------- */
let audioCtx = null;
let soundOn = true;
try { soundOn = localStorage.getItem("haoSoundOn") !== "off"; } catch (e) { /* default on */ }

function audio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!audioCtx) audioCtx = new AC();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}
function tone(freq, start, dur, type, vol) {
  if (!soundOn) return;
  const ctx = audio();
  if (!ctx) return;
  const t = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type || "sine";
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(vol || .09, t + .02);
  gain.gain.exponentialRampToValueAtTime(.0001, t + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + .05);
}
function sfxCorrect() { tone(660, 0, .12); tone(880, .09, .2); }
function sfxWrong() { tone(220, 0, .16, "triangle", .08); tone(165, .12, .24, "triangle", .08); }
function sfxLevelUp() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * .13, .3)); }

const soundBtn = $("soundBtn");
function renderSoundBtn() {
  soundBtn.textContent = soundOn ? "🔊 Sound" : "🔇 Muted";
  soundBtn.setAttribute("aria-pressed", String(soundOn));
  soundBtn.setAttribute("aria-label", soundOn ? "Turn sound effects off" : "Turn sound effects on");
}
soundBtn.addEventListener("click", () => {
  soundOn = !soundOn;
  try { localStorage.setItem("haoSoundOn", soundOn ? "on" : "off"); } catch (e) { /* ignore */ }
  renderSoundBtn();
  if (soundOn) sfxCorrect(); // little preview
});
renderSoundBtn();

/* ---------------- confetti ---------------- */
const confettiCanvas = $("confetti");
const confettiCtx = confettiCanvas.getContext("2d");
const CONFETTI_COLORS = ["#E63946", "#FFB703", "#0FA97C", "#1173D4", "#EF476F", "#8338EC", "#FFD166"];
let confettiParticles = [];
let confettiRaf = null;

function sizeConfetti() {
  const dpr = window.devicePixelRatio || 1;
  confettiCanvas.width = window.innerWidth * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
sizeConfetti();
window.addEventListener("resize", sizeConfetti);

function burstConfetti(x, y, count, force) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  count = count || 34;
  force = force || 1;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (2 + Math.random() * 5) * force;
    confettiParticles.push({
      x: x, y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      gy: .12 + Math.random() * .06,
      life: 55 + Math.random() * 45,
      age: 0,
      size: 4 + Math.random() * 6,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      rot: Math.random() * Math.PI,
      vr: (Math.random() - .5) * .3,
      circle: Math.random() < .3
    });
  }
  if (!confettiRaf) confettiRaf = requestAnimationFrame(confettiLoop);
}

function confettiLoop() {
  confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  confettiParticles = confettiParticles.filter(p => p.age < p.life && p.y < window.innerHeight + 40);
  confettiParticles.forEach(p => {
    p.age++;
    p.vy += p.gy;
    p.vx *= .99;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rot);
    confettiCtx.globalAlpha = Math.max(0, 1 - p.age / p.life);
    confettiCtx.fillStyle = p.color;
    if (p.circle) {
      confettiCtx.beginPath();
      confettiCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      confettiCtx.fill();
    } else {
      confettiCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    }
    confettiCtx.restore();
  });
  if (confettiParticles.length) {
    confettiRaf = requestAnimationFrame(confettiLoop);
  } else {
    confettiRaf = null;
    confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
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
    else if (event.error === "no-speech") sayResult("🎤 I didn’t hear anything — tap 🔊 Hear it, then copy it!");
    else sayResult("🎤 Couldn’t hear that — tap 🔊 Hear it and copy out loud.");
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
  writing: "✍️ Writing · read the character",
  sound: "👂 Sound · find the character",
  saying: "🎤 Saying · read it out loud"
};
function pickEffectiveMode() {
  if (mode !== "random") return mode;
  const three = ["writing", "sound", "saying"];
  return three[Math.floor(Math.random() * three.length)];
}

/* ---------------- levels & saved mastery ----------------
   Pace rule: a round serves your not-yet-mastered words first,
   so finishing a level takes a few rounds, not forever.
   A level unlocks when every word of the previous level
   has been answered correctly at least once. */
let currentLevelIdx = 0;
let levelMastered = {}; // { 1: ["好", ...], 2: [...], ... }
try {
  const s = JSON.parse(localStorage.getItem("haoPictureQuizLevelsV1") || "null");
  if (s && typeof s === "object") levelMastered = s;
} catch (e) { /* fresh start */ }
function saveLevelProgress() {
  try { localStorage.setItem("haoPictureQuizLevelsV1", JSON.stringify(levelMastered)); } catch (e) { /* ignore */ }
}
function currentPool() { return LEVELS[currentLevelIdx].words; }
function masteredCount(idx) { return (levelMastered[LEVELS[idx].id] || []).length; }
function isUnlocked(idx) {
  return idx === 0 || masteredCount(idx - 1) >= LEVELS[idx - 1].words.length;
}
function pickRoundCards(pool) {
  const done = new Set(levelMastered[LEVELS[currentLevelIdx].id] || []);
  const fresh = shuffle(pool.filter(c => !done.has(c.char)));
  const doneCards = shuffle(pool.filter(c => done.has(c.char)));
  return [...fresh, ...doneCards].slice(0, ROUND_SIZE);
}
function renderLevelTabs() {
  const wrap = $("levelTabs");
  if (!wrap) return;
  wrap.innerHTML = "";
  LEVELS.forEach((lv, i) => {
    const unlocked = isUnlocked(i);
    const count = masteredCount(i);
    const done = count >= lv.words.length;
    const pct = Math.round((count / lv.words.length) * 100);
    const b = document.createElement("button");
    b.type = "button";
    b.className = "level-tab" + (i === currentLevelIdx ? " active" : "") + (unlocked ? "" : " locked") + (done ? " done" : "");
    b.innerHTML = '<span class="level-emoji" aria-hidden="true">' + (unlocked ? lv.emoji : "🔒") + '</span>' +
      '<span class="level-name">L' + lv.id + ' · ' + lv.short + '</span>' +
      '<span class="level-bar" aria-hidden="true"><span style="width:' + pct + '%"></span></span>' +
      '<span class="level-prog">' + count + '/' + lv.words.length + (done ? " ✓" : "") + '</span>' +
      (unlocked ? "" : '<span class="sr-only"> locked</span>') +
      (done ? '<span class="sr-only"> complete</span>' : "");
    b.setAttribute("aria-pressed", String(i === currentLevelIdx));
    b.addEventListener("click", () => setLevel(i));
    wrap.appendChild(b);
  });
}
function setLevel(idx) {
  if (!isUnlocked(idx)) {
    const prev = LEVELS[idx - 1];
    const hint = $("levelHint");
    hint.textContent = "🔒 Finish Level " + prev.id + " (" + prev.short + ") first — master all " +
      prev.words.length + " words there. You’re at " + masteredCount(idx - 1) + "/" + prev.words.length + ". Almost there!";
    hint.hidden = false;
    return;
  }
  $("levelHint").hidden = true;
  currentLevelIdx = idx;
  renderLevelTabs();
  startRound(pickRoundCards(currentPool()));
}

function makeOptions(card) {
  const sameGroup = shuffle(currentPool().filter(c => c !== card && c.category === card.category));
  const others = shuffle(currentPool().filter(c => c !== card && c.category !== card.category));
  const wrongs = [];
  sameGroup.slice(0, 2).forEach(c => wrongs.push(c));
  for (const c of others) { if (wrongs.length >= 4) break; wrongs.push(c); }
  return shuffle([card, ...wrongs]); // always exactly 5 options
}

function updateProgress() {
  const done = mastered.size;
  $("progressFill").style.width = Math.round((done / sessionGoal) * 100) + "%";
  $("progressText").textContent = done + " / " + sessionGoal;
  $("progressBar").setAttribute("aria-valuemax", sessionGoal);
  $("progressBar").setAttribute("aria-valuenow", done);
  const streak = $("sessionStreak");
  streak.textContent = "🔥 " + sessionStreak;
  streak.classList.toggle("hot", sessionStreak >= 3);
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
    ? "🎲 Random · " + MODE_LABELS[effectiveMode]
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
  big.classList.toggle("phrase-char", !isSound && current.char.length > 3);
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
    const lid = LEVELS[currentLevelIdx].id;
    levelMastered[lid] = levelMastered[lid] || [];
    if (!levelMastered[lid].includes(current.char)) levelMastered[lid].push(current.char);
    saveLevelProgress();
    renderLevelTabs();
    queue.shift(); // mastered — leaves the round
    fb.className = "feedback good";
    $("feedbackTitle").textContent = PRAISE[Math.floor(Math.random() * PRAISE.length)];
    $("feedbackDetail").innerHTML =
      '<span class="fb-char">' + current.char + '</span> = <b>' + current.meaning + '</b> ' + current.emoji +
      "<br>" + current.story.replace(/<br>/g, " ") +
      '<br>🔊 Sounds like "<b>' + current.sound + '</b>" — say it out loud!';
    speak(current.char); // hear it right after a correct answer
    sfxCorrect();
    burstConfetti(window.innerWidth / 2, window.innerHeight * .32, 34, 1);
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
      "<br>It will come back in a few cards — you’ve got this! 💪";
    $("hintBox").hidden = false; // show the hint after a miss
    $("hintBtn").textContent = "💡 Hint";
    $("hintBtn").setAttribute("aria-expanded", "true");
    sfxWrong();
    const wrongChar = current.char;
    setTimeout(() => speak(wrongChar), 450); // hear the right one once more
  }

  updateProgress();
  const next = $("nextBtn");
  next.hidden = false;
  next.textContent = queue.length === 0 ? "🏆 Finish Round" : "Next Card →";
  next.focus({ preventScroll: true });
}

function choose(btn, opt) {
  finishAnswer(opt.char === current.char, opt);
}

/* ---------------- end of round ---------------- */
function showEnd() {
  $("quizCard").hidden = true;
  const end = $("endScreen");
  end.hidden = false;
  const lv = LEVELS[currentLevelIdx];
  const count = masteredCount(currentLevelIdx);
  const levelDone = count >= lv.words.length;
  const allDone = levelDone && currentLevelIdx + 1 >= LEVELS.length;

  $("endTitle").textContent = allDone
    ? "All 4 levels complete!"
    : levelDone
      ? "Level " + lv.id + " complete!"
      : "Round finished!";
  $("endStats").textContent = allDone
    ? "You mastered all " + LEVELS.reduce((n, l) => n + l.words.length, 0) + " words. 太棒了!"
    : "Level " + lv.id + " · " + count + " of " + lv.words.length + " words mastered" +
      (levelDone ? " · Level " + (lv.id + 1) + " unlocked 🔓" : "");

  $("endMastered").textContent = mastered.size;
  $("endAccuracy").textContent = (roundQuestions ? Math.round((roundCorrect / roundQuestions) * 100) : 0) + "%";
  $("endStreak").textContent = sessionBestStreak;

  const grid = $("masteredGrid");
  grid.innerHTML = "";
  currentPool().filter(c => mastered.has(c.char)).forEach(c => {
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
    review.textContent = "↩ Practice Missed Words (" + missed.length + ")";
  } else {
    review.hidden = true;
  }

  const nextLv = $("nextLevelBtn");
  if (levelDone && currentLevelIdx + 1 < LEVELS.length) {
    nextLv.hidden = false;
    nextLv.textContent = "▶ Start Level " + LEVELS[currentLevelIdx + 1].id + " — " + LEVELS[currentLevelIdx + 1].short;
  } else {
    nextLv.hidden = true;
  }
  $("againBtn").textContent = "▶ Practice Level " + lv.id + " Again";

  if (levelDone) {
    sfxLevelUp();
    [0, 260, 520].forEach((delay, i) =>
      setTimeout(() => burstConfetti(window.innerWidth * (.2 + i * .3), window.innerHeight * .3, 60, 1.3), delay));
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
  $("levelHint").hidden = true;
  renderCard();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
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
    startRound(pickRoundCards(currentPool()));
  });
});

$("againBtn").addEventListener("click", () => startRound(pickRoundCards(currentPool())));
$("reviewBtn").addEventListener("click", () => { if (missed.length) startRound(missed); });
$("nextLevelBtn").addEventListener("click", () => {
  if (currentLevelIdx + 1 < LEVELS.length) setLevel(currentLevelIdx + 1);
});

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

/* ---------------- offline + installable ---------------- */
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => { /* offline mode unavailable */ }));
}

/* ---------------- go ---------------- */
saveLifetime();
setMode("writing"); // default: prove you can actually read the characters
setLevel(0); // start at Level 1; later levels unlock as you master each one
