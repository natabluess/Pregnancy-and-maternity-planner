# Telegram Mini App: guide for future parents

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | Start page with two buttons: "Планирую беременность" and "Я беременна" |
| `planning.html` | Pregnancy-planning guide |
| `pregnancy.html` | Pregnancy and payments guide (Kazan / Tatarstan) |
| `tg-app.js` | Telegram integration shared by all pages (must be uploaded too) |
| `README.md` | This guide |

Inside Telegram the pages automatically:
- follow the user's light or dark Telegram theme;
- show Telegram's **Back** button on the guides, which returns to the start page;
- open outside links (Gosuslugi, SFR) in the browser;
- give a light vibration when a checkbox is ticked;
- save answers and checklists to the user's **Telegram cloud**, so they sync between phone and computer.

Opened in a normal browser, they work exactly as before.

---

## Step 1: Create the bot
1. In Telegram, open **@BotFather** and send `/newbot`.
2. Enter a display name (e.g. *Гид для будущих родителей*) and a username ending in `bot` (e.g. `mama_guide_kzn_bot`).
3. BotFather sends a **token**. Keep it private and never upload it to GitHub. You don't need it for the Mini App itself.

## Step 2: Put the files on GitHub Pages
1. Sign up at **github.com**. The username becomes part of the address: `username.github.io`.
2. Top right: **+** → **New repository** → name `guide` → **Public** → tick *Add a README file* → **Create repository**.
3. **Add file** → **Upload files** → drag in **all four files** (`index.html`, `planning.html`, `pregnancy.html`, `tg-app.js`) → **Commit changes**.
4. **Settings** → **Pages** → Source: *Deploy from a branch* → Branch `main`, folder `/ (root)` → **Save**.
5. After 1–3 minutes, refresh. Your address appears: `https://username.github.io/guide/`.
6. Open it on your phone, ideally over mobile internet, to check that it loads.

## Step 3: Connect the page to the bot
1. In @BotFather, send `/mybots` → choose your bot → **Bot Settings** → **Menu Button** → **Configure menu button**.
2. Paste the address from Step 2 (`https://username.github.io/guide/`) and give the button a title, e.g. `Открыть гид`.
3. Open your bot. The button appears next to the message field. Tap it, and the guide opens inside Telegram.

**Optional: a shareable app link.** Send `/newapp` to BotFather, choose the bot, add a title, a short description and a 640×360 image, and paste the same address. You get a link like `t.me/mama_guide_kzn_bot/guide` that opens the app straight away. It's handy for sharing.

**Optional: make it look finished.** In BotFather:
- `/setdescription`: text shown before the user presses Start
- `/setabouttext`: text on the bot's profile
- `/setuserpic`: the bot's avatar

## Updating the content
1. Upload the changed file with the **same name** (Add file → Upload files). The site updates in about a minute.
2. Telegram may keep the old version in its cache. Change the Menu Button address to `https://username.github.io/guide/?v=2` (then `?v=3` next time, and so on).

## Privacy
- Answers stay on the user's device and in their own Telegram CloudStorage. They aren't stored on GitHub or any server you run.
- The repository is public, so never put tokens, passwords or anyone's personal data in it.
- If you later add a server that stores users' dates or health details (for example, for reminders), Russia's personal-data law 152-ФЗ applies. Check the requirements first.

## Troubleshooting
| Problem | Fix |
|---|---|
| Blank page in Telegram | Check that `tg-app.js` was uploaded and the address ends with `/` |
| Old version still shows | Add or raise `?v=N` in the Menu Button address |
| The 404 page on GitHub | Wait a few minutes after enabling Pages; check that the file names are lowercase and exact |
| Answers didn't sync to another device | Open the app from the same bot on both devices; sync happens on opening |
